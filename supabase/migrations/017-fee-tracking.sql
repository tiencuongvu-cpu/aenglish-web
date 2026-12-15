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
