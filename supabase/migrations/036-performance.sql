-- 036: speed. Nothing here changes who can see or change what.
-- 1. Indexes on the foreign keys that pages filter or join by (class, student, author...).
--    Postgres does not add these by itself; without them each lookup reads the whole table.
-- 2. Row Level Security policies: auth.uid() and the no-argument checks (is_admin(), is_teacher(),
--    my_role(), my_status()) are wrapped in (select ...), so Postgres works them out once per query
--    instead of once per row. Each policy keeps exactly the same rule.
-- Safe to run more than once.

-- 1. Foreign key indexes
create index if not exists assessment_entries_session_id_idx on public.assessment_entries (session_id);
create index if not exists assessment_entries_teacher_id_idx on public.assessment_entries (teacher_id);
create index if not exists assignments_class_id_idx on public.assignments (class_id);
create index if not exists attendance_marked_by_idx on public.attendance (marked_by);
create index if not exists class_emails_student_id_idx on public.class_emails (student_id);
create index if not exists class_emails_submission_id_idx on public.class_emails (submission_id);
create index if not exists class_members_student_id_idx on public.class_members (student_id);
create index if not exists class_rooms_updated_by_idx on public.class_rooms (updated_by);
create index if not exists class_sessions_created_by_idx on public.class_sessions (created_by);
create index if not exists class_teachers_added_by_idx on public.class_teachers (added_by);
create index if not exists classes_teacher_id_idx on public.classes (teacher_id);
create index if not exists fee_discounts_student_id_idx on public.fee_discounts (student_id);
create index if not exists fee_discounts_updated_by_idx on public.fee_discounts (updated_by);
create index if not exists fee_payments_created_by_idx on public.fee_payments (created_by);
create index if not exists fee_records_created_by_idx on public.fee_records (created_by);
create index if not exists ielts_items_created_by_idx on public.ielts_items (created_by);
create index if not exists lesson_notes_author_id_idx on public.lesson_notes (author_id);
create index if not exists level_checks_class_id_idx on public.level_checks (class_id);
create index if not exists materials_class_id_idx on public.materials (class_id);
create index if not exists messages_fee_id_idx on public.messages (fee_id);
create index if not exists messages_placed_by_idx on public.messages (placed_by);
create index if not exists messages_placed_class_idx on public.messages (placed_class);
create index if not exists messages_placed_student_idx on public.messages (placed_student);
create index if not exists notify_log_student_id_idx on public.notify_log (student_id);
create index if not exists parent_links_created_by_idx on public.parent_links (created_by);
create index if not exists parent_reports_author_id_idx on public.parent_reports (author_id);
create index if not exists points_ledger_created_by_idx on public.points_ledger (created_by);
create index if not exists posts_author_id_idx on public.posts (author_id);
create index if not exists session_files_class_id_idx on public.session_files (class_id);
create index if not exists session_files_uploaded_by_idx on public.session_files (uploaded_by);
create index if not exists speaking_attempts_assignment_id_idx on public.speaking_attempts (assignment_id);
create index if not exists speaking_attempts_teacher_feedback_by_idx on public.speaking_attempts (teacher_feedback_by);
create index if not exists speaking_attempts_teacher_scores_by_idx on public.speaking_attempts (teacher_scores_by);
create index if not exists story_emails_sent_by_idx on public.story_emails (sent_by);
create index if not exists student_notes_author_id_idx on public.student_notes (author_id);
create index if not exists submissions_student_id_idx on public.submissions (student_id);
create index if not exists teacher_payouts_created_by_idx on public.teacher_payouts (created_by);
create index if not exists writing_attempts_assignment_id_idx on public.writing_attempts (assignment_id);
create index if not exists writing_attempts_teacher_feedback_by_idx on public.writing_attempts (teacher_feedback_by);
create index if not exists writing_attempts_teacher_scores_by_idx on public.writing_attempts (teacher_scores_by);

-- 2. Same policies, evaluated once per query
alter policy "class emails: sender, teacher or admin reads" on public.class_emails
  using (((sender_id = (select auth.uid())) OR (select public.is_admin()) OR ((assignment_id IS NOT NULL) AND teaches_assignment(assignment_id))));
alter policy "members own rows" on public.class_members
  using ((student_id = (select auth.uid())));
alter policy "classes owner changes" on public.classes
  using (((select public.is_admin()) OR ((select public.is_teacher()) AND (teacher_id = (select auth.uid())))))
  with check (((select public.is_admin()) OR ((select public.is_teacher()) AND (teacher_id = (select auth.uid())))));
alter policy "classes owner deletes" on public.classes
  using (((select public.is_admin()) OR ((select public.is_teacher()) AND (teacher_id = (select auth.uid())))));
alter policy "classes teacher creates" on public.classes
  with check (((select public.is_admin()) OR ((select public.is_teacher()) AND (teacher_id = (select auth.uid())) AND (EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = (select auth.uid())) AND profiles.can_create_classes))))));
alter policy "pig pens: student reads own" on public.pig_pens
  using (((student_id = (select auth.uid())) OR (select public.is_admin())));
alter policy "posts public read" on public.posts
  using (((published AND ((published_at IS NULL) OR (published_at <= now()))) OR (author_id = (select auth.uid())) OR (select public.is_admin())));
alter policy "posts teacher deletes own drafts" on public.posts
  using (((select public.is_teacher()) AND (author_id = (select auth.uid())) AND (published = false)));
alter policy "posts teacher drafts" on public.posts
  with check (((select public.is_teacher()) AND (author_id = (select auth.uid())) AND (published = false)));
alter policy "posts teacher edits own drafts" on public.posts
  using (((select public.is_teacher()) AND (author_id = (select auth.uid())) AND (published = false)))
  with check (((author_id = (select auth.uid())) AND (published = false)));
alter policy "profiles read" on public.profiles
  using (((id = (select auth.uid())) OR (select public.is_admin()) OR teaches_student(id)));
alter policy "profiles self edit" on public.profiles
  using ((id = (select auth.uid())))
  with check (((id = (select auth.uid())) AND (role = (select public.my_role())) AND (status = (select public.my_status()))));
alter policy "progress summaries: read own, taught or admin" on public.progress_summaries
  using (((student_id = (select auth.uid())) OR (select public.is_admin()) OR teaches_student(student_id)));
alter policy "speaking attempts: owner deletes" on public.speaking_attempts
  using (((user_id = (select auth.uid())) OR (select public.is_admin())));
alter policy "speaking attempts: read own, taught or admin" on public.speaking_attempts
  using (((user_id = (select auth.uid())) OR (select public.is_admin()) OR teaches_student(user_id)));
alter policy "student notes: author or admin deletes" on public.student_notes
  using (((author_id = (select auth.uid())) OR (select public.is_admin())));
alter policy "student notes: read own, taught or admin" on public.student_notes
  using (((student_id = (select auth.uid())) OR (select public.is_admin()) OR teaches_student(student_id)));
alter policy "student notes: teacher writes" on public.student_notes
  with check (((author_id = (select auth.uid())) AND ((select public.is_admin()) OR teaches_student(student_id))));
alter policy "submissions student edits until graded" on public.submissions
  using (((student_id = (select auth.uid())) AND (graded_at IS NULL)))
  with check (((student_id = (select auth.uid())) AND (score IS NULL) AND (feedback IS NULL) AND (graded_at IS NULL) AND (EXISTS ( SELECT 1
   FROM assignments a
  WHERE ((a.id = submissions.assignment_id) AND is_member(a.class_id))))));
alter policy "submissions student inserts own" on public.submissions
  with check (((student_id = (select auth.uid())) AND (score IS NULL) AND (feedback IS NULL) AND (graded_at IS NULL) AND (EXISTS ( SELECT 1
   FROM assignments a
  WHERE ((a.id = submissions.assignment_id) AND is_member(a.class_id))))));
alter policy "submissions student reads own" on public.submissions
  using ((student_id = (select auth.uid())));
alter policy "test attempts: owner deletes" on public.test_attempts
  using (((user_id = (select auth.uid())) OR (select public.is_admin())));
alter policy "test attempts: read own, taught or admin" on public.test_attempts
  using (((user_id = (select auth.uid())) OR (select public.is_admin()) OR teaches_student(user_id)));
alter policy "writing attempts: owner deletes" on public.writing_attempts
  using (((user_id = (select auth.uid())) OR (select public.is_admin())));
alter policy "writing attempts: read own, taught or admin" on public.writing_attempts
  using (((user_id = (select auth.uid())) OR (select public.is_admin()) OR teaches_student(user_id)));
