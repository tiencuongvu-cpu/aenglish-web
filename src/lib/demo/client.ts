/**
 * Demo mode: a tiny in-memory stand-in for the Supabase client, so the whole site can be
 * previewed with sample data and no database (set NEXT_PUBLIC_DEMO_MODE=1).
 * It supports only the query features this app uses. Changes are kept in memory until the
 * server restarts, so the admin pages and the game can be tried out; nothing reaches a database.
 */
import { demoAdsat } from "./adsat";
import { NEWS_2026 } from "@/lib/content/news-2026";
import { STUDY_TIPS } from "@/lib/content/tips";
import { NEWS_LESSON_BODY, SAMPLE_POSTS } from "@/lib/content/sample-posts";
import { demoWritingAttempts } from "./writing";
import { demoPlanTasks, demoLessonResults, demoLessonWritings, demoLevelChecks, demoPigAnswers, demoPostViews, demoStudyLog, demoTestAttempts, demoWordBank } from "./study";
import { demoIeltsSubmission, demoIeltsTask, demoNotes, demoSpeakingAttempts, demoSummaries } from "./speaking";
import {
  FX_ASSIGNMENTS,
  FX_CLASSES,
  FX_MATERIALS,
  FX_MEMBERS,
  FX_ADSAT,
  FX_PROFILES,
  FX_SUBMISSIONS,
} from "./fixtures";
import { C1, C2, C3 } from "./fixtures";
import { formView } from "@/lib/assessment-entries";
import { demoFees } from "./fees";
import { boardName, computePoints, percentFor } from "@/lib/points";

const T = (n: number) => `d0000000-0000-4000-8000-00000000000${n}`;

type Row = Record<string, unknown>;
const DEMO_STUDENT_EMAILS: Record<string, string> = { minhanh: "minhanh.nguyen@example.com", ducthang: "thang.tran@example.com", "nam.adsat": "nam.vu@example.com" };
const HOUR = 3600_000;
const iso = (hoursFromNow: number) => new Date(Date.now() + hoursFromNow * HOUR).toISOString();

function db(): Record<string, Row[]> {
  return {
    // `email` is the sign-in (auth) email; username accounts have none (the internal address is used).
    // contact_email = "Email for tasks and messages": two username students already added one, so the
    // task emails and the weekly story email can be tried; the other username students have none yet.
    profiles: [...FX_PROFILES, ...FX_ADSAT].map((p) => ({ ...p, school: p.school ?? "aenglish", contact_email: DEMO_STUDENT_EMAILS[p.username ?? ""] ?? null, can_create_classes: true, is_test: false, created_at: iso(-24 * 20) })),
    classes: FX_CLASSES.map((c) => ({ ...c, course: c.id === C1 ? "B2" : c.id === C3 ? "A2" : null, created_at: iso(-24 * 20), ...(c.id === C1 ? { fee_amount: 1_500_000, fee_cycle: "month", fee_due_day: 5, fee_early_until: "2026-12-31", fee_early_percent: 30, teacher_share: 40 } : {}) })),
    ...demoFees(),
    // Aenglish points (migration 020): two teacher awards; and last month's teacher pay for An.
    points_ledger: [
      { id: "dp000000-0000-4000-8000-000000000001", student_id: FX_MEMBERS[0].student_id, points: 50, kind: "award", reason: "Best Task 2 essay this week", fee_id: null, created_by: FX_CLASSES[0].teacher_id, created_at: iso(-24 * 2) },
      { id: "dp000000-0000-4000-8000-000000000002", student_id: FX_MEMBERS[1].student_id, points: 30, kind: "award", reason: "Helped classmates with Part 2 notes", fee_id: null, created_by: FX_CLASSES[0].teacher_id, created_at: iso(-24 * 4) },
    ],
    teacher_payouts: [{ id: "dq000000-0000-4000-8000-000000000001", teacher_id: FX_CLASSES[0].teacher_id, month: new Date(Date.now() - 24 * 3600_000 * 30).toISOString().slice(0, 7), amount: 3_000_000, paid_on: iso(-24 * 12).slice(0, 10), method: "bank", note: null, created_by: null, created_at: iso(-24 * 12) }],
    class_members: FX_MEMBERS.map((m) => ({ ...m, joined_at: iso(-24 * 19) })),
    // Trần Thu Hà helps An mark the Speaking Club (a "marking only" teacher, migration 012).
    class_teachers: [{ class_id: C2, teacher_id: T(2), role: "marking", share_pct: 0, added_by: T(1), added_at: iso(-24 * 5) }],
    materials: FX_MATERIALS.map((m) => ({
      ...m,
      storage_path: m.kind === "file" ? `${m.class_id}/sample.pdf` : null,
      created_at: iso(-24 * m.daysAgo),
    })),
    assignments: [...FX_ASSIGNMENTS.map((a) => ({ ...a, due_at: iso(24 * a.dueDays), created_at: iso(-24 * a.createdDays) })), demoIeltsTask(), ...demoPlanTasks(C1, FX_MEMBERS[0].student_id).tasks],
    submissions: FX_SUBMISSIONS.map((s) => ({
      ...s,
      file_path: null,
      audio_path: null,
      submitted_at: iso(-s.submittedHoursAgo),
      graded_at: s.gradedHoursAgo == null ? null : iso(-s.gradedHoursAgo),
    }) as Row).concat([demoIeltsSubmission(), ...demoPlanTasks(C1, FX_MEMBERS[0].student_id).subs]),
    posts: (SAMPLE_POSTS.map((p, i) => ({
      id: `dp000000-0000-4000-8000-00000000000${i}`,
      ...p,
      author_id: p.author === "an" ? FX_PROFILES[0].id : FX_PROFILES[1].id,
      published_at: p.published ? iso(-p.hoursAgo) : null,
      created_at: iso(-p.hoursAgo - 1),
    })) as Row[]).concat(
      // the 2026 news archive (supabase/news-2026.sql on the real site)
      NEWS_2026.map((l, i) => ({
        id: `dn000000-0000-4000-8000-${String(i + 1).padStart(12, "0")}`,
        kind: "news" as const,
        title: l.title,
        slug: l.slug,
        excerpt: l.excerpt,
        body: l.body,
        level: l.level,
        author: "an" as const,
        published: true,
        hoursAgo: 0,
        author_id: FX_PROFILES[0].id,
        published_at: `${l.date}T00:00:00.000Z`,
        created_at: `${l.date}T00:00:00.000Z`,
      })) as Row[],
      demoPlannedPosts(),
      // Study tips (supabase/tips.sql on the real site)
      STUDY_TIPS.map((t, i) => ({
        id: `dt000000-0000-4000-8000-${String(i + 1).padStart(12, "0")}`,
        kind: "blog" as const,
        title: t.title,
        slug: t.slug,
        excerpt: t.excerpt,
        body: t.body,
        level: t.level,
        tags: t.tags,
        author: "an" as const,
        published: true,
        hoursAgo: 0,
        author_id: FX_PROFILES[0].id,
        published_at: new Date(Date.UTC(2026, 11, 17, 13, 0) - i * 60000).toISOString(),
        created_at: new Date(Date.UTC(2026, 11, 17, 13, 0) - i * 60000).toISOString(),
      })) as Row[],
    ),
    pig_pens: demoPens(),
    writing_attempts: demoWritingAttempts().map((r) => ({ teacher_scores: null, ...r })),
    speaking_attempts: demoSpeakingAttempts().map((r) => ({ teacher_scores: null, ...r })),
    test_attempts: demoTestAttempts(),
    student_notes: demoNotes(),
    progress_summaries: demoSummaries(),
    lesson_results: demoLessonResults(),
    level_checks: demoLevelChecks(),
    lesson_writings: demoLessonWritings(),
    pig_answers: demoPigAnswers(),
    study_log: demoStudyLog(),
    word_bank: demoWordBank(),
    post_views: demoPostViews(),
    // Admin > Marketing (updates 034 + 035): a few ticks, one task cô An added, and channel numbers, so the dashboard can be tried.
    admin_tasks: [
      { id: "dd000000-0000-4000-8000-000000000001", module: "marketing", stage: "s1", kind: "milestone", title: "Set up the Claude Marketing Agent", detail: null, owner: "An", due_on: "2026-12-19", status: "done", priority: 2, checklist: [], link: "/admin/marketing/guide", ref_key: "marketing:mkt.o.setup", sort: 0, reminded: [], repeat: "none", done_at: iso(-2), created_at: iso(-6), updated_at: iso(-2) },
      { id: "dd000000-0000-4000-8000-000000000002", module: "marketing", stage: null, kind: "task", title: "Answer and follow up enquiries", detail: null, owner: "An", due_on: null, status: "done", priority: 2, checklist: [], link: "/admin/messages", ref_key: "marketing:mkt.d.followup", sort: 0, reminded: [], repeat: "daily", done_at: iso(-30), created_at: iso(-30), updated_at: iso(-30) },
      { id: "dd000000-0000-4000-8000-000000000003", module: "marketing", stage: null, kind: "task", title: "Visit the English club at Chu Van An school", detail: "Bring the QR code to the level check.", owner: "An", due_on: "2026-12-22", status: "todo", priority: 2, checklist: [], link: "/level-test", ref_key: null, sort: 0, reminded: [], repeat: "none", done_at: null, created_at: iso(-4), updated_at: iso(-4) },
    ],
    marketing_numbers: ([
      ["2026-12-01", "tiktok", 0, 5, 180, 3],
      ["2026-12-01", "facebook", 0, 3, 420, 2],
      ["2026-12-08", "tiktok", 0, 5, 260, 4],
      ["2026-12-08", "fb_group", 0, 2, 95, 1],
      ["2026-12-08", "youtube", 0, 1, 40, 0],
    ] as const).map(([week_start, channel, spend, posts, followers, leads], i) => ({
      id: `dc000000-0000-4000-8000-00000000000${i + 1}`,
      week_start,
      channel,
      spend,
      posts,
      followers,
      leads,
      note: null,
      created_by: FX_PROFILES[0].id,
      updated_at: iso(-24 * (i + 1)),
    })),
    site_settings: [],
    ielts_items: [],
    class_emails: [],
    // Weekly story email: three students turned it on (one has no email address, so two would get it).
    email_prefs: ["minhanh", "ducthang", "quocbao"].map((u) => ({ student_id: FX_PROFILES.find((p) => p.username === u)!.id, weekly: true, updated_at: iso(-24 * 3) })),
    story_emails: [],
    notify_log: [],
    // Online classes (migration 026): a few lessons for IELTS B1–B2 · Cohort 1 so the lesson page,
    // "Join class" (one opens in a few minutes) and the class notebook can be tried.
    ...demoLessons(),
    messages: [
      { id: "dm000000-0000-4000-8000-0000000000a1", name: "Phạm Hoài", email: "hoai.pham@example.com", phone: "0900 000 222", topic: "course", status: "new", body: "[ADSAT] Đăng ký khóa ADSAT Basic 1450\nNgười học: Phạm Gia Huy\nĐiểm hiện tại: 1180", details: { course: "S15", learner: "Phạm Gia Huy", price: 0 }, handled: false, created_at: iso(-4) },
      { id: "dm000000-0000-4000-8000-0000000000a2", name: "Lê Thu Hà", email: "ha.le@example.com", topic: "general", body: "[ADSAT] Lớp 1600 học buổi tối nào vậy ạ?", handled: false, created_at: iso(-7) },
      { id: "dm000000-0000-4000-8000-000000000001", name: "Hoàng Thị Lan", email: "lan.parent@example.com", topic: "course", body: "Hello, my son is in grade 8 and got 6/12 on your level check. Is there an A2 or B1 class at the weekend? Thank you.", handled: false, created_at: iso(-5) },
      { id: "dm000000-0000-4000-8000-000000000004", name: "Nguyễn Minh Anh", email: "minhanh.nguyen@example.com", phone: "0900 000 111", topic: "course", status: "new", body: "Course registration: Core English B2 Upper-Intermediate. Evenings suit me best.", details: { kind: "course-registration", course: "b2", courseName: "Core English B2 Upper-Intermediate", price: 3_000_000, offer: 30, registeredAt: iso(-3) }, handled: false, created_at: iso(-3) },
      { id: "dm000000-0000-4000-8000-000000000005", name: "Trần Mỹ Linh", email: "linh.tran@demo.aenglish.online", topic: "course", status: "new", body: "Course registration: Academic IELTS Band 5–7. Weekends please.", details: { kind: "course-registration", course: "ielts-band-5-7", courseName: "Academic IELTS Band 5–7", price: 6_000_000, offer: 30, registeredAt: iso(-8) }, handled: false, created_at: iso(-8) },
      { id: "dm000000-0000-4000-8000-000000000002", name: "Đỗ Minh Quân", email: "quan.do@example.com", topic: "level", body: "I scored 6.0 in IELTS last year and want 7.0 by summer. Which class should I join?", handled: false, created_at: iso(-30) },
      { id: "dm000000-0000-4000-8000-000000000003", name: "Vương Thảo", email: "thao.v@example.com", topic: "general", body: "Love the news lessons! Could you add more about the environment?", handled: true, created_at: iso(-24 * 4) },
    ],
  };
}

/**
 * Two posts for the content calendar: a lesson SCHEDULED for next Monday 7:00 (Vietnam time; hidden on
 * the public site until then) and a DRAFT planned for the Thursday after.
 */
function demoPlannedPosts(): Row[] {
  const monday = vnWeekKey(new Date(Date.now() + 7 * 24 * HOUR));
  const at = (date: string, plus: number) => new Date(Date.parse(`${date}T00:00:00Z`) + plus * 24 * HOUR).toISOString();
  return [
    {
      id: "dq000000-0000-4000-8000-000000000001",
      kind: "news",
      title: "Teachers learn to teach AI (coming next Monday)",
      slug: "teachers-learn-to-teach-ai-next-week",
      excerpt: "A scheduled lesson: it goes live by itself next Monday at 7:00.",
      body: NEWS_LESSON_BODY,
      level: "B1–B2",
      author_id: FX_PROFILES[0].id,
      published: true,
      published_at: at(monday, 0), // 00:00 UTC = 7:00 in Vietnam
      created_at: iso(-3),
    },
    {
      id: "dq000000-0000-4000-8000-000000000002",
      kind: "news",
      title: "Hobbies that help you relax (draft)",
      slug: "hobbies-that-help-you-relax",
      excerpt: "A topic lesson still being written.",
      body: "## The story\n\nWrite the story here.",
      level: "A2–B1",
      author_id: FX_PROFILES[0].id,
      published: false,
      published_at: at(monday, 3),
      created_at: iso(-2),
    },
  ];
}

/** Monday of this week in Vietnam time, as YYYY-MM-DD (same rule as the real database). */
export function vnWeekKey(d = new Date()) {
  const vn = new Date(d.getTime() + 7 * HOUR);
  vn.setUTCDate(vn.getUTCDate() - ((vn.getUTCDay() + 6) % 7));
  return vn.toISOString().slice(0, 10);
}
function vnDay(offsetDays = 0) {
  return new Date(Date.now() + 7 * HOUR + offsetDays * 24 * HOUR).toISOString().slice(0, 10);
}

/** Lessons, a class meeting link, shared notes and a register for the first class. */
function demoLessons(): Record<string, Row[]> {
  const L = (n: number) => `df000000-0000-4000-8000-00000000000${n}`;
  const teacher = FX_CLASSES[0].teacher_id;
  const sessions = [
    { id: L(1), class_id: C1, starts_at: iso(-24 * 5), minutes: 90, topic: "Unit 4: describing trends", place: null },
    { id: L(2), class_id: C1, starts_at: iso(-24 * 2), minutes: 90, topic: "Unit 5: comparing data", place: null },
    { id: L(3), class_id: C1, starts_at: iso(0.08), minutes: 90, topic: "Unit 6: Task 2 opinion essays", place: null },
    { id: L(4), class_id: C1, starts_at: iso(24 * 3), minutes: 90, topic: "Unit 7: Speaking Part 2", place: "Room 2, 12 Lang Ha" },
  ].map((x) => ({ ...x, created_at: iso(-24 * 10) }));
  const kids = FX_MEMBERS.filter((m) => m.class_id === C1).map((m) => m.student_id);
  const attendance = [
    ...kids.map((sid, i) => ({ session_id: L(1), student_id: sid, status: i === 2 ? "late" : i === 5 ? "absent" : "present", note: null, marked_by: teacher, marked_at: iso(-24 * 5 + 2), joined_at: null, source: "teacher" })),
    ...kids.slice(0, 4).map((sid, i) => ({ session_id: L(2), student_id: sid, status: i === 3 ? "late" : "present", note: null, marked_by: null, marked_at: iso(-24 * 2), joined_at: iso(-24 * 2 + (i === 3 ? 0.25 : -0.1)), source: "join" })),
  ];
  return {
    class_sessions: sessions,
    assessment_entries: [
      { id: "de000000-0000-4000-8000-000000000001", class_id: C1, student_id: kids[0], form_id: "B2-01-c1", stage: "session", session_id: L(1), overall: null, next_step: null, comment: "Clear description of the main trend. Next time, compare two figures in one sentence.", shared: true, n: 5 },
      { id: "de000000-0000-4000-8000-000000000002", class_id: C1, student_id: kids[0], form_id: "B2-01-c2", stage: "session", session_id: L(2), overall: null, next_step: null, comment: "Good use of while and whereas.", shared: true, n: 2 },
    ].map(({ n, ...x }) => ({ ...x, can_do: {}, ratings: Object.fromEntries((formView(x.form_id)?.criteria ?? []).map((c, i) => [c.id, n === 2 ? 3 : 2 + (i % 2)])), teacher_id: teacher, created_at: iso(-24 * n), updated_at: iso(-24 * n) })),
    attendance,
    class_rooms: [{ class_id: C1, meet_url: "https://meet.google.com/abc-defg-hij", updated_by: teacher, updated_at: iso(-24 * 9) }],
    lesson_notes: [
      {
        session_id: L(2),
        author_id: teacher,
        class_id: C1,
        shared: true,
        updated_at: iso(-24 * 2 + 2),
        body: "## Comparing data\n\nToday we compared two sets of figures in one sentence.\n\n- **while** / **whereas** join two contrasting figures\n- **twice as many as**, **three times higher than**\n\n> Always say which figure is bigger before you give the numbers.\n\n| Phrase | Example |\n| --- | --- |\n| while | Sales rose in May, while costs fell. |\n| twice as many | There were twice as many cars as bikes. |\n\nHomework: Task 1 practice on the bar chart (see Homework below).",
      },
      { session_id: L(2), author_id: FX_MEMBERS[0].student_id, class_id: C1, shared: false, updated_at: iso(-24 * 2 + 3), body: "My notes: use **whereas** for contrast. Check the units (%, millions)." },
    ],
    session_files: [],
  };
}

/** A few students already playing Pig Talk, so the Hall of Fame board has something on it. */
function demoPens(): Row[] {
  const seed: [number, string, number, number, number, number][] = [
    // student no., pig name, kg, talks, kg gained this week, streak
    [1, "Truffle", 46.5, 61, 9.5, 6],
    [3, "Pork Chop", 38, 52, 12, 9],
    [5, "Bun", 27.5, 33, 4.5, 3],
    [2, "Sir Oinks", 21, 30, 6, 2],
    [7, "Peanut", 14.5, 18, 3, 4],
    [9, "Dumpling", 9, 11, 2.5, 1],
    [4, "Hamlet", 6.5, 7, 0, 0],
  ];
  return seed.map(([n, pig_name, kg, talks, gain, streak]) => ({
    student_id: FX_PROFILES.filter((p) => p.role === "student")[n - 1].id,
    pig_name,
    kg,
    best_kg: kg,
    talks,
    week_key: vnWeekKey(),
    week_gain: gain,
    streak,
    last_day: vnDay(streak ? 0 : -3),
    day_answers: 0,
    last_answer: "",
    show_on_board: true,
    hidden: false,
    updated_at: iso(-n),
  }));
}

/** Primary keys, for upserts and new rows. */
const PK: Record<string, string> = { lesson_results: "student_id,slug", study_log: "student_id,day,kind,ref", pig_pens: "student_id", progress_summaries: "student_id", site_settings: "key", class_members: "class_id,student_id", class_teachers: "class_id,teacher_id", email_prefs: "student_id", notify_log: "kind,ref,student_id,recipient", word_bank: "student_id,word", attendance: "session_id,student_id", lesson_notes: "session_id,author_id", class_rooms: "class_id", andsat_progress: "user_id" };

// relation name -> [table, local key, foreign key, one|many]
const REL: Record<string, Record<string, [string, string, string, "one" | "many"]>> = {
  lesson_notes: { profiles: ["profiles", "author_id", "id", "one"] },
  attendance: { class_sessions: ["class_sessions", "session_id", "id", "one"] },
  class_members: { classes: ["classes", "class_id", "id", "one"], profiles: ["profiles", "student_id", "id", "one"] },
  classes: {
    class_members: ["class_members", "id", "class_id", "many"],
    assignments: ["assignments", "id", "class_id", "many"],
    profiles: ["profiles", "teacher_id", "id", "one"],
    class_teachers: ["class_teachers", "id", "class_id", "many"],
  },
  andsat_results: { profiles: ["profiles", "user_id", "id", "one"] },
  class_teachers: { classes: ["classes", "class_id", "id", "one"], profiles: ["profiles", "teacher_id", "id", "one"] },
  assignments: { submissions: ["submissions", "id", "assignment_id", "many"], classes: ["classes", "class_id", "id", "one"] },
  submissions: { assignments: ["assignments", "assignment_id", "id", "one"], profiles: ["profiles", "student_id", "id", "one"] },
  posts: { profiles: ["profiles", "author_id", "id", "one"] },
  research_consents: { profiles: ["profiles", "student_id", "id", "one"] },
};

function splitTop(s: string) {
  const out: string[] = [];
  let depth = 0;
  let cur = "";
  for (const ch of s) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === "," && depth === 0) {
      out.push(cur.trim());
      cur = "";
    } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

/** Compare like Postgres would: timestamps as instants (they come in different ISO spellings), the rest as text. */
function cmp(a: unknown, b: unknown) {
  const ts = (x: unknown) => (typeof x === "string" && /^\d{4}-\d\d-\d\dT/.test(x) ? Date.parse(x) : NaN);
  const [x, y] = [ts(a), ts(b)];
  if (!Number.isNaN(x) && !Number.isNaN(y)) return x - y;
  const [p, q] = [String(a ?? ""), String(b ?? "")];
  return p < q ? -1 : p > q ? 1 : 0;
}

function get(row: Row, path: string): unknown {
  return path.split(".").reduce<unknown>((v, k) => (v && typeof v === "object" ? (v as Row)[k] : undefined), row);
}

/** What the signed-in user may see (a rough copy of the real Row Level Security). */
export const SERVICE_UID = "__service__";

/** Like public.teaches_student: the admin, or a teacher of a class the student is in. */
function demoTeaches(data: Record<string, Row[]>, uid: string, sid: string) {
  const me = data.profiles.find((p) => p.id === uid);
  if (me?.role === "admin") return true;
  if (me?.role !== "teacher") return false;
  return data.class_members.some((m) => m.student_id === sid && data.classes.some((c) => c.id === m.class_id && (c.teacher_id === uid || (data.class_teachers ?? []).some((t) => t.class_id === c.id && t.teacher_id === uid))));
}

function visible(data: Record<string, Row[]>, table: string, row: Row, uid: string | null) {
  if (uid === SERVICE_UID) return true;
  const me = data.profiles.find((p) => p.id === uid);
  if (me?.role === "admin") return true;
  const myClasses =
    me?.role === "teacher"
      ? data.classes.filter((c) => c.teacher_id === uid || (data.class_teachers ?? []).some((t) => t.class_id === c.id && t.teacher_id === uid)).map((c) => c.id)
      : data.class_members.filter((m) => m.student_id === uid).map((m) => m.class_id);
  const classOfAssignment = (aid: unknown) => data.assignments.find((a) => a.id === aid)?.class_id;
  switch (table) {
    case "messages":
    case "post_views":
    case "story_emails":
    case "notify_log":
      return false;
    case "email_prefs":
      return row.student_id === uid;
    case "ielts_items":
      return row.published === true;
    case "class_emails":
      return row.sender_id === uid;
    case "pig_pens":
      return row.student_id === uid;
    case "andsat_comments":
      return row.student_id === uid || (me?.role === "teacher" && demoTeaches(data, String(uid), String(row.student_id)));
    case "andsat_progress":
    case "andsat_results":
    case "writing_attempts":
    case "speaking_attempts":
    case "test_attempts":
      return row.user_id === uid || (me?.role === "teacher" && data.class_members.some((m) => m.student_id === row.user_id && myClasses.includes(m.class_id)));
    case "student_notes":
    case "progress_summaries":
    case "lesson_results":
    case "level_checks":
    case "study_log":
    case "lesson_writings":
    case "pig_answers":
    case "word_bank":
      return row.student_id === uid || (me?.role === "teacher" && data.class_members.some((m) => m.student_id === row.student_id && myClasses.includes(m.class_id)));
    case "posts":
      return row.published === true || row.author_id === uid;
    case "classes":
      return myClasses.includes(row.id);
    case "class_teachers":
      return myClasses.includes(row.class_id);
    case "class_members":
      return me?.role === "teacher" ? myClasses.includes(row.class_id) : row.student_id === uid;
    case "materials":
    case "assignments":
      return myClasses.includes(row.class_id);
    case "submissions":
      return me?.role === "teacher" ? myClasses.includes(classOfAssignment(row.assignment_id)) : row.student_id === uid;
    case "assessment_entries":
      return me?.role === "teacher" ? myClasses.includes(row.class_id) : row.student_id === uid && row.shared === true;
    case "class_sessions":
    case "class_rooms":
    case "session_files":
      return myClasses.includes(row.class_id);
    case "lesson_notes":
      return row.author_id === uid || (myClasses.includes(row.class_id) && (me?.role !== "student" || (row.shared === true && FX_PROFILES.find((p) => p.id === row.author_id)?.role !== "student")));
    case "attendance":
      return row.student_id === uid || (me?.role === "teacher" && myClasses.includes((data.class_sessions ?? []).find((x) => x.id === row.session_id)?.class_id));
    case "fee_records":
    case "fee_discounts":
      return row.student_id === uid || (me?.role === "teacher" && myClasses.includes(row.class_id));
    case "points_ledger":
      return row.student_id === uid || demoTeaches(data, String(uid), String(row.student_id));
    case "teacher_payouts":
      return row.teacher_id === uid;
    case "fee_payments": {
      const bill = (data.fee_records ?? []).find((f) => f.id === row.fee_id);
      return !!bill && (bill.student_id === uid || (me?.role === "teacher" && myClasses.includes(bill.class_id)));
    }
    default:
      return true;
  }
}

class Query implements PromiseLike<{ data: unknown; error: null; count: number | null }> {
  private filters: ((r: Row) => boolean)[] = [];
  private sorts: [string, boolean, boolean][] = [];
  private max: number | null = null;
  private skip = 0;
  private mode: "many" | "single" | "maybe" = "many";
  private cols = "*";
  private countOnly = false;
  private write: null | "insert" | "update" | "upsert" | "delete" = null;
  private payload: Row | Row[] | null = null;
  private conflict: string | null = null;
  private ignoreDuplicates = false;
  private returning = false;

  constructor(
    private data: Record<string, Row[]>,
    private table: string,
    private uid: string | null,
  ) {}

  select(cols = "*", opts?: { count?: string; head?: boolean }) {
    if (this.write) this.returning = true;
    this.cols = cols;
    if (opts?.head) this.countOnly = true;
    return this;
  }
  insert(rows: Row | Row[]) {
    this.write = "insert";
    this.payload = rows;
    return this;
  }
  update(patch: Row) {
    this.write = "update";
    this.payload = patch;
    return this;
  }
  upsert(rows: Row | Row[], opts?: { onConflict?: string; ignoreDuplicates?: boolean }) {
    this.write = "upsert";
    this.payload = rows;
    this.conflict = opts?.onConflict ?? null;
    this.ignoreDuplicates = !!opts?.ignoreDuplicates;
    return this;
  }
  delete() {
    this.write = "delete";
    return this;
  }
  eq(c: string, v: unknown) {
    this.filters.push((r) => get(r, c) === v);
    return this;
  }
  neq(c: string, v: unknown) {
    this.filters.push((r) => get(r, c) !== v);
    return this;
  }
  in(c: string, vs: unknown[]) {
    this.filters.push((r) => vs.includes(get(r, c)));
    return this;
  }
  gte(c: string, v: unknown) {
    this.filters.push((r) => get(r, c) != null && cmp(get(r, c), v) >= 0);
    return this;
  }
  lte(c: string, v: unknown) {
    this.filters.push((r) => get(r, c) != null && cmp(get(r, c), v) <= 0);
    return this;
  }
  gt(c: string, v: unknown) {
    this.filters.push((r) => get(r, c) != null && cmp(get(r, c), v) > 0);
    return this;
  }
  lt(c: string, v: unknown) {
    this.filters.push((r) => get(r, c) != null && cmp(get(r, c), v) < 0);
    return this;
  }
  is(c: string, v: unknown) {
    this.filters.push((r) => (get(r, c) ?? null) === v);
    return this;
  }
  ilike(c: string, pattern: string) {
    const needle = pattern.replace(/%/g, "").toLowerCase();
    this.filters.push((r) => String(get(r, c) ?? "").toLowerCase().includes(needle));
    return this;
  }
  not(c: string, op: string, v: unknown) {
    this.filters.push((r) => {
      const x = get(r, c) ?? null;
      if (op === "is") return x !== v;
      if (op === "in") return x != null && !String(v).slice(1, -1).split(",").includes(String(x));
      if (op === "ilike") return x != null && !String(x).toLowerCase().startsWith(String(v).replace(/%/g, "").toLowerCase());
      return x !== v;
    });
    return this;
  }
  or(expr: string) {
    const parts = splitTop(expr).map((p) => p.split("."));
    this.filters.push((r) =>
      parts.some(([c, op, ...rest]) => {
        const v = rest.join(".");
        if (op === "is") return (r[c] ?? null) === (v === "null" ? null : v);
        if (op === "not" && rest[0] === "in") return r[c] != null && !v.slice(4, -1).split(",").includes(String(r[c]));
        if (op === "ilike") return String(r[c] ?? "").toLowerCase().includes(v.replace(/%/g, "").toLowerCase());
        return String(r[c]) === v;
      }),
    );
    return this;
  }
  order(c: string, o?: { ascending?: boolean; nullsFirst?: boolean }) {
    this.sorts.push([c, o?.ascending ?? true, o?.nullsFirst ?? false]);
    return this;
  }
  limit(n: number) {
    this.max = n;
    return this;
  }
  range(from: number, to: number) {
    this.skip = from;
    this.max = to - from + 1;
    return this;
  }
  single() {
    this.mode = "single";
    return this;
  }
  maybeSingle() {
    this.mode = "maybe";
    return this;
  }

  private embed(row: Row): Row {
    const out: Row = { ...row };
    for (const token of splitTop(this.cols)) {
      const j = token.match(/^(\w+):(\w+)->(\w+)$/); // alias:column->key reads one part of a JSON column
      if (j) out[j[1]] = (row[j[2]] as Row | null)?.[j[3]] ?? null;
      const m = token.match(/^(\w+)(?:!\w+)?\((.*)\)$/);
      if (!m) continue;
      const [, rel, inner] = m;
      const def = REL[this.table]?.[rel];
      if (!def) continue;
      const [t, local, foreign, card] = def;
      const rows = this.data[t].filter((x) => x[foreign] === row[local] && visible(this.data, t, x, this.uid));
      if (card === "one") out[rel] = rows[0] ?? null;
      else out[rel] = inner.trim() === "count" ? [{ count: rows.length }] : rows;
    }
    return out;
  }

  private newRow(r: Row): Row {
    const row: Row = { ...r };
    const key = PK[this.table] ?? "id";
    if (key === "id" && !row.id) row.id = crypto.randomUUID();
    if (this.table === "classes" && !row.join_code) row.join_code = crypto.randomUUID().slice(0, 6).toUpperCase();
    if (!("created_at" in row) && this.table !== "pig_pens" && this.table !== "site_settings") row.created_at = new Date().toISOString();
    return row;
  }

  private runWrite() {
    const rows = this.data[this.table] ?? (this.data[this.table] = []);
    let affected: Row[] = [];
    const matches = (r: Row) => this.filters.every((f) => f(r));
    if (this.write === "insert") {
      affected = ([] as Row[]).concat(this.payload as Row | Row[]).map((r) => this.newRow(r));
      rows.push(...affected);
    } else if (this.write === "update") {
      affected = rows.filter(matches);
      affected.forEach((r) => Object.assign(r, this.payload));
    } else if (this.write === "delete") {
      affected = rows.filter(matches);
      this.data[this.table] = rows.filter((r) => !affected.includes(r));
    } else if (this.write === "upsert") {
      const keys = (this.conflict ?? PK[this.table] ?? "id").split(",").map((k) => k.trim());
      for (const r of ([] as Row[]).concat(this.payload as Row | Row[])) {
        const found = rows.find((x) => keys.every((k) => x[k] === r[k]));
        // Like Postgres "on conflict do nothing": an existing row stays exactly as it was.
        if (found && this.ignoreDuplicates) continue;
        if (found) Object.assign(found, r);
        else rows.push(this.newRow(r));
        affected.push(found ?? rows[rows.length - 1]);
      }
    }
    if (!this.returning) return { data: null, error: null, count: null };
    if (this.mode !== "many") return { data: affected[0] ?? null, error: null, count: affected.length };
    return { data: affected, error: null, count: affected.length };
  }

  private run() {
    if (this.write) return this.runWrite();
    let rows = (this.data[this.table] ?? [])
      .filter((r) => visible(this.data, this.table, r, this.uid))
      .map((r) => this.embed(r))
      .filter((r) => this.filters.every((f) => f(r)));
    for (const [c, asc, nullsFirst] of [...this.sorts].reverse()) {
      rows = [...rows].sort((a, b) => {
        const x = a[c] as string | number | null;
        const y = b[c] as string | number | null;
        if (x == null || y == null) return x == null && y == null ? 0 : (x == null) === nullsFirst ? -1 : 1;
        return (x < y ? -1 : x > y ? 1 : 0) * (asc ? 1 : -1);
      });
    }
    const count = rows.length;
    if (this.max != null || this.skip) rows = rows.slice(this.skip, this.max == null ? undefined : this.skip + this.max);
    if (this.countOnly) return { data: null, error: null, count };
    if (this.mode !== "many") return { data: rows[0] ?? null, error: null, count };
    return { data: rows, error: null, count };
  }

  then<A = { data: unknown; error: null; count: number | null }, B = never>(
    ok?: ((v: { data: unknown; error: null; count: number | null }) => A | PromiseLike<A>) | null,
    fail?: ((e: unknown) => B | PromiseLike<B>) | null,
  ): PromiseLike<A | B> {
    return Promise.resolve(this.run()).then(ok, fail);
  }
}

/** Leaderboard for one class, as the class_leaderboard() database function returns it. */
export function demoLeaderboard(data: Record<string, Row[]>, classId: string) {
  const members = data.class_members.filter((m) => m.class_id === classId);
  const assignments = data.assignments.filter((a) => a.class_id === classId);
  return members.map((m) => {
    const p = data.profiles.find((x) => x.id === m.student_id)!;
    const subs = data.submissions.filter((s) => s.student_id === m.student_id && assignments.some((a) => a.id === s.assignment_id));
    const graded = subs.filter((s) => s.score != null);
    const pct = graded.length
      ? Math.round(
          (graded.reduce((t, s) => t + Number(s.score) / Number(assignments.find((a) => a.id === s.assignment_id)!.max_score), 0) /
            graded.length) *
            100,
        )
      : null;
    return {
      student_id: m.student_id,
      display_name: String(p.full_name).trim().split(/\s+/).slice(-2).join(" "),
      submitted: subs.length,
      avg_pct: pct,
    };
  });
}

/** Pig Talk board for the Hall of Fame, as the pig_leaderboard() database function returns it. */
export function demoPigBoard(data: Record<string, Row[]>, lim = 10) {
  const week = vnWeekKey();
  return data.pig_pens
    .filter((g) => g.show_on_board && !g.hidden && Number(g.talks) > 0)
    .map((g) => {
      const p = data.profiles.find((x) => x.id === g.student_id);
      if (!p || p.role !== "student") return null;
      return {
        student_id: g.student_id,
        display_name: String(p.full_name).trim().split(/\s+/).slice(-2).join(" "),
        pig_name: g.pig_name,
        kg: Number(g.kg),
        best_kg: Number(g.best_kg),
        talks: g.talks,
        week_gain: g.week_key === week ? Number(g.week_gain) : 0,
        streak: g.streak,
      };
    })
    .filter((x) => x !== null)
    .sort((a, b) => b.kg - a.kg)
    .slice(0, lim);
}

const g = globalThis as unknown as { __anDemoDb?: Record<string, Row[]> };

/** The shared in-memory database (kept until the server restarts). */
export function demoData() {
  if (!g.__anDemoDb) {
    const d = db();
    for (const [t, rows] of Object.entries(demoAdsat())) d[t] = [...(d[t] ?? []), ...rows];
    g.__anDemoDb = d;
  }
  return g.__anDemoDb;
}

export function createDemoClient(uid: string | null) {
  const data = demoData();
  const me = uid && uid !== SERVICE_UID ? data.profiles.find((p) => p.id === uid) : undefined;
  // Same address as auth.admin.getUserById below: username accounts get the internal student address.
  const user = uid && uid !== SERVICE_UID ? { id: uid, email: (me?.email as string) ?? (me?.username ? `${me.username}@students.aenglish.online` : `${uid}@demo`) } : null;
  return {
    from: (table: string) => new Query(data, table, uid),
    rpc: async (name: string, args: Record<string, unknown>) => {
      if (name === "join_class") {
        const cls = data.classes.find((c) => c.join_code === args.code);
        if (!uid || me?.role !== "student" || !cls) return { data: null, error: { message: "No class with this code" } };
        if (!data.class_members.some((m) => m.class_id === cls.id && m.student_id === uid)) data.class_members.push({ class_id: cls.id, student_id: uid, joined_at: new Date().toISOString() });
        return { data: cls.id, error: null };
      }
      if (name === "class_staff") {
        const cid = String(args.cid);
        const cls = data.classes.find((c) => c.id === cid);
        const can = me?.role === "admin" || (cls && (cls.teacher_id === uid || (data.class_teachers ?? []).some((t) => t.class_id === cid && t.teacher_id === uid)));
        if (!cls || !can) return { data: [], error: null };
        const nameOf = (id: unknown) => String(data.profiles.find((p) => p.id === id)?.full_name ?? "");
        const rows = [{ teacher_id: cls.teacher_id, full_name: nameOf(cls.teacher_id), role: "main" }];
        for (const t of data.class_teachers ?? []) if (t.class_id === cid) rows.push({ teacher_id: t.teacher_id, full_name: nameOf(t.teacher_id), role: String(t.role) });
        return { data: rows, error: null };
      }
      if (name === "teaches_student") {
        // Like the real function: an admin, or a teacher of one of the student's classes.
        return { data: !!uid && (me?.role === "admin" || (me?.role === "teacher" && demoTeaches(data, uid, String(args?.sid ?? "")))), error: null };
      }
      if (name === "auth_user_id_by_email") {
        // Like the real function: service role only; finds the account that signs in with this email.
        if (uid !== SERVICE_UID) return { data: null, error: { message: "permission denied for function auth_user_id_by_email" } };
        const e = String(args.e ?? "").toLowerCase();
        const p = data.profiles.find((x) => String(x.email ?? (x.username ? `${x.username}@students.aenglish.online` : "")).toLowerCase() === e);
        return { data: p ? p.id : null, error: null };
      }
      if (name === "my_courses") {
        // Like the real function (update 021): the courses of the signed-in student's classes.
        const ids = new Set(data.class_members.filter((m) => m.student_id === uid).map((m) => m.class_id));
        return { data: [...new Set(data.classes.filter((c) => ids.has(c.id) && c.course).map((c) => String(c.course)))], error: null };
      }
      if (name === "registration_matches") {
        // Admin only: student accounts whose sign-in or contact email matches the registration.
        const m = (data.messages ?? []).find((x) => x.id === args.mid);
        if (me?.role !== "admin" || !m) return { data: [], error: null };
        const e = String(m.email ?? "").toLowerCase();
        const rows = data.profiles
          .filter((p) => p.role === "student" && [p.email, p.contact_email].some((x) => String(x ?? "").toLowerCase() === e))
          .map((p) => ({ id: p.id, full_name: p.full_name, username: p.username ?? null, status: p.status, email: String(p.email ?? p.contact_email ?? "") }));
        return { data: rows, error: null };
      }
      if (name === "student_points") {
        // Like the real function: own points, or a student of one of the signed-in teacher's classes.
        const sid = String(args?.sid ?? uid ?? "");
        if (!uid || !sid || !(sid === uid || demoTeaches(data, uid, sid))) return { data: [], error: null };
        const spent = (data.points_ledger ?? []).filter((l) => l.student_id === sid && l.kind === "redeem");
        return { data: [...computePoints(sid, data), { rule: "spent", times: spent.length, points: spent.reduce((a, l) => a + Number(l.points), 0) }], error: null };
      }
      if (name === "points_board") {
        if (!uid) return { data: [], error: null };
        const since = (args?.since as string | null) ?? null;
        const rows = data.profiles
          .filter((p) => p.role === "student" && p.status === "active" && p.points_board !== false && !p.is_test && String(p.full_name ?? "").trim())
          .map((p) => ({ student_id: p.id, display_name: boardName(String(p.full_name)), points: computePoints(String(p.id), data, since).reduce((a, r) => a + r.points, 0) }))
          .filter((r) => r.points > 0)
          .sort((a, b) => b.points - a.points)
          .slice(0, Math.max(1, Math.min(Number(args?.lim ?? 20), 100)));
        return { data: rows, error: null };
      }
      if (name === "set_points_board") {
        if (me) me.points_board = !!args?.show;
        return { data: null, error: null };
      }
      if (name === "points_cap") return { data: demoPointsCap(data), error: null };
      if (name === "redeem_points") {
        const bill = (data.fee_records ?? []).find((f) => f.id === args?.fid);
        const fail = (message: string) => ({ data: null, error: { message } });
        if (!bill || bill.student_id !== uid) return fail("This bill was not found.");
        if (bill.status !== "due") return fail("This bill is already settled.");
        if ((data.fee_payments ?? []).some((p) => p.fee_id === bill.id)) return fail("Points can only be used before any payment is made.");
        const ledger = (data.points_ledger ??= []);
        if (ledger.some((l) => l.fee_id === bill.id && l.kind === "redeem")) return fail("Points have already been used on this bill.");
        const bal = computePoints(String(uid), data).filter((r) => r.rule !== "award").reduce((a, r) => a + r.points, 0) + ledger.filter((l) => l.student_id === uid).reduce((a, l) => a + Number(l.points), 0);
        const cap = demoPointsCap(data);
        if (cap < 1) return fail("Points discounts are paused at the moment.");
        const pct = percentFor(bal, cap);
        if (pct < 1) return fail("You need at least 100 points to get 1% off.");
        const base = Number(bill.list_price ?? Number(bill.amount) + Number(bill.discount ?? 0));
        const off = Math.min(Number(bill.amount), Math.round((base * pct) / 100));
        bill.amount = Number(bill.amount) - off;
        bill.discount = Number(bill.discount ?? 0) + off;
        bill.points_discount = Number(bill.points_discount ?? 0) + off;
        ledger.push({ id: crypto.randomUUID(), student_id: uid, points: -pct * 100, kind: "redeem", reason: `${pct}% off ${bill.period}`, fee_id: bill.id, created_by: uid, created_at: new Date().toISOString() });
        return { data: [{ percent: pct, points_used: pct * 100, off_amount: off, new_amount: bill.amount }], error: null };
      }
      if (name === "class_leaderboard") return { data: demoLeaderboard(data, String(args.cid)), error: null };
      if (name === "pig_leaderboard") return { data: demoPigBoard(data, Number(args?.lim ?? 10)), error: null };
      if (name === "count_post_view") {
        // Like the real function: service role only, one statement adds the view.
        if (uid !== SERVICE_UID) return { data: null, error: { message: "permission denied for function count_post_view" } };
        const row = data.post_views.find((r) => r.slug === args.p_slug && r.day === args.p_day);
        if (row) {
          row.views = Number(row.views) + 1;
          row.members = Number(row.members) + (args.p_member ? 1 : 0);
        } else data.post_views.push({ slug: args.p_slug, day: args.p_day, views: 1, members: args.p_member ? 1 : 0 });
        return { data: null, error: null };
      }
      return { data: null, error: null };
    },
    auth: {
      getUser: async () => ({ data: { user } }),
      getClaims: async () => ({ data: user ? { claims: { sub: user.id, email: user.email } } : null, error: null }),
      signOut: async () => ({ error: null }),
      admin: {
        createUser: async (attrs: { email?: string; user_metadata?: Record<string, unknown> }) => {
          const id = crypto.randomUUID();
          const meta = attrs.user_metadata ?? {};
          data.profiles.push({
            id,
            email: attrs.email ?? null,
            username: (meta.username as string) ?? null,
            full_name: (meta.full_name as string) ?? "",
            role: meta.role === "teacher" ? "teacher" : "student",
            status: "pending", // like the real trigger: everyone who signs up waits for approval
            bio: "",
            school: meta.school === "adsat" ? "adsat" : "aenglish",
            contact_email: null,
            created_at: new Date().toISOString(),
          });
          return { data: { user: { id } }, error: null };
        },
        updateUserById: async () => ({ data: null, error: null }),
        getUserById: async (id: string) => {
          const p = data.profiles.find((x) => x.id === id);
          return { data: { user: p ? { id, email: (p.email as string) ?? `${p.username}@students.aenglish.online` } : null }, error: null };
        },
        deleteUser: async (id: string) => {
          data.profiles = data.profiles.filter((p) => p.id !== id);
          data.class_members = data.class_members.filter((m) => m.student_id !== id);
          data.pig_pens = data.pig_pens.filter((p) => p.student_id !== id);
          return { data: null, error: null };
        },
      },
    },
    storage: {
      from: () => ({
        createSignedUrls: async (paths: string[]) => ({ data: paths.map((p) => ({ path: p, signedUrl: "#demo-file" })), error: null }),
        upload: async () => ({ error: null }),
        remove: async () => ({ error: null }),
      }),
    },
  };
}

/** Like public.points_cap(): the admin's points limit from Admin > Prices (0–50), else 20. */
function demoPointsCap(data: Record<string, Row[]>): number {
  const row = (data.site_settings ?? []).find((r) => r.key === "pricing");
  const v = String((row?.value as { pointsMax?: unknown } | undefined)?.pointsMax ?? "");
  return /^[0-9]{1,2}$/.test(v) ? Math.min(50, Number(v)) : 20;
}
