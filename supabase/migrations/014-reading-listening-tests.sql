-- 014: IELTS Academic Reading and Listening practice tests (Vu, 2026-12-14).
-- One row per finished test. The server marks the answers (src/lib/ielts-tests/marking.ts) and saves
-- the row with the service role; students, their teachers and the admin can read it.
-- Safe to run more than once.

create table if not exists public.test_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  skill text not null check (skill in ('reading', 'listening')),
  test_id text not null check (char_length(test_id) between 1 and 40),
  answers jsonb not null default '{}'::jsonb,
  score smallint not null check (score between 0 and 40),
  total smallint not null default 40 check (total between 1 and 40),
  band numeric(2, 1) not null check (band between 0 and 9),
  by_type jsonb,
  seconds int check (seconds is null or seconds between 0 and 14400),
  created_at timestamptz not null default now()
);

create index if not exists test_attempts_user_idx on public.test_attempts (user_id, created_at desc);

alter table public.test_attempts enable row level security;

drop policy if exists "test attempts: read own, taught or admin" on public.test_attempts;
create policy "test attempts: read own, taught or admin" on public.test_attempts
  for select to authenticated
  using (user_id = auth.uid() or public.is_admin() or public.teaches_student(user_id));

drop policy if exists "test attempts: owner deletes" on public.test_attempts;
create policy "test attempts: owner deletes" on public.test_attempts
  for delete to authenticated using (user_id = auth.uid() or public.is_admin());

-- No insert or update policy: only the server (service role) writes, so a score can't be faked.
