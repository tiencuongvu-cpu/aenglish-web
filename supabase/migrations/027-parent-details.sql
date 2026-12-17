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
