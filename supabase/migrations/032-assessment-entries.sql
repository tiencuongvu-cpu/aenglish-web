-- 032 Assessment forms filled in on the site (Vu, 17 Dec 2026).
-- One row per student per form in a class: a lesson form ("B1-03-c2"), a unit form ("B1-03-unit"),
-- the mid-course / second review ("B1-R1", "B1-R2") or the final assessment ("B1-T").
-- The form's criteria come from the course plan in the code (src/lib/course/assessment.ts);
-- this table keeps only what the teacher chose. Nothing existing is changed.

create table if not exists public.assessment_entries (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes (id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  form_id text not null check (char_length(form_id) between 2 and 40),
  stage text not null default 'session' check (stage in ('session', 'unit', 'mid', 'review', 'final')),
  session_id uuid references public.class_sessions (id) on delete set null,
  ratings jsonb not null default '{}'::jsonb,   -- criterion id -> 1..4 (Not yet, Developing, Met, Above)
  can_do jsonb not null default '{}'::jsonb,    -- can-do line -> "yes" | "partly" | "not yet"
  overall text check (char_length(overall) <= 200),
  next_step text check (char_length(next_step) <= 300),
  comment text check (char_length(comment) <= 2000),
  shared boolean not null default true,         -- shown to the student and parent
  teacher_id uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (class_id, student_id, form_id)
);
create index if not exists assessment_entries_student on public.assessment_entries (student_id, updated_at desc);
create index if not exists assessment_entries_class on public.assessment_entries (class_id, form_id);

alter table public.assessment_entries enable row level security;

-- Teachers of the class (lead teachers and assistants) and the admin read and write.
drop policy if exists "assessment entries: class teachers" on public.assessment_entries;
create policy "assessment entries: class teachers" on public.assessment_entries
  for all to authenticated
  using (public.teaches_class(class_id))
  with check (
    public.teaches_class(class_id)
    and exists (select 1 from public.class_members m where m.class_id = assessment_entries.class_id and m.student_id = assessment_entries.student_id)
  );

-- The student reads their own shared forms. Parents see them through the parent page (server, service role).
drop policy if exists "assessment entries: own" on public.assessment_entries;
create policy "assessment entries: own" on public.assessment_entries
  for select to authenticated
  using (student_id = (select auth.uid()) and shared);
