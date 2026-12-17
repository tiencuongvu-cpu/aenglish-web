-- 24. Round 3 (Vu, 17 Dec 2026): automatic email notices and the teacher's own band per criterion.
-- Additive only: two new columns on email_prefs, one new table, three new columns on each attempts table.
-- Safe to run more than once.

-- a) Students and parents can each turn the automatic notices off (on by default).
alter table public.email_prefs
  add column if not exists notices boolean not null default true,
  add column if not exists parent_notices boolean not null default true;

-- b) One row per automatic notice, so the same notice is never sent twice.
--    Written only by the server (service role); the admin reads it in Admin > Email notices.
create table if not exists public.notify_log (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('homework_late', 'fee_soon', 'fee_late', 'report_new')),
  ref text not null check (char_length(ref) between 1 and 120),
  student_id uuid not null references public.profiles (id) on delete cascade,
  recipient text not null check (recipient in ('student', 'parent')),
  status text not null default 'sent' check (status in ('sent', 'skipped', 'failed')),
  note text check (note is null or char_length(note) <= 300),
  created_at timestamptz not null default now(),
  unique (kind, ref, student_id, recipient)
);
create index if not exists notify_log_created_idx on public.notify_log (created_at desc);
alter table public.notify_log enable row level security;
drop policy if exists "notify log: admin reads" on public.notify_log;
create policy "notify log: admin reads" on public.notify_log
  for select to authenticated using (public.is_admin());
grant select on public.notify_log to authenticated;

-- c) The teacher's own band for each criterion of an IELTS Writing or Speaking answer, e.g.
--    {"ta": 6, "cc": 7, "lr": 6, "gra": 6, "overall": 6.0}. The AI mark stays as it was, so both can be
--    shown and compared. Written by the server after checking the teacher teaches the student.
alter table public.writing_attempts
  add column if not exists teacher_scores jsonb,
  add column if not exists teacher_scores_by uuid references public.profiles (id) on delete set null,
  add column if not exists teacher_scores_at timestamptz;
alter table public.speaking_attempts
  add column if not exists teacher_scores jsonb,
  add column if not exists teacher_scores_by uuid references public.profiles (id) on delete set null,
  add column if not exists teacher_scores_at timestamptz;
