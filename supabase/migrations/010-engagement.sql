-- Aenglish – migration 010: word bank, lesson views and the weekly story email
-- Run once in Supabase (after 008): SQL Editor > New query > paste > Run. Safe to run again.
-- Only adds tables, one column and widens one check; nothing is deleted or rewritten.
--
-- word_bank:    words a student saves from lesson vocabulary cards, with a review schedule
--               (spaced repetition: a word you know comes back later and later).
-- post_views:   how many times each lesson is opened per day (no names, no IP addresses).
-- email_prefs:  students who asked for the weekly story email.
-- story_emails: when the admin sent the weekly story email, and to how many students.
-- study_log:    two new kinds, 'review' (word review) and 'game' (Word Match).
-- profiles:     contact_email, the address for task and feedback emails (section 6).

-- 1) Word bank
create table if not exists public.word_bank (
  student_id uuid not null references public.profiles (id) on delete cascade,
  word text not null check (char_length(word) between 1 and 80),
  meaning text not null default '' check (char_length(meaning) <= 400),
  example text not null default '' check (char_length(example) <= 400),
  slug text not null default '' check (char_length(slug) <= 200),
  box int not null default 0 check (box between 0 and 7),
  due date not null default current_date,
  reps int not null default 0,
  lapses int not null default 0,
  added_at timestamptz not null default now(),
  reviewed_at timestamptz,
  primary key (student_id, word)
);
create index if not exists word_bank_due_idx on public.word_bank (student_id, due);
alter table public.word_bank enable row level security;
drop policy if exists "word bank: read own, taught or admin" on public.word_bank;
create policy "word bank: read own, taught or admin" on public.word_bank
  for select to authenticated
  using (student_id = (select auth.uid()) or public.is_admin() or public.teaches_student(student_id));
grant select on public.word_bank to authenticated;

-- 2) Lesson views (counted by the website server; only the admin reads them)
create table if not exists public.post_views (
  slug text not null check (char_length(slug) between 1 and 200),
  day date not null,
  views int not null default 0,
  members int not null default 0,
  primary key (slug, day)
);
alter table public.post_views enable row level security;
drop policy if exists "post views: admin reads" on public.post_views;
create policy "post views: admin reads" on public.post_views
  for select to authenticated using (public.is_admin());
grant select on public.post_views to authenticated;

-- Adds one view in a single statement, so two visitors at the same moment are both counted.
create or replace function public.count_post_view(p_slug text, p_day date, p_member boolean)
returns void language sql security definer set search_path = public as $$
  insert into public.post_views (slug, day, views, members)
  values (p_slug, p_day, 1, case when p_member then 1 else 0 end)
  on conflict (slug, day) do update
    set views = public.post_views.views + 1,
        members = public.post_views.members + case when p_member then 1 else 0 end;
$$;
revoke execute on function public.count_post_view(text, date, boolean) from public, anon, authenticated;

-- 3) Weekly story email
create table if not exists public.email_prefs (
  student_id uuid primary key references public.profiles (id) on delete cascade,
  weekly boolean not null default false,
  updated_at timestamptz not null default now()
);
alter table public.email_prefs enable row level security;
drop policy if exists "email prefs: read own or admin" on public.email_prefs;
create policy "email prefs: read own or admin" on public.email_prefs
  for select to authenticated using (student_id = (select auth.uid()) or public.is_admin());
grant select on public.email_prefs to authenticated;

create table if not exists public.story_emails (
  id uuid primary key default gen_random_uuid(),
  slug text not null,
  title text not null default '',
  recipients int not null default 0,
  sent_by uuid references public.profiles (id) on delete set null,
  sent_at timestamptz not null default now()
);
alter table public.story_emails enable row level security;
drop policy if exists "story emails: admin reads" on public.story_emails;
create policy "story emails: admin reads" on public.story_emails
  for select to authenticated using (public.is_admin());
grant select on public.story_emails to authenticated;

-- 4) study_log: allow word reviews and the Word Match game
alter table public.study_log drop constraint if exists study_log_kind_check;
alter table public.study_log add constraint study_log_kind_check
  check (kind in ('lesson', 'writing', 'speaking', 'pig', 'level', 'review', 'game'));

-- 5) Every answer a student gives is kept (Vu, 2026-12-14: "toàn bộ bài tập, bài viết của học sinh
--    làm được lưu lại"). Lesson exercise answers live in lesson_results.parts (jsonb, no change here).
--    Level check answers:
alter table public.level_checks add column if not exists answers jsonb not null default '[]'::jsonb;

--    Writing a student does inside a lesson (the "Write" / IELTS Writing practice boxes).
create table if not exists public.lesson_writings (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles (id) on delete cascade,
  slug text not null check (char_length(slug) between 1 and 200),
  title text not null default '' check (char_length(title) <= 300),
  part text not null check (char_length(part) between 1 and 80),
  prompt text not null default '' check (char_length(prompt) <= 4000),
  body text not null default '' check (char_length(body) <= 15000),
  word_count int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (student_id, slug, part)
);
create index if not exists lesson_writings_student_idx on public.lesson_writings (student_id, updated_at desc);
alter table public.lesson_writings enable row level security;
drop policy if exists "lesson writings: read own, taught or admin" on public.lesson_writings;
create policy "lesson writings: read own, taught or admin" on public.lesson_writings
  for select to authenticated
  using (student_id = (select auth.uid()) or public.is_admin() or public.teaches_student(student_id));
grant select on public.lesson_writings to authenticated;

--    Every Pig Talk answer (the pen only kept the last one).
create table if not exists public.pig_answers (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles (id) on delete cascade,
  slug text not null default '' check (char_length(slug) <= 200),
  question text not null default '' check (char_length(question) <= 400),
  answer text not null check (char_length(answer) between 1 and 1200),
  spoken boolean not null default false,
  delta numeric not null default 0,
  reply jsonb,
  created_at timestamptz not null default now()
);
create index if not exists pig_answers_student_idx on public.pig_answers (student_id, created_at desc);
alter table public.pig_answers enable row level security;
drop policy if exists "pig answers: read own, taught or admin" on public.pig_answers;
create policy "pig answers: read own, taught or admin" on public.pig_answers
  for select to authenticated
  using (student_id = (select auth.uid()) or public.is_admin() or public.teaches_student(student_id));
grant select on public.pig_answers to authenticated;

-- 6) Email for tasks and messages (Vu, 2026-12-14: every student and teacher registers an email,
--    and the teacher's or admin's task emails go to that address).
--    contact_email is the address the website sends class emails to. It does NOT change how anyone
--    signs in: username accounts keep signing in with their username. Empty = use the sign-in
--    email if it is a real address. The website writes it with the service role after checking
--    who is asking (the person themselves, their teacher or the admin). The existing profiles
--    policies already stop anyone changing their own role or status.
alter table public.profiles add column if not exists contact_email text;
alter table public.profiles drop constraint if exists profiles_contact_email_check;
alter table public.profiles add constraint profiles_contact_email_check
  check (
    contact_email is null
    or (
      char_length(contact_email) <= 254
      and contact_email = lower(contact_email)
      and contact_email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    )
  );
