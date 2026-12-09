-- 004 (2026-12-09): the sign-up trigger is not callable through the API; only signed-in users can join a class.
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.join_class(text) from public, anon;
grant execute on function public.join_class(text) to authenticated;
