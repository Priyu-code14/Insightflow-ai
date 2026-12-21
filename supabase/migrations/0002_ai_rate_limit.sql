create function public.take_ai_slot(max_per_minute int) returns boolean
language plpgsql security definer set search_path = '' as $$
declare used int;
begin
  if auth.uid() is null then return false; end if;
  insert into public.ai_usage as u (user_id, window_start, request_count)
    values (auth.uid(), date_trunc('minute', now()), 1)
    on conflict (user_id, window_start) do update set request_count = u.request_count + 1
    returning u.request_count into used;
  return used <= max_per_minute;
end $$;
revoke execute on function public.take_ai_slot(int) from public, anon;
grant execute on function public.take_ai_slot(int) to authenticated;
