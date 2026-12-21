create table public.profiles (id uuid primary key references auth.users on delete cascade, full_name text not null default '');
create table public.workspaces (id uuid primary key default gen_random_uuid(), name text not null, is_sample_data boolean not null default true, created_by uuid not null references public.profiles);
create table public.workspace_members (workspace_id uuid references public.workspaces on delete cascade, user_id uuid references public.profiles on delete cascade, role text not null check (role in ('owner','admin','analyst','viewer')), primary key (workspace_id, user_id));
create table public.daily_metrics (workspace_id uuid references public.workspaces on delete cascade, date date, total_users int not null, new_users int not null, revenue numeric(12,2) not null, primary key (workspace_id, date));
create table public.projects (id uuid primary key default gen_random_uuid(), workspace_id uuid not null references public.workspaces on delete cascade, name text not null, status text not null default 'active', created_at timestamptz not null default now());
create table public.activities (id uuid primary key default gen_random_uuid(), workspace_id uuid not null references public.workspaces on delete cascade, actor_id uuid references public.profiles, action text not null, created_at timestamptz not null default now());
create table public.conversations (id uuid primary key default gen_random_uuid(), workspace_id uuid not null references public.workspaces on delete cascade, user_id uuid not null references public.profiles on delete cascade, title text not null);
create table public.messages (id uuid primary key default gen_random_uuid(), conversation_id uuid not null references public.conversations on delete cascade, role text not null check (role in ('user','assistant')), content text not null, status text not null default 'complete', created_at timestamptz not null default now());
create table public.reports (id uuid primary key default gen_random_uuid(), workspace_id uuid not null references public.workspaces on delete cascade, author_id uuid not null references public.profiles, title text not null, period text not null, content jsonb not null, is_demo boolean not null default false, created_at timestamptz not null default now());
create table public.ai_usage (user_id uuid references public.profiles on delete cascade, window_start timestamptz, request_count int not null default 0, primary key (user_id, window_start));

create function public.has_role(ws uuid, roles text[] default array['owner','admin','analyst','viewer'])
returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.workspace_members m where m.workspace_id = ws and m.user_id = auth.uid() and m.role = any(roles)) $$;

do $$ declare t text; begin
  foreach t in array array['profiles','workspaces','workspace_members','daily_metrics','projects','activities','conversations','messages','reports','ai_usage'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant all on public.%I to service_role', t);
  end loop;
end $$;

grant select on public.profiles, public.workspaces, public.activities to authenticated;
grant update (full_name) on public.profiles to authenticated;
grant update (name), delete on public.workspaces to authenticated;
grant select, insert, update, delete on public.workspace_members, public.daily_metrics, public.projects, public.conversations, public.messages to authenticated;
grant select, insert, delete on public.reports to authenticated;

create policy read on public.profiles for select to authenticated using (id = auth.uid() or exists (select 1 from public.workspace_members m where m.user_id = profiles.id and public.has_role(m.workspace_id)));
create policy edit on public.profiles for update to authenticated using (id = auth.uid());
create policy read on public.workspaces for select to authenticated using (public.has_role(id));
create policy edit on public.workspaces for update to authenticated using (public.has_role(id, array['owner']));
create policy remove on public.workspaces for delete to authenticated using (public.has_role(id, array['owner']));
create policy read on public.workspace_members for select to authenticated using (public.has_role(workspace_id));
create policy manage on public.workspace_members for all to authenticated
  using (role <> 'owner' and public.has_role(workspace_id, array['owner','admin']))
  with check (role <> 'owner' and public.has_role(workspace_id, array['owner','admin']));
create policy read on public.daily_metrics for select to authenticated using (public.has_role(workspace_id));
create policy manage on public.daily_metrics for all to authenticated using (public.has_role(workspace_id, array['owner','admin']));
create policy read on public.projects for select to authenticated using (public.has_role(workspace_id));
create policy manage on public.projects for all to authenticated using (public.has_role(workspace_id, array['owner','admin','analyst']));
create policy read on public.activities for select to authenticated using (public.has_role(workspace_id));
create policy own on public.conversations for all to authenticated using (user_id = auth.uid() and public.has_role(workspace_id, array['owner','admin','analyst']));
create policy own on public.messages for all to authenticated using (exists (select 1 from public.conversations c where c.id = conversation_id));
create policy read on public.reports for select to authenticated using (public.has_role(workspace_id));
create policy add on public.reports for insert to authenticated with check (author_id = auth.uid() and public.has_role(workspace_id, array['owner','admin','analyst']));
create policy remove on public.reports for delete to authenticated using (public.has_role(workspace_id, array['owner','admin','analyst']));

create function public.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as $$
declare ws uuid;
begin
  insert into public.profiles (id, full_name) values (new.id, coalesce(new.raw_user_meta_data->>'full_name', ''));
  insert into public.workspaces (name, created_by) values ('My workspace', new.id) returning id into ws;
  insert into public.workspace_members values (ws, new.id, 'owner');
  insert into public.daily_metrics
    select ws, current_date - d, 1300 - d * 3, 3 + d % 5, 1500 + (180 - d) * 6 + (d % 7) * 40 from generate_series(0, 179) d;
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();
