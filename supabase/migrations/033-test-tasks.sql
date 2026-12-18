-- 033: teachers can set a full IELTS Reading or Listening test from the bank as a class task (Vu, 18 Dec 2026).
-- assignments.ielts_kind gains 'reading' and 'listening'; ielts_item is the test id (for example 'reading-12').
-- No new table, no data changed: only the allowed values of one column widen. Safe to rerun.
alter table public.assignments drop constraint if exists assignments_ielts_kind_check;
alter table public.assignments add constraint assignments_ielts_kind_check
  check (ielts_kind is null or ielts_kind in ('writing', 'speaking', 'lesson', 'reading', 'listening'));
