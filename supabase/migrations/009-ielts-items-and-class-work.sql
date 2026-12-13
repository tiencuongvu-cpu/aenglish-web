-- Aenglish – migration 009: IELTS questions added by the admin, library lessons as class tasks,
-- and a log of emails teachers send to students.
-- Run once in Supabase: SQL Editor > New query > paste > Run. Safe to run again.
-- Nothing here deletes or rewrites existing data.

-- 1) ielts_items: Writing questions and Speaking sets that the admin adds (the AI fills in the
--    plan, two Band 9 answers, examiner notes and "Language to remember"). `data` holds the
--    whole item in the same shape as the built-in bank in src/lib/writing and src/lib/speaking.
--    Drafts are seen only by the admin; published items are read by everyone (the practice pages
--    themselves are members-only).
create table if not exists public.ielts_items (
  id text primary key check (id ~ '^(t1|t2|p1|p2)-x-[a-z0-9-]{3,60}$'),
  kind text not null check (kind in ('writing', 'speaking')),
  part smallint not null check (part in (1, 2)),
  title text not null check (char_length(title) between 1 and 200),
  data jsonb not null,
  published boolean not null default false,
  source_note text not null default '' check (char_length(source_note) <= 4000),
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz
);
create index if not exists ielts_items_published_idx on public.ielts_items (published, published_at);
alter table public.ielts_items enable row level security;

drop policy if exists "ielts items: everyone reads published" on public.ielts_items;
create policy "ielts items: everyone reads published" on public.ielts_items
  for select to anon, authenticated using (published or public.is_admin());
drop policy if exists "ielts items: admin all" on public.ielts_items;
create policy "ielts items: admin all" on public.ielts_items
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select on public.ielts_items to anon;
grant select, insert, update, delete on public.ielts_items to authenticated;

-- 2) A class task can now also be a Library lesson (ielts_kind = 'lesson', ielts_item = the lesson slug).
alter table public.assignments drop constraint if exists assignments_ielts_kind_check;
alter table public.assignments add constraint assignments_ielts_kind_check
  check (ielts_kind is null or ielts_kind in ('writing', 'speaking', 'lesson'));
alter table public.assignments drop constraint if exists assignments_ielts_item_check;
alter table public.assignments add constraint assignments_ielts_item_check
  check (ielts_item is null or char_length(ielts_item) between 1 and 200);
alter table public.submissions drop constraint if exists submissions_attempt_path_check;
alter table public.submissions add constraint submissions_attempt_path_check
  check (attempt_path is null or char_length(attempt_path) <= 300);

-- 3) class_emails: every email a teacher sends to a student from the website (task notices,
--    reminders, feedback). Used for the "sent" marks and a fair daily limit. Only the website
--    server writes rows (service role); teachers read the rows of their own classes.
create table if not exists public.class_emails (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid references public.profiles (id) on delete set null,
  student_id uuid references public.profiles (id) on delete cascade,
  assignment_id uuid references public.assignments (id) on delete cascade,
  submission_id uuid references public.submissions (id) on delete cascade,
  kind text not null check (kind in ('task', 'reminder', 'feedback')),
  subject text not null default '' check (char_length(subject) <= 300),
  created_at timestamptz not null default now()
);
create index if not exists class_emails_assignment_idx on public.class_emails (assignment_id, created_at desc);
create index if not exists class_emails_sender_idx on public.class_emails (sender_id, created_at desc);
alter table public.class_emails enable row level security;
drop policy if exists "class emails: sender, teacher or admin reads" on public.class_emails;
create policy "class emails: sender, teacher or admin reads" on public.class_emails
  for select to authenticated
  using (sender_id = auth.uid() or public.is_admin() or (assignment_id is not null and public.teaches_assignment(assignment_id)));
grant select on public.class_emails to authenticated;
