-- 37. Grade 10 Entrance English (Vu, 24 Dec 2026). Additive only: no table, row or file is removed.
-- A class can now teach the new course G9 (the Hà Nội Grade 10 entrance exam course), so its students can open it.
-- Only the two lists of allowed course codes change; the admin-only rule of update 021 stays as it is.
alter table public.classes drop constraint if exists classes_course_check;
alter table public.classes add constraint classes_course_check
  check (course is null or course in ('A1','A2','B1','B2','C1','C2','I5','I7','I8','G9'));
alter table public.classes drop constraint if exists classes_course_request_check;
alter table public.classes add constraint classes_course_request_check
  check (course_request is null or course_request in ('A1','A2','B1','B2','C1','C2','I5','I7','I8','G9','NONE'));
