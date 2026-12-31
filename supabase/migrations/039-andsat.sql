-- 039: ADSAT (Digital SAT) accounts: saved progress, marked results, DSAT classes and DSAT class tasks (Vu, 31 Dec 2026).
-- Additive only: three new tables, and four lists of allowed values get one more value each. No row, column or file is
-- removed or rewritten. Safe to run more than once.

-- 1) A class can teach the Digital SAT: S15 = ADSAT 1500, S16 = ADSAT Intensive 1600; the admin-only rule for setting the course (update 021) stays as it is.
alter table public.classes drop constraint if exists classes_course_check;
alter table public.classes add constraint classes_course_check
  check (course is null or course in ('A1','A2','B1','B2','C1','C2','I5','I7','I8','G9','S15','S16'));
alter table public.classes drop constraint if exists classes_course_request_check;
alter table public.classes add constraint classes_course_request_check
  check (course_request is null or course_request in ('A1','A2','B1','B2','C1','C2','I5','I7','I8','G9','S15','S16','NONE'));

-- 2) Class tasks from ADSAT: ielts_kind 'dsat', ielts_item 'set:<code>', 'full:3', 'rw:3' or 'math:5'.
alter table public.assignments drop constraint if exists assignments_ielts_kind_check;
alter table public.assignments add constraint assignments_ielts_kind_check
  check (ielts_kind is null or ielts_kind in ('writing', 'speaking', 'lesson', 'reading', 'listening', 'dsat'));

-- 3) DSAT study days count for the streak and for "quiet students".
alter table public.study_log drop constraint if exists study_log_kind_check;
alter table public.study_log add constraint study_log_kind_check
  check (kind in ('lesson', 'writing', 'speaking', 'pig', 'level', 'review', 'game', 'dsat'));

-- 4) One row per person: everything ADSAT keeps for them (error notebook, vocabulary, plan, history) and a small
--    summary the dashboards read. Only the website server writes it.
create table if not exists public.andsat_progress (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  stats jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.andsat_progress enable row level security;
drop policy if exists "andsat progress: read own, taught or admin" on public.andsat_progress;
create policy "andsat progress: read own, taught or admin" on public.andsat_progress
  for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()) or public.teaches_student(user_id));

-- 5) One row per finished practice set or test, marked by the server.
create table if not exists public.andsat_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  client_id text not null check (char_length(client_id) between 1 and 80),
  kind text not null check (kind in ('full', 'rw', 'math', 'code', 'diag', 'practice')),
  key text not null default '' check (char_length(key) <= 200),
  name text not null default '' check (char_length(name) <= 200),
  rw smallint check (rw is null or rw between 200 and 800),
  math smallint check (math is null or math between 200 and 800),
  total smallint check (total is null or total between 400 and 1600),
  correct smallint not null check (correct >= 0),
  questions smallint not null check (questions between 1 and 200),
  seconds int not null default 0 check (seconds between 0 and 86400),
  skills jsonb not null default '{}'::jsonb,
  detail jsonb not null default '{}'::jsonb,
  assignment_id uuid references public.assignments (id) on delete set null,
  created_at timestamptz not null default now(),
  unique (user_id, client_id)
);
create index if not exists andsat_results_user_idx on public.andsat_results (user_id, created_at desc);
create index if not exists andsat_results_task_idx on public.andsat_results (assignment_id) where assignment_id is not null;
create index if not exists andsat_results_time_idx on public.andsat_results (created_at desc);
alter table public.andsat_results enable row level security;
drop policy if exists "andsat results: read own, taught or admin" on public.andsat_results;
create policy "andsat results: read own, taught or admin" on public.andsat_results
  for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()) or public.teaches_student(user_id));

-- 6) A teacher's comment on one mistake in a student's error log.
create table if not exists public.andsat_comments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles (id) on delete cascade,
  qid text not null check (char_length(qid) between 1 and 80),
  author_id uuid references public.profiles (id) on delete set null,
  author_name text not null default '' check (char_length(author_name) <= 120),
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);
create index if not exists andsat_comments_student_idx on public.andsat_comments (student_id, created_at desc);
alter table public.andsat_comments enable row level security;
drop policy if exists "andsat comments: read own, taught or admin" on public.andsat_comments;
create policy "andsat comments: read own, taught or admin" on public.andsat_comments
  for select to authenticated
  using (student_id = (select auth.uid()) or (select public.is_admin()) or public.teaches_student(student_id));

-- No insert, update or delete policy on these tables: only the server (service role) writes, so a score can't be faked.
revoke all on public.andsat_progress, public.andsat_results, public.andsat_comments from anon;
revoke insert, update, delete, truncate on public.andsat_progress, public.andsat_results, public.andsat_comments from authenticated;
grant select on public.andsat_progress, public.andsat_results, public.andsat_comments to authenticated;
grant all on public.andsat_progress, public.andsat_results, public.andsat_comments to service_role;
