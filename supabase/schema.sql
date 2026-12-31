-- Aenglish – database (roles: admin, teacher, student)
-- Run this whole file in Supabase: Dashboard > SQL Editor > New query > paste > Run.
-- Safe to run again.

-- =====================================================================
-- 1. Profiles: one row per account
--    admin   = Vu: approves teachers, publishes posts, sees everything
--    teacher = registers, waits for admin approval, then runs own classes
--    student = registers (or is created by a teacher), joins classes by code
-- =====================================================================
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  username text unique,
  role text not null default 'student' check (role in ('admin', 'teacher', 'student')),
  status text not null default 'active' check (status in ('active', 'pending', 'rejected')),
  bio text not null default '',
  created_at timestamptz not null default now()
);

-- A new account is a PENDING student or a PENDING teacher. Nobody can sign up as admin.
-- Students created by a teacher (username accounts) are set to 'active' by the website.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  wants_teacher boolean := coalesce(new.raw_user_meta_data ->> 'role', '') = 'teacher';
begin
  insert into public.profiles (id, full_name, username, role, status, bio)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    nullif(new.raw_user_meta_data ->> 'username', ''),
    case when wants_teacher then 'teacher' else 'student' end,
    'pending',  -- teachers wait for the admin; self-registered students wait for approval (migration 007)
    coalesce(new.raw_user_meta_data ->> 'bio', '')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Helper checks (security definer so policies can use them without recursion)
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create or replace function public.is_teacher()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('teacher', 'admin') and status = 'active'
  );
$$;

create or replace function public.my_role()
returns text language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid();
$$;

create or replace function public.my_status()
returns text language sql stable security definer set search_path = public as $$
  select status from public.profiles where id = auth.uid();
$$;

-- =====================================================================
-- 2. Classes (each owned by one teacher) and membership
-- =====================================================================
create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles (id) on delete cascade,
  name text not null,
  level text not null default 'B1',
  description text not null default '',
  join_code text not null unique default upper(substr(md5(gen_random_uuid()::text), 1, 6)),
  created_at timestamptz not null default now()
);

create table if not exists public.class_members (
  class_id uuid not null references public.classes (id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (class_id, student_id)
);

create or replace function public.owns_class(cid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select public.is_admin() or (
    public.is_teacher() and exists (select 1 from public.classes where id = cid and teacher_id = auth.uid())
  );
$$;

create or replace function public.is_member(cid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.class_members where class_id = cid and student_id = auth.uid());
$$;

create or replace function public.teaches_student(sid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select public.is_admin() or exists (
    select 1 from public.class_members m join public.classes c on c.id = m.class_id
    where m.student_id = sid and c.teacher_id = auth.uid() and public.is_teacher()
  );
$$;

-- A signed-in student joins a class with the 6-character code the teacher gives out.
create or replace function public.join_class(code text)
returns uuid
language plpgsql
security definer set search_path = public
as $$
declare
  cid uuid;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if public.my_role() <> 'student' then raise exception 'only students can join classes'; end if;
  if public.my_status() <> 'active' then raise exception 'your account is waiting for approval'; end if;
  select id into cid from public.classes where join_code = upper(trim(code));
  if cid is null then raise exception 'class code not found'; end if;
  insert into public.class_members (class_id, student_id) values (cid, auth.uid())
  on conflict do nothing;
  return cid;
end;
$$;

-- =====================================================================
-- 3. Materials, assignments, submissions
-- =====================================================================
create table if not exists public.materials (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes (id) on delete cascade,
  title text not null,
  kind text not null check (kind in ('file', 'video', 'link')),
  url text,
  storage_path text,
  created_at timestamptz not null default now()
);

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

create or replace function public.teaches_assignment(aid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.assignments a where a.id = aid and public.owns_class(a.class_id));
$$;

-- =====================================================================
-- 4. Public posts on the home page: news lessons, blog posts, shout-outs
--    Teachers write drafts; only the admin publishes.
-- =====================================================================
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('news', 'blog', 'shoutout')),
  title text not null,
  slug text not null unique,
  excerpt text not null default '',
  body text not null default '',
  level text,
  author_id uuid references public.profiles (id) on delete set null,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now()
);

-- =====================================================================
-- 5. Row Level Security
-- =====================================================================
alter table public.profiles enable row level security;
alter table public.classes enable row level security;
alter table public.class_members enable row level security;
alter table public.materials enable row level security;
alter table public.assignments enable row level security;
alter table public.submissions enable row level security;
alter table public.posts enable row level security;

-- profiles
drop policy if exists "profiles read" on public.profiles;
create policy "profiles read" on public.profiles for select
  using (id = auth.uid() or public.is_admin() or public.teaches_student(id));
drop policy if exists "profiles admin all" on public.profiles;
create policy "profiles admin all" on public.profiles for all
  using (public.is_admin()) with check (public.is_admin());
drop policy if exists "profiles self edit" on public.profiles;
create policy "profiles self edit" on public.profiles for update
  using (id = auth.uid())
  with check (id = auth.uid() and role = public.my_role() and status = public.my_status());
drop policy if exists "profiles teacher edits own students" on public.profiles;
create policy "profiles teacher edits own students" on public.profiles for update
  using (public.teaches_student(id) and role = 'student')
  with check (role = 'student' and status = 'active');

-- classes
drop policy if exists "classes owner all" on public.classes;
create policy "classes owner all" on public.classes for all
  using (public.is_admin() or (public.is_teacher() and teacher_id = auth.uid()))
  with check (public.is_admin() or (public.is_teacher() and teacher_id = auth.uid()));
drop policy if exists "classes member reads" on public.classes;
create policy "classes member reads" on public.classes for select
  using (public.is_member(id));

-- class_members
drop policy if exists "members owner all" on public.class_members;
create policy "members owner all" on public.class_members for all
  using (public.owns_class(class_id)) with check (public.owns_class(class_id));
drop policy if exists "members own rows" on public.class_members;
create policy "members own rows" on public.class_members for select
  using (student_id = auth.uid());

-- materials
drop policy if exists "materials owner all" on public.materials;
create policy "materials owner all" on public.materials for all
  using (public.owns_class(class_id)) with check (public.owns_class(class_id));
drop policy if exists "materials member reads" on public.materials;
create policy "materials member reads" on public.materials for select
  using (public.is_member(class_id));

-- assignments
drop policy if exists "assignments owner all" on public.assignments;
create policy "assignments owner all" on public.assignments for all
  using (public.owns_class(class_id)) with check (public.owns_class(class_id));
drop policy if exists "assignments member reads" on public.assignments;
create policy "assignments member reads" on public.assignments for select
  using (public.is_member(class_id));

-- submissions
drop policy if exists "submissions teacher all" on public.submissions;
create policy "submissions teacher all" on public.submissions for all
  using (public.teaches_assignment(assignment_id)) with check (public.teaches_assignment(assignment_id));
drop policy if exists "submissions student reads own" on public.submissions;
create policy "submissions student reads own" on public.submissions for select
  using (student_id = auth.uid());
drop policy if exists "submissions student inserts own" on public.submissions;
create policy "submissions student inserts own" on public.submissions for insert
  with check (
    student_id = auth.uid() and score is null and feedback is null and graded_at is null
    and exists (select 1 from public.assignments a where a.id = assignment_id and public.is_member(a.class_id))
  );
drop policy if exists "submissions student edits until graded" on public.submissions;
create policy "submissions student edits until graded" on public.submissions for update
  using (student_id = auth.uid() and graded_at is null)
  with check (student_id = auth.uid() and score is null and feedback is null and graded_at is null);

-- posts
drop policy if exists "posts public read" on public.posts;
create policy "posts public read" on public.posts for select
  using (published or author_id = auth.uid() or public.is_admin());
drop policy if exists "posts admin all" on public.posts;
create policy "posts admin all" on public.posts for all
  using (public.is_admin()) with check (public.is_admin());
drop policy if exists "posts teacher drafts" on public.posts;
create policy "posts teacher drafts" on public.posts for insert
  with check (public.is_teacher() and author_id = auth.uid() and published = false);
drop policy if exists "posts teacher edits own drafts" on public.posts;
create policy "posts teacher edits own drafts" on public.posts for update
  using (public.is_teacher() and author_id = auth.uid() and published = false)
  with check (author_id = auth.uid() and published = false);
drop policy if exists "posts teacher deletes own drafts" on public.posts;
create policy "posts teacher deletes own drafts" on public.posts for delete
  using (public.is_teacher() and author_id = auth.uid() and published = false);

-- =====================================================================
-- 6. File storage (private buckets)
-- =====================================================================
insert into storage.buckets (id, name, public)
values ('materials', 'materials', false), ('submissions', 'submissions', false)
on conflict (id) do nothing;

-- materials/<class_id>/<file>
drop policy if exists "materials files owner all" on storage.objects;
create policy "materials files owner all" on storage.objects for all
  using (bucket_id = 'materials' and public.owns_class(((storage.foldername(name))[1])::uuid))
  with check (bucket_id = 'materials' and public.owns_class(((storage.foldername(name))[1])::uuid));
drop policy if exists "materials files member reads" on storage.objects;
create policy "materials files member reads" on storage.objects for select
  using (bucket_id = 'materials' and public.is_member(((storage.foldername(name))[1])::uuid));

-- submissions/<student_id>/<assignment_id>/<file>
drop policy if exists "submission files teacher reads" on storage.objects;
create policy "submission files teacher reads" on storage.objects for select
  using (bucket_id = 'submissions' and public.teaches_assignment(((storage.foldername(name))[2])::uuid));
drop policy if exists "submission files student own" on storage.objects;
create policy "submission files student own" on storage.objects for all
  using (bucket_id = 'submissions' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'submissions' and (storage.foldername(name))[1] = auth.uid()::text);

-- =====================================================================
-- 7. Starter content: the first news lesson (published) and a blog draft
--    Lesson text uses the Aenglish lesson format (see src/lib/lesson.ts).
-- =====================================================================
insert into public.posts (kind, title, slug, excerpt, body, level, published, published_at)
values (
  'news',
  'Teaching the Teachers: AI Lessons Come to Colombian Classrooms',
  'teaching-the-teachers-ai-colombia',
  '1,600 teachers in Colombia will learn to teach AI. Why start with teachers, not students?',
  $lesson$Artificial intelligence is changing the way we work, shop and study. But who teaches children how it actually works? In Colombia, the answer will soon be their own teachers.

In late November, Google.org, the charity arm of Google, announced more than one million US dollars for four projects in Colombia. The biggest of these will train 1,600 school teachers in two northern regions, Atlántico and Bolívar. After the training, the teachers are expected to bring lessons about AI to around 40,000 students.

The training uses a free programme called Experience AI, which was created by the Raspberry Pi Foundation and Google DeepMind. It gives teachers ready-made lesson plans, slides, worksheets and videos. In Colombia, students aged 11 to 14 will use the Spanish-language version. A local charity, Fundación Pies Descalzos, will organise the project in schools.

Why train teachers instead of students directly? One teacher can reach dozens of students every year, and keep doing so for many years. Teachers also know their students, their language and their community, so they can explain new ideas in a way that makes sense locally.

The money will also support other groups. Around 15,000 small businesses will learn how to use AI tools, and 300 young people in the countryside will receive digital skills training.

Training alone, however, may not be enough to guarantee good teaching. Teachers will also need time, equipment and continued support. Still, the project shows a growing belief that understanding AI should be part of every child's education, not only something for engineers.

## Key vocabulary

announce :: to tell the public officially :: Google.org announced more than one million US dollars.
region :: a large area of a country :: two northern regions, Atlántico and Bolívar
be expected to :: people think it will happen :: The teachers are expected to bring lessons about AI to students.
ready-made :: already prepared and ready to use :: ready-made lesson plans
community :: the people who live in one area :: their language and their community
equipment :: the tools and machines you need :: time, equipment and continued support
guarantee :: to make sure something will happen :: Training alone may not be enough to guarantee good teaching.
belief :: an idea that you think is true :: a growing belief that understanding AI matters

## Check your understanding

? The first paragraph mainly introduces the question of…
(x) who will teach children how AI works.
( ) how AI is changing the way people shop.
( ) why children prefer learning with AI.
( ) which new jobs engineers will do.

? How many students are the trained teachers expected to reach?
( ) 1,600
( ) 15,000
(x) around 40,000
( ) 300

? Who created Experience AI?
( ) Fundación Pies Descalzos
( ) Google.org on its own
(x) the Raspberry Pi Foundation and Google DeepMind
( ) a group of Colombian schools

? According to the writer, one advantage of training teachers is that…
( ) the training costs nothing.
(x) one teacher can reach many students over many years.
( ) students no longer need to study AI themselves.
( ) schools will not need any equipment.

? In the last paragraph, the writer suggests that…
( ) the project will certainly succeed.
(x) teachers will need more than training.
( ) only engineers really need to understand AI.
( ) one million dollars is too little money.

## IELTS Reading practice

> These questions follow the Academic IELTS Reading test. On a computer screen, the paragraphs of the story are labelled A, B, C… Aim to finish these questions in about 10 minutes, as in the real test.

**True / False / Not Given.** Do the following statements agree with the information in the text? Choose **TRUE** if the statement agrees with the information, **FALSE** if the statement contradicts the information, or **NOT GIVEN** if there is no information on this.

? Google.org announced more than one million US dollars for projects in Colombia.
(x) TRUE
( ) FALSE
( ) NOT GIVEN

? The teachers will be trained in the southern regions of Colombia.
( ) TRUE
(x) FALSE
( ) NOT GIVEN

? Most of the 1,600 teachers already teach computer science.
( ) TRUE
( ) FALSE
(x) NOT GIVEN

? Students aged 11 to 14 will use a Spanish-language version of the programme.
(x) TRUE
( ) FALSE
( ) NOT GIVEN

**Matching headings.** Choose the best heading for each paragraph.

? Paragraph D ("Why train teachers instead of students directly?…")
( ) The cost of equipment
( ) Help for small businesses
( ) A free programme
(x) The reasons for starting with teachers

? Paragraph E ("The money will also support other groups…")
( ) AI for engineers
( ) Lessons for 40,000 students
(x) Other people who will benefit
( ) A local charity

**Sentence completion.** Complete the sentences below. Choose **NO MORE THAN TWO WORDS AND/OR A NUMBER** from the text for each answer.

_ The teachers are expected to bring lessons about AI to around [[40,000|40000]] students.
_ Experience AI gives teachers ready-made [[lesson plans]], slides and videos.
_ Around [[15,000|15000]] small businesses will learn to use AI tools.

## Grammar spot: the passive in news writing

News writers often use the passive when the person who does the action is unknown, obvious or less important than the action itself.

- Experience AI **was created** by the Raspberry Pi Foundation and Google DeepMind.
- The teachers **are expected** to bring lessons about AI to around 40,000 students.
- Digital skills training **will be given** to 300 young people.

## Talk about it (IELTS Speaking Part 3)

- Should AI be taught as a separate subject, or as part of other subjects?
- Who should be responsible for teaching young people about AI: schools, parents or technology companies?
- Why might teachers in rural areas find it harder to teach about technology?
- Is it a good idea for technology companies to pay for education projects? Why or why not?

> Useful language: *I'd argue that…* · *On the other hand…* · *It depends on…* · *A good example of this is…*

## Write about it

**IELTS Writing Task 2 (40 minutes, at least 250 words).** Some people think technology companies should pay for training teachers to teach about artificial intelligence. Others believe this should be the responsibility of governments. Discuss both views and give your own opinion.

**B1 option (about 100 words).** Write an article for a school website: "How should young people learn about AI?"

**IELTS Writing Task 1 practice**

**Task 1 · about 20 minutes.** The table below shows how the money from one technology charity will be used in a country (practice data invented for this task, based on the groups in the article). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.

| Project | People reached | Share of funding (%) |
| Teacher training in AI | 1,600 teachers (40,000 students) | 55 |
| AI tools for small businesses | 15,000 businesses | 30 |
| Digital skills for rural youth | 300 young people | 15 |

> Level tip (B1–B2): aim for band 5.5–6.5. In Task 1, start with an overview: the biggest number or the biggest change. In Task 2, give your opinion in the introduction and support it with two clear reasons and examples.

> Submit your writing and a 2-minute speaking recording in your class dashboard. Your teacher will mark it and send feedback.

Source of facts: EdTech Innovation Hub, 2 December 2026. Text written by Aenglish.$lesson$,
  'B1–B2',
  true,
  '2026-12-03T12:00:00+07:00'
)
on conflict (slug) do nothing;

insert into public.posts (kind, title, slug, excerpt, body, published)
values (
  'blog',
  'Road to Band 9 – Week 1: why 7.5 is not enough',
  'road-to-band-9-week-1',
  'Draft: Vu writes about the starting point and a plan to practise Speaking and Writing with AI.',
  'Draft – write the post here before publishing.',
  false
)
on conflict (slug) do nothing;

-- =====================================================================
-- 8. Class leaderboard (same as supabase/migrations/001-class-leaderboard.sql)
-- =====================================================================
create or replace function public.class_leaderboard(cid uuid)
returns table (student_id uuid, display_name text, submitted int, avg_pct int)
language sql
stable
security definer
set search_path = public
as $$
  select
    m.student_id,
    -- Vietnamese names: the last two words are the given name (e.g. "Nguyễn Minh Anh" -> "Minh Anh")
    array_to_string((regexp_split_to_array(trim(p.full_name), '\s+'))[greatest(array_length(regexp_split_to_array(trim(p.full_name), '\s+'), 1) - 1, 1):], ' '),
    count(s.id)::int,
    round(avg(case when s.score is not null then s.score / a.max_score * 100 end))::int
  from public.class_members m
  join public.profiles p on p.id = m.student_id
  left join public.assignments a on a.class_id = m.class_id
  left join public.submissions s on s.assignment_id = a.id and s.student_id = m.student_id
  where m.class_id = cid
    and (public.is_member(cid) or public.owns_class(cid))
  group by m.student_id, p.full_name;
$$;

revoke all on function public.class_leaderboard(uuid) from public, anon;
grant execute on function public.class_leaderboard(uuid) to authenticated;

-- =========================================================
-- 9. Contact messages (same as migration 002)
-- =========================================================

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  topic text not null default 'general' check (topic in ('course', 'level', 'teach', 'general')),
  body text not null check (char_length(body) between 5 and 4000),
  handled boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.messages enable row level security;

drop policy if exists "messages: anyone can send" on public.messages;
create policy "messages: anyone can send" on public.messages
  for insert to anon, authenticated with check (handled = false);

drop policy if exists "messages: admin reads" on public.messages;
create policy "messages: admin reads" on public.messages
  for select to authenticated using (public.is_admin());

drop policy if exists "messages: admin updates" on public.messages;
create policy "messages: admin updates" on public.messages
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "messages: admin deletes" on public.messages;
create policy "messages: admin deletes" on public.messages
  for delete to authenticated using (public.is_admin());

grant insert on public.messages to anon, authenticated;
grant select, update, delete on public.messages to authenticated;

-- =====================================================================
-- 10. Pig Talk game + editable site text (same as migration 003)
-- =====================================================================
-- 1. Pig Talk pens
-- ---------------------------------------------------------------------
create table if not exists public.pig_pens (
  student_id uuid primary key references public.profiles (id) on delete cascade,
  pig_name text not null default 'Bun' check (char_length(pig_name) between 1 and 24),
  kg numeric(6, 1) not null default 3 check (kg >= 1),
  best_kg numeric(6, 1) not null default 3,
  talks int not null default 0,
  week_key date,
  week_gain numeric(6, 1) not null default 0,
  streak int not null default 0,
  last_day date,
  day_answers int not null default 0,
  last_answer text not null default '', -- fingerprint of the last answer (to spot repeats), not the answer
  show_on_board boolean not null default true,
  hidden boolean not null default false,
  updated_at timestamptz not null default now()
);

alter table public.pig_pens enable row level security;

drop policy if exists "pig pens: student reads own" on public.pig_pens;
create policy "pig pens: student reads own" on public.pig_pens
  for select to authenticated using (student_id = auth.uid() or public.is_admin());

drop policy if exists "pig pens: admin all" on public.pig_pens;
create policy "pig pens: admin all" on public.pig_pens
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

grant select on public.pig_pens to authenticated;
grant insert, update, delete on public.pig_pens to authenticated;

-- ---------------------------------------------------------------------
-- 2. Public leaderboard for the Hall of Fame
-- ---------------------------------------------------------------------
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
  where g.show_on_board and not g.hidden and g.talks > 0 and p.role = 'student'
  order by g.kg desc
  limit greatest(1, least(lim, 100));
$$;

revoke all on function public.pig_leaderboard(int) from public;
grant execute on function public.pig_leaderboard(int) to anon, authenticated;

-- ---------------------------------------------------------------------
-- 3. Editable site text
-- ---------------------------------------------------------------------
create table if not exists public.site_settings (
  key text primary key check (char_length(key) between 1 and 40),
  value jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

drop policy if exists "site settings: everyone reads" on public.site_settings;
create policy "site settings: everyone reads" on public.site_settings
  for select to anon, authenticated using (true);

drop policy if exists "site settings: admin writes" on public.site_settings;
create policy "site settings: admin writes" on public.site_settings
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

grant select on public.site_settings to anon, authenticated;
grant insert, update, delete on public.site_settings to authenticated;

-- =====================================================================
-- 10b. IELTS Writing practice (same as migration 005)
-- =====================================================================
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

-- 10c. IELTS Speaking, IELTS class tasks, teacher notes, progress summaries (same as migration 006)

-- 1) speaking_attempts: one row per Speaking practice a signed-in member sends for marking.
--    Only the website server (service role key) writes rows, after the marker has scored them.
create table if not exists public.speaking_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  mode text not null check (mode in ('part1', 'part23', 'mock')),
  set_id text not null check (char_length(set_id) between 1 and 80),
  answers jsonb not null default '[]'::jsonb,
  word_count int not null default 0,
  seconds int not null default 0,
  fc smallint check (fc between 0 and 9),
  lr smallint check (lr between 0 and 9),
  gra smallint check (gra between 0 and 9),
  pr smallint check (pr between 0 and 9),
  overall numeric(2, 1) check (overall between 0 and 9),
  feedback jsonb,
  engine text not null default 'ai' check (engine in ('ai', 'estimate')),
  model text,
  assignment_id uuid references public.assignments (id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists speaking_attempts_user_idx on public.speaking_attempts (user_id, created_at desc);
alter table public.speaking_attempts enable row level security;

drop policy if exists "speaking attempts: read own, taught or admin" on public.speaking_attempts;
create policy "speaking attempts: read own, taught or admin" on public.speaking_attempts
  for select to authenticated
  using (user_id = auth.uid() or public.is_admin() or public.teaches_student(user_id));
drop policy if exists "speaking attempts: owner deletes" on public.speaking_attempts;
create policy "speaking attempts: owner deletes" on public.speaking_attempts
  for delete to authenticated using (user_id = auth.uid() or public.is_admin());
drop policy if exists "speaking attempts: admin all" on public.speaking_attempts;
create policy "speaking attempts: admin all" on public.speaking_attempts
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select, delete on public.speaking_attempts to authenticated;

-- 2) Teachers can set an IELTS Writing question or Speaking set as a class task.
--    The student's marked answer is handed in automatically and linked from the submission.
alter table public.assignments add column if not exists ielts_kind text check (ielts_kind is null or ielts_kind in ('writing', 'speaking'));
alter table public.assignments add column if not exists ielts_item text check (ielts_item is null or char_length(ielts_item) between 1 and 80);
alter table public.submissions add column if not exists attempt_path text check (attempt_path is null or char_length(attempt_path) <= 120);
alter table public.writing_attempts add column if not exists assignment_id uuid references public.assignments (id) on delete set null;

-- 3) student_notes: advice, reminders and praise a teacher writes for a student.
--    Shown on the student's dashboard. Teachers write notes only for students in their classes.
create table if not exists public.student_notes (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles (id) on delete cascade,
  author_id uuid references public.profiles (id) on delete set null,
  author_name text not null default '' check (char_length(author_name) <= 120),
  kind text not null default 'advice' check (kind in ('advice', 'reminder', 'praise')),
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);
create index if not exists student_notes_student_idx on public.student_notes (student_id, created_at desc);
alter table public.student_notes enable row level security;

drop policy if exists "student notes: read own, taught or admin" on public.student_notes;
create policy "student notes: read own, taught or admin" on public.student_notes
  for select to authenticated
  using (student_id = auth.uid() or public.is_admin() or public.teaches_student(student_id));
drop policy if exists "student notes: teacher writes" on public.student_notes;
create policy "student notes: teacher writes" on public.student_notes
  for insert to authenticated
  with check (author_id = auth.uid() and (public.is_admin() or public.teaches_student(student_id)));
drop policy if exists "student notes: author or admin deletes" on public.student_notes;
create policy "student notes: author or admin deletes" on public.student_notes
  for delete to authenticated using (author_id = auth.uid() or public.is_admin());
grant select, insert, delete on public.student_notes to authenticated;

-- 4) progress_summaries: the short automatic summary (strengths, weaknesses, next steps)
--    on each student's dashboard. Written only by the website server after marking.
create table if not exists public.progress_summaries (
  student_id uuid primary key references public.profiles (id) on delete cascade,
  summary jsonb not null,
  engine text not null default 'ai' check (engine in ('ai', 'estimate')),
  based_on int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.progress_summaries enable row level security;
drop policy if exists "progress summaries: read own, taught or admin" on public.progress_summaries;
create policy "progress summaries: read own, taught or admin" on public.progress_summaries
  for select to authenticated
  using (student_id = auth.uid() or public.is_admin() or public.teaches_student(student_id));
grant select on public.progress_summaries to authenticated;

-- =====================================================================
-- 10d. Saved study progress (same as migration 008)
--      Lesson results, level checks and study days. Only the website server writes them.
-- =====================================================================
-- 1) lesson_results: one row per student per lesson. parts = best/last score per exercise.
create table if not exists public.lesson_results (
  student_id uuid not null references public.profiles (id) on delete cascade,
  slug text not null check (char_length(slug) between 1 and 200),
  title text not null default '' check (char_length(title) <= 300),
  level text,
  parts jsonb not null default '{}'::jsonb,
  score int not null default 0,
  total int not null default 0,
  done_parts int not null default 0,
  all_parts int not null default 0,
  first_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (student_id, slug)
);
create index if not exists lesson_results_recent_idx on public.lesson_results (student_id, updated_at desc);
alter table public.lesson_results enable row level security;
drop policy if exists "lesson results: read own, taught or admin" on public.lesson_results;
create policy "lesson results: read own, taught or admin" on public.lesson_results
  for select to authenticated
  using (student_id = (select auth.uid()) or public.is_admin() or public.teaches_student(student_id));
grant select on public.lesson_results to authenticated;

-- 2) level_checks: every finished level check of a signed-in member.
create table if not exists public.level_checks (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles (id) on delete cascade,
  level text not null check (level in ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  score int not null,
  total int not null,
  taken_at timestamptz not null default now()
);
create index if not exists level_checks_student_idx on public.level_checks (student_id, taken_at desc);
alter table public.level_checks enable row level security;
drop policy if exists "level checks: read own, taught or admin" on public.level_checks;
create policy "level checks: read own, taught or admin" on public.level_checks
  for select to authenticated
  using (student_id = (select auth.uid()) or public.is_admin() or public.teaches_student(student_id));
grant select on public.level_checks to authenticated;

-- 3) study_log: what a student did on which day (Vietnam time). Used for streaks and weekly goals.
--    One row per student, day, kind and item, so doing the same lesson twice in a day counts once.
create table if not exists public.study_log (
  student_id uuid not null references public.profiles (id) on delete cascade,
  day date not null,
  kind text not null check (kind in ('lesson', 'writing', 'speaking', 'pig', 'level')),
  ref text not null default '' check (char_length(ref) <= 200),
  at timestamptz not null default now(),
  primary key (student_id, day, kind, ref)
);
alter table public.study_log enable row level security;
drop policy if exists "study log: read own, taught or admin" on public.study_log;
create policy "study log: read own, taught or admin" on public.study_log
  for select to authenticated
  using (student_id = (select auth.uid()) or public.is_admin() or public.teaches_student(student_id));
grant select on public.study_log to authenticated;

-- =====================================================================
-- 11. Function grants (same as migration 004)
-- =====================================================================
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.join_class(text) from public, anon;
grant execute on function public.join_class(text) to authenticated;

-- =====================================================================
-- 12. Admin-added IELTS questions, lesson tasks, class emails (same as migration 009)
-- =====================================================================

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
  check (ielts_kind is null or ielts_kind in ('writing', 'speaking', 'lesson', 'reading', 'listening'));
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

-- =====================================================================
-- 13. Word bank, page views, weekly email, every answer kept (same as migration 010)
-- =====================================================================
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

-- =====================================================================
-- 14. Scheduled-post lock, feedback on practice, test accounts, parent reports, password reset (same as migration 011)
-- =====================================================================
-- =====================================================================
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

-- =====================================================================
-- 15. Teacher management (migration 012)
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

-- =====================================================================
-- 16. Small tools: trial requests, teacher comment bank, parent links (migration 013)
-- =====================================================================
-- 1) Free trial lesson requests: the contact form gets a 'trial' topic, a phone number and details.
-- 2) teacher_comments: each teacher's own saved feedback comments (their personal comment bank).
-- 3) parent_links: a private link a teacher makes so a parent can see a student's progress without signing in.
--    The page reads it with the service role; nobody can list links through the API.

-- 1) Trial lesson requests
alter table public.messages add column if not exists phone text;
alter table public.messages add column if not exists details jsonb;
alter table public.messages drop constraint if exists messages_phone_check;
alter table public.messages add constraint messages_phone_check check (phone is null or char_length(phone) <= 40);
alter table public.messages drop constraint if exists messages_topic_check;
alter table public.messages add constraint messages_topic_check check (topic in ('course', 'level', 'teach', 'general', 'trial'));

-- 2) Teachers' own comment bank
create table if not exists public.teacher_comments (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles (id) on delete cascade,
  body text not null check (char_length(body) between 2 and 600),
  created_at timestamptz not null default now(),
  unique (teacher_id, body)
);
alter table public.teacher_comments enable row level security;
drop policy if exists "teacher comments: own read" on public.teacher_comments;
create policy "teacher comments: own read" on public.teacher_comments
  for select to authenticated using (teacher_id = (select auth.uid()));
drop policy if exists "teacher comments: own add" on public.teacher_comments;
create policy "teacher comments: own add" on public.teacher_comments
  for insert to authenticated with check (teacher_id = (select auth.uid()) and public.is_teacher());
drop policy if exists "teacher comments: own delete" on public.teacher_comments;
create policy "teacher comments: own delete" on public.teacher_comments
  for delete to authenticated using (teacher_id = (select auth.uid()));
grant select, insert, delete on public.teacher_comments to authenticated;

-- 3) Parent links
create table if not exists public.parent_links (
  student_id uuid primary key references public.profiles (id) on delete cascade,
  token text not null unique check (token ~ '^[A-Za-z0-9_-]{24,64}$'),
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);
alter table public.parent_links enable row level security;
drop policy if exists "parent links: teacher or admin reads" on public.parent_links;
create policy "parent links: teacher or admin reads" on public.parent_links
  for select to authenticated using (public.is_admin() or public.teaches_student(student_id));
grant select on public.parent_links to authenticated;

-- ============================================================================
-- 17. Academic IELTS Reading and Listening practice tests (Vu, 2026-12-14).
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

-- ============================================================================
-- 18. Class schedule and attendance, fee records, and teachers' inline marks on IELTS Writing
--     (Vu, 2026-12-14). Safe to run more than once. Nothing here changes or deletes existing data.

-- Class sessions: one row per lesson on the timetable.
create table if not exists public.class_sessions (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes (id) on delete cascade,
  starts_at timestamptz not null,
  minutes smallint not null default 90 check (minutes between 15 and 300),
  topic text check (topic is null or char_length(topic) <= 200),
  place text check (place is null or char_length(place) <= 300),
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists class_sessions_class_idx on public.class_sessions (class_id, starts_at);
alter table public.class_sessions enable row level security;
drop policy if exists "class sessions: members and teachers read" on public.class_sessions;
create policy "class sessions: members and teachers read" on public.class_sessions
  for select to authenticated using (public.is_member(class_id) or public.teaches_class(class_id));
drop policy if exists "class sessions: teachers write" on public.class_sessions;
create policy "class sessions: teachers write" on public.class_sessions
  for all to authenticated using (public.teaches_class(class_id)) with check (public.teaches_class(class_id));
grant select, insert, update, delete on public.class_sessions to authenticated;

-- Attendance: one row per student per session.
create table if not exists public.attendance (
  session_id uuid not null references public.class_sessions (id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  status text not null check (status in ('present', 'late', 'absent', 'excused')),
  note text check (note is null or char_length(note) <= 300),
  marked_by uuid references public.profiles (id) on delete set null,
  marked_at timestamptz not null default now(),
  primary key (session_id, student_id)
);
create index if not exists attendance_student_idx on public.attendance (student_id);
alter table public.attendance enable row level security;
drop policy if exists "attendance: own, teachers or admin read" on public.attendance;
create policy "attendance: own, teachers or admin read" on public.attendance
  for select to authenticated using (
    student_id = (select auth.uid())
    or exists (select 1 from public.class_sessions s where s.id = session_id and public.teaches_class(s.class_id))
  );
drop policy if exists "attendance: teachers write" on public.attendance;
create policy "attendance: teachers write" on public.attendance
  for all to authenticated
  using (exists (select 1 from public.class_sessions s where s.id = session_id and public.teaches_class(s.class_id)))
  with check (exists (select 1 from public.class_sessions s where s.id = session_id and public.teaches_class(s.class_id)));
grant select, insert, update, delete on public.attendance to authenticated;

-- Fee records: a simple book of what each student owes and has paid. No payments happen on the site.
create table if not exists public.fee_records (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles (id) on delete cascade,
  class_id uuid references public.classes (id) on delete set null,
  period text not null check (char_length(period) between 1 and 40),
  amount integer not null check (amount between 0 and 1000000000),
  status text not null default 'due' check (status in ('due', 'paid', 'waived')),
  paid_on date,
  note text check (note is null or char_length(note) <= 300),
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists fee_records_student_idx on public.fee_records (student_id, created_at desc);
alter table public.fee_records enable row level security;
drop policy if exists "fee records: own or admin read" on public.fee_records;
create policy "fee records: own or admin read" on public.fee_records
  for select to authenticated using (student_id = (select auth.uid()) or public.is_admin());
drop policy if exists "fee records: admin writes" on public.fee_records;
create policy "fee records: admin writes" on public.fee_records
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select, insert, update, delete on public.fee_records to authenticated;

-- Teachers' inline marks on an IELTS Writing answer: [{start, end, quote, kind, note}].
-- Written by the server after checking the teacher teaches the student (like teacher_feedback).
alter table public.writing_attempts
  add column if not exists teacher_marks jsonb,
  add column if not exists teacher_marks_at timestamptz;
-- 016: marker calibration check (Vu, 15 Dec 2026).
-- The site marks a fixed set of Writing and Speaking answers (written at every band 1–9) with the
-- live AI examiner and stores intended vs given bands, so the admin can see how accurate the
-- marking is and every change to the examiner instructions can be re-checked.
-- Only the server (service role) writes; only the admin reads. Nothing here touches student data.
-- Safe to run more than once.

create table if not exists public.calibration_runs (
  id uuid primary key default gen_random_uuid(),
  version text not null unique check (char_length(version) between 1 and 60),
  status text not null default 'running' check (status in ('running', 'done', 'failed')),
  model text,
  summary jsonb,
  started_at timestamptz not null default now(),
  finished_at timestamptz
);
alter table public.calibration_runs enable row level security;
drop policy if exists "calibration runs: admin reads" on public.calibration_runs;
create policy "calibration runs: admin reads" on public.calibration_runs
  for select to authenticated using (public.is_admin());
grant select on public.calibration_runs to authenticated;

create table if not exists public.calibration_results (
  id uuid primary key default gen_random_uuid(),
  run_id uuid not null references public.calibration_runs (id) on delete cascade,
  kind text not null check (kind in ('writing', 'speaking')),
  sample_id text not null check (char_length(sample_id) between 1 and 60),
  intended jsonb not null,
  given jsonb,
  intended_overall numeric(2, 1) not null,
  given_overall numeric(2, 1),
  model text,
  error text check (error is null or char_length(error) <= 500),
  feedback jsonb,
  created_at timestamptz not null default now(),
  unique (run_id, sample_id)
);
create index if not exists calibration_results_run_idx on public.calibration_results (run_id);
alter table public.calibration_results enable row level security;
drop policy if exists "calibration results: admin reads" on public.calibration_results;
create policy "calibration results: admin reads" on public.calibration_results
  for select to authenticated using (public.is_admin());
grant select on public.calibration_results to authenticated;

-- 19. Fee tracking (Vu, 2026-12-15): a fee plan per class, per-student discounts, bills with due dates,
--     payments (part payments allowed), reminder dates, and teacher access to their own classes' fees.
--     Safe to run more than once. Only adds columns, tables and policies; existing fee records are not changed.
--     Nothing here takes or sends money: it is a record book.

-- Fee plan on each class: amount per cycle and the day of the month a bill is due.
alter table public.classes
  add column if not exists fee_amount integer check (fee_amount is null or fee_amount between 0 and 1000000000),
  add column if not exists fee_cycle text check (fee_cycle is null or fee_cycle in ('month', 'term', 'course')),
  add column if not exists fee_due_day smallint check (fee_due_day is null or fee_due_day between 1 and 28);

-- Bills: due date, the discount already taken off "amount", and when staff last sent a reminder.
alter table public.fee_records
  add column if not exists due_date date,
  add column if not exists discount integer not null default 0 check (discount between 0 and 1000000000),
  add column if not exists reminded_at timestamptz;
create index if not exists fee_records_class_idx on public.fee_records (class_id, due_date);

-- Per-student discount in a class (e.g. siblings): a percentage or a fixed amount off each bill.
create table if not exists public.fee_discounts (
  class_id uuid not null references public.classes (id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  kind text not null check (kind in ('percent', 'amount')),
  value integer not null check (value >= 0 and value <= 1000000000),
  reason text check (reason is null or char_length(reason) <= 200),
  updated_by uuid references public.profiles (id) on delete set null,
  updated_at timestamptz not null default now(),
  primary key (class_id, student_id),
  check (kind <> 'percent' or value <= 100)
);
alter table public.fee_discounts enable row level security;

-- Payments: one row each time money is received for a bill. Several rows = part payments.
create table if not exists public.fee_payments (
  id uuid primary key default gen_random_uuid(),
  fee_id uuid not null references public.fee_records (id) on delete cascade,
  amount integer not null check (amount between 1 and 1000000000),
  paid_on date not null,
  method text not null default 'cash' check (method in ('cash', 'bank', 'other')),
  note text check (note is null or char_length(note) <= 300),
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists fee_payments_fee_idx on public.fee_payments (fee_id);
alter table public.fee_payments enable row level security;

-- Who manages a bill: the admin, or a main / full teacher of the bill's class (owns_class).
create or replace function public.manages_fee(fid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select public.is_admin() or exists (
    select 1 from public.fee_records f where f.id = fid and f.class_id is not null and public.owns_class(f.class_id)
  );
$$;

create or replace function public.can_see_fee(fid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select public.manages_fee(fid) or exists (select 1 from public.fee_records f where f.id = fid and f.student_id = auth.uid());
$$;

-- Fee records: teachers who manage a class can read, add and update its bills (only for students in that class).
-- Deleting stays admin-only (policy "fee records: admin writes" from update 015 still applies).
drop policy if exists "fee records: class managers read" on public.fee_records;
create policy "fee records: class managers read" on public.fee_records
  for select to authenticated using (class_id is not null and public.owns_class(class_id));
drop policy if exists "fee records: class managers add" on public.fee_records;
create policy "fee records: class managers add" on public.fee_records
  for insert to authenticated with check (
    class_id is not null and public.owns_class(class_id)
    and exists (select 1 from public.class_members m where m.class_id = fee_records.class_id and m.student_id = fee_records.student_id)
  );
drop policy if exists "fee records: class managers update" on public.fee_records;
create policy "fee records: class managers update" on public.fee_records
  for update to authenticated
  using (class_id is not null and public.owns_class(class_id))
  with check (
    class_id is not null and public.owns_class(class_id)
    and exists (select 1 from public.class_members m where m.class_id = fee_records.class_id and m.student_id = fee_records.student_id)
  );

-- Discounts: class managers read and write; the student can read their own.
drop policy if exists "fee discounts: read" on public.fee_discounts;
create policy "fee discounts: read" on public.fee_discounts
  for select to authenticated using (student_id = (select auth.uid()) or public.owns_class(class_id));
drop policy if exists "fee discounts: managers write" on public.fee_discounts;
create policy "fee discounts: managers write" on public.fee_discounts
  for all to authenticated using (public.owns_class(class_id))
  with check (
    public.owns_class(class_id)
    and exists (select 1 from public.class_members m where m.class_id = fee_discounts.class_id and m.student_id = fee_discounts.student_id)
  );
grant select, insert, update, delete on public.fee_discounts to authenticated;

-- Payments: whoever can see the bill can read them; managers add them; only the admin removes one typed by mistake.
drop policy if exists "fee payments: read" on public.fee_payments;
create policy "fee payments: read" on public.fee_payments
  for select to authenticated using (public.can_see_fee(fee_id));
drop policy if exists "fee payments: managers add" on public.fee_payments;
create policy "fee payments: managers add" on public.fee_payments
  for insert to authenticated with check (public.manages_fee(fee_id));
drop policy if exists "fee payments: admin removes" on public.fee_payments;
create policy "fee payments: admin removes" on public.fee_payments
  for delete to authenticated using (public.is_admin());
grant select, insert, delete on public.fee_payments to authenticated;

-- ============================================================
-- 018: security hardening before go-live (15 Dec 2026). Safe to run more than once.
-- Nothing is deleted from any table. Three rules get stricter and four helper functions lose
-- visitor access; every page keeps working as before.

-- 1. Contact and free-trial forms: visitors no longer write to `messages` straight through the
--    public API (that skipped the site's checks and limits). The site's server saves the forms
--    after checking them (src/app/contact/actions.ts, src/app/trial/actions.ts).
drop policy if exists "messages: anyone can send" on public.messages;

-- 2. Teachers can add only student accounts to their classes (before: any account id).
create schema if not exists private;
create or replace function private.is_student(uid uuid)
returns boolean language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.profiles where id = uid and role = 'student'); $$;
revoke all on function private.is_student(uuid) from public;
grant usage on schema private to authenticated;
grant execute on function private.is_student(uuid) to authenticated;
alter policy "members owner all" on public.class_members
  using (public.owns_class(class_id))
  with check (public.owns_class(class_id) and private.is_student(student_id));

-- 3. A student can't move a hand-in to a task of a class they are not in.
alter policy "submissions student edits until graded" on public.submissions
  using ((student_id = auth.uid()) and (graded_at is null))
  with check (
    (student_id = auth.uid()) and (score is null) and (feedback is null) and (graded_at is null)
    and exists (select 1 from public.assignments a where a.id = submissions.assignment_id and public.is_member(a.class_id))
  );

-- 4. Helper functions that visitors (not signed in) never need. Trigger functions still run as triggers.
revoke execute on function public.guard_can_create_classes() from public, anon, authenticated;
revoke execute on function public.guard_is_test() from public, anon, authenticated;
revoke execute on function public.can_see_fee(uuid) from public, anon;
revoke execute on function public.manages_fee(uuid) from public, anon;

-- password_reset_log has RLS on and no policies on purpose: only the server (service role) uses it.

-- 019: daily database backups (15 Dec 2026). Safe to run more than once. Adds one table and four
-- functions; changes nothing that exists. Only the site's server (service role) can call the functions.

-- One row per backup: when, how big, how many rows per table, and the result of the restore check.
create table if not exists public.backup_runs (
  id uuid primary key default gen_random_uuid(),
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  status text not null default 'running' check (status in ('running', 'done', 'failed')),
  trigger text not null default 'daily',
  file_name text,
  size_bytes bigint,
  counts jsonb,
  restore_check jsonb,
  error text
);
alter table public.backup_runs enable row level security;
drop policy if exists "backup runs: admin reads" on public.backup_runs;
create policy "backup runs: admin reads" on public.backup_runs
  for select to authenticated using (public.is_admin());
revoke all on public.backup_runs from anon;
grant select on public.backup_runs to authenticated;

-- Every table in public, parents before children (so a restore can insert in this order), with its primary key.
create or replace function public.backup_table_names()
returns table (name text, pk text[])
language sql stable security definer set search_path = ''
as $$
  with recursive t as (
    select c.oid, c.relname from pg_class c join pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'public' and c.relkind = 'r'
  ),
  deps as (
    select distinct con.conrelid as child, con.confrelid as parent
    from pg_constraint con join t a on a.oid = con.conrelid join t b on b.oid = con.confrelid
    where con.contype = 'f' and con.conrelid <> con.confrelid
  ),
  lvl (oid, depth) as (
    select oid, 0 from t
    union all
    select d.child, l.depth + 1 from deps d join lvl l on l.oid = d.parent where l.depth < 40
  )
  select t.relname::text,
    (select array_agg(a.attname::text order by k.ord)
       from pg_constraint pc cross join lateral unnest(pc.conkey) with ordinality as k(attnum, ord)
       join pg_attribute a on a.attrelid = pc.conrelid and a.attnum = k.attnum
      where pc.conrelid = t.oid and pc.contype = 'p')
  from t join (select oid, max(depth) as d from lvl group by oid) m on m.oid = t.oid
  order by m.d, t.relname;
$$;

-- Sign-in accounts (with password hashes, so people keep their passwords after a restore). One-time
-- tokens are left out.
create or replace function public.backup_auth_users()
returns setof jsonb
language sql stable security definer set search_path = ''
as $$
  select to_jsonb(u) - 'confirmation_token' - 'recovery_token' - 'email_change_token_new'
    - 'email_change_token_current' - 'reauthentication_token' - 'phone_change_token'
  from auth.users u order by u.created_at;
$$;

-- Restore check: load a backup's rows into copies of the tables in a scratch schema (backup_check),
-- never into the real tables, to prove the file restores. Then drop the scratch schema.
create or replace function public.backup_restore_check_table(t text, rows jsonb)
returns integer
language plpgsql security definer set search_path = ''
as $$
declare n integer;
begin
  if not exists (select 1 from pg_tables where schemaname = 'public' and tablename = t) then
    raise exception 'unknown table %', t;
  end if;
  create schema if not exists backup_check;
  execute format('create table if not exists backup_check.%I (like public.%I including all)', t, t);
  execute format('insert into backup_check.%I select * from jsonb_populate_recordset(null::public.%I, $1)', t, t) using rows;
  get diagnostics n = row_count;
  return n;
end;
$$;

create or replace function public.backup_restore_check_done()
returns void
language sql security definer set search_path = ''
as $$ drop schema if exists backup_check cascade; $$;

revoke all on function public.backup_table_names() from public, anon, authenticated;
revoke all on function public.backup_auth_users() from public, anon, authenticated;
revoke all on function public.backup_restore_check_table(text, jsonb) from public, anon, authenticated;
revoke all on function public.backup_restore_check_done() from public, anon, authenticated;
grant execute on function public.backup_table_names() to service_role;
grant execute on function public.backup_auth_users() to service_role;
grant execute on function public.backup_restore_check_table(text, jsonb) to service_role;
grant execute on function public.backup_restore_check_done() to service_role;

-- 20. Aenglish Points, early-bird prices and teacher pay (Vu, 2026-12-17). Additive only: new columns, two new tables,
--     functions. Nothing existing is changed or deleted.
--
--   Points are worked out from work the server already saved (study days, lessons, Writing, Speaking, tests, homework),
--   so nobody can type points in. Teachers can add a bonus (max 100 at a time) and students spend points on a fee bill:
--   every 100 points = 1% off, at most 20% off one bill. Both go in points_ledger.

-- Class fee plan: early-bird offer and the teacher's share of the fees received.
alter table public.classes
  add column if not exists fee_early_until date,
  add column if not exists fee_early_percent smallint check (fee_early_percent is null or fee_early_percent between 0 and 100),
  add column if not exists teacher_share smallint check (teacher_share is null or teacher_share between 0 and 100);

-- What a bill's discount is made of (discount = early + points + the student's own discount).
alter table public.fee_records
  add column if not exists list_price integer check (list_price is null or list_price between 0 and 1000000000),
  add column if not exists early_discount integer not null default 0 check (early_discount between 0 and 1000000000),
  add column if not exists points_discount integer not null default 0 check (points_discount between 0 and 1000000000);

-- Students can leave the points board (they still keep and use their points).
alter table public.profiles add column if not exists points_board boolean not null default true;

create table if not exists public.points_ledger (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles (id) on delete cascade,
  points integer not null check (points between -2000 and 100 and points <> 0),
  kind text not null check (kind in ('award', 'redeem')),
  reason text not null default '' check (char_length(reason) <= 200),
  fee_id uuid references public.fee_records (id) on delete set null,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  check ((kind = 'award' and points > 0) or (kind = 'redeem' and points < 0))
);
create index if not exists points_ledger_student_idx on public.points_ledger (student_id, created_at);
create unique index if not exists points_ledger_one_redeem_per_bill on public.points_ledger (fee_id) where kind = 'redeem';
alter table public.points_ledger enable row level security;

-- teaches_student(sid) (migration 012) = the admin, or a teacher of any class the student is in.
drop policy if exists "points ledger: read" on public.points_ledger;
create policy "points ledger: read" on public.points_ledger
  for select to authenticated using (student_id = (select auth.uid()) or public.teaches_student(student_id));
drop policy if exists "points ledger: teachers award" on public.points_ledger;
create policy "points ledger: teachers award" on public.points_ledger
  for insert to authenticated with check (kind = 'award' and points between 1 and 100 and created_by = (select auth.uid()) and public.teaches_student(student_id));
drop policy if exists "points ledger: admin removes" on public.points_ledger;
create policy "points ledger: admin removes" on public.points_ledger
  for delete to authenticated using (public.is_admin());
grant select, insert, delete on public.points_ledger to authenticated;

-- Teacher pay: what the school paid each teacher for a month.
create table if not exists public.teacher_payouts (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles (id) on delete cascade,
  month text not null check (month ~ '^\d{4}-\d{2}$'),
  amount integer not null check (amount between 1 and 1000000000),
  paid_on date not null,
  method text not null default 'bank' check (method in ('cash', 'bank', 'other')),
  note text check (note is null or char_length(note) <= 300),
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists teacher_payouts_teacher_idx on public.teacher_payouts (teacher_id, month);
alter table public.teacher_payouts enable row level security;
drop policy if exists "teacher payouts: read" on public.teacher_payouts;
create policy "teacher payouts: read" on public.teacher_payouts
  for select to authenticated using (teacher_id = (select auth.uid()) or public.is_admin());
drop policy if exists "teacher payouts: admin writes" on public.teacher_payouts;
create policy "teacher payouts: admin writes" on public.teacher_payouts
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select, insert, update, delete on public.teacher_payouts to authenticated;

-- Points earned by one student, rule by rule. since = only work on or after that day (Vietnam time); null = all time.
create or replace function private.points_rows(sid uuid, since date default null)
returns table (rule text, times int, points int)
language sql stable security definer set search_path = public as $$
  with
  vn as (select coalesce(since, date '2000-01-01') as d0),
  days as (select distinct day from public.study_log, vn where student_id = sid and day >= vn.d0),
  weeks as (
    select date_trunc('week', day)::date w
    from public.study_log, vn where student_id = sid and day >= vn.d0
    group by 1
    having count(distinct day) filter (where kind = 'lesson') >= 2
       and count(*) filter (where kind = 'writing') >= 1
       and count(*) filter (where kind = 'speaking') >= 1
  ),
  lessons as (
    select count(*) filter (where all_parts > 0 and done_parts >= all_parts) done,
           count(*) filter (where all_parts > 0 and done_parts >= all_parts and total > 0 and score * 10 >= total * 8) good
    from public.lesson_results, vn where student_id = sid and (updated_at at time zone 'Asia/Ho_Chi_Minh')::date >= vn.d0
  ),
  w as (
    select (created_at at time zone 'Asia/Ho_Chi_Minh')::date d, count(*) n,
           count(*) filter (where engine = 'ai' and overall >= 6.5 and overall < 7.5) b65,
           count(*) filter (where engine = 'ai' and overall >= 7.5) b75
    from public.writing_attempts, vn where user_id = sid and (created_at at time zone 'Asia/Ho_Chi_Minh')::date >= vn.d0 group by 1
  ),
  s as (
    select (created_at at time zone 'Asia/Ho_Chi_Minh')::date d, count(*) n,
           count(*) filter (where engine = 'ai' and overall >= 6.5 and overall < 7.5) b65,
           count(*) filter (where engine = 'ai' and overall >= 7.5) b75
    from public.speaking_attempts, vn where user_id = sid and (created_at at time zone 'Asia/Ho_Chi_Minh')::date >= vn.d0 group by 1
  ),
  t as (
    select skill, test_id, max(band) best
    from public.test_attempts, vn where user_id = sid and (created_at at time zone 'Asia/Ho_Chi_Minh')::date >= vn.d0 group by 1, 2
  ),
  hw as (
    select count(*) n, count(*) filter (where a.due_at is not null and sb.submitted_at <= a.due_at) on_time
    from public.submissions sb join public.assignments a on a.id = sb.assignment_id, vn
    where sb.student_id = sid and (sb.submitted_at at time zone 'Asia/Ho_Chi_Minh')::date >= vn.d0
  ),
  aw as (
    select count(*) n, coalesce(sum(points), 0) p
    from public.points_ledger, vn where student_id = sid and kind = 'award' and (created_at at time zone 'Asia/Ho_Chi_Minh')::date >= vn.d0
  )
  select 'study_day', (select count(*)::int from days), (select count(*)::int * 5 from days)
  union all select 'weekly_goal', (select count(*)::int from weeks), (select count(*)::int * 20 from weeks)
  union all select 'lesson', (select done::int from lessons), (select done::int * 10 + good::int * 5 from lessons)
  -- Writing and Speaking: at most 3 pieces a day count, so practice can't be farmed.
  union all select 'writing', (select coalesce(sum(least(n, 3)), 0)::int from w), (select coalesce(sum(least(n, 3) * 15 + least(b65, 3) * 10 + least(b75, 3) * 20), 0)::int from w)
  union all select 'speaking', (select coalesce(sum(least(n, 3)), 0)::int from s), (select coalesce(sum(least(n, 3) * 15 + least(b65, 3) * 10 + least(b75, 3) * 20), 0)::int from s)
  union all select 'test', (select count(*)::int from t), (select coalesce(sum(25 + case when best >= 7.5 then 20 when best >= 6.5 then 10 else 0 end), 0)::int from t)
  union all select 'homework', (select n::int from hw), (select n::int * 15 + on_time::int * 10 from hw)
  union all select 'award', (select n::int from aw), (select p::int from aw);
$$;
revoke all on function private.points_rows(uuid, date) from public, anon, authenticated;

-- A student's points: earned (rule by rule), spent and what is left. Students see their own; teachers see their students'.
create or replace function public.student_points(sid uuid default null)
returns table (rule text, times int, points int)
language plpgsql stable security definer set search_path = public as $$
declare
  who uuid := coalesce(sid, auth.uid());
begin
  if who is null or not (who = auth.uid() or public.teaches_student(who)) then
    return;
  end if;
  return query
    select r.rule, r.times, r.points from private.points_rows(who, null) r
    union all
    select 'spent', count(*)::int, coalesce(sum(l.points), 0)::int from public.points_ledger l where l.student_id = who and l.kind = 'redeem';
end;
$$;
revoke all on function public.student_points(uuid) from public, anon;
grant execute on function public.student_points(uuid) to authenticated;

-- The points board: active students, given name only, those who left the board are not shown. since = this month etc.
create or replace function public.points_board(since date default null, lim int default 20)
returns table (student_id uuid, display_name text, points int)
language sql stable security definer set search_path = public as $$
  select b.id, b.display_name, b.pts from (
    select p.id, p.created_at,
           array_to_string((regexp_split_to_array(trim(p.full_name), '\s+'))[greatest(array_length(regexp_split_to_array(trim(p.full_name), '\s+'), 1) - 1, 1):], ' ') display_name,
           (select coalesce(sum(r.points), 0)::int from private.points_rows(p.id, since) r) pts
    from public.profiles p
    where p.role = 'student' and p.status = 'active' and p.points_board and not p.is_test and trim(p.full_name) <> ''
  ) b
  where b.pts > 0
  order by b.pts desc, b.created_at
  limit greatest(1, least(lim, 100));
$$;
revoke all on function public.points_board(date, int) from public, anon;
grant execute on function public.points_board(date, int) to authenticated;

-- A student leaves or rejoins the points board.
create or replace function public.set_points_board(show boolean)
returns void language sql security definer set search_path = public as $$
  update public.profiles set points_board = show where id = auth.uid();
$$;
revoke all on function public.set_points_board(boolean) from public, anon;
grant execute on function public.set_points_board(boolean) to authenticated;

-- A student spends points on one of their own unpaid bills: 100 points = 1% off the price, at most 20%, once per bill.
create or replace function public.redeem_points(fid uuid)
returns table (percent int, points_used int, off_amount int, new_amount int)
language plpgsql security definer set search_path = public as $$
declare
  b public.fee_records%rowtype;
  bal int;
  pct int;
  base int;
  off int;
begin
  select * into b from public.fee_records where id = fid for update;
  if not found or b.student_id is distinct from auth.uid() then raise exception 'This bill was not found.'; end if;
  if b.status <> 'due' then raise exception 'This bill is already settled.'; end if;
  if exists (select 1 from public.fee_payments p where p.fee_id = fid) then raise exception 'Points can only be used before any payment is made.'; end if;
  if exists (select 1 from public.points_ledger l where l.fee_id = fid and l.kind = 'redeem') then raise exception 'Points have already been used on this bill.'; end if;
  select coalesce(sum(r.points), 0) into bal from private.points_rows(b.student_id, null) r where r.rule <> 'award';
  bal := bal + coalesce((select sum(l.points) from public.points_ledger l where l.student_id = b.student_id), 0);
  pct := least(20, floor(bal / 100.0)::int);
  if pct < 1 then raise exception 'You need at least 100 points to get 1%% off.'; end if;
  base := coalesce(b.list_price, b.amount + b.discount);
  off := least(b.amount, round(base * pct / 100.0)::int);
  if off < 1 then raise exception 'There is nothing left to take off this bill.'; end if;
  update public.fee_records set amount = amount - off, discount = discount + off, points_discount = points_discount + off where id = fid;
  insert into public.points_ledger (student_id, points, kind, reason, fee_id, created_by)
    values (b.student_id, -(pct * 100), 'redeem', pct || '% off ' || b.period, fid, auth.uid());
  return query select pct, pct * 100, off, b.amount - off;
end;
$$;
revoke all on function public.redeem_points(uuid) from public, anon;
grant execute on function public.redeem_points(uuid) to authenticated;

-- Only the admin may set or change a class's teacher share (it decides teacher pay). The service role passes.
create or replace function private.guard_teacher_share()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if coalesce(auth.role(), '') = 'authenticated' and not public.is_admin()
     and ((tg_op = 'INSERT' and new.teacher_share is not null)
          or (tg_op = 'UPDATE' and new.teacher_share is distinct from old.teacher_share)) then
    raise exception 'Only the admin sets teacher pay.';
  end if;
  return new;
end;
$$;
revoke all on function private.guard_teacher_share() from public, anon, authenticated;
drop trigger if exists classes_guard_teacher_share on public.classes;
create trigger classes_guard_teacher_share before insert or update on public.classes
  for each row execute function private.guard_teacher_share();

-- 21. Round 1 of the site review (Vu, 17 Dec 2026). Additive only: no table, row or file is removed.
--   a) Each class teaches one course. Course units open for a student only when one of their classes has that course.
--      Only the admin sets a class's course (it decides what students may open and what they pay).
--   b) Course registrations (contact messages with topic 'course') get a status and a record of the placement.
--   c) Speaking recordings are kept in a private bucket for the student and their teachers; the site removes them
--      after 6 months.

-- a) Course per class -----------------------------------------------------------------------------------------
alter table public.classes add column if not exists course text;
alter table public.classes drop constraint if exists classes_course_check;
alter table public.classes add constraint classes_course_check
  check (course is null or course in ('A1','A2','B1','B2','C1','C2','I5','I7','I8','G9'));

-- Classes that already set course homework get that course (course-a1-01 -> A1).
update public.classes c set course = x.lv
from (
  select distinct on (a.class_id) a.class_id, upper(split_part(a.ielts_item, '-', 2)) as lv
  from public.assignments a
  where a.ielts_item like 'course-%'
  order by a.class_id, a.created_at desc
) x
where x.class_id = c.id and c.course is null
  and x.lv in ('A1','A2','B1','B2','C1','C2','I5','I7','I8');

create or replace function private.guard_class_course()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if coalesce(auth.role(), '') = 'authenticated' and not public.is_admin()
     and ((tg_op = 'INSERT' and new.course is not null)
          or (tg_op = 'UPDATE' and new.course is distinct from old.course)) then
    raise exception 'Only the admin sets which course a class teaches.';
  end if;
  return new;
end;
$$;
revoke all on function private.guard_class_course() from public, anon, authenticated;
drop trigger if exists classes_guard_course on public.classes;
create trigger classes_guard_course before insert or update on public.classes
  for each row execute function private.guard_class_course();

-- Which courses the signed-in student may open (from their classes).
create or replace function public.my_courses()
returns setof text language sql stable security definer set search_path = public as $$
  select distinct c.course from public.class_members m join public.classes c on c.id = m.class_id
  where m.student_id = auth.uid() and c.course is not null;
$$;
revoke all on function public.my_courses() from public, anon;
grant execute on function public.my_courses() to authenticated;

-- b) Course registrations ---------------------------------------------------------------------------------------
alter table public.messages
  add column if not exists status text not null default 'new',
  add column if not exists placed_class uuid references public.classes(id) on delete set null,
  add column if not exists placed_student uuid references public.profiles(id) on delete set null,
  add column if not exists fee_id uuid references public.fee_records(id) on delete set null,
  add column if not exists placed_at timestamptz,
  add column if not exists placed_by uuid references public.profiles(id) on delete set null;
alter table public.messages drop constraint if exists messages_status_check;
alter table public.messages add constraint messages_status_check check (status in ('new', 'contacted', 'placed', 'declined'));

-- If the public insert policy exists (it was removed by update 018; the form now saves on the server), it may
-- only send a new, unplaced message.
do $$ begin
  if exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'messages' and policyname = 'messages: anyone can send') then
    alter policy "messages: anyone can send" on public.messages
      with check (handled = false and status = 'new' and placed_class is null and placed_student is null
                  and fee_id is null and placed_at is null and placed_by is null);
  end if;
end $$;

-- Student accounts that match a registration's email (sign-in email or contact email). Admin only.
create or replace function public.registration_matches(mid uuid)
returns table (id uuid, full_name text, username text, status text, email text)
language sql stable security definer set search_path = public, auth as $$
  select p.id, p.full_name, p.username, p.status, coalesce(u.email, p.contact_email)::text
  from public.messages m
  join public.profiles p on p.role = 'student'
  left join auth.users u on u.id = p.id
  where public.is_admin() and m.id = mid
    and (lower(u.email) = lower(m.email) or lower(p.contact_email) = lower(m.email))
  limit 5;
$$;
revoke all on function public.registration_matches(uuid) from public, anon;
grant execute on function public.registration_matches(uuid) to authenticated;

-- c) Speaking recordings: speaking/<student_id>/<attempt_id>/<n>.<ext> ------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('speaking', 'speaking', false, 10485760, array['audio/webm', 'audio/ogg', 'audio/mp4', 'audio/mpeg', 'audio/wav'])
on conflict (id) do nothing;

drop policy if exists "speaking files student own" on storage.objects;
create policy "speaking files student own" on storage.objects for all to authenticated
  using (bucket_id = 'speaking' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'speaking' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "speaking files teacher reads" on storage.objects;
create policy "speaking files teacher reads" on storage.objects for select to authenticated
  using (bucket_id = 'speaking' and public.teaches_student(((storage.foldername(name))[1])::uuid));

-- 22) Two level checks (Vu, 17 Dec 2026): General English A1–C2 and Academic IELTS. Additive only.
--     Each finished check keeps its full result (skills, assessment, the course and class it recommends), so the
--     student's dashboard, their teacher and cô An (Admin) all show the same result. Reading rights are unchanged:
--     the student, their teachers and admins (policy "level checks: read own, taught or admin"). Only the site
--     server writes rows.
alter table public.level_checks add column if not exists kind text not null default 'general';
alter table public.level_checks drop constraint if exists level_checks_kind_check;
alter table public.level_checks add constraint level_checks_kind_check check (kind in ('general', 'ielts'));
alter table public.level_checks add column if not exists band numeric(2,1) check (band is null or (band >= 0 and band <= 9));
alter table public.level_checks add column if not exists skills jsonb not null default '{}'::jsonb;
alter table public.level_checks add column if not exists course text check (course is null or char_length(course) <= 40);
alter table public.level_checks add column if not exists class_id uuid references public.classes (id) on delete set null;
alter table public.level_checks add column if not exists details jsonb not null default '{}'::jsonb;
create index if not exists level_checks_kind_idx on public.level_checks (student_id, kind, taken_at desc);

-- 23. Points cap from the admin's price settings (Vu, 17 Dec 2026).
-- cô An sets "most off with Aenglish points" in Admin > Prices and offers (site_settings key 'pricing',
-- field pointsMax). redeem_points() used a fixed 20%; it now reads that setting (20 when unset or invalid).
-- Additive and safe to rerun: one new read-only function, one function replaced with the same signature.

create or replace function public.points_cap()
returns int
language sql stable security definer set search_path = public as $$
  select coalesce(
    (select case when (s.value ->> 'pointsMax') ~ '^[0-9]{1,2}$' then least(50, (s.value ->> 'pointsMax')::int) end
       from public.site_settings s where s.key = 'pricing'),
    20);
$$;
revoke all on function public.points_cap() from public;
grant execute on function public.points_cap() to anon, authenticated;

-- A student spends points on one of their own unpaid bills: 100 points = 1% off the price, at most points_cap(), once per bill.
create or replace function public.redeem_points(fid uuid)
returns table (percent int, points_used int, off_amount int, new_amount int)
language plpgsql security definer set search_path = public as $$
declare
  b public.fee_records%rowtype;
  bal int;
  cap int := public.points_cap();
  pct int;
  base int;
  off int;
begin
  select * into b from public.fee_records where id = fid for update;
  if not found or b.student_id is distinct from auth.uid() then raise exception 'This bill was not found.'; end if;
  if b.status <> 'due' then raise exception 'This bill is already settled.'; end if;
  if exists (select 1 from public.fee_payments p where p.fee_id = fid) then raise exception 'Points can only be used before any payment is made.'; end if;
  if exists (select 1 from public.points_ledger l where l.fee_id = fid and l.kind = 'redeem') then raise exception 'Points have already been used on this bill.'; end if;
  if cap < 1 then raise exception 'Points discounts are paused at the moment.'; end if;
  select coalesce(sum(r.points), 0) into bal from private.points_rows(b.student_id, null) r where r.rule <> 'award';
  bal := bal + coalesce((select sum(l.points) from public.points_ledger l where l.student_id = b.student_id), 0);
  pct := least(cap, floor(bal / 100.0)::int);
  if pct < 1 then raise exception 'You need at least 100 points to get 1%% off.'; end if;
  base := coalesce(b.list_price, b.amount + b.discount);
  off := least(b.amount, round(base * pct / 100.0)::int);
  if off < 1 then raise exception 'There is nothing left to take off this bill.'; end if;
  update public.fee_records set amount = amount - off, discount = discount + off, points_discount = points_discount + off where id = fid;
  insert into public.points_ledger (student_id, points, kind, reason, fee_id, created_by)
    values (b.student_id, -(pct * 100), 'redeem', pct || '% off ' || b.period, fid, auth.uid());
  return query select pct, pct * 100, off, b.amount - off;
end;
$$;
revoke all on function public.redeem_points(uuid) from public, anon;
grant execute on function public.redeem_points(uuid) to authenticated;

-- ============================================================================
-- 24. Round 3 (Vu, 17 Dec 2026): automatic email notices and the teacher's own band per criterion.
-- Additive only: two new columns on email_prefs, one new table, three new columns on each attempts table.
-- Safe to run more than once.

-- a) Students and parents can each turn the automatic notices off (on by default).
alter table public.email_prefs
  add column if not exists notices boolean not null default true,
  add column if not exists parent_notices boolean not null default true;

-- b) One row per automatic notice, so the same notice is never sent twice.
--    Written only by the server (service role); the admin reads it in Admin > Email notices.
create table if not exists public.notify_log (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('homework_late', 'fee_soon', 'fee_late', 'report_new')),
  ref text not null check (char_length(ref) between 1 and 120),
  student_id uuid not null references public.profiles (id) on delete cascade,
  recipient text not null check (recipient in ('student', 'parent')),
  status text not null default 'sent' check (status in ('sent', 'skipped', 'failed')),
  note text check (note is null or char_length(note) <= 300),
  created_at timestamptz not null default now(),
  unique (kind, ref, student_id, recipient)
);
create index if not exists notify_log_created_idx on public.notify_log (created_at desc);
alter table public.notify_log enable row level security;
drop policy if exists "notify log: admin reads" on public.notify_log;
create policy "notify log: admin reads" on public.notify_log
  for select to authenticated using (public.is_admin());
grant select on public.notify_log to authenticated;

-- c) The teacher's own band for each criterion of an IELTS Writing or Speaking answer, e.g.
--    {"ta": 6, "cc": 7, "lr": 6, "gra": 6, "overall": 6.0}. The AI mark stays as it was, so both can be
--    shown and compared. Written by the server after checking the teacher teaches the student.
alter table public.writing_attempts
  add column if not exists teacher_scores jsonb,
  add column if not exists teacher_scores_by uuid references public.profiles (id) on delete set null,
  add column if not exists teacher_scores_at timestamptz;
alter table public.speaking_attempts
  add column if not exists teacher_scores jsonb,
  add column if not exists teacher_scores_by uuid references public.profiles (id) on delete set null,
  add column if not exists teacher_scores_at timestamptz;

-- ==============================================================================================================
-- 25. Teacher CVs (optional, sent with a teacher application).
-- A PRIVATE storage bucket: teacher-cvs/<user_id>/cv.<pdf|doc|docx>, at most 5 MB, PDF or Word only.
-- No storage policies on purpose: browsers can never list, read or write it. Only the server
-- (service role) saves a CV after checking the file, and only the admin can open one through
-- /admin/people/<id>/cv. Safe to run again. Changes no existing data.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('teacher-cvs', 'teacher-cvs', false, 5242880, array[
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
])
on conflict (id) do update
  set public = false,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- ==============================================================================================================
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
-- 27. Parent details for paid classes (Vu, 17 Dec 2026).
-- A student in a paid class gives a date of birth; under 18 they must also give a parent's
-- name, email (profiles.parent_email, already used by parent reports and notices) and mobile.
-- Same privacy as the rest of profiles: only the student, their class teachers and the admin can read it.
-- Additive only: no data is changed or deleted. Safe to run twice.

alter table public.profiles add column if not exists birth_date date;
alter table public.profiles drop constraint if exists profiles_birth_date_check;
alter table public.profiles add constraint profiles_birth_date_check
  check (birth_date is null or (birth_date >= date '1920-01-01' and birth_date <= current_date));

alter table public.profiles add column if not exists parent_name text;
alter table public.profiles drop constraint if exists profiles_parent_name_check;
alter table public.profiles add constraint profiles_parent_name_check
  check (parent_name is null or char_length(btrim(parent_name)) between 2 and 120);

-- Stored as a Vietnamese mobile number, 10 digits starting 03, 05, 07, 08 or 09.
alter table public.profiles add column if not exists parent_phone text;
alter table public.profiles drop constraint if exists profiles_parent_phone_check;
alter table public.profiles add constraint profiles_parent_phone_check
  check (parent_phone is null or parent_phone ~ '^0(3|5|7|8|9)[0-9]{8}$');

alter table public.profiles add column if not exists parent_details_at timestamptz;

-- 29. A teacher's course choice for a new class, waiting for the admin to confirm ('NONE' = Other class).
alter table public.classes add column if not exists course_request text;
alter table public.classes drop constraint if exists classes_course_request_check;
alter table public.classes add constraint classes_course_request_check
  check (course_request is null or course_request in ('A1','A2','B1','B2','C1','C2','I5','I7','I8','G9','NONE'));

-- 28. Study tips: tags for skill, question type and course (migration 028).
alter table public.posts add column if not exists tags text[] not null default '{}';
create index if not exists posts_tags_idx on public.posts using gin (tags);

-- 31. Class teaching team: pay share per teacher, assistants' pay totals, timetable for lead teachers only (migration 031).
alter table public.class_teachers
  add column if not exists share_pct smallint not null default 0 check (share_pct between 0 and 100);

-- The added teachers' shares in one class can't add up to more than 100%.
create or replace function private.guard_class_share()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (select coalesce(sum(share_pct), 0) from public.class_teachers where class_id = new.class_id) > 100 then
    raise exception 'The teachers'' shares in this class add up to more than 100%%.';
  end if;
  return new;
end $$;
drop trigger if exists class_teachers_share_guard on public.class_teachers;
create constraint trigger class_teachers_share_guard after insert or update of share_pct on public.class_teachers
  deferrable initially deferred for each row execute function private.guard_class_share();

-- 2. Money received per class and month, for teachers who earn a share there but can't read the bills
--    (teaching assistants). Totals only: no student names or bills.
create or replace function public.my_class_receipts()
returns table (class_id uuid, month text, received bigint)
language sql stable security definer set search_path = public as $$
  with mine as (
    select c.id from public.classes c where c.teacher_id = (select auth.uid())
    union
    select t.class_id from public.class_teachers t where t.teacher_id = (select auth.uid())
  ), r as (
    select f.class_id, to_char(p.paid_on, 'YYYY-MM') as month, p.amount::bigint as amount
    from public.fee_payments p join public.fee_records f on f.id = p.fee_id
    where f.class_id in (select id from mine)
    union all
    select f.class_id, to_char(f.paid_on, 'YYYY-MM'), f.amount::bigint
    from public.fee_records f
    where f.class_id in (select id from mine) and f.status = 'paid' and f.paid_on is not null
      and not exists (select 1 from public.fee_payments p where p.fee_id = f.id)
  )
  select class_id, month, sum(amount)::bigint from r group by class_id, month;
$$;
revoke all on function public.my_class_receipts() from public, anon;
grant execute on function public.my_class_receipts() to authenticated;

-- 3. Only lead teachers (and the admin) change the timetable and the class's online room;
--    teaching assistants still read them and take attendance.
drop policy if exists "class sessions: teachers write" on public.class_sessions;
create policy "class sessions: teachers write" on public.class_sessions
  for all to authenticated using (public.owns_class(class_id)) with check (public.owns_class(class_id));
drop policy if exists "class rooms: teachers write" on public.class_rooms;
create policy "class rooms: teachers write" on public.class_rooms
  for all to authenticated using (public.owns_class(class_id)) with check (public.owns_class(class_id));


-- 032 Assessment forms filled in on the site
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

-- ==============================================================================================================
-- 034 Admin Growth sections: Research & Scholarship, and the tasks and files shared with Marketing
-- ==============================================================================================================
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


-- 35. Admin > Marketing (Vu, 18 Dec 2026). Builds on update 034 (shared admin_tasks for Marketing and Research).
--     Additive only. Only admins can read or write.
--
--  admin_tasks.repeat  Marketing has tasks that come back every day, week or month (answer enquiries, post a
--                      video, enter the week's numbers). A repeating task counts as done for the current day,
--                      week or month when done_at falls in it (Vietnam time); nothing needs resetting.
--  marketing_numbers   What cô An enters once a week for each channel: money spent, posts made, followers,
--                      new enquiries. Everything else on the Marketing dashboard (level checks, trials,
--                      registrations, new paying students, fees, new teachers) is read live from existing tables.

alter table public.admin_tasks add column if not exists repeat text not null default 'none';
alter table public.admin_tasks drop constraint if exists admin_tasks_repeat_check;
alter table public.admin_tasks add constraint admin_tasks_repeat_check check (repeat in ('none', 'daily', 'weekly', 'monthly'));

create table if not exists public.marketing_numbers (
  id uuid primary key default gen_random_uuid(),
  week_start date not null,
  channel text not null check (channel in ('tiktok', 'facebook', 'fb_group', 'youtube', 'zalo', 'google', 'referral', 'school', 'other')),
  spend integer not null default 0 check (spend between 0 and 1000000000),
  posts integer not null default 0 check (posts between 0 and 10000),
  followers integer check (followers is null or followers between 0 and 100000000),
  leads integer not null default 0 check (leads between 0 and 100000),
  note text check (note is null or char_length(note) <= 300),
  created_by uuid references public.profiles (id) on delete set null,
  updated_at timestamptz not null default now(),
  unique (week_start, channel)
);
create index if not exists marketing_numbers_week_idx on public.marketing_numbers (week_start desc);
alter table public.marketing_numbers enable row level security;
drop policy if exists "marketing numbers: admin all" on public.marketing_numbers;
create policy "marketing numbers: admin all" on public.marketing_numbers
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select, insert, update, delete on public.marketing_numbers to authenticated;

-- ===== Speed (migration 036): foreign key indexes and once-per-query policy checks =====
-- 1. Foreign key indexes
create index if not exists assessment_entries_session_id_idx on public.assessment_entries (session_id);
create index if not exists assessment_entries_teacher_id_idx on public.assessment_entries (teacher_id);
create index if not exists assignments_class_id_idx on public.assignments (class_id);
create index if not exists attendance_marked_by_idx on public.attendance (marked_by);
create index if not exists class_emails_student_id_idx on public.class_emails (student_id);
create index if not exists class_emails_submission_id_idx on public.class_emails (submission_id);
create index if not exists class_members_student_id_idx on public.class_members (student_id);
create index if not exists class_rooms_updated_by_idx on public.class_rooms (updated_by);
create index if not exists class_sessions_created_by_idx on public.class_sessions (created_by);
create index if not exists class_teachers_added_by_idx on public.class_teachers (added_by);
create index if not exists classes_teacher_id_idx on public.classes (teacher_id);
create index if not exists fee_discounts_student_id_idx on public.fee_discounts (student_id);
create index if not exists fee_discounts_updated_by_idx on public.fee_discounts (updated_by);
create index if not exists fee_payments_created_by_idx on public.fee_payments (created_by);
create index if not exists fee_records_created_by_idx on public.fee_records (created_by);
create index if not exists ielts_items_created_by_idx on public.ielts_items (created_by);
create index if not exists lesson_notes_author_id_idx on public.lesson_notes (author_id);
create index if not exists level_checks_class_id_idx on public.level_checks (class_id);
create index if not exists materials_class_id_idx on public.materials (class_id);
create index if not exists messages_fee_id_idx on public.messages (fee_id);
create index if not exists messages_placed_by_idx on public.messages (placed_by);
create index if not exists messages_placed_class_idx on public.messages (placed_class);
create index if not exists messages_placed_student_idx on public.messages (placed_student);
create index if not exists notify_log_student_id_idx on public.notify_log (student_id);
create index if not exists parent_links_created_by_idx on public.parent_links (created_by);
create index if not exists parent_reports_author_id_idx on public.parent_reports (author_id);
create index if not exists points_ledger_created_by_idx on public.points_ledger (created_by);
create index if not exists posts_author_id_idx on public.posts (author_id);
create index if not exists session_files_class_id_idx on public.session_files (class_id);
create index if not exists session_files_uploaded_by_idx on public.session_files (uploaded_by);
create index if not exists speaking_attempts_assignment_id_idx on public.speaking_attempts (assignment_id);
create index if not exists speaking_attempts_teacher_feedback_by_idx on public.speaking_attempts (teacher_feedback_by);
create index if not exists speaking_attempts_teacher_scores_by_idx on public.speaking_attempts (teacher_scores_by);
create index if not exists story_emails_sent_by_idx on public.story_emails (sent_by);
create index if not exists student_notes_author_id_idx on public.student_notes (author_id);
create index if not exists submissions_student_id_idx on public.submissions (student_id);
create index if not exists teacher_payouts_created_by_idx on public.teacher_payouts (created_by);
create index if not exists writing_attempts_assignment_id_idx on public.writing_attempts (assignment_id);
create index if not exists writing_attempts_teacher_feedback_by_idx on public.writing_attempts (teacher_feedback_by);
create index if not exists writing_attempts_teacher_scores_by_idx on public.writing_attempts (teacher_scores_by);

-- 2. Same policies, evaluated once per query
alter policy "class emails: sender, teacher or admin reads" on public.class_emails
  using (((sender_id = (select auth.uid())) OR (select public.is_admin()) OR ((assignment_id IS NOT NULL) AND teaches_assignment(assignment_id))));
alter policy "members own rows" on public.class_members
  using ((student_id = (select auth.uid())));
alter policy "classes owner changes" on public.classes
  using (((select public.is_admin()) OR ((select public.is_teacher()) AND (teacher_id = (select auth.uid())))))
  with check (((select public.is_admin()) OR ((select public.is_teacher()) AND (teacher_id = (select auth.uid())))));
alter policy "classes owner deletes" on public.classes
  using (((select public.is_admin()) OR ((select public.is_teacher()) AND (teacher_id = (select auth.uid())))));
alter policy "classes teacher creates" on public.classes
  with check (((select public.is_admin()) OR ((select public.is_teacher()) AND (teacher_id = (select auth.uid())) AND (EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = (select auth.uid())) AND profiles.can_create_classes))))));
alter policy "pig pens: student reads own" on public.pig_pens
  using (((student_id = (select auth.uid())) OR (select public.is_admin())));
alter policy "posts public read" on public.posts
  using (((published AND ((published_at IS NULL) OR (published_at <= now()))) OR (author_id = (select auth.uid())) OR (select public.is_admin())));
alter policy "posts teacher deletes own drafts" on public.posts
  using (((select public.is_teacher()) AND (author_id = (select auth.uid())) AND (published = false)));
alter policy "posts teacher drafts" on public.posts
  with check (((select public.is_teacher()) AND (author_id = (select auth.uid())) AND (published = false)));
alter policy "posts teacher edits own drafts" on public.posts
  using (((select public.is_teacher()) AND (author_id = (select auth.uid())) AND (published = false)))
  with check (((author_id = (select auth.uid())) AND (published = false)));
alter policy "profiles read" on public.profiles
  using (((id = (select auth.uid())) OR (select public.is_admin()) OR teaches_student(id)));
alter policy "profiles self edit" on public.profiles
  using ((id = (select auth.uid())))
  with check (((id = (select auth.uid())) AND (role = (select public.my_role())) AND (status = (select public.my_status()))));
alter policy "progress summaries: read own, taught or admin" on public.progress_summaries
  using (((student_id = (select auth.uid())) OR (select public.is_admin()) OR teaches_student(student_id)));
alter policy "speaking attempts: owner deletes" on public.speaking_attempts
  using (((user_id = (select auth.uid())) OR (select public.is_admin())));
alter policy "speaking attempts: read own, taught or admin" on public.speaking_attempts
  using (((user_id = (select auth.uid())) OR (select public.is_admin()) OR teaches_student(user_id)));
alter policy "student notes: author or admin deletes" on public.student_notes
  using (((author_id = (select auth.uid())) OR (select public.is_admin())));
alter policy "student notes: read own, taught or admin" on public.student_notes
  using (((student_id = (select auth.uid())) OR (select public.is_admin()) OR teaches_student(student_id)));
alter policy "student notes: teacher writes" on public.student_notes
  with check (((author_id = (select auth.uid())) AND ((select public.is_admin()) OR teaches_student(student_id))));
alter policy "submissions student edits until graded" on public.submissions
  using (((student_id = (select auth.uid())) AND (graded_at IS NULL)))
  with check (((student_id = (select auth.uid())) AND (score IS NULL) AND (feedback IS NULL) AND (graded_at IS NULL) AND (EXISTS ( SELECT 1
   FROM assignments a
  WHERE ((a.id = submissions.assignment_id) AND is_member(a.class_id))))));
alter policy "submissions student inserts own" on public.submissions
  with check (((student_id = (select auth.uid())) AND (score IS NULL) AND (feedback IS NULL) AND (graded_at IS NULL) AND (EXISTS ( SELECT 1
   FROM assignments a
  WHERE ((a.id = submissions.assignment_id) AND is_member(a.class_id))))));
alter policy "submissions student reads own" on public.submissions
  using ((student_id = (select auth.uid())));
alter policy "test attempts: owner deletes" on public.test_attempts
  using (((user_id = (select auth.uid())) OR (select public.is_admin())));
alter policy "test attempts: read own, taught or admin" on public.test_attempts
  using (((user_id = (select auth.uid())) OR (select public.is_admin()) OR teaches_student(user_id)));
alter policy "writing attempts: owner deletes" on public.writing_attempts
  using (((user_id = (select auth.uid())) OR (select public.is_admin())));
alter policy "writing attempts: read own, taught or admin" on public.writing_attempts
  using (((user_id = (select auth.uid())) OR (select public.is_admin()) OR teaches_student(user_id)));

-- ------------------------------------------------------------------
-- One row-security policy per table and action (migration 038, 24 Dec 2026).
-- Replaces the overlapping policies created above with the same rules joined by OR.
-- ------------------------------------------------------------------
drop policy if exists "assessment entries: class teachers" on public.assessment_entries;
drop policy if exists "assessment entries: own" on public.assessment_entries;
drop policy if exists "assignments member reads" on public.assignments;
drop policy if exists "assignments owner all" on public.assignments;
drop policy if exists "assignments teacher reads" on public.assignments;
drop policy if exists "attendance: own, teachers or admin read" on public.attendance;
drop policy if exists "attendance: teachers write" on public.attendance;
drop policy if exists "members own rows" on public.class_members;
drop policy if exists "members owner all" on public.class_members;
drop policy if exists "members teacher reads" on public.class_members;
drop policy if exists "class rooms: teachers read" on public.class_rooms;
drop policy if exists "class rooms: teachers write" on public.class_rooms;
drop policy if exists "class sessions: members and teachers read" on public.class_sessions;
drop policy if exists "class sessions: teachers write" on public.class_sessions;
drop policy if exists "class teachers: admin all" on public.class_teachers;
drop policy if exists "class teachers: teachers read" on public.class_teachers;
drop policy if exists "classes member reads" on public.classes;
drop policy if exists "classes owner changes" on public.classes;
drop policy if exists "classes owner deletes" on public.classes;
drop policy if exists "classes teacher creates" on public.classes;
drop policy if exists "classes teacher reads" on public.classes;
drop policy if exists "fee discounts: managers write" on public.fee_discounts;
drop policy if exists "fee discounts: read" on public.fee_discounts;
drop policy if exists "fee records: admin writes" on public.fee_records;
drop policy if exists "fee records: class managers add" on public.fee_records;
drop policy if exists "fee records: class managers read" on public.fee_records;
drop policy if exists "fee records: class managers update" on public.fee_records;
drop policy if exists "fee records: own or admin read" on public.fee_records;
drop policy if exists "ielts items: admin all" on public.ielts_items;
drop policy if exists "ielts items: everyone reads published" on public.ielts_items;
drop policy if exists "lesson notes: class reads shared teacher notes" on public.lesson_notes;
drop policy if exists "lesson notes: own" on public.lesson_notes;
drop policy if exists "materials member reads" on public.materials;
drop policy if exists "materials owner all" on public.materials;
drop policy if exists "materials teacher reads" on public.materials;
drop policy if exists "pig pens: admin all" on public.pig_pens;
drop policy if exists "pig pens: student reads own" on public.pig_pens;
drop policy if exists "posts admin all" on public.posts;
drop policy if exists "posts public read" on public.posts;
drop policy if exists "posts teacher deletes own drafts" on public.posts;
drop policy if exists "posts teacher drafts" on public.posts;
drop policy if exists "posts teacher edits own drafts" on public.posts;
drop policy if exists "profiles admin all" on public.profiles;
drop policy if exists "profiles read" on public.profiles;
drop policy if exists "profiles self edit" on public.profiles;
drop policy if exists "profiles teacher edits own students" on public.profiles;
drop policy if exists "site settings: admin writes" on public.site_settings;
drop policy if exists "site settings: everyone reads" on public.site_settings;
drop policy if exists "speaking attempts: admin all" on public.speaking_attempts;
drop policy if exists "speaking attempts: owner deletes" on public.speaking_attempts;
drop policy if exists "speaking attempts: read own, taught or admin" on public.speaking_attempts;
drop policy if exists "submissions student edits until graded" on public.submissions;
drop policy if exists "submissions student inserts own" on public.submissions;
drop policy if exists "submissions student reads own" on public.submissions;
drop policy if exists "submissions teacher all" on public.submissions;
drop policy if exists "teacher payouts: admin writes" on public.teacher_payouts;
drop policy if exists "teacher payouts: read" on public.teacher_payouts;
drop policy if exists "writing attempts: admin all" on public.writing_attempts;
drop policy if exists "writing attempts: owner deletes" on public.writing_attempts;
drop policy if exists "writing attempts: read own, taught or admin" on public.writing_attempts;

-- assessment entries: class teachers + assessment entries: own
drop policy if exists "assessment_entries select" on public.assessment_entries;
create policy "assessment_entries select" on public.assessment_entries for SELECT to authenticated
  using ((teaches_class(class_id))
    OR (((student_id = ( SELECT auth.uid() AS uid)) AND shared)));

-- assessment entries: class teachers
drop policy if exists "assessment_entries insert" on public.assessment_entries;
create policy "assessment_entries insert" on public.assessment_entries for INSERT to authenticated
  with check (((teaches_class(class_id) AND (EXISTS ( SELECT 1
   FROM class_members m
  WHERE ((m.class_id = assessment_entries.class_id) AND (m.student_id = assessment_entries.student_id)))))));

-- assessment entries: class teachers
drop policy if exists "assessment_entries update" on public.assessment_entries;
create policy "assessment_entries update" on public.assessment_entries for UPDATE to authenticated
  using ((teaches_class(class_id)))
  with check (((teaches_class(class_id) AND (EXISTS ( SELECT 1
   FROM class_members m
  WHERE ((m.class_id = assessment_entries.class_id) AND (m.student_id = assessment_entries.student_id)))))));

-- assessment entries: class teachers
drop policy if exists "assessment_entries delete" on public.assessment_entries;
create policy "assessment_entries delete" on public.assessment_entries for DELETE to authenticated
  using ((teaches_class(class_id)));

-- assignments member reads + assignments owner all + assignments teacher reads
drop policy if exists "assignments select" on public.assignments;
create policy "assignments select" on public.assignments for SELECT to public
  using ((is_member(class_id))
    OR (owns_class(class_id))
    OR (teaches_class(class_id)));

-- assignments owner all
drop policy if exists "assignments insert" on public.assignments;
create policy "assignments insert" on public.assignments for INSERT to public
  with check ((owns_class(class_id)));

-- assignments owner all
drop policy if exists "assignments update" on public.assignments;
create policy "assignments update" on public.assignments for UPDATE to public
  using ((owns_class(class_id)))
  with check ((owns_class(class_id)));

-- assignments owner all
drop policy if exists "assignments delete" on public.assignments;
create policy "assignments delete" on public.assignments for DELETE to public
  using ((owns_class(class_id)));

-- attendance: own, teachers or admin read + attendance: teachers write
drop policy if exists "attendance select" on public.attendance;
create policy "attendance select" on public.attendance for SELECT to authenticated
  using ((((student_id = ( SELECT auth.uid() AS uid)) OR (EXISTS ( SELECT 1
   FROM class_sessions s
  WHERE ((s.id = attendance.session_id) AND teaches_class(s.class_id))))))
    OR ((EXISTS ( SELECT 1
   FROM class_sessions s
  WHERE ((s.id = attendance.session_id) AND teaches_class(s.class_id))))));

-- attendance: teachers write
drop policy if exists "attendance insert" on public.attendance;
create policy "attendance insert" on public.attendance for INSERT to authenticated
  with check (((EXISTS ( SELECT 1
   FROM class_sessions s
  WHERE ((s.id = attendance.session_id) AND teaches_class(s.class_id))))));

-- attendance: teachers write
drop policy if exists "attendance update" on public.attendance;
create policy "attendance update" on public.attendance for UPDATE to authenticated
  using (((EXISTS ( SELECT 1
   FROM class_sessions s
  WHERE ((s.id = attendance.session_id) AND teaches_class(s.class_id))))))
  with check (((EXISTS ( SELECT 1
   FROM class_sessions s
  WHERE ((s.id = attendance.session_id) AND teaches_class(s.class_id))))));

-- attendance: teachers write
drop policy if exists "attendance delete" on public.attendance;
create policy "attendance delete" on public.attendance for DELETE to authenticated
  using (((EXISTS ( SELECT 1
   FROM class_sessions s
  WHERE ((s.id = attendance.session_id) AND teaches_class(s.class_id))))));

-- members own rows + members owner all + members teacher reads
drop policy if exists "class_members select" on public.class_members;
create policy "class_members select" on public.class_members for SELECT to public
  using (((student_id = ( SELECT auth.uid() AS uid)))
    OR (owns_class(class_id))
    OR (teaches_class(class_id)));

-- members owner all
drop policy if exists "class_members insert" on public.class_members;
create policy "class_members insert" on public.class_members for INSERT to public
  with check (((owns_class(class_id) AND private.is_student(student_id))));

-- members owner all
drop policy if exists "class_members update" on public.class_members;
create policy "class_members update" on public.class_members for UPDATE to public
  using ((owns_class(class_id)))
  with check (((owns_class(class_id) AND private.is_student(student_id))));

-- members owner all
drop policy if exists "class_members delete" on public.class_members;
create policy "class_members delete" on public.class_members for DELETE to public
  using ((owns_class(class_id)));

-- class rooms: teachers read + class rooms: teachers write
drop policy if exists "class_rooms select" on public.class_rooms;
create policy "class_rooms select" on public.class_rooms for SELECT to authenticated
  using ((teaches_class(class_id))
    OR (owns_class(class_id)));

-- class rooms: teachers write
drop policy if exists "class_rooms insert" on public.class_rooms;
create policy "class_rooms insert" on public.class_rooms for INSERT to authenticated
  with check ((owns_class(class_id)));

-- class rooms: teachers write
drop policy if exists "class_rooms update" on public.class_rooms;
create policy "class_rooms update" on public.class_rooms for UPDATE to authenticated
  using ((owns_class(class_id)))
  with check ((owns_class(class_id)));

-- class rooms: teachers write
drop policy if exists "class_rooms delete" on public.class_rooms;
create policy "class_rooms delete" on public.class_rooms for DELETE to authenticated
  using ((owns_class(class_id)));

-- class sessions: members and teachers read + class sessions: teachers write
drop policy if exists "class_sessions select" on public.class_sessions;
create policy "class_sessions select" on public.class_sessions for SELECT to authenticated
  using (((is_member(class_id) OR teaches_class(class_id)))
    OR (owns_class(class_id)));

-- class sessions: teachers write
drop policy if exists "class_sessions insert" on public.class_sessions;
create policy "class_sessions insert" on public.class_sessions for INSERT to authenticated
  with check ((owns_class(class_id)));

-- class sessions: teachers write
drop policy if exists "class_sessions update" on public.class_sessions;
create policy "class_sessions update" on public.class_sessions for UPDATE to authenticated
  using ((owns_class(class_id)))
  with check ((owns_class(class_id)));

-- class sessions: teachers write
drop policy if exists "class_sessions delete" on public.class_sessions;
create policy "class_sessions delete" on public.class_sessions for DELETE to authenticated
  using ((owns_class(class_id)));

-- class teachers: admin all + class teachers: teachers read
drop policy if exists "class_teachers select" on public.class_teachers;
create policy "class_teachers select" on public.class_teachers for SELECT to public
  using ((is_admin())
    OR (teaches_class(class_id)));

-- class teachers: admin all
drop policy if exists "class_teachers insert" on public.class_teachers;
create policy "class_teachers insert" on public.class_teachers for INSERT to public
  with check ((is_admin()));

-- class teachers: admin all
drop policy if exists "class_teachers update" on public.class_teachers;
create policy "class_teachers update" on public.class_teachers for UPDATE to public
  using ((is_admin()))
  with check ((is_admin()));

-- class teachers: admin all
drop policy if exists "class_teachers delete" on public.class_teachers;
create policy "class_teachers delete" on public.class_teachers for DELETE to public
  using ((is_admin()));

-- classes member reads + classes teacher reads
drop policy if exists "classes select" on public.classes;
create policy "classes select" on public.classes for SELECT to public
  using ((is_member(id))
    OR (teaches_class(id)));

-- classes teacher creates
drop policy if exists "classes insert" on public.classes;
create policy "classes insert" on public.classes for INSERT to public
  with check (((( SELECT is_admin() AS is_admin) OR (( SELECT is_teacher() AS is_teacher) AND (teacher_id = ( SELECT auth.uid() AS uid)) AND (EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = ( SELECT auth.uid() AS uid)) AND profiles.can_create_classes)))))));

-- classes owner changes
drop policy if exists "classes update" on public.classes;
create policy "classes update" on public.classes for UPDATE to public
  using (((( SELECT is_admin() AS is_admin) OR (( SELECT is_teacher() AS is_teacher) AND (teacher_id = ( SELECT auth.uid() AS uid))))))
  with check (((( SELECT is_admin() AS is_admin) OR (( SELECT is_teacher() AS is_teacher) AND (teacher_id = ( SELECT auth.uid() AS uid))))));

-- classes owner deletes
drop policy if exists "classes delete" on public.classes;
create policy "classes delete" on public.classes for DELETE to public
  using (((( SELECT is_admin() AS is_admin) OR (( SELECT is_teacher() AS is_teacher) AND (teacher_id = ( SELECT auth.uid() AS uid))))));

-- fee discounts: managers write + fee discounts: read
drop policy if exists "fee_discounts select" on public.fee_discounts;
create policy "fee_discounts select" on public.fee_discounts for SELECT to authenticated
  using ((owns_class(class_id))
    OR (((student_id = ( SELECT auth.uid() AS uid)) OR owns_class(class_id))));

-- fee discounts: managers write
drop policy if exists "fee_discounts insert" on public.fee_discounts;
create policy "fee_discounts insert" on public.fee_discounts for INSERT to authenticated
  with check (((owns_class(class_id) AND (EXISTS ( SELECT 1
   FROM class_members m
  WHERE ((m.class_id = fee_discounts.class_id) AND (m.student_id = fee_discounts.student_id)))))));

-- fee discounts: managers write
drop policy if exists "fee_discounts update" on public.fee_discounts;
create policy "fee_discounts update" on public.fee_discounts for UPDATE to authenticated
  using ((owns_class(class_id)))
  with check (((owns_class(class_id) AND (EXISTS ( SELECT 1
   FROM class_members m
  WHERE ((m.class_id = fee_discounts.class_id) AND (m.student_id = fee_discounts.student_id)))))));

-- fee discounts: managers write
drop policy if exists "fee_discounts delete" on public.fee_discounts;
create policy "fee_discounts delete" on public.fee_discounts for DELETE to authenticated
  using ((owns_class(class_id)));

-- fee records: admin writes + fee records: class managers read + fee records: own or admin read
drop policy if exists "fee_records select" on public.fee_records;
create policy "fee_records select" on public.fee_records for SELECT to authenticated
  using ((is_admin())
    OR (((class_id IS NOT NULL) AND owns_class(class_id)))
    OR (((student_id = ( SELECT auth.uid() AS uid)) OR is_admin())));

-- fee records: admin writes + fee records: class managers add
drop policy if exists "fee_records insert" on public.fee_records;
create policy "fee_records insert" on public.fee_records for INSERT to authenticated
  with check ((is_admin())
    OR (((class_id IS NOT NULL) AND owns_class(class_id) AND (EXISTS ( SELECT 1
   FROM class_members m
  WHERE ((m.class_id = fee_records.class_id) AND (m.student_id = fee_records.student_id)))))));

-- fee records: admin writes + fee records: class managers update
drop policy if exists "fee_records update" on public.fee_records;
create policy "fee_records update" on public.fee_records for UPDATE to authenticated
  using ((is_admin())
    OR (((class_id IS NOT NULL) AND owns_class(class_id))))
  with check ((is_admin())
    OR (((class_id IS NOT NULL) AND owns_class(class_id) AND (EXISTS ( SELECT 1
   FROM class_members m
  WHERE ((m.class_id = fee_records.class_id) AND (m.student_id = fee_records.student_id)))))));

-- fee records: admin writes
drop policy if exists "fee_records delete" on public.fee_records;
create policy "fee_records delete" on public.fee_records for DELETE to authenticated
  using ((is_admin()));

-- ielts items: everyone reads published (the admin's read is already inside it)
drop policy if exists "ielts_items select" on public.ielts_items;
create policy "ielts_items select" on public.ielts_items for SELECT to anon, authenticated
  using (((published OR is_admin())));

-- ielts items: admin all
drop policy if exists "ielts_items insert" on public.ielts_items;
create policy "ielts_items insert" on public.ielts_items for INSERT to authenticated
  with check ((is_admin()));

-- ielts items: admin all
drop policy if exists "ielts_items update" on public.ielts_items;
create policy "ielts_items update" on public.ielts_items for UPDATE to authenticated
  using ((is_admin()))
  with check ((is_admin()));

-- ielts items: admin all
drop policy if exists "ielts_items delete" on public.ielts_items;
create policy "ielts_items delete" on public.ielts_items for DELETE to authenticated
  using ((is_admin()));

-- lesson notes: class reads shared teacher notes + lesson notes: own
drop policy if exists "lesson_notes select" on public.lesson_notes;
create policy "lesson_notes select" on public.lesson_notes for SELECT to authenticated
  using ((((shared AND is_member(class_id) AND (EXISTS ( SELECT 1
   FROM profiles p
  WHERE ((p.id = lesson_notes.author_id) AND (p.role = ANY (ARRAY['teacher'::text, 'admin'::text])))))) OR (teaches_class(class_id) AND (EXISTS ( SELECT 1
   FROM profiles p
  WHERE ((p.id = lesson_notes.author_id) AND (p.role = ANY (ARRAY['teacher'::text, 'admin'::text]))))))))
    OR ((author_id = ( SELECT auth.uid() AS uid))));

-- lesson notes: own
drop policy if exists "lesson_notes insert" on public.lesson_notes;
create policy "lesson_notes insert" on public.lesson_notes for INSERT to authenticated
  with check ((((author_id = ( SELECT auth.uid() AS uid)) AND (EXISTS ( SELECT 1
   FROM class_sessions s
  WHERE ((s.id = lesson_notes.session_id) AND (s.class_id = lesson_notes.class_id)))) AND (teaches_class(class_id) OR is_member(class_id)))));

-- lesson notes: own
drop policy if exists "lesson_notes update" on public.lesson_notes;
create policy "lesson_notes update" on public.lesson_notes for UPDATE to authenticated
  using (((author_id = ( SELECT auth.uid() AS uid))))
  with check ((((author_id = ( SELECT auth.uid() AS uid)) AND (EXISTS ( SELECT 1
   FROM class_sessions s
  WHERE ((s.id = lesson_notes.session_id) AND (s.class_id = lesson_notes.class_id)))) AND (teaches_class(class_id) OR is_member(class_id)))));

-- lesson notes: own
drop policy if exists "lesson_notes delete" on public.lesson_notes;
create policy "lesson_notes delete" on public.lesson_notes for DELETE to authenticated
  using (((author_id = ( SELECT auth.uid() AS uid))));

-- materials member reads + materials owner all + materials teacher reads
drop policy if exists "materials select" on public.materials;
create policy "materials select" on public.materials for SELECT to public
  using ((is_member(class_id))
    OR (owns_class(class_id))
    OR (teaches_class(class_id)));

-- materials owner all
drop policy if exists "materials insert" on public.materials;
create policy "materials insert" on public.materials for INSERT to public
  with check ((owns_class(class_id)));

-- materials owner all
drop policy if exists "materials update" on public.materials;
create policy "materials update" on public.materials for UPDATE to public
  using ((owns_class(class_id)))
  with check ((owns_class(class_id)));

-- materials owner all
drop policy if exists "materials delete" on public.materials;
create policy "materials delete" on public.materials for DELETE to public
  using ((owns_class(class_id)));

-- pig pens: admin all + pig pens: student reads own
drop policy if exists "pig_pens select" on public.pig_pens;
create policy "pig_pens select" on public.pig_pens for SELECT to authenticated
  using ((is_admin())
    OR (((student_id = ( SELECT auth.uid() AS uid)) OR ( SELECT is_admin() AS is_admin))));

-- pig pens: admin all
drop policy if exists "pig_pens insert" on public.pig_pens;
create policy "pig_pens insert" on public.pig_pens for INSERT to authenticated
  with check ((is_admin()));

-- pig pens: admin all
drop policy if exists "pig_pens update" on public.pig_pens;
create policy "pig_pens update" on public.pig_pens for UPDATE to authenticated
  using ((is_admin()))
  with check ((is_admin()));

-- pig pens: admin all
drop policy if exists "pig_pens delete" on public.pig_pens;
create policy "pig_pens delete" on public.pig_pens for DELETE to authenticated
  using ((is_admin()));

-- posts admin all + posts public read
drop policy if exists "posts select" on public.posts;
create policy "posts select" on public.posts for SELECT to public
  using ((is_admin())
    OR (((published AND ((published_at IS NULL) OR (published_at <= now()))) OR (author_id = ( SELECT auth.uid() AS uid)) OR ( SELECT is_admin() AS is_admin))));

-- posts admin all + posts teacher drafts
drop policy if exists "posts insert" on public.posts;
create policy "posts insert" on public.posts for INSERT to public
  with check ((is_admin())
    OR ((( SELECT is_teacher() AS is_teacher) AND (author_id = ( SELECT auth.uid() AS uid)) AND (published = false))));

-- posts admin all + posts teacher edits own drafts
drop policy if exists "posts update" on public.posts;
create policy "posts update" on public.posts for UPDATE to public
  using ((is_admin())
    OR ((( SELECT is_teacher() AS is_teacher) AND (author_id = ( SELECT auth.uid() AS uid)) AND (published = false))))
  with check ((is_admin())
    OR (((author_id = ( SELECT auth.uid() AS uid)) AND (published = false))));

-- posts admin all + posts teacher deletes own drafts
drop policy if exists "posts delete" on public.posts;
create policy "posts delete" on public.posts for DELETE to public
  using ((is_admin())
    OR ((( SELECT is_teacher() AS is_teacher) AND (author_id = ( SELECT auth.uid() AS uid)) AND (published = false))));

-- profiles admin all + profiles read
drop policy if exists "profiles select" on public.profiles;
create policy "profiles select" on public.profiles for SELECT to public
  using ((is_admin())
    OR (((id = ( SELECT auth.uid() AS uid)) OR ( SELECT is_admin() AS is_admin) OR teaches_student(id))));

-- profiles admin all
drop policy if exists "profiles insert" on public.profiles;
create policy "profiles insert" on public.profiles for INSERT to public
  with check ((is_admin()));

-- profiles admin all + profiles self edit + profiles teacher edits own students
drop policy if exists "profiles update" on public.profiles;
create policy "profiles update" on public.profiles for UPDATE to public
  using ((is_admin())
    OR ((id = ( SELECT auth.uid() AS uid)))
    OR ((teaches_student(id) AND (role = 'student'::text))))
  with check ((is_admin())
    OR (((id = ( SELECT auth.uid() AS uid)) AND (role = ( SELECT my_role() AS my_role)) AND (status = ( SELECT my_status() AS my_status))))
    OR (((role = 'student'::text) AND (status = 'active'::text))));

-- profiles admin all
drop policy if exists "profiles delete" on public.profiles;
create policy "profiles delete" on public.profiles for DELETE to public
  using ((is_admin()));

-- site settings: everyone reads (the admin's read is already inside it)
drop policy if exists "site_settings select" on public.site_settings;
create policy "site_settings select" on public.site_settings for SELECT to anon, authenticated
  using ((true));

-- site settings: admin writes
drop policy if exists "site_settings insert" on public.site_settings;
create policy "site_settings insert" on public.site_settings for INSERT to authenticated
  with check ((is_admin()));

-- site settings: admin writes
drop policy if exists "site_settings update" on public.site_settings;
create policy "site_settings update" on public.site_settings for UPDATE to authenticated
  using ((is_admin()))
  with check ((is_admin()));

-- site settings: admin writes
drop policy if exists "site_settings delete" on public.site_settings;
create policy "site_settings delete" on public.site_settings for DELETE to authenticated
  using ((is_admin()));

-- speaking attempts: admin all + speaking attempts: read own, taught or admin
drop policy if exists "speaking_attempts select" on public.speaking_attempts;
create policy "speaking_attempts select" on public.speaking_attempts for SELECT to authenticated
  using ((is_admin())
    OR (((user_id = ( SELECT auth.uid() AS uid)) OR ( SELECT is_admin() AS is_admin) OR teaches_student(user_id))));

-- speaking attempts: admin all
drop policy if exists "speaking_attempts insert" on public.speaking_attempts;
create policy "speaking_attempts insert" on public.speaking_attempts for INSERT to authenticated
  with check ((is_admin()));

-- speaking attempts: admin all
drop policy if exists "speaking_attempts update" on public.speaking_attempts;
create policy "speaking_attempts update" on public.speaking_attempts for UPDATE to authenticated
  using ((is_admin()))
  with check ((is_admin()));

-- speaking attempts: admin all + speaking attempts: owner deletes
drop policy if exists "speaking_attempts delete" on public.speaking_attempts;
create policy "speaking_attempts delete" on public.speaking_attempts for DELETE to authenticated
  using ((is_admin())
    OR (((user_id = ( SELECT auth.uid() AS uid)) OR ( SELECT is_admin() AS is_admin))));

-- submissions student reads own + submissions teacher all
drop policy if exists "submissions select" on public.submissions;
create policy "submissions select" on public.submissions for SELECT to public
  using (((student_id = ( SELECT auth.uid() AS uid)))
    OR (teaches_assignment(assignment_id)));

-- submissions student inserts own + submissions teacher all
drop policy if exists "submissions insert" on public.submissions;
create policy "submissions insert" on public.submissions for INSERT to public
  with check ((((student_id = ( SELECT auth.uid() AS uid)) AND (score IS NULL) AND (feedback IS NULL) AND (graded_at IS NULL) AND (EXISTS ( SELECT 1
   FROM assignments a
  WHERE ((a.id = submissions.assignment_id) AND is_member(a.class_id))))))
    OR (teaches_assignment(assignment_id)));

-- submissions student edits until graded + submissions teacher all
drop policy if exists "submissions update" on public.submissions;
create policy "submissions update" on public.submissions for UPDATE to public
  using ((((student_id = ( SELECT auth.uid() AS uid)) AND (graded_at IS NULL)))
    OR (teaches_assignment(assignment_id)))
  with check ((((student_id = ( SELECT auth.uid() AS uid)) AND (score IS NULL) AND (feedback IS NULL) AND (graded_at IS NULL) AND (EXISTS ( SELECT 1
   FROM assignments a
  WHERE ((a.id = submissions.assignment_id) AND is_member(a.class_id))))))
    OR (teaches_assignment(assignment_id)));

-- submissions teacher all
drop policy if exists "submissions delete" on public.submissions;
create policy "submissions delete" on public.submissions for DELETE to public
  using ((teaches_assignment(assignment_id)));

-- teacher payouts: admin writes + teacher payouts: read
drop policy if exists "teacher_payouts select" on public.teacher_payouts;
create policy "teacher_payouts select" on public.teacher_payouts for SELECT to authenticated
  using ((is_admin())
    OR (((teacher_id = ( SELECT auth.uid() AS uid)) OR is_admin())));

-- teacher payouts: admin writes
drop policy if exists "teacher_payouts insert" on public.teacher_payouts;
create policy "teacher_payouts insert" on public.teacher_payouts for INSERT to authenticated
  with check ((is_admin()));

-- teacher payouts: admin writes
drop policy if exists "teacher_payouts update" on public.teacher_payouts;
create policy "teacher_payouts update" on public.teacher_payouts for UPDATE to authenticated
  using ((is_admin()))
  with check ((is_admin()));

-- teacher payouts: admin writes
drop policy if exists "teacher_payouts delete" on public.teacher_payouts;
create policy "teacher_payouts delete" on public.teacher_payouts for DELETE to authenticated
  using ((is_admin()));

-- writing attempts: admin all + writing attempts: read own, taught or admin
drop policy if exists "writing_attempts select" on public.writing_attempts;
create policy "writing_attempts select" on public.writing_attempts for SELECT to authenticated
  using ((is_admin())
    OR (((user_id = ( SELECT auth.uid() AS uid)) OR ( SELECT is_admin() AS is_admin) OR teaches_student(user_id))));

-- writing attempts: admin all
drop policy if exists "writing_attempts insert" on public.writing_attempts;
create policy "writing_attempts insert" on public.writing_attempts for INSERT to authenticated
  with check ((is_admin()));

-- writing attempts: admin all
drop policy if exists "writing_attempts update" on public.writing_attempts;
create policy "writing_attempts update" on public.writing_attempts for UPDATE to authenticated
  using ((is_admin()))
  with check ((is_admin()));

-- writing attempts: admin all + writing attempts: owner deletes
drop policy if exists "writing_attempts delete" on public.writing_attempts;
create policy "writing_attempts delete" on public.writing_attempts for DELETE to authenticated
  using ((is_admin())
    OR (((user_id = ( SELECT auth.uid() AS uid)) OR ( SELECT is_admin() AS is_admin))));



-- ===== 039 =====
-- 039: ADSAT (Digital SAT) accounts: saved progress, marked results, DSAT classes and DSAT class tasks (Vu, 31 Dec 2026).
-- Additive only: three new tables, and four lists of allowed values get one more value each. No row, column or file is
-- removed or rewritten. Safe to run more than once.

-- 1) A class can teach the Digital SAT: S15 = ADSAT 1500, S16 = ADSAT Intensive 1600; the admin-only rule for setting the course (update 021) stays as it is.
alter table public.classes drop constraint if exists classes_course_check;
alter table public.classes add constraint classes_course_check
  check (course is null or course in ('A1','A2','B1','B2','C1','C2','I5','I7','I8','G9','S15','S16'));
alter table public.classes drop constraint if exists classes_course_request_check;
alter table public.classes add constraint classes_course_request_check
  check (course_request is null or course_request in ('A1','A2','B1','B2','C1','C2','I5','I7','I8','G9','S15','S16','NONE'));

-- 2) Class tasks from ADSAT: ielts_kind 'dsat', ielts_item 'set:<code>', 'full:3', 'rw:3' or 'math:5'.
alter table public.assignments drop constraint if exists assignments_ielts_kind_check;
alter table public.assignments add constraint assignments_ielts_kind_check
  check (ielts_kind is null or ielts_kind in ('writing', 'speaking', 'lesson', 'reading', 'listening', 'dsat'));

-- 3) DSAT study days count for the streak and for "quiet students".
alter table public.study_log drop constraint if exists study_log_kind_check;
alter table public.study_log add constraint study_log_kind_check
  check (kind in ('lesson', 'writing', 'speaking', 'pig', 'level', 'review', 'game', 'dsat'));

-- 4) One row per person: everything ADSAT keeps for them (error notebook, vocabulary, plan, history) and a small
--    summary the dashboards read. Only the website server writes it.
create table if not exists public.andsat_progress (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  stats jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.andsat_progress enable row level security;
drop policy if exists "andsat progress: read own, taught or admin" on public.andsat_progress;
create policy "andsat progress: read own, taught or admin" on public.andsat_progress
  for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()) or public.teaches_student(user_id));

-- 5) One row per finished practice set or test, marked by the server.
create table if not exists public.andsat_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  client_id text not null check (char_length(client_id) between 1 and 80),
  kind text not null check (kind in ('full', 'rw', 'math', 'code', 'diag', 'practice')),
  key text not null default '' check (char_length(key) <= 200),
  name text not null default '' check (char_length(name) <= 200),
  rw smallint check (rw is null or rw between 200 and 800),
  math smallint check (math is null or math between 200 and 800),
  total smallint check (total is null or total between 400 and 1600),
  correct smallint not null check (correct >= 0),
  questions smallint not null check (questions between 1 and 200),
  seconds int not null default 0 check (seconds between 0 and 86400),
  skills jsonb not null default '{}'::jsonb,
  detail jsonb not null default '{}'::jsonb,
  assignment_id uuid references public.assignments (id) on delete set null,
  created_at timestamptz not null default now(),
  unique (user_id, client_id)
);
create index if not exists andsat_results_user_idx on public.andsat_results (user_id, created_at desc);
create index if not exists andsat_results_task_idx on public.andsat_results (assignment_id) where assignment_id is not null;
create index if not exists andsat_results_time_idx on public.andsat_results (created_at desc);
alter table public.andsat_results enable row level security;
drop policy if exists "andsat results: read own, taught or admin" on public.andsat_results;
create policy "andsat results: read own, taught or admin" on public.andsat_results
  for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()) or public.teaches_student(user_id));

-- 6) A teacher's comment on one mistake in a student's error log.
create table if not exists public.andsat_comments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles (id) on delete cascade,
  qid text not null check (char_length(qid) between 1 and 80),
  author_id uuid references public.profiles (id) on delete set null,
  author_name text not null default '' check (char_length(author_name) <= 120),
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);
create index if not exists andsat_comments_student_idx on public.andsat_comments (student_id, created_at desc);
alter table public.andsat_comments enable row level security;
drop policy if exists "andsat comments: read own, taught or admin" on public.andsat_comments;
create policy "andsat comments: read own, taught or admin" on public.andsat_comments
  for select to authenticated
  using (student_id = (select auth.uid()) or (select public.is_admin()) or public.teaches_student(student_id));

-- No insert, update or delete policy on these tables: only the server (service role) writes, so a score can't be faked.
revoke all on public.andsat_progress, public.andsat_results, public.andsat_comments from anon;
revoke insert, update, delete, truncate on public.andsat_progress, public.andsat_results, public.andsat_comments from authenticated;
grant select on public.andsat_progress, public.andsat_results, public.andsat_comments to authenticated;
grant all on public.andsat_progress, public.andsat_results, public.andsat_comments to service_role;

-- =====================================================================
-- Separate people for Aenglish and ADSAT (same as migration 040)
-- =====================================================================
alter table public.profiles add column if not exists school text not null default 'aenglish';
do $$ begin
  alter table public.profiles add constraint profiles_school_check check (school in ('aenglish', 'adsat'));
exception when duplicate_object then null; end $$;
create index if not exists profiles_school_idx on public.profiles (school, role, status);

-- A new account gets the school of the page it was made on.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  wants_teacher boolean := coalesce(new.raw_user_meta_data ->> 'role', '') = 'teacher';
begin
  insert into public.profiles (id, full_name, username, role, status, bio, school)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    nullif(new.raw_user_meta_data ->> 'username', ''),
    case when wants_teacher then 'teacher' else 'student' end,
    'pending',  -- teachers wait for the admin; self-registered students wait for approval (migration 007)
    coalesce(new.raw_user_meta_data ->> 'bio', ''),
    case when new.raw_user_meta_data ->> 'school' = 'adsat' then 'adsat' else 'aenglish' end
  );
  return new;
end;
$$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- Only the admin (or the website's server) can move an account to the other school.
create or replace function public.guard_school()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.school is distinct from old.school and auth.uid() is not null and not public.is_admin() then
    raise exception 'Only the admin can change this.';
  end if;
  return new;
end;
$$;
drop trigger if exists profiles_guard_school on public.profiles;
create trigger profiles_guard_school before update on public.profiles
  for each row execute function public.guard_school();

-- The school of a class: ADSAT when its course is S15 or S16 (or that is the course waiting for the admin).
create or replace function public.class_school(cid uuid)
returns text language sql stable security definer set search_path = public as $$
  select case when coalesce(course, course_request) in ('S15', 'S16') then 'adsat' else 'aenglish' end
  from public.classes where id = cid;
$$;
revoke all on function public.class_school(uuid) from public, anon;
grant execute on function public.class_school(uuid) to authenticated, service_role;

-- A student can join, and a teacher can be added to, only a class of their own school.
create or replace function public.guard_class_member_school()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if exists (select 1 from public.profiles p where p.id = new.student_id and p.role <> 'admin' and p.school <> public.class_school(new.class_id)) then
    raise exception 'This account belongs to the other school.';
  end if;
  return new;
end;
$$;
drop trigger if exists class_members_guard_school on public.class_members;
create trigger class_members_guard_school before insert on public.class_members
  for each row execute function public.guard_class_member_school();

create or replace function public.guard_class_teacher_school()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if exists (select 1 from public.profiles p where p.id = new.teacher_id and p.role <> 'admin' and p.school <> public.class_school(new.class_id)) then
    raise exception 'This account belongs to the other school.';
  end if;
  return new;
end;
$$;
drop trigger if exists class_teachers_guard_school on public.class_teachers;
create trigger class_teachers_guard_school before insert on public.class_teachers
  for each row execute function public.guard_class_teacher_school();

revoke execute on function public.guard_school() from public, anon, authenticated;
revoke execute on function public.guard_class_member_school() from public, anon, authenticated;
revoke execute on function public.guard_class_teacher_school() from public, anon, authenticated;
