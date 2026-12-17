import Link from "next/link";
import { placementLine, placementsOf } from "@/lib/placement/store";
import { resultHref } from "@/lib/placement/types";
import LevelChip from "@/components/LevelChip";
import { publishedPosts } from "@/lib/content/cache";
import { getSettings } from "@/lib/content/settings";
import { fmtDate } from "@/lib/format";
import { parseLesson } from "@/lib/lesson";
import { exercisesOf, pct, type PartResult } from "@/lib/progress/study";
import { KEPT_SINCE, levelAnswers, partLabel, reviewLesson, WORK_TABS, type ReviewLine, type WorkTab } from "@/lib/progress/work";
import { setTitle } from "@/lib/speaking";
import { getPrompt } from "@/lib/writing";
import { findLessonPost } from "@/lib/course/lesson-source";

/**
 * Everything one student has done: lessons with their answers, writing in lessons, IELTS Writing
 * and Speaking, class tasks, level checks and Pig Talk. Shared by /student/work (you) and
 * /teacher/students/[id]/work (their teacher, or the admin). Reads with the caller's own client,
 * so Row Level Security decides what can be seen. Call loadCustomIelts() before rendering.
 */

type Db = { from: (t: string) => any; storage?: any }; // eslint-disable-line @typescript-eslint/no-explicit-any
type Props = { supabase: Db; studentId: string; you: boolean; base: string; tab: WorkTab; open?: string | null };

const LIMIT = 300;
const when = (iso: string) => fmtDate(iso);
const band = (v: unknown) => (v == null ? "–" : Number(v).toFixed(1));
const href = (base: string, tab: WorkTab, extra = "") => `${base}${tab === "recent" ? "" : `?tab=${tab}`}${extra}`;

type LessonRow = { slug: string; title: string; level: string | null; parts: Record<string, PartResult> | null; score: number; total: number; done_parts: number; all_parts: number; updated_at: string };
type WritingRow = { id: string; slug: string; title: string; part: string; prompt: string; body: string; word_count: number; updated_at: string };
type WRow = { id: string; task: number; prompt_id: string; overall: number | null; word_count: number; engine: string; created_at: string; teacher_feedback_at?: string | null };
type SRow = { id: string; mode: string; set_id: string; overall: number | null; word_count: number; engine: string; created_at: string; teacher_feedback_at?: string | null };
type SubRow = {
  id: string;
  assignment_id: string;
  text_answer: string | null;
  file_path: string | null;
  audio_path: string | null;
  attempt_path: string | null;
  score: number | null;
  feedback: string | null;
  submitted_at: string;
  graded_at: string | null;
  assignments: { title: string; max_score: number; class_id: string; skill: string; ielts_kind: string | null; ielts_item: string | null } | null;
};
type LevelRow = { id: string; level: string; score: number; total: number; answers: unknown; taken_at: string };
type PigRow = { id: string; slug: string; question: string; answer: string; spoken: boolean; delta: number; reply: PigReplyLite | null; created_at: string };
type PigReplyLite = { reaction?: string; correction?: { needed?: boolean; original?: string; better?: string; why?: string } | null; new_word?: { word: string; meaning: string } | null };

/** How many items each tab has (one quick count per table). */
async function counts(db: Db, id: string): Promise<Record<WorkTab, number>> {
  const head = { count: "exact", head: true } as const;
  const q = (t: string, col: string, key = "student_id") => db.from(t).select(col, head).eq(key, id).then((r: { count: number | null }) => r.count ?? 0);
  const [lessons, writing, iw, is, tasks, level, pig] = await Promise.all([
    q("lesson_results", "slug"),
    q("lesson_writings", "id"),
    q("writing_attempts", "id", "user_id"),
    q("speaking_attempts", "id", "user_id"),
    q("submissions", "id"),
    q("level_checks", "id"),
    q("pig_answers", "id"),
  ]);
  return { recent: 0, lessons, writing, "ielts-writing": iw, "ielts-speaking": is, tasks, level, pig };
}

export default function StudentWork({ supabase: db, studentId: id, you, base, tab, open }: Props) {
  // The tab counts and the open tab load at the same time (two async parts), not one after the other.
  return (
    <div className="space-y-6" data-student-work>
      <WorkTabs n={counts(db, id)} tab={tab} base={base} />
      {tab === "recent" && <Recent db={db} id={id} you={you} base={base} />}
      {tab === "lessons" && <Lessons db={db} id={id} you={you} base={base} open={open ?? null} />}
      {tab === "writing" && <LessonWritings db={db} id={id} you={you} />}
      {tab === "ielts-writing" && <IeltsWriting db={db} id={id} you={you} />}
      {tab === "ielts-speaking" && <IeltsSpeaking db={db} id={id} you={you} />}
      {tab === "tasks" && <Tasks db={db} id={id} you={you} />}
      {tab === "level" && <LevelChecks db={db} id={id} you={you} />}
      {tab === "pig" && <Pig db={db} id={id} you={you} />}
    </div>
  );
}

async function WorkTabs({ n: counted, tab, base }: { n: Promise<Record<WorkTab, number>>; tab: WorkTab; base: string }) {
  const n = await counted;
  return (
    <nav className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" aria-label="Kinds of work">
      {WORK_TABS.map((t) => {
        const on = t.id === tab;
        return (
          <Link
            key={t.id}
            href={href(base, t.id)}
            aria-current={on ? "page" : undefined}
            className={`chip shrink-0 whitespace-nowrap border-2 ${on ? "border-ink bg-ink text-paper" : "border-line bg-white hover:border-ink"}`}
          >
            {t.label}
            {t.id !== "recent" && <span className={`ml-1.5 text-xs ${on ? "text-paper/70" : "text-mute"}`}>{n[t.id]}</span>}
          </Link>
        );
      })}
    </nav>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return <p className="card text-sm text-mute">{children}</p>;
}

// ---------------------------------------------------------------- recent (all kinds, newest first)

type Item = { at: string; kind: string; title: string; detail: string; href: string; bg: string };

async function Recent({ db, id, you, base }: { db: Db; id: string; you: boolean; base: string }) {
  const k = 10;
  const [l, w, iw, is, sub, lc, pig] = await Promise.all([
    db.from("lesson_results").select("slug, title, score, total, done_parts, all_parts, updated_at").eq("student_id", id).order("updated_at", { ascending: false }).limit(k),
    db.from("lesson_writings").select("id, slug, title, part, word_count, updated_at").eq("student_id", id).order("updated_at", { ascending: false }).limit(k),
    db.from("writing_attempts").select("id, task, prompt_id, overall, created_at").eq("user_id", id).order("created_at", { ascending: false }).limit(k),
    db.from("speaking_attempts").select("id, set_id, overall, created_at").eq("user_id", id).order("created_at", { ascending: false }).limit(k),
    db.from("submissions").select("id, assignment_id, score, graded_at, submitted_at, assignments(title, max_score)").eq("student_id", id).order("submitted_at", { ascending: false }).limit(k),
    db.from("level_checks").select("id, level, score, total, taken_at").eq("student_id", id).order("taken_at", { ascending: false }).limit(k),
    db.from("pig_answers").select("id, answer, delta, created_at").eq("student_id", id).order("created_at", { ascending: false }).limit(k),
  ]);
  const items: Item[] = [
    ...((l.data ?? []) as LessonRow[]).map((r) => ({ at: r.updated_at, kind: "Lesson", title: r.title || r.slug, detail: `${r.score}/${r.total} · ${r.done_parts} of ${r.all_parts} exercises`, href: href(base, "lessons", `&open=${encodeURIComponent(r.slug)}#open`), bg: "bg-lilac-100" })),
    ...((w.data ?? []) as WritingRow[]).map((r) => ({ at: r.updated_at, kind: "Writing", title: `${r.title || r.slug}`, detail: `${partLabel(r.part)} · ${r.word_count} words`, href: href(base, "writing", `#w-${r.id}`), bg: "bg-butter-100" })),
    ...((iw.data ?? []) as WRow[]).map((r) => ({ at: r.created_at, kind: "IELTS Writing", title: `Task ${r.task} · ${getPrompt(r.prompt_id)?.title ?? r.prompt_id}`, detail: `Band ${band(r.overall)}`, href: `/writing/attempts/${r.id}`, bg: "bg-sky-100" })),
    ...((is.data ?? []) as SRow[]).map((r) => ({ at: r.created_at, kind: "IELTS Speaking", title: setTitle(r.set_id), detail: `Band ${band(r.overall)}`, href: `/speaking/attempts/${r.id}`, bg: "bg-lime-100" })),
    ...((sub.data ?? []) as SubRow[]).map((r) => ({ at: r.submitted_at, kind: "Class task", title: r.assignments?.title ?? "Class task", detail: r.score != null ? `${r.score}/${r.assignments?.max_score ?? "?"}` : "Waiting for marking", href: href(base, "tasks", `#t-${r.id}`), bg: "bg-tang-100" })),
    ...((lc.data ?? []) as LevelRow[]).map((r) => ({ at: r.taken_at, kind: "Level check", title: `Level ${r.level}`, detail: `${r.score}/${r.total}`, href: href(base, "level", `#l-${r.id}`), bg: "bg-rose-100" })),
    ...((pig.data ?? []) as PigRow[]).map((r) => ({ at: r.created_at, kind: "Pig Talk", title: r.answer.length > 90 ? `${r.answer.slice(0, 90)}…` : r.answer, detail: Number(r.delta) > 0 ? `+${Number(r.delta).toFixed(1)} kg` : "practice", href: href(base, "pig", `#p-${r.id}`), bg: "bg-paper-2" })),
  ]
    .sort((a, b) => Date.parse(b.at) - Date.parse(a.at))
    .slice(0, 40);
  if (!items.length)
    return (
      <Empty>
        {you ? (
          <>Nothing yet. Open <Link href="/library" className="font-bold text-brand-600 underline">a lesson</Link>, check a quiz or write an answer, and it is kept here.</>
        ) : (
          "Nothing yet."
        )}
      </Empty>
    );
  return (
    <section className="card">
      <h2 className="h2 text-2xl">Newest first</h2>
      <ul className="mt-3 divide-y divide-line">
        {items.map((it, i) => (
          <li key={i}>
            <Link href={it.href} prefetch={false} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5 hover:text-brand-700">
              <span className={`badge shrink-0 ${it.bg} text-ink`}>{it.kind}</span>
              <span className="min-w-0 flex-1 basis-48">
                <span className="block truncate text-sm font-semibold">{it.title}</span>
                <span className="block text-xs text-mute">{when(it.at)} · {it.detail}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

// ---------------------------------------------------------------- lessons, with answers

async function Lessons({ db, id, you, base, open }: { db: Db; id: string; you: boolean; base: string; open: string | null }) {
  const { data } = await db.from("lesson_results").select("slug, title, level, parts, score, total, done_parts, all_parts, updated_at").eq("student_id", id).order("updated_at", { ascending: false }).limit(LIMIT);
  const rows = (data ?? []) as LessonRow[];
  if (!rows.length) return <Empty>{you ? <>No lessons yet. Open <Link href="/library" className="font-bold text-brand-600 underline">a lesson</Link> and check a quiz: your answers are kept here.</> : "No lesson exercises checked yet."}</Empty>;
  const openRow = open ? rows.find((r) => r.slug === open) : null;
  const post = openRow ? await findLessonPost(openRow.slug) : null;
  return (
    <section className="card">
      <h2 className="h2 text-2xl">News Lessons</h2>
      <p className="mt-1 text-sm text-mute">Open a lesson to see every answer next to the right one. Answers are kept from {KEPT_SINCE}; older tries show the score only.</p>
      <ul className="mt-3 divide-y divide-line">
        {rows.map((r) => {
          const p = pct(r.score, r.total);
          const isOpen = openRow?.slug === r.slug;
          return (
            <li key={r.slug} id={isOpen ? "open" : undefined} className="scroll-mt-24 py-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <Link href={isOpen ? href(base, "lessons") : href(base, "lessons", `&open=${encodeURIComponent(r.slug)}#open`)} prefetch={false} className="min-w-0 flex-1 basis-52 font-semibold hover:text-brand-700" aria-expanded={isOpen}>
                  <span className="block">{isOpen ? "▾" : "▸"} {r.title || r.slug}</span>
                  <span className="block text-xs font-normal text-mute">
                    {r.all_parts && r.done_parts >= r.all_parts ? "All exercises checked" : `${r.done_parts} of ${r.all_parts} exercises`} · {when(r.updated_at)}
                  </span>
                </Link>
                {r.level && <LevelChip level={r.level} className="border px-2 py-0.5" />}
                <span className={`badge ${p >= 80 ? "bg-lime-300" : p >= 50 ? "bg-butter-300" : "bg-rose-100"} text-ink`}>{r.score}/{r.total}</span>
              </div>
              {isOpen && (
                <div className="mt-4 space-y-4">
                  <Link href={`/library/${r.slug}`} prefetch={false} className="text-sm font-bold text-brand-600 hover:underline">Open the lesson →</Link>
                  {post ? <LessonAnswers body={post.body} parts={r.parts} /> : <p className="text-sm text-mute">This lesson is not on the site any more, so only the score is shown.</p>}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function LessonAnswers({ body, parts }: { body: string; parts: Record<string, PartResult> | null }) {
  const list = reviewLesson(exercisesOf(parseLesson(body)), parts);
  return (
    <ol className="space-y-4">
      {list.map((e) => (
        <li key={e.ex} className="rounded-2xl border border-line bg-paper p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-bold">
              {e.ex + 1}. {e.section}
            </p>
            <p className="text-xs font-semibold text-mute">
              {e.part ? `Last try ${e.part.s}/${e.part.t} · best ${e.part.b}/${e.part.t} · ${e.part.n} tr${e.part.n > 1 ? "ies" : "y"} · ${when(e.part.at)}` : "Not checked yet"}
            </p>
          </div>
          {e.part && !e.last && <p className="mt-2 text-sm text-mute">Only the score was kept for this try.</p>}
          {e.last && <Review lines={e.last} />}
          {e.best && e.part && (
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-bold text-brand-600">Best try ({e.part.b}/{e.part.t})</summary>
              <Review lines={e.best} />
            </details>
          )}
        </li>
      ))}
    </ol>
  );
}

function Review({ lines }: { lines: ReviewLine[] }) {
  return (
    <ol className="mt-3 space-y-2.5 text-[15px] leading-6">
      {lines.map((l, i) =>
        l.kind === "quiz" ? (
          <li key={i} className="flex gap-2">
            <span className={`mt-0.5 shrink-0 font-bold ${l.ok ? "text-lime-700" : "text-rose-600"}`} aria-label={l.ok ? "correct" : "incorrect"}>{l.ok ? "✓" : "✗"}</span>
            <div className="min-w-0">
              <p className="font-semibold">{l.question}</p>
              <p className="text-sm">
                Answer: <span className={l.ok ? "font-bold text-lime-700" : "font-bold text-rose-600"}>{l.pick != null ? l.options[l.pick].text : "(no answer)"}</span>
                {!l.ok && (
                  <>
                    {" "}· right answer: <span className="font-bold">{l.options.filter((o) => o.correct).map((o) => o.text).join(" / ")}</span>
                  </>
                )}
              </p>
            </div>
          </li>
        ) : (
          <li key={i} className="flex gap-2">
            <span className="mt-0.5 shrink-0 text-xs font-bold text-mute">{i + 1}.</span>
            <p className="min-w-0">
              {l.segs.map((s, j) =>
                "t" in s ? (
                  <span key={j}>{s.t}</span>
                ) : (
                  <span key={j} className="whitespace-nowrap">
                    <span className={`rounded px-1 font-bold ${s.ok ? "bg-lime-100 text-lime-700" : "bg-rose-100 text-rose-600"}`}>{s.typed.trim() || "(blank)"}</span>
                    {!s.ok && <span className="ml-1 text-sm font-bold text-lime-700">→ {s.answers[0]}</span>}
                  </span>
                ),
              )}
            </p>
          </li>
        ),
      )}
    </ol>
  );
}

// ---------------------------------------------------------------- writing in lessons (full text)

async function LessonWritings({ db, id, you }: { db: Db; id: string; you: boolean }) {
  const { data } = await db.from("lesson_writings").select("id, slug, title, part, prompt, body, word_count, updated_at").eq("student_id", id).order("updated_at", { ascending: false }).limit(LIMIT);
  const rows = (data ?? []) as WritingRow[];
  if (!rows.length) return <Empty>{you ? "Nothing yet. Lessons have a “Write your answer” box under each writing task: press Save and your writing is kept here." : "No writing in lessons yet."}</Empty>;
  return (
    <div className="space-y-4">
      {rows.map((r) => (
        <article key={r.id} id={`w-${r.id}`} className="card scroll-mt-24">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="min-w-0">
              <p className="eyebrow">{partLabel(r.part)}</p>
              <Link href={`/library/${r.slug}`} prefetch={false} className="font-display text-lg font-bold hover:text-brand-700">{r.title || r.slug}</Link>
            </div>
            <p className="text-xs font-semibold text-mute">{r.word_count} words · {when(r.updated_at)}</p>
          </div>
          {r.prompt && (
            <details className="mt-2">
              <summary className="cursor-pointer text-sm font-bold text-brand-600">The task</summary>
              <p className="mt-2 rounded-xl bg-paper-2 p-3 text-sm leading-6 whitespace-pre-wrap">{r.prompt}</p>
            </details>
          )}
          <p className="mt-3 text-[16px] leading-7 whitespace-pre-wrap break-words">{r.body}</p>
        </article>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------- IELTS Writing and Speaking (links)

async function IeltsWriting({ db, id, you }: { db: Db; id: string; you: boolean }) {
  const { data } = await db.from("writing_attempts").select("id, task, prompt_id, overall, word_count, engine, created_at, teacher_feedback_at").eq("user_id", id).order("created_at", { ascending: false }).limit(LIMIT);
  const rows = (data ?? []) as WRow[];
  if (!rows.length) return <Empty>{you ? <>No IELTS Writing yet. <Link href="/writing" className="font-bold text-brand-600 underline">Practise a task</Link> and get a band score.</> : "No IELTS Writing yet."}</Empty>;
  return (
    <AttemptList
      title="IELTS Writing"
      rows={rows.map((r) => ({ id: r.id, href: `/writing/attempts/${r.id}`, label: `Task ${r.task} · ${getPrompt(r.prompt_id)?.title ?? r.prompt_id}`, detail: `${r.word_count} words${r.engine === "estimate" ? " · quick estimate" : ""}${r.teacher_feedback_at ? " · 💬 teacher feedback" : ""}`, overall: r.overall, at: r.created_at }))}
    />
  );
}

async function IeltsSpeaking({ db, id, you }: { db: Db; id: string; you: boolean }) {
  const { data } = await db.from("speaking_attempts").select("id, mode, set_id, overall, word_count, engine, created_at, teacher_feedback_at").eq("user_id", id).order("created_at", { ascending: false }).limit(LIMIT);
  const rows = (data ?? []) as SRow[];
  if (!rows.length) return <Empty>{you ? <>No IELTS Speaking yet. <Link href="/speaking" className="font-bold text-brand-600 underline">Try a speaking set</Link>.</> : "No IELTS Speaking yet."}</Empty>;
  return (
    <AttemptList
      title="IELTS Speaking"
      rows={rows.map((r) => ({ id: r.id, href: `/speaking/attempts/${r.id}`, label: setTitle(r.set_id), detail: `${r.word_count} words spoken${r.engine === "estimate" ? " · quick estimate" : ""}${r.teacher_feedback_at ? " · 💬 teacher feedback" : ""}`, overall: r.overall, at: r.created_at }))}
    />
  );
}

function AttemptList({ title, rows }: { title: string; rows: { id: string; href: string; label: string; detail: string; overall: number | null; at: string }[] }) {
  return (
    <section className="card">
      <h2 className="h2 text-2xl">{title}</h2>
      <p className="mt-1 text-sm text-mute">Open one to read the full answer with the marking.</p>
      <ul className="mt-3 divide-y divide-line">
        {rows.map((r) => (
          <li key={r.id}>
            <Link href={r.href} prefetch={false} className="flex items-center gap-3 py-2.5 hover:text-brand-700">
              <span className="flex h-9 min-w-9 shrink-0 items-center justify-center rounded-xl bg-paper-2 px-1.5 font-display font-extrabold">{band(r.overall)}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">{r.label}</span>
                <span className="block text-xs text-mute">{when(r.at)} · {r.detail}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

// ---------------------------------------------------------------- class tasks

async function Tasks({ db, id, you }: { db: Db; id: string; you: boolean }) {
  const { data } = await db
    .from("submissions")
    .select("id, assignment_id, text_answer, file_path, audio_path, attempt_path, score, feedback, submitted_at, graded_at, assignments(title, max_score, class_id, skill, ielts_kind, ielts_item)")
    .eq("student_id", id)
    .order("submitted_at", { ascending: false })
    .limit(LIMIT);
  const rows = (data ?? []) as SubRow[];
  if (!rows.length) return <Empty>{you ? "No class tasks handed in yet." : "No class tasks handed in yet (or none in your classes)."}</Empty>;
  const classIds = [...new Set(rows.map((r) => r.assignments?.class_id).filter(Boolean))] as string[];
  const { data: cls } = classIds.length ? await db.from("classes").select("id, name").in("id", classIds) : { data: [] };
  const className = new Map(((cls ?? []) as { id: string; name: string }[]).map((c) => [c.id, c.name]));
  // Signed links to uploaded files and recordings (private bucket; RLS decides who may open them).
  const paths = rows.flatMap((r) => [r.file_path, r.audio_path]).filter((p): p is string => !!p);
  const signed = new Map<string, string>();
  if (paths.length && db.storage) {
    const { data: urls } = await db.storage.from("submissions").createSignedUrls(paths, 3600);
    ((urls ?? []) as { path: string | null; signedUrl: string | null }[]).forEach((d) => d.path && d.signedUrl && signed.set(d.path, d.signedUrl));
  }
  return (
    <div className="space-y-4">
      {rows.map((r) => {
        const a = r.assignments;
        const open = you ? `/student/assignments/${r.assignment_id}` : a ? `/teacher/classes/${a.class_id}` : null;
        return (
          <article key={r.id} id={`t-${r.id}`} className="card scroll-mt-24">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="min-w-0">
                <p className="eyebrow">{a ? className.get(a.class_id) ?? "Class task" : "Class task"}</p>
                {open ? (
                  <Link href={open} prefetch={false} className="font-display text-lg font-bold hover:text-brand-700">{a?.title ?? "Class task"}</Link>
                ) : (
                  <p className="font-display text-lg font-bold">{a?.title ?? "Class task"}</p>
                )}
              </div>
              <span className={`badge ${r.score != null ? "bg-lime-300" : "bg-butter-100"} text-ink`}>{r.score != null ? `${r.score}/${a?.max_score ?? "?"}` : "Waiting for marking"}</span>
            </div>
            <p className="mt-1 text-xs text-mute">Handed in {when(r.submitted_at)}{r.graded_at ? ` · marked ${when(r.graded_at)}` : ""}</p>
            {r.text_answer && <p className="mt-3 rounded-xl bg-paper-2 p-3 text-[15px] leading-7 whitespace-pre-wrap break-words">{r.text_answer}</p>}
            <div className="mt-2 flex flex-wrap gap-2 text-xs font-semibold text-mute">
              {r.file_path && (signed.get(r.file_path)
                ? <a href={signed.get(r.file_path)} target="_blank" rel="noreferrer" className="chip bg-paper-2 hover:underline">📎 Open the file</a>
                : <span className="chip bg-paper-2">📎 File attached</span>)}
              {r.audio_path && !signed.get(r.audio_path) && <span className="chip bg-paper-2">🎤 Recording attached</span>}
              {r.attempt_path && /^\/[a-z]/.test(r.attempt_path) && (
                <Link href={r.attempt_path} prefetch={false} className="chip bg-sky-100 hover:underline">
                  {a?.ielts_kind === "lesson" ? "Open the lesson" : "Open the marked answer"} →
                </Link>
              )}
            </div>
            {r.audio_path && signed.get(r.audio_path) && <audio controls src={signed.get(r.audio_path)} className="mt-2 w-full" />}
            {r.feedback && (
              <div className="mt-3 rounded-xl border border-line bg-lime-100 p-3">
                <p className="text-xs font-bold">Teacher&apos;s feedback</p>
                <p className="mt-1 text-sm leading-6 whitespace-pre-wrap">{r.feedback}</p>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------- level checks

async function LevelChecks({ db, id, you }: { db: Db; id: string; you: boolean }) {
  const [{ data }, { levelTest }, placed] = await Promise.all([
    db.from("level_checks").select("id, level, score, total, answers, taken_at").eq("student_id", id).order("taken_at", { ascending: false }).limit(50),
    getSettings(),
    placementsOf(db, id, 50),
  ]);
  // English and IELTS level checks keep a full report; the quick guess keeps its answers.
  const reports = new Map(placed.filter((p) => p.result).map((p) => [p.id, p]));
  const rows = (data ?? []) as LevelRow[];
  if (!rows.length) return <Empty>{you ? <>No level check yet. <Link href="/level-test" className="font-bold text-brand-600 underline">Take a free level check</Link>.</> : "No level check yet."}</Empty>;
  return (
    <div className="space-y-4">
      {rows.map((r) => {
        const report = reports.get(r.id);
        const list = report ? [] : levelAnswers(r.answers, levelTest);
        return (
          <article key={r.id} id={`l-${r.id}`} className="card scroll-mt-24">
            <div className="flex flex-wrap items-center gap-3">
              <LevelChip level={r.level} />
              <p className="font-display text-lg font-bold">{r.score}/{r.total} correct</p>
              <p className="ml-auto text-xs font-semibold text-mute">{when(r.taken_at)}</p>
            </div>
            {report ? (
              <p className="mt-2 text-sm">
                <span className="font-semibold">{placementLine(report)}</span>{" "}
                <Link href={resultHref(r.id)} className="font-bold text-brand-600 underline">Open the report</Link>
              </p>
            ) : list.length ? (
              <details className="mt-3">
                <summary className="cursor-pointer text-sm font-bold text-brand-600">Show the answers</summary>
                <ol className="mt-3 space-y-2.5 text-[15px] leading-6">
                  {list.map((q, i) => {
                    const ok = q.pick === q.a;
                    return (
                      <li key={i} className="flex gap-2">
                        <span className={`mt-0.5 shrink-0 font-bold ${ok ? "text-lime-700" : "text-rose-600"}`} aria-label={ok ? "correct" : "incorrect"}>{ok ? "✓" : "✗"}</span>
                        <div className="min-w-0">
                          <p className="font-semibold">{i + 1}. {q.q}</p>
                          <p className="text-sm">
                            Answer: <span className={ok ? "font-bold text-lime-700" : "font-bold text-rose-600"}>{q.pick != null ? (q.o[q.pick] ?? "?") : "(no answer)"}</span>
                            {!ok && <> · right answer: <span className="font-bold">{q.o[q.a] ?? "?"}</span></>}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </details>
            ) : (
              <p className="mt-2 text-sm text-mute">Only the score was kept for this check (answers are kept from {KEPT_SINCE}).</p>
            )}
          </article>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------- Pig Talk

async function Pig({ db, id, you }: { db: Db; id: string; you: boolean }) {
  const { data } = await db.from("pig_answers").select("id, slug, question, answer, spoken, delta, reply, created_at").eq("student_id", id).order("created_at", { ascending: false }).limit(LIMIT);
  const rows = (data ?? []) as PigRow[];
  if (!rows.length) return <Empty>{you ? "No Pig Talk answers yet. Press the pig button on any page and talk about a story." : "No Pig Talk answers yet."}</Empty>;
  const titles = new Map((await publishedPosts()).map((p) => [p.slug, p.title]));
  return (
    <section className="card">
      <h2 className="h2 text-2xl">Pig Talk answers</h2>
      <ul className="mt-3 divide-y divide-line">
        {rows.map((r) => {
          const c = r.reply?.correction;
          const d = Number(r.delta);
          return (
            <li key={r.id} id={`p-${r.id}`} className="scroll-mt-24 py-3">
              <p className="text-xs text-mute">
                {when(r.created_at)} · {r.spoken ? "🎤 spoken" : "⌨️ typed"} · {d > 0 ? `+${d.toFixed(1)} kg` : "practice (no kg)"}
                {r.slug && titles.get(r.slug) ? <> · <Link href={`/library/${r.slug}`} prefetch={false} className="font-semibold text-brand-600 hover:underline">{titles.get(r.slug)}</Link></> : null}
              </p>
              {r.question && <p className="mt-1 text-sm font-semibold text-ink-2">🐷 {r.question}</p>}
              <p className="mt-1 text-[15px] leading-6 whitespace-pre-wrap break-words">{r.answer}</p>
              {c?.needed && c.better && (
                <p className="mt-1 text-sm">
                  <span className="font-bold text-lime-700">Better:</span> {c.better}
                  {c.why ? <span className="text-mute"> ({c.why})</span> : null}
                </p>
              )}
              {r.reply?.reaction && <p className="mt-1 text-sm text-mute">Pig: {r.reply.reaction}</p>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
