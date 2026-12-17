-- 023. Points cap from the admin's price settings (Vu, 17 Dec 2026).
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
