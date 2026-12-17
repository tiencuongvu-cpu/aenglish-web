-- 21. Round 1 of the site review (Vu, 17 Dec 2026). Additive only: no table, row or file is removed.
--   a) Each class teaches one course. Course units open for a student only when one of their classes has that course.
--      Only the admin sets a class's course (it decides what students may open and what they pay).
--   b) Course registrations (contact messages with topic 'course') get a status and a record of the placement.
--   c) Speaking recordings are kept in a private bucket for the student and their teachers; the site removes them
--      after 6 months.

-- a) Course per class -----------------------------------------------------------------------------------------
alter table public.classes add column if not exists course text;
alter table public.classes drop constraint if exists classes_course_check;
alter table public.classes add constraint classes_course_check
  check (course is null or course in ('A1','A2','B1','B2','C1','C2','I5','I7','I8'));

-- Classes that already set course homework get that course (course-a1-01 -> A1).
update public.classes c set course = x.lv
from (
  select distinct on (a.class_id) a.class_id, upper(split_part(a.ielts_item, '-', 2)) as lv
  from public.assignments a
  where a.ielts_item like 'course-%'
  order by a.class_id, a.created_at desc
) x
where x.class_id = c.id and c.course is null
  and x.lv in ('A1','A2','B1','B2','C1','C2','I5','I7','I8');

create or replace function private.guard_class_course()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if coalesce(auth.role(), '') = 'authenticated' and not public.is_admin()
     and ((tg_op = 'INSERT' and new.course is not null)
          or (tg_op = 'UPDATE' and new.course is distinct from old.course)) then
    raise exception 'Only the admin sets which course a class teaches.';
  end if;
  return new;
end;
$$;
revoke all on function private.guard_class_course() from public, anon, authenticated;
drop trigger if exists classes_guard_course on public.classes;
create trigger classes_guard_course before insert or update on public.classes
  for each row execute function private.guard_class_course();

-- Which courses the signed-in student may open (from their classes).
create or replace function public.my_courses()
returns setof text language sql stable security definer set search_path = public as $$
  select distinct c.course from public.class_members m join public.classes c on c.id = m.class_id
  where m.student_id = auth.uid() and c.course is not null;
$$;
revoke all on function public.my_courses() from public, anon;
grant execute on function public.my_courses() to authenticated;

-- b) Course registrations ---------------------------------------------------------------------------------------
alter table public.messages
  add column if not exists status text not null default 'new',
  add column if not exists placed_class uuid references public.classes(id) on delete set null,
  add column if not exists placed_student uuid references public.profiles(id) on delete set null,
  add column if not exists fee_id uuid references public.fee_records(id) on delete set null,
  add column if not exists placed_at timestamptz,
  add column if not exists placed_by uuid references public.profiles(id) on delete set null;
alter table public.messages drop constraint if exists messages_status_check;
alter table public.messages add constraint messages_status_check check (status in ('new', 'contacted', 'placed', 'declined'));

-- If the public insert policy exists (it was removed by update 018; the form now saves on the server), it may
-- only send a new, unplaced message.
do $$ begin
  if exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'messages' and policyname = 'messages: anyone can send') then
    alter policy "messages: anyone can send" on public.messages
      with check (handled = false and status = 'new' and placed_class is null and placed_student is null
                  and fee_id is null and placed_at is null and placed_by is null);
  end if;
end $$;

-- Student accounts that match a registration's email (sign-in email or contact email). Admin only.
create or replace function public.registration_matches(mid uuid)
returns table (id uuid, full_name text, username text, status text, email text)
language sql stable security definer set search_path = public, auth as $$
  select p.id, p.full_name, p.username, p.status, coalesce(u.email, p.contact_email)::text
  from public.messages m
  join public.profiles p on p.role = 'student'
  left join auth.users u on u.id = p.id
  where public.is_admin() and m.id = mid
    and (lower(u.email) = lower(m.email) or lower(p.contact_email) = lower(m.email))
  limit 5;
$$;
revoke all on function public.registration_matches(uuid) from public, anon;
grant execute on function public.registration_matches(uuid) to authenticated;

-- c) Speaking recordings: speaking/<student_id>/<attempt_id>/<n>.<ext> ------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('speaking', 'speaking', false, 10485760, array['audio/webm', 'audio/ogg', 'audio/mp4', 'audio/mpeg', 'audio/wav'])
on conflict (id) do nothing;

drop policy if exists "speaking files student own" on storage.objects;
create policy "speaking files student own" on storage.objects for all to authenticated
  using (bucket_id = 'speaking' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'speaking' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "speaking files teacher reads" on storage.objects;
create policy "speaking files teacher reads" on storage.objects for select to authenticated
  using (bucket_id = 'speaking' and public.teaches_student(((storage.foldername(name))[1])::uuid));
