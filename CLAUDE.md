# CLAUDE.md – Aenglish web app

## Who you work with
The owner is Vu (An Vũ), an English-teacher-education student, not a programmer. Explain every change in short, simple Vietnamese. Ask before anything irreversible: deleting data, changing the live site's environment, running SQL that drops or rewrites tables, or anything that costs money.

## Product
Public site + classroom platform for aenglish.online. Roles: admin (Vu; approves teachers, publishes posts), teacher (self-registers, status pending until the admin approves; owns their classes), student (self-registers and joins a class by 6-char join code, or is created by a teacher with a username). **Everything on the site is English**: UI text, routes, lessons, posts, shout-outs, feedback, sample/demo data (Vu's rule, 2026-12-04). Chat with Vu in Vietnamese. Materials are self-written to CEFR; never add Cambridge copyrighted material, logos, or claims of being an official Cambridge centre.

## Stack
- Next.js 15 App Router, TypeScript, Tailwind v4. Design "The Weekly" (2026-12-04): cream `paper` background, `ink` text and 2px ink outlines with offset "pop" shadows, indigo `brand`, `tang` (tangerine) for actions/celebration, `lime` highlighter, plus `sky`, `lilac`, `butter`, `rose`; one colour per CEFR level lv-a2/lv-b1/lv-b2/lv-c1 (`levelColor()` in `src/lib/format.ts`). Shared classes in `src/app/globals.css`: container-x, card, card-pop, btn (+ btn-accent/btn-lime/btn-white modifiers), btn-ghost, btn-soft, btn-lg, btn-danger, input, label, h1, h2, section-title, eyebrow, badge, chip, marker, paper-grid, dot-grid. Fonts: Plus Jakarta Sans body, Fraunces headings via `font-display`, Patrick Hand via `font-hand` only for Hall of Fame notes (`ShoutoutBoard`). Never use Cambridge logos, shield or marks.
- Supabase: Auth (students log in with a username mapped to `<username>@STUDENT_EMAIL_DOMAIN`), Postgres with Row Level Security, private Storage buckets `materials` (`<class_id>/...`) and `submissions` (`<student_id>/...`).
- Hosting: Hostinger Web App, auto-deploys from the GitHub main branch.

## Code map
- `supabase/schema.sql` – whole schema + RLS + storage policies; idempotent, safe to rerun. Schema changes: add a new file `supabase/migrations/NNN-description.sql` and tell Vu to run it in the SQL Editor.
- `src/lib/supabase/server.ts` – `createClient()` (acts as the user, RLS applies) and `createAdminClient()` (service role, server-only, only for creating/resetting/deleting accounts after a teacher check).
- `src/lib/auth.ts` – `requireRole()` for pages ("teacher" also admits an active admin), `homeFor()` decides where each role lands, `loginToEmail()`.
- Public pages: `/` (home), `/library` + `/library/[slug]` (posts), `/hall-of-fame`, `/courses`, `/level-test`, `/about`, `/contact` (writes to `messages`, migration 002, read in `/admin`), `/privacy`, `/terms` (`PolicyPage`), custom `not-found`/`error`/`loading`, `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, one shared sign-in `/login` (redirects by role via `homeFor`), sign-up `/join` (students) and `/teach` (teachers) (`AuthPanel`, actions in `src/app/auth/actions.ts`), `/pending` for unapproved teachers. App: `/student`, `/teacher`, `/teacher/posts`, `/admin`. Old Vietnamese URLs redirect in `next.config.ts`.
- Lesson format for post bodies: `src/lib/lesson.ts` (## headings, - bullets, > tips, `word :: meaning :: example` vocab cards, `? question` + `( )`/`(x)` quizzes), rendered by `LessonBody`. Site copy lives in `src/lib/content/site.ts`.
- Demo mode: `NEXT_PUBLIC_DEMO_MODE=1` swaps Supabase for an in-memory mock (`src/lib/demo/`) with fixtures; sign in as any fixture user with any password. Writes (insert/update/upsert/delete) are kept in memory until the server restarts; `createAdminClient()` in demo sees every row. `supabase/demo-data.sql` is GENERATED from the fixtures by `scripts/build-demo-sql.ts`; edit fixtures, then regenerate.
- `class_leaderboard(cid)` (security definer, migration 001) lets students see their class ranking without reading other students' work.
- `supabase/demo-data.sql` (generated) seeds demo accounts (metadata `demo: true`, password Demo@2026); `demo-data-remove.sql` deletes them. Remove before real classes start.
- 2026 news archive: one lesson per week (from Jan 2026) in `content/news-2026/NN-slug.md` (front matter: title, slug, date = Monday of the week, level, excerpt, source). `scripts/build-news-2026.ts` generates `src/lib/content/news-2026.ts` (demo mode) and `supabase/news-2026.sql` (run once on the real site). `/library` groups posts by month once there are more than 9.
- `posts` table: kinds news/blog/shoutout. Teachers write drafts (`src/app/teacher/post-actions.ts`), only the admin publishes (`src/app/admin/actions.ts`).
- Admin area `/admin/*` (layout + `AdminNav`): overview, `posts` (+ `posts/[id]` editor, "new" creates; `AdminPostEditor` has insert buttons and preview), `site` (editable site text), `people` (+ `[id]`), `classes`, `game`, `messages`. All admin server actions in `src/app/admin/actions.ts` start with `adminCtx()`.
- Editable site text: `site_settings` table (migration 003), read with `getSettings()` in `src/lib/content/settings.ts` (defaults from `site.ts`, saved values override; lists replaced whole). Sections and their form fields are defined in `src/components/admin/SettingsForm.tsx` (SECTIONS). Add a new editable text = add a key to `Settings`/`DEFAULT_SETTINGS` and a section in SettingsForm and the site page list.
- Pig Talk game: rules in `src/lib/pig/engine.ts` (stages, kg delta, streak, hunger), coach in `src/lib/pig/coach.ts` (rule-based built-in coach by default, free; optional free AI tier via any OpenAI-compatible API, `AI_API_KEY`/`AI_BASE_URL`/`AI_MODEL`, Groq by default, JSON mode + zod validation, daily budget `AI_DAILY_LIMIT`; any AI error or 429 falls back to the built-in coach), API `src/app/api/pig/route.ts` (server computes and saves scores with the service role; daily limit and duplicate-answer guard), UI `src/components/pig/*` (`PigGame`, `useVoice` one-tap speech-to-text + recording, `PigLauncher` floating button + `<dialog>` window mounted in the root layout, `PigBoard` for Hall of Fame/home). Topics = latest 12 published news posts. `pig_pens` table + `pig_leaderboard()` (public, given name only, opt-out `show_on_board`, admin `hidden`).
- `src/app/teacher/actions.ts` – all teacher server actions; every one starts with `teacherCtx()`/`teacherClient()` (active teacher or admin), and student account actions check class ownership.
- Uploads go browser → Supabase Storage directly (`MaterialUpload`, `SubmissionForm`), never through server actions.

## Rules
- Never commit `.env*` files or print the service role key.
- Every new table gets RLS enabled and policies in the same change.
- Run `npm run build` before every push; fix all type and lint errors.
- Keep pages server components; use client components only for interactivity.
