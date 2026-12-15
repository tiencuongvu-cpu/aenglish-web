-- 018: security hardening before go-live (15 Dec 2026). Safe to run more than once.
-- Nothing is deleted from any table. Three rules get stricter and four helper functions lose
-- visitor access; every page keeps working as before.

-- 1. Contact and free-trial forms: visitors no longer write to `messages` straight through the
--    public API (that skipped the site's checks and limits). The site's server saves the forms
--    after checking them (src/app/contact/actions.ts, src/app/trial/actions.ts).
drop policy if exists "messages: anyone can send" on public.messages;

-- 2. Teachers can add only student accounts to their classes (before: any account id).
create schema if not exists private;
create or replace function private.is_student(uid uuid)
returns boolean language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.profiles where id = uid and role = 'student'); $$;
revoke all on function private.is_student(uuid) from public;
grant usage on schema private to authenticated;
grant execute on function private.is_student(uuid) to authenticated;
alter policy "members owner all" on public.class_members
  using (public.owns_class(class_id))
  with check (public.owns_class(class_id) and private.is_student(student_id));

-- 3. A student can't move a hand-in to a task of a class they are not in.
alter policy "submissions student edits until graded" on public.submissions
  using ((student_id = auth.uid()) and (graded_at is null))
  with check (
    (student_id = auth.uid()) and (score is null) and (feedback is null) and (graded_at is null)
    and exists (select 1 from public.assignments a where a.id = submissions.assignment_id and public.is_member(a.class_id))
  );

-- 4. Helper functions that visitors (not signed in) never need. Trigger functions still run as triggers.
revoke execute on function public.guard_can_create_classes() from public, anon, authenticated;
revoke execute on function public.guard_is_test() from public, anon, authenticated;
revoke execute on function public.can_see_fee(uuid) from public, anon;
revoke execute on function public.manages_fee(uuid) from public, anon;

-- password_reset_log has RLS on and no policies on purpose: only the server (service role) uses it.
