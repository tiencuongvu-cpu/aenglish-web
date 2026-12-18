-- 034: Admin "Growth" sections (Vu, 18 Dec 2026): Research & Scholarship for cô An, and the parts it shares
-- with the Marketing section. Admin only. New tables only, nothing existing changes. Safe to rerun.
--
--   admin_tasks        one list of tasks, milestones and deadlines for both sections (module = 'marketing' | 'research'),
--                      so "My tasks" and the email reminders (30, 14 and 3 days before) cover everything in one place.
--   admin_files        links to working documents (consent form, ethics approval, drafts, essays, CV, letters).
--   scholarships       one card per scholarship: dates, status and the documents still to prepare.
--   research_consents  students who agreed to take part in a study (separate from marketing consent), with
--                      parent consent for under-18s; withdrawing removes their work from research data.
--   research_samples   Writing pieces in a study, with an anonymous code, the AI band and two independent human bands.

create table if not exists public.admin_tasks (
  id uuid primary key default gen_random_uuid(),
  module text not null check (module in ('marketing', 'research')),
  stage text,
  kind text not null default 'task' check (kind in ('task', 'milestone', 'deadline')),
  title text not null check (char_length(title) between 1 and 200),
  detail text check (detail is null or char_length(detail) <= 4000),
  owner text check (owner is null or char_length(owner) <= 40),
  due_on date,
  status text not null default 'todo' check (status in ('todo', 'doing', 'done', 'skipped')),
  priority smallint not null default 2 check (priority between 1 and 3),
  checklist jsonb not null default '[]'::jsonb,
  link text check (link is null or char_length(link) <= 500),
  ref_key text unique,
  sort int not null default 0,
  reminded smallint[] not null default '{}',
  done_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists admin_tasks_module_due_idx on public.admin_tasks (module, due_on);

create table if not exists public.admin_files (
  id uuid primary key default gen_random_uuid(),
  module text not null check (module in ('marketing', 'research')),
  title text not null check (char_length(title) between 1 and 200),
  url text check (url is null or char_length(url) <= 500),
  kind text check (kind is null or char_length(kind) <= 40),
  status text not null default 'draft' check (status in ('draft', 'review', 'final')),
  notes text check (notes is null or char_length(notes) <= 2000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists admin_files_module_idx on public.admin_files (module, updated_at desc);

create table if not exists public.scholarships (
  id uuid primary key default gen_random_uuid(),
  ref_key text unique,
  name text not null check (char_length(name) between 1 and 120),
  country text,
  degree text not null default 'master' check (degree in ('master', 'phd', 'either')),
  intake text,
  opens_on date,
  closes_on date,
  status text not null default 'watching' check (status in ('watching', 'preparing', 'submitted', 'interview', 'offer', 'accepted', 'declined', 'skipped')),
  requirements text check (requirements is null or char_length(requirements) <= 2000),
  checklist jsonb not null default '[]'::jsonb,
  link text check (link is null or char_length(link) <= 500),
  notes text check (notes is null or char_length(notes) <= 2000),
  sort int not null default 0,
  reminded smallint[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.research_consents (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles (id) on delete cascade,
  study text not null default 'all' check (study in ('all', 'study1', 'study2', 'study3')),
  given_by text not null default 'student' check (given_by in ('student', 'student_and_parent')),
  given_on date not null default current_date,
  withdrawn_on date,
  notes text check (notes is null or char_length(notes) <= 1000),
  created_at timestamptz not null default now(),
  unique (student_id, study)
);

create table if not exists public.research_samples (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (char_length(code) between 2 and 20),
  study text not null default 'study1' check (study in ('study1', 'study2', 'study3')),
  student_id uuid not null references public.profiles (id) on delete cascade,
  source_id uuid,
  skill text not null default 'writing' check (skill in ('writing', 'speaking')),
  ai_band numeric(2, 1) check (ai_band is null or ai_band between 0 and 9),
  rater1_band numeric(2, 1) check (rater1_band is null or rater1_band between 0 and 9),
  rater2_band numeric(2, 1) check (rater2_band is null or rater2_band between 0 and 9),
  notes text check (notes is null or char_length(notes) <= 1000),
  created_at timestamptz not null default now(),
  unique (study, source_id)
);

-- Admin only: cô An and Vu. Nobody else reads or writes these tables.
do $$
declare t text;
begin
  foreach t in array array['admin_tasks', 'admin_files', 'scholarships', 'research_consents', 'research_samples'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "%s: admin all" on public.%I', t, t);
    execute format('create policy "%s: admin all" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t, t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;
