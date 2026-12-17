-- 25. Teacher CVs (optional, sent with a teacher application).
-- A PRIVATE storage bucket: teacher-cvs/<user_id>/cv.<pdf|doc|docx>, at most 5 MB, PDF or Word only.
-- No storage policies on purpose: browsers can never list, read or write it. Only the server
-- (service role) saves a CV after checking the file, and only the admin can open one through
-- /admin/people/<id>/cv. Safe to run again. Changes no existing data.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('teacher-cvs', 'teacher-cvs', false, 5242880, array[
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
])
on conflict (id) do update
  set public = false,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;
