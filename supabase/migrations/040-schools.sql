-- 040: Aenglish and ADSAT have separate people (Vu, 31 Dec 2026).
-- Every account belongs to one school. Everyone who has an account today stays in Aenglish; the admin works in both.
-- Safe to run more than once. Nothing is deleted.

alter table public.profiles add column if not exists school text not null default 'aenglish';
do $$ begin
  alter table public.profiles add constraint profiles_school_check check (school in ('aenglish', 'adsat'));
exception when duplicate_object then null; end $$;
create index if not exists profiles_school_idx on public.profiles (school, role, status);

-- A new account gets the school of the page it was made on.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  wants_teacher boolean := coalesce(new.raw_user_meta_data ->> 'role', '') = 'teacher';
begin
  insert into public.profiles (id, full_name, username, role, status, bio, school)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    nullif(new.raw_user_meta_data ->> 'username', ''),
    case when wants_teacher then 'teacher' else 'student' end,
    'pending',  -- teachers wait for the admin; self-registered students wait for approval (migration 007)
    coalesce(new.raw_user_meta_data ->> 'bio', ''),
    case when new.raw_user_meta_data ->> 'school' = 'adsat' then 'adsat' else 'aenglish' end
  );
  return new;
end;
$$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- Only the admin (or the website's server) can move an account to the other school.
create or replace function public.guard_school()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.school is distinct from old.school and auth.uid() is not null and not public.is_admin() then
    raise exception 'Only the admin can change this.';
  end if;
  return new;
end;
$$;
drop trigger if exists profiles_guard_school on public.profiles;
create trigger profiles_guard_school before update on public.profiles
  for each row execute function public.guard_school();

-- The school of a class: ADSAT when its course is S15 or S16 (or that is the course waiting for the admin).
create or replace function public.class_school(cid uuid)
returns text language sql stable security definer set search_path = public as $$
  select case when coalesce(course, course_request) in ('S15', 'S16') then 'adsat' else 'aenglish' end
  from public.classes where id = cid;
$$;
revoke all on function public.class_school(uuid) from public, anon;
grant execute on function public.class_school(uuid) to authenticated, service_role;

-- A student can join, and a teacher can be added to, only a class of their own school.
create or replace function public.guard_class_member_school()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if exists (select 1 from public.profiles p where p.id = new.student_id and p.role <> 'admin' and p.school <> public.class_school(new.class_id)) then
    raise exception 'This account belongs to the other school.';
  end if;
  return new;
end;
$$;
drop trigger if exists class_members_guard_school on public.class_members;
create trigger class_members_guard_school before insert on public.class_members
  for each row execute function public.guard_class_member_school();

create or replace function public.guard_class_teacher_school()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if exists (select 1 from public.profiles p where p.id = new.teacher_id and p.role <> 'admin' and p.school <> public.class_school(new.class_id)) then
    raise exception 'This account belongs to the other school.';
  end if;
  return new;
end;
$$;
drop trigger if exists class_teachers_guard_school on public.class_teachers;
create trigger class_teachers_guard_school before insert on public.class_teachers
  for each row execute function public.guard_class_teacher_school();

revoke execute on function public.guard_school() from public, anon, authenticated;
revoke execute on function public.guard_class_member_school() from public, anon, authenticated;
revoke execute on function public.guard_class_teacher_school() from public, anon, authenticated;
