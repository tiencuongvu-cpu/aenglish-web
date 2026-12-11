-- Aenglish – migration 006: IELTS Speaking practice, IELTS tasks set by teachers,
-- teacher notes for students and the automatic progress summary on each dashboard.
-- Run once in Supabase: SQL Editor > New query > paste > Run. Safe to run again.
-- Needs migration 005 (writing_attempts) first. Nothing here deletes or rewrites existing data.

-- 1) speaking_attempts: one row per Speaking practice a signed-in member sends for marking.
--    Only the website server (service role key) writes rows, after the marker has scored them.
create table if not exists public.speaking_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  mode text not null check (mode in ('part1', 'part23', 'mock')),
  set_id text not null check (char_length(set_id) between 1 and 80),
  answers jsonb not null default '[]'::jsonb,
  word_count int not null default 0,
  seconds int not null default 0,
  fc smallint check (fc between 0 and 9),
  lr smallint check (lr between 0 and 9),
  gra smallint check (gra between 0 and 9),
  pr smallint check (pr between 0 and 9),
  overall numeric(2, 1) check (overall between 0 and 9),
  feedback jsonb,
  engine text not null default 'ai' check (engine in ('ai', 'estimate')),
  model text,
  assignment_id uuid references public.assignments (id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists speaking_attempts_user_idx on public.speaking_attempts (user_id, created_at desc);
alter table public.speaking_attempts enable row level security;

drop policy if exists "speaking attempts: read own, taught or admin" on public.speaking_attempts;
create policy "speaking attempts: read own, taught or admin" on public.speaking_attempts
  for select to authenticated
  using (user_id = auth.uid() or public.is_admin() or public.teaches_student(user_id));
drop policy if exists "speaking attempts: owner deletes" on public.speaking_attempts;
create policy "speaking attempts: owner deletes" on public.speaking_attempts
  for delete to authenticated using (user_id = auth.uid() or public.is_admin());
drop policy if exists "speaking attempts: admin all" on public.speaking_attempts;
create policy "speaking attempts: admin all" on public.speaking_attempts
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select, delete on public.speaking_attempts to authenticated;

-- 2) Teachers can set an IELTS Writing question or Speaking set as a class task.
--    The student's marked answer is handed in automatically and linked from the submission.
alter table public.assignments add column if not exists ielts_kind text check (ielts_kind is null or ielts_kind in ('writing', 'speaking'));
alter table public.assignments add column if not exists ielts_item text check (ielts_item is null or char_length(ielts_item) between 1 and 80);
alter table public.submissions add column if not exists attempt_path text check (attempt_path is null or char_length(attempt_path) <= 120);
alter table public.writing_attempts add column if not exists assignment_id uuid references public.assignments (id) on delete set null;

-- 3) student_notes: advice, reminders and praise a teacher writes for a student.
--    Shown on the student's dashboard. Teachers write notes only for students in their classes.
create table if not exists public.student_notes (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles (id) on delete cascade,
  author_id uuid references public.profiles (id) on delete set null,
  author_name text not null default '' check (char_length(author_name) <= 120),
  kind text not null default 'advice' check (kind in ('advice', 'reminder', 'praise')),
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);
create index if not exists student_notes_student_idx on public.student_notes (student_id, created_at desc);
alter table public.student_notes enable row level security;

drop policy if exists "student notes: read own, taught or admin" on public.student_notes;
create policy "student notes: read own, taught or admin" on public.student_notes
  for select to authenticated
  using (student_id = auth.uid() or public.is_admin() or public.teaches_student(student_id));
drop policy if exists "student notes: teacher writes" on public.student_notes;
create policy "student notes: teacher writes" on public.student_notes
  for insert to authenticated
  with check (author_id = auth.uid() and (public.is_admin() or public.teaches_student(student_id)));
drop policy if exists "student notes: author or admin deletes" on public.student_notes;
create policy "student notes: author or admin deletes" on public.student_notes
  for delete to authenticated using (author_id = auth.uid() or public.is_admin());
grant select, insert, delete on public.student_notes to authenticated;

-- 4) progress_summaries: the short automatic summary (strengths, weaknesses, next steps)
--    on each student's dashboard. Written only by the website server after marking.
create table if not exists public.progress_summaries (
  student_id uuid primary key references public.profiles (id) on delete cascade,
  summary jsonb not null,
  engine text not null default 'ai' check (engine in ('ai', 'estimate')),
  based_on int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.progress_summaries enable row level security;
drop policy if exists "progress summaries: read own, taught or admin" on public.progress_summaries;
create policy "progress summaries: read own, taught or admin" on public.progress_summaries
  for select to authenticated
  using (student_id = auth.uid() or public.is_admin() or public.teaches_student(student_id));
grant select on public.progress_summaries to authenticated;
