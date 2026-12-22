alter table public.profiles add column email_notifications boolean not null default false;
grant update (email_notifications) on public.profiles to authenticated;

create function public.add_member(ws uuid, member_email text, member_role text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare target uuid;
begin
  if not public.has_role(ws, array['owner','admin']) or member_role not in ('admin','analyst','viewer') then
    raise exception 'not allowed';
  end if;
  select id into target from auth.users where lower(email) = lower(member_email);
  if target is null then return false; end if;
  insert into public.workspace_members values (ws, target, member_role) on conflict do nothing;
  return found;
end $$;
revoke execute on function public.add_member(uuid, text, text) from public, anon;
grant execute on function public.add_member(uuid, text, text) to authenticated;

create function public.log_activity() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.activities (workspace_id, actor_id, action) values (new.workspace_id, auth.uid(), tg_argv[0]);
  return new;
end $$;
create trigger log_project after insert on public.projects for each row execute function public.log_activity('Project added');
create trigger log_report after insert on public.reports for each row execute function public.log_activity('Report created');
create trigger log_member after insert on public.workspace_members for each row execute function public.log_activity('Member added');
