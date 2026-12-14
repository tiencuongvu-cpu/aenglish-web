-- =====================================================================
-- Migration 011: five improvements (Vu, 14 Dec 2026). Safe to run more than once.
--   1. Scheduled lessons: a visitor can read a post only once its time has come.
--   2. Teacher feedback on a student's own IELTS Writing and Speaking practice.
--   3. Test accounts (profiles.is_test): kept off public boards, stats and class emails.
--   4. Monthly progress report for parents (profiles.parent_email, parent_reports).
--   5. Self-service password reset (password_reset_log, for a sending limit).
-- Adds columns and tables only; nothing is deleted or rewritten.
-- =====================================================================

-- 1. Scheduled lessons ----------------------------------------------------
drop policy if exists "posts public read" on public.posts;
create policy "posts public read" on public.posts for select
  using ((published and (published_at is null or published_at <= now())) or author_id = auth.uid() or public.is_admin());

-- 2. Teacher feedback on practice -----------------------------------------
-- Written only by the website (service role) after it checks that the teacher teaches the student.
alter table public.writing_attempts
  add column if not exists teacher_feedback text check (teacher_feedback is null or char_length(teacher_feedback) <= 4000),
  add column if not exists teacher_feedback_by uuid references public.profiles (id) on delete set null,
  add column if not exists teacher_feedback_at timestamptz;
alter table public.speaking_attempts
  add column if not exists teacher_feedback text check (teacher_feedback is null or char_length(teacher_feedback) <= 4000),
  add column if not exists teacher_feedback_by uuid references public.profiles (id) on delete set null,
  add column if not exists teacher_feedback_at timestamptz;

-- 3. Test accounts --------------------------------------------------------
alter table public.profiles add column if not exists is_test boolean not null default false;

-- Only the admin (or the website's server) can mark or unmark a test account.
create or replace function public.guard_is_test()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.is_test is distinct from old.is_test and auth.uid() is not null and not public.is_admin() then
    raise exception 'Only the admin can change a test account.';
  end if;
  return new;
end;
$$;
drop trigger if exists profiles_guard_is_test on public.profiles;
create trigger profiles_guard_is_test before update on public.profiles
  for each row execute function public.guard_is_test();

create or replace function public.pig_leaderboard(lim int default 10)
returns table (student_id uuid, display_name text, pig_name text, kg numeric, best_kg numeric, talks int, week_gain numeric, streak int)
language sql
stable
security definer
set search_path = public
as $$
  select
    g.student_id,
    -- Vietnamese names: the last two words are the given name ("Nguyễn Minh Anh" -> "Minh Anh")
    array_to_string((regexp_split_to_array(trim(p.full_name), '\s+'))[greatest(array_length(regexp_split_to_array(trim(p.full_name), '\s+'), 1) - 1, 1):], ' '),
    g.pig_name,
    g.kg,
    g.best_kg,
    g.talks,
    case when g.week_key = date_trunc('week', now() at time zone 'Asia/Ho_Chi_Minh')::date then g.week_gain else 0 end,
    g.streak
  from public.pig_pens g
  join public.profiles p on p.id = g.student_id
  where g.show_on_board and not g.hidden and g.talks > 0 and p.role = 'student' and not p.is_test
  order by g.kg desc
  limit greatest(1, least(lim, 100));
$$;

revoke all on function public.pig_leaderboard(int) from public;
grant execute on function public.pig_leaderboard(int) to anon, authenticated;

-- 4. Monthly report for parents -------------------------------------------
alter table public.profiles add column if not exists parent_email text;
alter table public.profiles drop constraint if exists profiles_parent_email_check;
alter table public.profiles add constraint profiles_parent_email_check
  check (
    parent_email is null
    or (
      char_length(parent_email) <= 254
      and parent_email = lower(parent_email)
      and parent_email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    )
  );

create table if not exists public.parent_reports (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles (id) on delete cascade,
  period text not null check (period ~ '^[0-9]{4}-[0-9]{2}$'),
  body text not null default '' check (char_length(body) <= 8000),
  ai boolean not null default false,
  author_id uuid references public.profiles (id) on delete set null,
  sent_to text,
  sent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (student_id, period)
);
alter table public.parent_reports enable row level security;
drop policy if exists "parent reports: teacher or admin" on public.parent_reports;
create policy "parent reports: teacher or admin" on public.parent_reports for all
  using (public.teaches_student(student_id))
  with check (public.teaches_student(student_id));

-- 5. Password reset sending limit -----------------------------------------
-- Only the website's server writes and reads it (no policies: nobody else can).
create table if not exists public.password_reset_log (
  id bigserial primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  sent_at timestamptz not null default now()
);
create index if not exists password_reset_log_user on public.password_reset_log (user_id, sent_at desc);
alter table public.password_reset_log enable row level security;

-- Finds an account by its sign-in email, for the reset page. Only the website's server may call it.
create or replace function public.auth_user_id_by_email(e text)
returns uuid language sql stable security definer set search_path = public, auth as $$
  select id from auth.users where lower(email) = lower(trim(e)) limit 1;
$$;
revoke all on function public.auth_user_id_by_email(text) from public, anon, authenticated;
grant execute on function public.auth_user_id_by_email(text) to service_role;
