-- An English – migration 002: messages from the Contact page
-- Run once in Supabase: SQL Editor > New query > paste > Run. Safe to run again.
--
-- Anyone (signed in or not) can send a message. Only the admin can read, mark or delete them.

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
