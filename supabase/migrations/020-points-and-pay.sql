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
