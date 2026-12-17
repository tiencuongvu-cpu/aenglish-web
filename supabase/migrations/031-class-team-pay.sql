-- 031: class teaching team (Vu, 17 Dec 2026).
-- A class has one or more lead teachers (classes.teacher_id = the first lead, class_teachers role 'full' = more leads)
-- and optional teaching assistants (class_teachers role 'marking'). The admin (cô An) chooses them from the teacher pool.
--
-- 1. Pay split: the admin sets each added teacher's % of the class's teacher share (classes.teacher_share).
--    The first lead teacher gets what is left (100% by default, so nothing changes for existing classes).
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

select 'class team 031 ok' as result,
  (select count(*) from information_schema.columns where table_name = 'class_teachers' and column_name = 'share_pct') as share_column;
