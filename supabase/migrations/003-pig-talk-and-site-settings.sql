-- An English – migration 003: Pig Talk game scores + editable site text
-- Run once in Supabase: SQL Editor > New query > paste > Run. Safe to run again.
--
-- 1. pig_pens: one row per student who plays Pig Talk. Only the website server
--    (service role key) writes scores, so students cannot change their own weight.
--    Students read their own row; the admin reads and edits everything.
-- 2. pig_leaderboard(): public list for the Hall of Fame (short given name only,
--    and only students who left "Show my pig in the Hall of Fame" switched on).
-- 3. site_settings: text the admin edits in Admin > Site text (home page, FAQ,
--    courses, word of the week, level check, contact details, game settings).

-- ---------------------------------------------------------------------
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
