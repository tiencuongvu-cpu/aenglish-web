-- Aenglish – migration 007: new students wait for the teacher's approval
-- Run once in Supabase: SQL Editor > New query > paste > Run. Safe to run again.
--
-- Before: a student who signed up on /join could use the student area at once.
-- After:  a self-registered student starts as 'pending'. The admin (teacher An) gets an email,
--         then approves them (into a class, or as a free learner) or declines them in Admin > People.
--         Students that a teacher creates with a username are switched to 'active' by the website.
-- Students who already exist keep their status: nothing is changed for them.

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  wants_teacher boolean := coalesce(new.raw_user_meta_data ->> 'role', '') = 'teacher';
begin
  insert into public.profiles (id, full_name, username, role, status, bio)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    nullif(new.raw_user_meta_data ->> 'username', ''),
    case when wants_teacher then 'teacher' else 'student' end,
    'pending',
    coalesce(new.raw_user_meta_data ->> 'bio', '')
  );
  return new;
end;
$$;

-- Only approved students can join a class with a code.
create or replace function public.join_class(code text)
returns uuid
language plpgsql
security definer set search_path = public
as $$
declare
  cid uuid;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if public.my_role() <> 'student' then raise exception 'only students can join classes'; end if;
  if public.my_status() <> 'active' then raise exception 'your account is waiting for approval'; end if;
  select id into cid from public.classes where join_code = upper(trim(code));
  if cid is null then raise exception 'class code not found'; end if;
  insert into public.class_members (class_id, student_id) values (cid, auth.uid())
  on conflict do nothing;
  return cid;
end;
$$;
