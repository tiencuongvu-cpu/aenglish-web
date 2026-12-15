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
