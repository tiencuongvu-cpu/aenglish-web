-- 013: small tools (Vu, 14 Dec 2026)
-- 1) Free trial lesson requests: the contact form gets a 'trial' topic, a phone number and details.
-- 2) teacher_comments: each teacher's own saved feedback comments (their personal comment bank).
-- 3) parent_links: a private link a teacher makes so a parent can see a student's progress without signing in.
--    The page reads it with the service role; nobody can list links through the API.
-- Safe to run more than once.

-- 1) Trial lesson requests
alter table public.messages add column if not exists phone text;
alter table public.messages add column if not exists details jsonb;
alter table public.messages drop constraint if exists messages_phone_check;
alter table public.messages add constraint messages_phone_check check (phone is null or char_length(phone) <= 40);
alter table public.messages drop constraint if exists messages_topic_check;
alter table public.messages add constraint messages_topic_check check (topic in ('course', 'level', 'teach', 'general', 'trial'));

-- 2) Teachers' own comment bank
create table if not exists public.teacher_comments (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles (id) on delete cascade,
  body text not null check (char_length(body) between 2 and 600),
  created_at timestamptz not null default now(),
  unique (teacher_id, body)
);
alter table public.teacher_comments enable row level security;
drop policy if exists "teacher comments: own read" on public.teacher_comments;
create policy "teacher comments: own read" on public.teacher_comments
  for select to authenticated using (teacher_id = (select auth.uid()));
drop policy if exists "teacher comments: own add" on public.teacher_comments;
create policy "teacher comments: own add" on public.teacher_comments
  for insert to authenticated with check (teacher_id = (select auth.uid()) and public.is_teacher());
drop policy if exists "teacher comments: own delete" on public.teacher_comments;
create policy "teacher comments: own delete" on public.teacher_comments
  for delete to authenticated using (teacher_id = (select auth.uid()));
grant select, insert, delete on public.teacher_comments to authenticated;

-- 3) Parent links
create table if not exists public.parent_links (
  student_id uuid primary key references public.profiles (id) on delete cascade,
  token text not null unique check (token ~ '^[A-Za-z0-9_-]{24,64}$'),
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);
alter table public.parent_links enable row level security;
drop policy if exists "parent links: teacher or admin reads" on public.parent_links;
create policy "parent links: teacher or admin reads" on public.parent_links
  for select to authenticated using (public.is_admin() or public.teaches_student(student_id));
grant select on public.parent_links to authenticated;
