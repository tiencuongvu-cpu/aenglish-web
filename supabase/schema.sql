-- An English – MVP 1 database
-- Run this whole file once in Supabase: Dashboard > SQL Editor > New query > paste > Run.

-- 1. Profiles (one row per login account)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  username text unique,
  role text not null default 'student' check (role in ('teacher', 'student')),
  created_at timestamptz not null default now()
);

-- Create a profile automatically whenever an account is created.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, username, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    new.raw_user_meta_data ->> 'username',
    case when new.raw_user_meta_data ->> 'role' = 'teacher' then 'teacher' else 'student' end
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.is_teacher()
returns boolean
language sql
stable
security definer set search_path = public
as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'teacher');
$$;

-- 2. Classes and membership
create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  level text not null default 'B1',
  description text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.class_members (
  class_id uuid not null references public.classes (id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (class_id, student_id)
);

create or replace function public.is_member(cid uuid)
returns boolean
language sql
stable
security definer set search_path = public
as $$
  select exists (select 1 from public.class_members where class_id = cid and student_id = auth.uid());
$$;

-- 3. Materials (PDF in storage, or a YouTube / web link)
create table if not exists public.materials (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes (id) on delete cascade,
  title text not null,
  kind text not null check (kind in ('file', 'video', 'link')),
  url text,
  storage_path text,
  created_at timestamptz not null default now()
);

-- 4. Assignments and submissions
create table if not exists public.assignments (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes (id) on delete cascade,
  title text not null,
  instructions text not null default '',
  skill text not null default 'writing' check (skill in ('listening', 'speaking', 'reading', 'writing')),
  max_score numeric not null default 10,
  due_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.assignments (id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  text_answer text,
  file_path text,
  audio_path text,
  submitted_at timestamptz not null default now(),
  score numeric,
  feedback text,
  graded_at timestamptz,
  unique (assignment_id, student_id)
);

-- 5. Row Level Security: students only see their own class and their own work
alter table public.profiles enable row level security;
alter table public.classes enable row level security;
alter table public.class_members enable row level security;
alter table public.materials enable row level security;
alter table public.assignments enable row level security;
alter table public.submissions enable row level security;

drop policy if exists "profiles: self or teacher" on public.profiles;
create policy "profiles: self or teacher" on public.profiles
  for select using (id = auth.uid() or public.is_teacher());
drop policy if exists "profiles: teacher writes" on public.profiles;
create policy "profiles: teacher writes" on public.profiles
  for all using (public.is_teacher()) with check (public.is_teacher());

drop policy if exists "classes: teacher all" on public.classes;
create policy "classes: teacher all" on public.classes
  for all using (public.is_teacher()) with check (public.is_teacher());
drop policy if exists "classes: member reads" on public.classes;
create policy "classes: member reads" on public.classes
  for select using (public.is_member(id));

drop policy if exists "members: teacher all" on public.class_members;
create policy "members: teacher all" on public.class_members
  for all using (public.is_teacher()) with check (public.is_teacher());
drop policy if exists "members: own rows" on public.class_members;
create policy "members: own rows" on public.class_members
  for select using (student_id = auth.uid());

drop policy if exists "materials: teacher all" on public.materials;
create policy "materials: teacher all" on public.materials
  for all using (public.is_teacher()) with check (public.is_teacher());
drop policy if exists "materials: member reads" on public.materials;
create policy "materials: member reads" on public.materials
  for select using (public.is_member(class_id));

drop policy if exists "assignments: teacher all" on public.assignments;
create policy "assignments: teacher all" on public.assignments
  for all using (public.is_teacher()) with check (public.is_teacher());
drop policy if exists "assignments: member reads" on public.assignments;
create policy "assignments: member reads" on public.assignments
  for select using (public.is_member(class_id));

drop policy if exists "submissions: teacher all" on public.submissions;
create policy "submissions: teacher all" on public.submissions
  for all using (public.is_teacher()) with check (public.is_teacher());
drop policy if exists "submissions: student reads own" on public.submissions;
create policy "submissions: student reads own" on public.submissions
  for select using (student_id = auth.uid());
drop policy if exists "submissions: student inserts own" on public.submissions;
create policy "submissions: student inserts own" on public.submissions
  for insert with check (
    student_id = auth.uid()
    and exists (
      select 1 from public.assignments a
      where a.id = assignment_id and public.is_member(a.class_id)
    )
  );
drop policy if exists "submissions: student edits until graded" on public.submissions;
create policy "submissions: student edits until graded" on public.submissions
  for update using (student_id = auth.uid() and graded_at is null)
  with check (student_id = auth.uid() and score is null and feedback is null and graded_at is null);

-- 6. File storage (private buckets)
insert into storage.buckets (id, name, public)
values ('materials', 'materials', false), ('submissions', 'submissions', false)
on conflict (id) do nothing;

-- materials/<class_id>/<file>: teacher uploads, class members read
drop policy if exists "materials files: teacher all" on storage.objects;
create policy "materials files: teacher all" on storage.objects
  for all using (bucket_id = 'materials' and public.is_teacher())
  with check (bucket_id = 'materials' and public.is_teacher());
drop policy if exists "materials files: member reads" on storage.objects;
create policy "materials files: member reads" on storage.objects
  for select using (
    bucket_id = 'materials' and public.is_member(((storage.foldername(name))[1])::uuid)
  );

-- submissions/<student_id>/<file>: student uploads own, teacher reads all
drop policy if exists "submission files: teacher all" on storage.objects;
create policy "submission files: teacher all" on storage.objects
  for all using (bucket_id = 'submissions' and public.is_teacher())
  with check (bucket_id = 'submissions' and public.is_teacher());
drop policy if exists "submission files: student own" on storage.objects;
create policy "submission files: student own" on storage.objects
  for all using (
    bucket_id = 'submissions' and (storage.foldername(name))[1] = auth.uid()::text
  )
  with check (
    bucket_id = 'submissions' and (storage.foldername(name))[1] = auth.uid()::text
  );
