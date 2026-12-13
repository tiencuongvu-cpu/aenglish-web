-- Aenglish – migration 008: saved study progress (lesson results, level checks, study days)
-- Run once in Supabase: SQL Editor > New query > paste > Run. Safe to run again.
--
-- Before: lesson quizzes, gap fills, IELTS Reading answers and the level check were marked in the
--         browser and forgotten when the page closed.
-- After:  the website server marks them again and saves the result for signed-in members.
--         Students see their scores, streak and weekly goal; teachers see the students in their
--         classes; the admin sees everyone. Only the website server (service role) writes these
--         tables, so nobody can type in their own score.

-- 1) lesson_results: one row per student per lesson. parts = best/last score per exercise.
create table if not exists public.lesson_results (
  student_id uuid not null references public.profiles (id) on delete cascade,
  slug text not null check (char_length(slug) between 1 and 200),
  title text not null default '' check (char_length(title) <= 300),
  level text,
  parts jsonb not null default '{}'::jsonb,
  score int not null default 0,
  total int not null default 0,
  done_parts int not null default 0,
  all_parts int not null default 0,
  first_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (student_id, slug)
);
create index if not exists lesson_results_recent_idx on public.lesson_results (student_id, updated_at desc);
alter table public.lesson_results enable row level security;
drop policy if exists "lesson results: read own, taught or admin" on public.lesson_results;
create policy "lesson results: read own, taught or admin" on public.lesson_results
  for select to authenticated
  using (student_id = (select auth.uid()) or public.is_admin() or public.teaches_student(student_id));
grant select on public.lesson_results to authenticated;

-- 2) level_checks: every finished level check of a signed-in member.
create table if not exists public.level_checks (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles (id) on delete cascade,
  level text not null check (level in ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  score int not null,
  total int not null,
  taken_at timestamptz not null default now()
);
create index if not exists level_checks_student_idx on public.level_checks (student_id, taken_at desc);
alter table public.level_checks enable row level security;
drop policy if exists "level checks: read own, taught or admin" on public.level_checks;
create policy "level checks: read own, taught or admin" on public.level_checks
  for select to authenticated
  using (student_id = (select auth.uid()) or public.is_admin() or public.teaches_student(student_id));
grant select on public.level_checks to authenticated;

-- 3) study_log: what a student did on which day (Vietnam time). Used for streaks and weekly goals.
--    One row per student, day, kind and item, so doing the same lesson twice in a day counts once.
create table if not exists public.study_log (
  student_id uuid not null references public.profiles (id) on delete cascade,
  day date not null,
  kind text not null check (kind in ('lesson', 'writing', 'speaking', 'pig', 'level')),
  ref text not null default '' check (char_length(ref) <= 200),
  at timestamptz not null default now(),
  primary key (student_id, day, kind, ref)
);
alter table public.study_log enable row level security;
drop policy if exists "study log: read own, taught or admin" on public.study_log;
create policy "study log: read own, taught or admin" on public.study_log
  for select to authenticated
  using (student_id = (select auth.uid()) or public.is_admin() or public.teaches_student(student_id));
grant select on public.study_log to authenticated;

-- 4) Count what students already did before this migration (writing and speaking), so streaks
--    and "last active" are not empty on day one.
insert into public.study_log (student_id, day, kind, ref, at)
select user_id, (created_at at time zone 'Asia/Ho_Chi_Minh')::date, 'writing', id::text, created_at
from public.writing_attempts
on conflict do nothing;
insert into public.study_log (student_id, day, kind, ref, at)
select user_id, (created_at at time zone 'Asia/Ho_Chi_Minh')::date, 'speaking', id::text, created_at
from public.speaking_attempts
on conflict do nothing;
