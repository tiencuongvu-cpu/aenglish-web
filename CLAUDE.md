# CLAUDE.md – An English web app

## Who you work with
The owner is Vu (An Vũ), an English-teacher-education student, not a programmer. Explain every change in short, simple Vietnamese. Ask before anything irreversible: deleting data, changing the live site's environment, running SQL that drops or rewrites tables, or anything that costs money.

## Product
Public site + classroom platform for anenglish.vn. Roles: admin (Vu; approves teachers, publishes posts), teacher (self-registers, status pending until the admin approves; owns their classes), student (self-registers and joins a class by 6-char join code, or is created by a teacher with a username). UI text is Vietnamese; lesson content is English. Materials are self-written to CEFR; never add Cambridge copyrighted material, logos, or claims of being an official Cambridge centre.

## Stack
- Next.js 15 App Router, TypeScript, Tailwind v4 (bright international ed-tech style: white + royal blue `brand`, `coral` for celebrations, `sun` yellow highlights, `mint`, one colour per CEFR level lv-a2/lv-b1/lv-b2/lv-c1; pill buttons; shared classes in `src/app/globals.css`: container-x, card, btn, btn-accent, btn-ghost, btn-outline-light, btn-lg, btn-danger, input, label, h1, h2, section-title, badge, eyebrow, paper-grid; fonts Be Vietnam Pro body, Lexend headings via `font-display`, Patrick Hand via `font-hand` only for the hand-drawn shout-out board `ShoutoutBoard`). Never use Cambridge logos, shield or marks.
- Supabase: Auth (students log in with a username mapped to `<username>@STUDENT_EMAIL_DOMAIN`), Postgres with Row Level Security, private Storage buckets `materials` (`<class_id>/...`) and `submissions` (`<student_id>/...`).
- Hosting: Hostinger Web App, auto-deploys from the GitHub main branch.

## Code map
- `supabase/schema.sql` – whole schema + RLS + storage policies; idempotent, safe to rerun. Schema changes: add a new file `supabase/migrations/NNN-description.sql` and tell Vu to run it in the SQL Editor.
- `src/lib/supabase/server.ts` – `createClient()` (acts as the user, RLS applies) and `createAdminClient()` (service role, server-only, only for creating/resetting/deleting accounts after a teacher check).
- `src/lib/auth.ts` – `requireRole()` for pages ("teacher" also admits an active admin), `homeFor()` decides where each role lands, `loginToEmail()`.
- Public pages: `/` (home), `/tin-tuc` (posts), one shared sign-in `/dang-nhap` (redirects by role via `homeFor`), sign-up portals `/hoc-vien` and `/giao-vien` (`AuthPanel`, actions in `src/app/auth/actions.ts`).
- `supabase/demo-data.sql` seeds demo accounts (metadata `demo: true`, password Demo@2026); `demo-data-remove.sql` deletes them. Remove before real classes start.
- `posts` table: kinds news/blog/shoutout. Teachers write drafts (`src/app/teacher/post-actions.ts`), only the admin publishes (`src/app/quan-tri/actions.ts`).
- `src/app/teacher/actions.ts` – all teacher server actions; every one starts with `teacherCtx()`/`teacherClient()` (active teacher or admin), and student account actions check class ownership.
- Uploads go browser → Supabase Storage directly (`MaterialUpload`, `SubmissionForm`), never through server actions.

## Rules
- Never commit `.env*` files or print the service role key.
- Every new table gets RLS enabled and policies in the same change.
- Run `npm run build` before every push; fix all type and lint errors.
- Keep pages server components; use client components only for interactivity.
