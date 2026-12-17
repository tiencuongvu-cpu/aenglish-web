-- 29. Every new class picks its course (Vu, 17 Dec 2026). Additive only.
-- The admin sets classes.course straight away. A teacher who opens a class picks a course too; it is kept here
-- as a request until the admin confirms it, because the course decides what students may open and what they pay
-- (only the admin may set classes.course, see update 021).
alter table public.classes add column if not exists course_request text;
alter table public.classes drop constraint if exists classes_course_request_check;
alter table public.classes add constraint classes_course_request_check
  check (course_request is null or course_request in ('A1','A2','B1','B2','C1','C2','I5','I7','I8','NONE'));
