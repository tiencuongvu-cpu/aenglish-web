-- ============================================================================
-- 18. Class schedule and attendance, fee records, and teachers' inline marks on IELTS Writing
--     (Vu, 2026-12-14). Safe to run more than once. Nothing here changes or deletes existing data.

-- Class sessions: one row per lesson on the timetable.
create table if not exists public.class_sessions (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes (id) on delete cascade,
  starts_at timestamptz not null,
  minutes smallint not null default 90 check (minutes between 15 and 300),
  topic text check (topic is null or char_length(topic) <= 200),
  place text check (place is null or char_length(place) <= 300),
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists class_sessions_class_idx on public.class_sessions (class_id, starts_at);
alter table public.class_sessions enable row level security;
drop policy if exists "class sessions: members and teachers read" on public.class_sessions;
create policy "class sessions: members and teachers read" on public.class_sessions
  for select to authenticated using (public.is_member(class_id) or public.teaches_class(class_id));
drop policy if exists "class sessions: teachers write" on public.class_sessions;
create policy "class sessions: teachers write" on public.class_sessions
  for all to authenticated using (public.teaches_class(class_id)) with check (public.teaches_class(class_id));
grant select, insert, update, delete on public.class_sessions to authenticated;

-- Attendance: one row per student per session.
create table if not exists public.attendance (
  session_id uuid not null references public.class_sessions (id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  status text not null check (status in ('present', 'late', 'absent', 'excused')),
  note text check (note is null or char_length(note) <= 300),
  marked_by uuid references public.profiles (id) on delete set null,
  marked_at timestamptz not null default now(),
  primary key (session_id, student_id)
);
create index if not exists attendance_student_idx on public.attendance (student_id);
alter table public.attendance enable row level security;
drop policy if exists "attendance: own, teachers or admin read" on public.attendance;
create policy "attendance: own, teachers or admin read" on public.attendance
  for select to authenticated using (
    student_id = (select auth.uid())
    or exists (select 1 from public.class_sessions s where s.id = session_id and public.teaches_class(s.class_id))
  );
drop policy if exists "attendance: teachers write" on public.attendance;
create policy "attendance: teachers write" on public.attendance
  for all to authenticated
  using (exists (select 1 from public.class_sessions s where s.id = session_id and public.teaches_class(s.class_id)))
  with check (exists (select 1 from public.class_sessions s where s.id = session_id and public.teaches_class(s.class_id)));
grant select, insert, update, delete on public.attendance to authenticated;

-- Fee records: a simple book of what each student owes and has paid. No payments happen on the site.
create table if not exists public.fee_records (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles (id) on delete cascade,
  class_id uuid references public.classes (id) on delete set null,
  period text not null check (char_length(period) between 1 and 40),
  amount integer not null check (amount between 0 and 1000000000),
  status text not null default 'due' check (status in ('due', 'paid', 'waived')),
  paid_on date,
  note text check (note is null or char_length(note) <= 300),
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists fee_records_student_idx on public.fee_records (student_id, created_at desc);
alter table public.fee_records enable row level security;
drop policy if exists "fee records: own or admin read" on public.fee_records;
create policy "fee records: own or admin read" on public.fee_records
  for select to authenticated using (student_id = (select auth.uid()) or public.is_admin());
drop policy if exists "fee records: admin writes" on public.fee_records;
create policy "fee records: admin writes" on public.fee_records
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select, insert, update, delete on public.fee_records to authenticated;

-- Teachers' inline marks on an IELTS Writing answer: [{start, end, quote, kind, note}].
-- Written by the server after checking the teacher teaches the student (like teacher_feedback).
alter table public.writing_attempts
  add column if not exists teacher_marks jsonb,
  add column if not exists teacher_marks_at timestamptz;
