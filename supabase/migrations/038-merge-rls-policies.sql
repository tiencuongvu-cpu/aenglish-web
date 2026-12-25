-- 038: one row-security policy per table and action (Vu approved, 24 Dec 2026, round 4 item 2).
--
-- Supabase's performance check found 87 places where a table had two or three "permissive" policies
-- for the same action (for example "members own rows" + "members owner all" + "members teacher reads"
-- for reading class_members). Postgres runs every one of them on every row, so pages that read these
-- tables do the same checks two or three times.
--
-- This file replaces them with ONE policy per table and action. Each new policy is the old ones joined
-- with OR, word for word, so exactly the same people can read and change exactly the same rows as before:
--   * reading (USING):     old policy A's rule OR old policy B's rule ...
--   * writing (WITH CHECK): old policy A's check (or its USING when it had none) OR old policy B's ...
-- An old "ALL" policy is split into its select, insert, update and delete parts first.
-- Two admin "ALL" policies lose only their read part, because the table's read rule already lets the
-- admin read every row there (ielts_items: "published OR is_admin()"; site_settings: "true").
--
-- Generated from pg_policies on the live database on 24 Dec 2026. Safe to run more than once.
-- No table, column or row is changed. Run it in the Supabase SQL Editor.

begin;

drop policy if exists "assessment entries: class teachers" on public.assessment_entries;
drop policy if exists "assessment entries: own" on public.assessment_entries;
drop policy if exists "assignments member reads" on public.assignments;
drop policy if exists "assignments owner all" on public.assignments;
drop policy if exists "assignments teacher reads" on public.assignments;
drop policy if exists "attendance: own, teachers or admin read" on public.attendance;
drop policy if exists "attendance: teachers write" on public.attendance;
drop policy if exists "members own rows" on public.class_members;
drop policy if exists "members owner all" on public.class_members;
drop policy if exists "members teacher reads" on public.class_members;
drop policy if exists "class rooms: teachers read" on public.class_rooms;
drop policy if exists "class rooms: teachers write" on public.class_rooms;
drop policy if exists "class sessions: members and teachers read" on public.class_sessions;
drop policy if exists "class sessions: teachers write" on public.class_sessions;
drop policy if exists "class teachers: admin all" on public.class_teachers;
drop policy if exists "class teachers: teachers read" on public.class_teachers;
drop policy if exists "classes member reads" on public.classes;
drop policy if exists "classes owner changes" on public.classes;
drop policy if exists "classes owner deletes" on public.classes;
drop policy if exists "classes teacher creates" on public.classes;
drop policy if exists "classes teacher reads" on public.classes;
drop policy if exists "fee discounts: managers write" on public.fee_discounts;
drop policy if exists "fee discounts: read" on public.fee_discounts;
drop policy if exists "fee records: admin writes" on public.fee_records;
drop policy if exists "fee records: class managers add" on public.fee_records;
drop policy if exists "fee records: class managers read" on public.fee_records;
drop policy if exists "fee records: class managers update" on public.fee_records;
drop policy if exists "fee records: own or admin read" on public.fee_records;
drop policy if exists "ielts items: admin all" on public.ielts_items;
drop policy if exists "ielts items: everyone reads published" on public.ielts_items;
drop policy if exists "lesson notes: class reads shared teacher notes" on public.lesson_notes;
drop policy if exists "lesson notes: own" on public.lesson_notes;
drop policy if exists "materials member reads" on public.materials;
drop policy if exists "materials owner all" on public.materials;
drop policy if exists "materials teacher reads" on public.materials;
drop policy if exists "pig pens: admin all" on public.pig_pens;
drop policy if exists "pig pens: student reads own" on public.pig_pens;
drop policy if exists "posts admin all" on public.posts;
drop policy if exists "posts public read" on public.posts;
drop policy if exists "posts teacher deletes own drafts" on public.posts;
drop policy if exists "posts teacher drafts" on public.posts;
drop policy if exists "posts teacher edits own drafts" on public.posts;
drop policy if exists "profiles admin all" on public.profiles;
drop policy if exists "profiles read" on public.profiles;
drop policy if exists "profiles self edit" on public.profiles;
drop policy if exists "profiles teacher edits own students" on public.profiles;
drop policy if exists "site settings: admin writes" on public.site_settings;
drop policy if exists "site settings: everyone reads" on public.site_settings;
drop policy if exists "speaking attempts: admin all" on public.speaking_attempts;
drop policy if exists "speaking attempts: owner deletes" on public.speaking_attempts;
drop policy if exists "speaking attempts: read own, taught or admin" on public.speaking_attempts;
drop policy if exists "submissions student edits until graded" on public.submissions;
drop policy if exists "submissions student inserts own" on public.submissions;
drop policy if exists "submissions student reads own" on public.submissions;
drop policy if exists "submissions teacher all" on public.submissions;
drop policy if exists "teacher payouts: admin writes" on public.teacher_payouts;
drop policy if exists "teacher payouts: read" on public.teacher_payouts;
drop policy if exists "writing attempts: admin all" on public.writing_attempts;
drop policy if exists "writing attempts: owner deletes" on public.writing_attempts;
drop policy if exists "writing attempts: read own, taught or admin" on public.writing_attempts;

-- assessment entries: class teachers + assessment entries: own
drop policy if exists "assessment_entries select" on public.assessment_entries;
create policy "assessment_entries select" on public.assessment_entries for SELECT to authenticated
  using ((teaches_class(class_id))
    OR (((student_id = ( SELECT auth.uid() AS uid)) AND shared)));

-- assessment entries: class teachers
drop policy if exists "assessment_entries insert" on public.assessment_entries;
create policy "assessment_entries insert" on public.assessment_entries for INSERT to authenticated
  with check (((teaches_class(class_id) AND (EXISTS ( SELECT 1
   FROM class_members m
  WHERE ((m.class_id = assessment_entries.class_id) AND (m.student_id = assessment_entries.student_id)))))));

-- assessment entries: class teachers
drop policy if exists "assessment_entries update" on public.assessment_entries;
create policy "assessment_entries update" on public.assessment_entries for UPDATE to authenticated
  using ((teaches_class(class_id)))
  with check (((teaches_class(class_id) AND (EXISTS ( SELECT 1
   FROM class_members m
  WHERE ((m.class_id = assessment_entries.class_id) AND (m.student_id = assessment_entries.student_id)))))));

-- assessment entries: class teachers
drop policy if exists "assessment_entries delete" on public.assessment_entries;
create policy "assessment_entries delete" on public.assessment_entries for DELETE to authenticated
  using ((teaches_class(class_id)));

-- assignments member reads + assignments owner all + assignments teacher reads
drop policy if exists "assignments select" on public.assignments;
create policy "assignments select" on public.assignments for SELECT to public
  using ((is_member(class_id))
    OR (owns_class(class_id))
    OR (teaches_class(class_id)));

-- assignments owner all
drop policy if exists "assignments insert" on public.assignments;
create policy "assignments insert" on public.assignments for INSERT to public
  with check ((owns_class(class_id)));

-- assignments owner all
drop policy if exists "assignments update" on public.assignments;
create policy "assignments update" on public.assignments for UPDATE to public
  using ((owns_class(class_id)))
  with check ((owns_class(class_id)));

-- assignments owner all
drop policy if exists "assignments delete" on public.assignments;
create policy "assignments delete" on public.assignments for DELETE to public
  using ((owns_class(class_id)));

-- attendance: own, teachers or admin read + attendance: teachers write
drop policy if exists "attendance select" on public.attendance;
create policy "attendance select" on public.attendance for SELECT to authenticated
  using ((((student_id = ( SELECT auth.uid() AS uid)) OR (EXISTS ( SELECT 1
   FROM class_sessions s
  WHERE ((s.id = attendance.session_id) AND teaches_class(s.class_id))))))
    OR ((EXISTS ( SELECT 1
   FROM class_sessions s
  WHERE ((s.id = attendance.session_id) AND teaches_class(s.class_id))))));

-- attendance: teachers write
drop policy if exists "attendance insert" on public.attendance;
create policy "attendance insert" on public.attendance for INSERT to authenticated
  with check (((EXISTS ( SELECT 1
   FROM class_sessions s
  WHERE ((s.id = attendance.session_id) AND teaches_class(s.class_id))))));

-- attendance: teachers write
drop policy if exists "attendance update" on public.attendance;
create policy "attendance update" on public.attendance for UPDATE to authenticated
  using (((EXISTS ( SELECT 1
   FROM class_sessions s
  WHERE ((s.id = attendance.session_id) AND teaches_class(s.class_id))))))
  with check (((EXISTS ( SELECT 1
   FROM class_sessions s
  WHERE ((s.id = attendance.session_id) AND teaches_class(s.class_id))))));

-- attendance: teachers write
drop policy if exists "attendance delete" on public.attendance;
create policy "attendance delete" on public.attendance for DELETE to authenticated
  using (((EXISTS ( SELECT 1
   FROM class_sessions s
  WHERE ((s.id = attendance.session_id) AND teaches_class(s.class_id))))));

-- members own rows + members owner all + members teacher reads
drop policy if exists "class_members select" on public.class_members;
create policy "class_members select" on public.class_members for SELECT to public
  using (((student_id = ( SELECT auth.uid() AS uid)))
    OR (owns_class(class_id))
    OR (teaches_class(class_id)));

-- members owner all
drop policy if exists "class_members insert" on public.class_members;
create policy "class_members insert" on public.class_members for INSERT to public
  with check (((owns_class(class_id) AND private.is_student(student_id))));

-- members owner all
drop policy if exists "class_members update" on public.class_members;
create policy "class_members update" on public.class_members for UPDATE to public
  using ((owns_class(class_id)))
  with check (((owns_class(class_id) AND private.is_student(student_id))));

-- members owner all
drop policy if exists "class_members delete" on public.class_members;
create policy "class_members delete" on public.class_members for DELETE to public
  using ((owns_class(class_id)));

-- class rooms: teachers read + class rooms: teachers write
drop policy if exists "class_rooms select" on public.class_rooms;
create policy "class_rooms select" on public.class_rooms for SELECT to authenticated
  using ((teaches_class(class_id))
    OR (owns_class(class_id)));

-- class rooms: teachers write
drop policy if exists "class_rooms insert" on public.class_rooms;
create policy "class_rooms insert" on public.class_rooms for INSERT to authenticated
  with check ((owns_class(class_id)));

-- class rooms: teachers write
drop policy if exists "class_rooms update" on public.class_rooms;
create policy "class_rooms update" on public.class_rooms for UPDATE to authenticated
  using ((owns_class(class_id)))
  with check ((owns_class(class_id)));

-- class rooms: teachers write
drop policy if exists "class_rooms delete" on public.class_rooms;
create policy "class_rooms delete" on public.class_rooms for DELETE to authenticated
  using ((owns_class(class_id)));

-- class sessions: members and teachers read + class sessions: teachers write
drop policy if exists "class_sessions select" on public.class_sessions;
create policy "class_sessions select" on public.class_sessions for SELECT to authenticated
  using (((is_member(class_id) OR teaches_class(class_id)))
    OR (owns_class(class_id)));

-- class sessions: teachers write
drop policy if exists "class_sessions insert" on public.class_sessions;
create policy "class_sessions insert" on public.class_sessions for INSERT to authenticated
  with check ((owns_class(class_id)));

-- class sessions: teachers write
drop policy if exists "class_sessions update" on public.class_sessions;
create policy "class_sessions update" on public.class_sessions for UPDATE to authenticated
  using ((owns_class(class_id)))
  with check ((owns_class(class_id)));

-- class sessions: teachers write
drop policy if exists "class_sessions delete" on public.class_sessions;
create policy "class_sessions delete" on public.class_sessions for DELETE to authenticated
  using ((owns_class(class_id)));

-- class teachers: admin all + class teachers: teachers read
drop policy if exists "class_teachers select" on public.class_teachers;
create policy "class_teachers select" on public.class_teachers for SELECT to public
  using ((is_admin())
    OR (teaches_class(class_id)));

-- class teachers: admin all
drop policy if exists "class_teachers insert" on public.class_teachers;
create policy "class_teachers insert" on public.class_teachers for INSERT to public
  with check ((is_admin()));

-- class teachers: admin all
drop policy if exists "class_teachers update" on public.class_teachers;
create policy "class_teachers update" on public.class_teachers for UPDATE to public
  using ((is_admin()))
  with check ((is_admin()));

-- class teachers: admin all
drop policy if exists "class_teachers delete" on public.class_teachers;
create policy "class_teachers delete" on public.class_teachers for DELETE to public
  using ((is_admin()));

-- classes member reads + classes teacher reads
drop policy if exists "classes select" on public.classes;
create policy "classes select" on public.classes for SELECT to public
  using ((is_member(id))
    OR (teaches_class(id)));

-- classes teacher creates
drop policy if exists "classes insert" on public.classes;
create policy "classes insert" on public.classes for INSERT to public
  with check (((( SELECT is_admin() AS is_admin) OR (( SELECT is_teacher() AS is_teacher) AND (teacher_id = ( SELECT auth.uid() AS uid)) AND (EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = ( SELECT auth.uid() AS uid)) AND profiles.can_create_classes)))))));

-- classes owner changes
drop policy if exists "classes update" on public.classes;
create policy "classes update" on public.classes for UPDATE to public
  using (((( SELECT is_admin() AS is_admin) OR (( SELECT is_teacher() AS is_teacher) AND (teacher_id = ( SELECT auth.uid() AS uid))))))
  with check (((( SELECT is_admin() AS is_admin) OR (( SELECT is_teacher() AS is_teacher) AND (teacher_id = ( SELECT auth.uid() AS uid))))));

-- classes owner deletes
drop policy if exists "classes delete" on public.classes;
create policy "classes delete" on public.classes for DELETE to public
  using (((( SELECT is_admin() AS is_admin) OR (( SELECT is_teacher() AS is_teacher) AND (teacher_id = ( SELECT auth.uid() AS uid))))));

-- fee discounts: managers write + fee discounts: read
drop policy if exists "fee_discounts select" on public.fee_discounts;
create policy "fee_discounts select" on public.fee_discounts for SELECT to authenticated
  using ((owns_class(class_id))
    OR (((student_id = ( SELECT auth.uid() AS uid)) OR owns_class(class_id))));

-- fee discounts: managers write
drop policy if exists "fee_discounts insert" on public.fee_discounts;
create policy "fee_discounts insert" on public.fee_discounts for INSERT to authenticated
  with check (((owns_class(class_id) AND (EXISTS ( SELECT 1
   FROM class_members m
  WHERE ((m.class_id = fee_discounts.class_id) AND (m.student_id = fee_discounts.student_id)))))));

-- fee discounts: managers write
drop policy if exists "fee_discounts update" on public.fee_discounts;
create policy "fee_discounts update" on public.fee_discounts for UPDATE to authenticated
  using ((owns_class(class_id)))
  with check (((owns_class(class_id) AND (EXISTS ( SELECT 1
   FROM class_members m
  WHERE ((m.class_id = fee_discounts.class_id) AND (m.student_id = fee_discounts.student_id)))))));

-- fee discounts: managers write
drop policy if exists "fee_discounts delete" on public.fee_discounts;
create policy "fee_discounts delete" on public.fee_discounts for DELETE to authenticated
  using ((owns_class(class_id)));

-- fee records: admin writes + fee records: class managers read + fee records: own or admin read
drop policy if exists "fee_records select" on public.fee_records;
create policy "fee_records select" on public.fee_records for SELECT to authenticated
  using ((is_admin())
    OR (((class_id IS NOT NULL) AND owns_class(class_id)))
    OR (((student_id = ( SELECT auth.uid() AS uid)) OR is_admin())));

-- fee records: admin writes + fee records: class managers add
drop policy if exists "fee_records insert" on public.fee_records;
create policy "fee_records insert" on public.fee_records for INSERT to authenticated
  with check ((is_admin())
    OR (((class_id IS NOT NULL) AND owns_class(class_id) AND (EXISTS ( SELECT 1
   FROM class_members m
  WHERE ((m.class_id = fee_records.class_id) AND (m.student_id = fee_records.student_id)))))));

-- fee records: admin writes + fee records: class managers update
drop policy if exists "fee_records update" on public.fee_records;
create policy "fee_records update" on public.fee_records for UPDATE to authenticated
  using ((is_admin())
    OR (((class_id IS NOT NULL) AND owns_class(class_id))))
  with check ((is_admin())
    OR (((class_id IS NOT NULL) AND owns_class(class_id) AND (EXISTS ( SELECT 1
   FROM class_members m
  WHERE ((m.class_id = fee_records.class_id) AND (m.student_id = fee_records.student_id)))))));

-- fee records: admin writes
drop policy if exists "fee_records delete" on public.fee_records;
create policy "fee_records delete" on public.fee_records for DELETE to authenticated
  using ((is_admin()));

-- ielts items: everyone reads published (the admin's read is already inside it)
drop policy if exists "ielts_items select" on public.ielts_items;
create policy "ielts_items select" on public.ielts_items for SELECT to anon, authenticated
  using (((published OR is_admin())));

-- ielts items: admin all
drop policy if exists "ielts_items insert" on public.ielts_items;
create policy "ielts_items insert" on public.ielts_items for INSERT to authenticated
  with check ((is_admin()));

-- ielts items: admin all
drop policy if exists "ielts_items update" on public.ielts_items;
create policy "ielts_items update" on public.ielts_items for UPDATE to authenticated
  using ((is_admin()))
  with check ((is_admin()));

-- ielts items: admin all
drop policy if exists "ielts_items delete" on public.ielts_items;
create policy "ielts_items delete" on public.ielts_items for DELETE to authenticated
  using ((is_admin()));

-- lesson notes: class reads shared teacher notes + lesson notes: own
drop policy if exists "lesson_notes select" on public.lesson_notes;
create policy "lesson_notes select" on public.lesson_notes for SELECT to authenticated
  using ((((shared AND is_member(class_id) AND (EXISTS ( SELECT 1
   FROM profiles p
  WHERE ((p.id = lesson_notes.author_id) AND (p.role = ANY (ARRAY['teacher'::text, 'admin'::text])))))) OR (teaches_class(class_id) AND (EXISTS ( SELECT 1
   FROM profiles p
  WHERE ((p.id = lesson_notes.author_id) AND (p.role = ANY (ARRAY['teacher'::text, 'admin'::text]))))))))
    OR ((author_id = ( SELECT auth.uid() AS uid))));

-- lesson notes: own
drop policy if exists "lesson_notes insert" on public.lesson_notes;
create policy "lesson_notes insert" on public.lesson_notes for INSERT to authenticated
  with check ((((author_id = ( SELECT auth.uid() AS uid)) AND (EXISTS ( SELECT 1
   FROM class_sessions s
  WHERE ((s.id = lesson_notes.session_id) AND (s.class_id = lesson_notes.class_id)))) AND (teaches_class(class_id) OR is_member(class_id)))));

-- lesson notes: own
drop policy if exists "lesson_notes update" on public.lesson_notes;
create policy "lesson_notes update" on public.lesson_notes for UPDATE to authenticated
  using (((author_id = ( SELECT auth.uid() AS uid))))
  with check ((((author_id = ( SELECT auth.uid() AS uid)) AND (EXISTS ( SELECT 1
   FROM class_sessions s
  WHERE ((s.id = lesson_notes.session_id) AND (s.class_id = lesson_notes.class_id)))) AND (teaches_class(class_id) OR is_member(class_id)))));

-- lesson notes: own
drop policy if exists "lesson_notes delete" on public.lesson_notes;
create policy "lesson_notes delete" on public.lesson_notes for DELETE to authenticated
  using (((author_id = ( SELECT auth.uid() AS uid))));

-- materials member reads + materials owner all + materials teacher reads
drop policy if exists "materials select" on public.materials;
create policy "materials select" on public.materials for SELECT to public
  using ((is_member(class_id))
    OR (owns_class(class_id))
    OR (teaches_class(class_id)));

-- materials owner all
drop policy if exists "materials insert" on public.materials;
create policy "materials insert" on public.materials for INSERT to public
  with check ((owns_class(class_id)));

-- materials owner all
drop policy if exists "materials update" on public.materials;
create policy "materials update" on public.materials for UPDATE to public
  using ((owns_class(class_id)))
  with check ((owns_class(class_id)));

-- materials owner all
drop policy if exists "materials delete" on public.materials;
create policy "materials delete" on public.materials for DELETE to public
  using ((owns_class(class_id)));

-- pig pens: admin all + pig pens: student reads own
drop policy if exists "pig_pens select" on public.pig_pens;
create policy "pig_pens select" on public.pig_pens for SELECT to authenticated
  using ((is_admin())
    OR (((student_id = ( SELECT auth.uid() AS uid)) OR ( SELECT is_admin() AS is_admin))));

-- pig pens: admin all
drop policy if exists "pig_pens insert" on public.pig_pens;
create policy "pig_pens insert" on public.pig_pens for INSERT to authenticated
  with check ((is_admin()));

-- pig pens: admin all
drop policy if exists "pig_pens update" on public.pig_pens;
create policy "pig_pens update" on public.pig_pens for UPDATE to authenticated
  using ((is_admin()))
  with check ((is_admin()));

-- pig pens: admin all
drop policy if exists "pig_pens delete" on public.pig_pens;
create policy "pig_pens delete" on public.pig_pens for DELETE to authenticated
  using ((is_admin()));

-- posts admin all + posts public read
drop policy if exists "posts select" on public.posts;
create policy "posts select" on public.posts for SELECT to public
  using ((is_admin())
    OR (((published AND ((published_at IS NULL) OR (published_at <= now()))) OR (author_id = ( SELECT auth.uid() AS uid)) OR ( SELECT is_admin() AS is_admin))));

-- posts admin all + posts teacher drafts
drop policy if exists "posts insert" on public.posts;
create policy "posts insert" on public.posts for INSERT to public
  with check ((is_admin())
    OR ((( SELECT is_teacher() AS is_teacher) AND (author_id = ( SELECT auth.uid() AS uid)) AND (published = false))));

-- posts admin all + posts teacher edits own drafts
drop policy if exists "posts update" on public.posts;
create policy "posts update" on public.posts for UPDATE to public
  using ((is_admin())
    OR ((( SELECT is_teacher() AS is_teacher) AND (author_id = ( SELECT auth.uid() AS uid)) AND (published = false))))
  with check ((is_admin())
    OR (((author_id = ( SELECT auth.uid() AS uid)) AND (published = false))));

-- posts admin all + posts teacher deletes own drafts
drop policy if exists "posts delete" on public.posts;
create policy "posts delete" on public.posts for DELETE to public
  using ((is_admin())
    OR ((( SELECT is_teacher() AS is_teacher) AND (author_id = ( SELECT auth.uid() AS uid)) AND (published = false))));

-- profiles admin all + profiles read
drop policy if exists "profiles select" on public.profiles;
create policy "profiles select" on public.profiles for SELECT to public
  using ((is_admin())
    OR (((id = ( SELECT auth.uid() AS uid)) OR ( SELECT is_admin() AS is_admin) OR teaches_student(id))));

-- profiles admin all
drop policy if exists "profiles insert" on public.profiles;
create policy "profiles insert" on public.profiles for INSERT to public
  with check ((is_admin()));

-- profiles admin all + profiles self edit + profiles teacher edits own students
drop policy if exists "profiles update" on public.profiles;
create policy "profiles update" on public.profiles for UPDATE to public
  using ((is_admin())
    OR ((id = ( SELECT auth.uid() AS uid)))
    OR ((teaches_student(id) AND (role = 'student'::text))))
  with check ((is_admin())
    OR (((id = ( SELECT auth.uid() AS uid)) AND (role = ( SELECT my_role() AS my_role)) AND (status = ( SELECT my_status() AS my_status))))
    OR (((role = 'student'::text) AND (status = 'active'::text))));

-- profiles admin all
drop policy if exists "profiles delete" on public.profiles;
create policy "profiles delete" on public.profiles for DELETE to public
  using ((is_admin()));

-- site settings: everyone reads (the admin's read is already inside it)
drop policy if exists "site_settings select" on public.site_settings;
create policy "site_settings select" on public.site_settings for SELECT to anon, authenticated
  using ((true));

-- site settings: admin writes
drop policy if exists "site_settings insert" on public.site_settings;
create policy "site_settings insert" on public.site_settings for INSERT to authenticated
  with check ((is_admin()));

-- site settings: admin writes
drop policy if exists "site_settings update" on public.site_settings;
create policy "site_settings update" on public.site_settings for UPDATE to authenticated
  using ((is_admin()))
  with check ((is_admin()));

-- site settings: admin writes
drop policy if exists "site_settings delete" on public.site_settings;
create policy "site_settings delete" on public.site_settings for DELETE to authenticated
  using ((is_admin()));

-- speaking attempts: admin all + speaking attempts: read own, taught or admin
drop policy if exists "speaking_attempts select" on public.speaking_attempts;
create policy "speaking_attempts select" on public.speaking_attempts for SELECT to authenticated
  using ((is_admin())
    OR (((user_id = ( SELECT auth.uid() AS uid)) OR ( SELECT is_admin() AS is_admin) OR teaches_student(user_id))));

-- speaking attempts: admin all
drop policy if exists "speaking_attempts insert" on public.speaking_attempts;
create policy "speaking_attempts insert" on public.speaking_attempts for INSERT to authenticated
  with check ((is_admin()));

-- speaking attempts: admin all
drop policy if exists "speaking_attempts update" on public.speaking_attempts;
create policy "speaking_attempts update" on public.speaking_attempts for UPDATE to authenticated
  using ((is_admin()))
  with check ((is_admin()));

-- speaking attempts: admin all + speaking attempts: owner deletes
drop policy if exists "speaking_attempts delete" on public.speaking_attempts;
create policy "speaking_attempts delete" on public.speaking_attempts for DELETE to authenticated
  using ((is_admin())
    OR (((user_id = ( SELECT auth.uid() AS uid)) OR ( SELECT is_admin() AS is_admin))));

-- submissions student reads own + submissions teacher all
drop policy if exists "submissions select" on public.submissions;
create policy "submissions select" on public.submissions for SELECT to public
  using (((student_id = ( SELECT auth.uid() AS uid)))
    OR (teaches_assignment(assignment_id)));

-- submissions student inserts own + submissions teacher all
drop policy if exists "submissions insert" on public.submissions;
create policy "submissions insert" on public.submissions for INSERT to public
  with check ((((student_id = ( SELECT auth.uid() AS uid)) AND (score IS NULL) AND (feedback IS NULL) AND (graded_at IS NULL) AND (EXISTS ( SELECT 1
   FROM assignments a
  WHERE ((a.id = submissions.assignment_id) AND is_member(a.class_id))))))
    OR (teaches_assignment(assignment_id)));

-- submissions student edits until graded + submissions teacher all
drop policy if exists "submissions update" on public.submissions;
create policy "submissions update" on public.submissions for UPDATE to public
  using ((((student_id = ( SELECT auth.uid() AS uid)) AND (graded_at IS NULL)))
    OR (teaches_assignment(assignment_id)))
  with check ((((student_id = ( SELECT auth.uid() AS uid)) AND (score IS NULL) AND (feedback IS NULL) AND (graded_at IS NULL) AND (EXISTS ( SELECT 1
   FROM assignments a
  WHERE ((a.id = submissions.assignment_id) AND is_member(a.class_id))))))
    OR (teaches_assignment(assignment_id)));

-- submissions teacher all
drop policy if exists "submissions delete" on public.submissions;
create policy "submissions delete" on public.submissions for DELETE to public
  using ((teaches_assignment(assignment_id)));

-- teacher payouts: admin writes + teacher payouts: read
drop policy if exists "teacher_payouts select" on public.teacher_payouts;
create policy "teacher_payouts select" on public.teacher_payouts for SELECT to authenticated
  using ((is_admin())
    OR (((teacher_id = ( SELECT auth.uid() AS uid)) OR is_admin())));

-- teacher payouts: admin writes
drop policy if exists "teacher_payouts insert" on public.teacher_payouts;
create policy "teacher_payouts insert" on public.teacher_payouts for INSERT to authenticated
  with check ((is_admin()));

-- teacher payouts: admin writes
drop policy if exists "teacher_payouts update" on public.teacher_payouts;
create policy "teacher_payouts update" on public.teacher_payouts for UPDATE to authenticated
  using ((is_admin()))
  with check ((is_admin()));

-- teacher payouts: admin writes
drop policy if exists "teacher_payouts delete" on public.teacher_payouts;
create policy "teacher_payouts delete" on public.teacher_payouts for DELETE to authenticated
  using ((is_admin()));

-- writing attempts: admin all + writing attempts: read own, taught or admin
drop policy if exists "writing_attempts select" on public.writing_attempts;
create policy "writing_attempts select" on public.writing_attempts for SELECT to authenticated
  using ((is_admin())
    OR (((user_id = ( SELECT auth.uid() AS uid)) OR ( SELECT is_admin() AS is_admin) OR teaches_student(user_id))));

-- writing attempts: admin all
drop policy if exists "writing_attempts insert" on public.writing_attempts;
create policy "writing_attempts insert" on public.writing_attempts for INSERT to authenticated
  with check ((is_admin()));

-- writing attempts: admin all
drop policy if exists "writing_attempts update" on public.writing_attempts;
create policy "writing_attempts update" on public.writing_attempts for UPDATE to authenticated
  using ((is_admin()))
  with check ((is_admin()));

-- writing attempts: admin all + writing attempts: owner deletes
drop policy if exists "writing_attempts delete" on public.writing_attempts;
create policy "writing_attempts delete" on public.writing_attempts for DELETE to authenticated
  using ((is_admin())
    OR (((user_id = ( SELECT auth.uid() AS uid)) OR ( SELECT is_admin() AS is_admin))));

commit;
