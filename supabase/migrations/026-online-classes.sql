-- 26. Online classes and lesson notes (Vu, 17 Dec 2026).
-- A "Join class" button that opens the class's Google Meet or Zoom link, automatic attendance when a
-- student joins through the site, class reminders, a notes tool for every lesson (the teacher's notes
-- for the class, and each student's own private notes), and files the teacher attaches to a lesson.
-- Additive only: three new tables, one new private storage bucket, two new columns, one more email kind.
-- Nothing existing is changed or deleted. Safe to run again.

-- a) The class's own meeting link (Google Meet, Zoom, Teams or Jitsi), set by its teachers.
--    Students never read it directly: the server checks they are in the class and the lesson is open,
--    records their attendance, then sends them to the link.
create table if not exists public.class_rooms (
  class_id uuid primary key references public.classes (id) on delete cascade,
  meet_url text not null check (char_length(meet_url) between 12 and 500 and meet_url like 'https://%'),
  updated_by uuid references public.profiles (id) on delete set null,
  updated_at timestamptz not null default now()
);
alter table public.class_rooms enable row level security;
drop policy if exists "class rooms: teachers read" on public.class_rooms;
create policy "class rooms: teachers read" on public.class_rooms
  for select to authenticated using (public.teaches_class(class_id));
drop policy if exists "class rooms: teachers write" on public.class_rooms;
create policy "class rooms: teachers write" on public.class_rooms
  for all to authenticated using (public.teaches_class(class_id)) with check (public.teaches_class(class_id));
grant select, insert, update, delete on public.class_rooms to authenticated;

-- b) Attendance taken automatically when a student joins through the site. A teacher's own mark
--    (source 'teacher') is never overwritten by a join.
alter table public.attendance
  add column if not exists joined_at timestamptz,
  add column if not exists source text not null default 'teacher' check (source in ('teacher', 'join'));

-- c) One more automatic email: "your class starts soon".
alter table public.notify_log drop constraint if exists notify_log_kind_check;
alter table public.notify_log add constraint notify_log_kind_check
  check (kind in ('homework_late', 'fee_soon', 'fee_late', 'report_new', 'class_soon'));

-- d) Lesson notes: one note per lesson per author. A teacher's note is for the whole class once
--    "shared" is on; a student's note is private to that student. Text uses simple formatting
--    (headings, lists, bold, links, tables) and is shown without any HTML.
create table if not exists public.lesson_notes (
  session_id uuid not null references public.class_sessions (id) on delete cascade,
  author_id uuid not null references public.profiles (id) on delete cascade,
  class_id uuid not null references public.classes (id) on delete cascade,
  body text not null default '' check (char_length(body) <= 20000),
  shared boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (session_id, author_id)
);
create index if not exists lesson_notes_class_idx on public.lesson_notes (class_id, updated_at desc);
alter table public.lesson_notes enable row level security;
drop policy if exists "lesson notes: own" on public.lesson_notes;
create policy "lesson notes: own" on public.lesson_notes
  for all to authenticated
  using (author_id = (select auth.uid()))
  with check (
    author_id = (select auth.uid())
    and exists (select 1 from public.class_sessions s where s.id = session_id and s.class_id = lesson_notes.class_id)
    and (public.teaches_class(class_id) or public.is_member(class_id))
  );
drop policy if exists "lesson notes: class reads shared teacher notes" on public.lesson_notes;
create policy "lesson notes: class reads shared teacher notes" on public.lesson_notes
  for select to authenticated using (
    (shared and public.is_member(class_id) and exists (select 1 from public.profiles p where p.id = author_id and p.role in ('teacher', 'admin')))
    or (public.teaches_class(class_id) and exists (select 1 from public.profiles p where p.id = author_id and p.role in ('teacher', 'admin')))
  );
grant select, insert, update, delete on public.lesson_notes to authenticated;

-- e) Files a teacher attaches to a lesson (PDF, Word, PowerPoint, pictures), in a PRIVATE bucket:
--    lesson-files/<class_id>/<session_id>/<file>. Teachers of the class upload from the browser; the
--    server checks each file's real type before it is listed, and lists or removes it with the service
--    role. Only the class's teachers, its students and the admin can open a file, through a short link.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('lesson-files', 'lesson-files', false, 20971520, array[
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'image/png', 'image/jpeg', 'image/webp'
])
on conflict (id) do update
  set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "lesson files teachers upload" on storage.objects;
create policy "lesson files teachers upload" on storage.objects for insert to authenticated
  with check (bucket_id = 'lesson-files' and public.teaches_class(((storage.foldername(name))[1])::uuid));
drop policy if exists "lesson files class reads" on storage.objects;
create policy "lesson files class reads" on storage.objects for select to authenticated
  using (bucket_id = 'lesson-files' and (public.teaches_class(((storage.foldername(name))[1])::uuid) or public.is_member(((storage.foldername(name))[1])::uuid)));

create table if not exists public.session_files (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.class_sessions (id) on delete cascade,
  class_id uuid not null references public.classes (id) on delete cascade,
  path text not null unique check (char_length(path) <= 300),
  name text not null check (char_length(name) between 1 and 200),
  mime text not null check (char_length(mime) <= 120),
  size integer not null check (size between 1 and 20971520),
  uploaded_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists session_files_session_idx on public.session_files (session_id, created_at);
alter table public.session_files enable row level security;
drop policy if exists "session files: class reads" on public.session_files;
create policy "session files: class reads" on public.session_files
  for select to authenticated using (public.teaches_class(class_id) or public.is_member(class_id));
grant select on public.session_files to authenticated;
