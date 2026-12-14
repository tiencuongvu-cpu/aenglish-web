-- =====================================================================
-- Migration 012: teacher management (Vu, 14 Dec 2026). Safe to run more than once.
-- The admin creates classes, gives each class a main teacher and can add more teachers to it:
--   full    = the same as the main teacher: students, tasks, materials, marking, emails
--   marking = sees the class and its students, marks and gives feedback; no other changes
-- A teacher only ever sees the classes they teach. The admin sees everything.
-- The admin can also stop a teacher from opening classes of their own (profiles.can_create_classes).
-- Adds a table, a column and new versions of the helper checks; nothing is deleted.
-- =====================================================================

alter table public.profiles add column if not exists can_create_classes boolean not null default true;

create table if not exists public.class_teachers (
  class_id uuid not null references public.classes (id) on delete cascade,
  teacher_id uuid not null references public.profiles (id) on delete cascade,
  role text not null default 'full' check (role in ('full', 'marking')),
  added_by uuid references public.profiles (id) on delete set null,
  added_at timestamptz not null default now(),
  primary key (class_id, teacher_id)
);
create index if not exists class_teachers_teacher on public.class_teachers (teacher_id);
alter table public.class_teachers enable row level security;

-- Main teacher, or a "full" co-teacher, or the admin: manages the class (unchanged name, wider meaning).
create or replace function public.owns_class(cid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select public.is_admin() or (
    public.is_teacher() and (
      exists (select 1 from public.classes where id = cid and teacher_id = auth.uid())
      or exists (select 1 from public.class_teachers where class_id = cid and teacher_id = auth.uid() and role = 'full')
    )
  );
$$;

-- Anyone who teaches the class in any role (main, full, marking), or the admin.
create or replace function public.teaches_class(cid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select public.is_admin() or (
    public.is_teacher() and (
      exists (select 1 from public.classes where id = cid and teacher_id = auth.uid())
      or exists (select 1 from public.class_teachers where class_id = cid and teacher_id = auth.uid())
    )
  );
$$;

create or replace function public.teaches_student(sid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select public.is_admin() or (
    public.is_teacher() and exists (
      select 1 from public.class_members m
      where m.student_id = sid and (
        exists (select 1 from public.classes c where c.id = m.class_id and c.teacher_id = auth.uid())
        or exists (select 1 from public.class_teachers t where t.class_id = m.class_id and t.teacher_id = auth.uid())
      )
    )
  );
$$;

-- Marking: every teacher of the class may read and mark its hand-ins.
create or replace function public.teaches_assignment(aid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.assignments a where a.id = aid and public.teaches_class(a.class_id));
$$;

-- Classes: everyone who teaches a class can read it; only its main teacher or the admin edits or
-- deletes it; a teacher opens a new class only for themselves and only if the admin allows it.
drop policy if exists "classes owner all" on public.classes;
drop policy if exists "classes teacher reads" on public.classes;
create policy "classes teacher reads" on public.classes for select using (public.teaches_class(id));
drop policy if exists "classes owner changes" on public.classes;
create policy "classes owner changes" on public.classes for update
  using (public.is_admin() or (public.is_teacher() and teacher_id = auth.uid()))
  with check (public.is_admin() or (public.is_teacher() and teacher_id = auth.uid()));
drop policy if exists "classes owner deletes" on public.classes;
create policy "classes owner deletes" on public.classes for delete
  using (public.is_admin() or (public.is_teacher() and teacher_id = auth.uid()));
drop policy if exists "classes teacher creates" on public.classes;
create policy "classes teacher creates" on public.classes for insert
  with check (
    public.is_admin()
    or (public.is_teacher() and teacher_id = auth.uid()
        and exists (select 1 from public.profiles where id = auth.uid() and can_create_classes))
  );

-- Members of the class: a "marking" teacher reads the list but does not change it.
drop policy if exists "members teacher reads" on public.class_members;
create policy "members teacher reads" on public.class_members for select using (public.teaches_class(class_id));
-- Tasks and materials: a "marking" teacher reads them.
drop policy if exists "assignments teacher reads" on public.assignments;
create policy "assignments teacher reads" on public.assignments for select using (public.teaches_class(class_id));
drop policy if exists "materials teacher reads" on public.materials;
create policy "materials teacher reads" on public.materials for select using (public.teaches_class(class_id));

-- Who teaches which class: the admin manages it; a teacher reads the rows of the classes they teach.
drop policy if exists "class teachers: admin all" on public.class_teachers;
create policy "class teachers: admin all" on public.class_teachers for all
  using (public.is_admin()) with check (public.is_admin());
drop policy if exists "class teachers: teachers read" on public.class_teachers;
create policy "class teachers: teachers read" on public.class_teachers for select
  using (public.teaches_class(class_id));

-- Only the admin (or the website's server) can change who may open classes.
create or replace function public.guard_can_create_classes()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.can_create_classes is distinct from old.can_create_classes and auth.uid() is not null and not public.is_admin() then
    raise exception 'Only the admin can change this.';
  end if;
  return new;
end;
$$;
drop trigger if exists profiles_guard_can_create_classes on public.profiles;
create trigger profiles_guard_can_create_classes before update on public.profiles
  for each row execute function public.guard_can_create_classes();

-- A teacher can see the names of the other teachers of their classes (for "Teachers of this class").
create or replace function public.class_staff(cid uuid)
returns table (teacher_id uuid, full_name text, role text)
language sql stable security definer set search_path = public as $$
  select c.teacher_id, p.full_name, 'main'::text from public.classes c join public.profiles p on p.id = c.teacher_id
  where c.id = cid and public.teaches_class(cid)
  union all
  select t.teacher_id, p.full_name, t.role from public.class_teachers t join public.profiles p on p.id = t.teacher_id
  where t.class_id = cid and public.teaches_class(cid);
$$;
revoke all on function public.class_staff(uuid) from public, anon;
grant execute on function public.class_staff(uuid) to authenticated;

-- Class files: every teacher of the class can open them.
drop policy if exists "materials files teacher reads" on storage.objects;
create policy "materials files teacher reads" on storage.objects for select
  using (bucket_id = 'materials' and public.teaches_class(((storage.foldername(name))[1])::uuid));
