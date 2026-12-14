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
