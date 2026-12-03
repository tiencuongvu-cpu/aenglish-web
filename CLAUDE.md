# CLAUDE.md – An English web app

## Who you work with
The owner is Vu (An Vũ), an English-teacher-education student, not a programmer. Explain every change in short, simple Vietnamese. Ask before anything irreversible: deleting data, changing the live site's environment, running SQL that drops or rewrites tables, or anything that costs money.

## Product
Classroom platform for anenglish.vn. Roles: teacher (Vu) and student. UI text is Vietnamese; lesson content is English. Materials are self-written to CEFR; never add Cambridge copyrighted material, logos, or claims of being an official Cambridge centre.

## Stack
- Next.js 15 App Router, TypeScript, Tailwind v4 (shared classes in `src/app/globals.css`: card, btn, btn-ghost, btn-danger, input, label, h1, h2, badge).
- Supabase: Auth (students log in with a username mapped to `<username>@STUDENT_EMAIL_DOMAIN`), Postgres with Row Level Security, private Storage buckets `materials` (`<class_id>/...`) and `submissions` (`<student_id>/...`).
- Hosting: Hostinger Web App, auto-deploys from the GitHub main branch.

## Code map
- `supabase/schema.sql` – whole schema + RLS + storage policies; idempotent, safe to rerun. Schema changes: add a new file `supabase/migrations/NNN-description.sql` and tell Vu to run it in the SQL Editor.
- `src/lib/supabase/server.ts` – `createClient()` (acts as the user, RLS applies) and `createAdminClient()` (service role, server-only, only for creating/resetting/deleting accounts after a teacher check).
- `src/lib/auth.ts` – `requireRole()` for pages; `loginToEmail()`.
- `src/app/teacher/actions.ts` – all teacher server actions; every one starts with `teacherClient()`.
- Uploads go browser → Supabase Storage directly (`MaterialUpload`, `SubmissionForm`), never through server actions.

## Rules
- Never commit `.env*` files or print the service role key.
- Every new table gets RLS enabled and policies in the same change.
- Run `npm run build` before every push; fix all type and lint errors.
- Keep pages server components; use client components only for interactivity.
