-- Aenglish – migration 005: IELTS Writing practice (Task 1 and Task 2)
-- Run once in Supabase: SQL Editor > New query > paste > Run. Safe to run again.
--
-- writing_attempts: one row per essay a signed-in member submits for marking.
-- Only the website server (service role key) writes rows, after the marker has scored the essay,
-- so nobody can give themselves a band. Members read their own attempts; teachers read the
-- attempts of students in their classes; the admin reads and manages everything.

create table if not exists public.writing_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  task smallint not null check (task in (1, 2)),
  prompt_id text not null check (char_length(prompt_id) between 1 and 40),
  essay text not null check (char_length(essay) between 1 and 15000),
  word_count int not null default 0,
  minutes int check (minutes is null or minutes between 0 and 600),
  ta smallint check (ta between 0 and 9),
  cc smallint check (cc between 0 and 9),
  lr smallint check (lr between 0 and 9),
  gra smallint check (gra between 0 and 9),
  overall numeric(2, 1) check (overall between 0 and 9),
  feedback jsonb,
  engine text not null default 'ai' check (engine in ('ai', 'estimate')),
  model text,
  created_at timestamptz not null default now()
);

create index if not exists writing_attempts_user_idx on public.writing_attempts (user_id, created_at desc);

alter table public.writing_attempts enable row level security;

drop policy if exists "writing attempts: read own, taught or admin" on public.writing_attempts;
create policy "writing attempts: read own, taught or admin" on public.writing_attempts
  for select to authenticated
  using (user_id = auth.uid() or public.is_admin() or public.teaches_student(user_id));

drop policy if exists "writing attempts: owner deletes" on public.writing_attempts;
create policy "writing attempts: owner deletes" on public.writing_attempts
  for delete to authenticated using (user_id = auth.uid() or public.is_admin());

drop policy if exists "writing attempts: admin all" on public.writing_attempts;
create policy "writing attempts: admin all" on public.writing_attempts
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

grant select, delete on public.writing_attempts to authenticated;
