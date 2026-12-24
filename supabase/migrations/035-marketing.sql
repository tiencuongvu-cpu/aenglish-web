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
