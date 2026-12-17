-- 22. Two level checks (Vu, 17 Dec 2026): General English A1–C2 and Academic IELTS. Additive only.
--     Each finished check keeps its full result (skills, assessment, the course and class it recommends), so the
--     student's dashboard, their teacher and cô An (Admin) all show the same result. Reading rights are unchanged:
--     the student, their teachers and admins (policy "level checks: read own, taught or admin"). Only the site
--     server writes rows.
alter table public.level_checks add column if not exists kind text not null default 'general';
alter table public.level_checks drop constraint if exists level_checks_kind_check;
alter table public.level_checks add constraint level_checks_kind_check check (kind in ('general', 'ielts'));
alter table public.level_checks add column if not exists band numeric(2,1) check (band is null or (band >= 0 and band <= 9));
alter table public.level_checks add column if not exists skills jsonb not null default '{}'::jsonb;
alter table public.level_checks add column if not exists course text check (course is null or char_length(course) <= 40);
alter table public.level_checks add column if not exists class_id uuid references public.classes (id) on delete set null;
alter table public.level_checks add column if not exists details jsonb not null default '{}'::jsonb;
create index if not exists level_checks_kind_idx on public.level_checks (student_id, kind, taken_at desc);
