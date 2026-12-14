import Link from "next/link";
import AppHeader from "@/components/AppHeader";
import { SkillBars, Sparkline } from "@/components/Charts";
import JoinClassForm from "@/components/JoinClassForm";
import { PigFace, PlayPigButton } from "@/components/pig/PigLauncher";
import { stageOf } from "@/lib/pig/engine";
import { publishedPosts } from "@/lib/content/cache";
import { requireRole } from "@/lib/auth";
import { firstName, fmtDate, relTime, SKILL_COLOR, SKILL_LABEL, SKILLS, youtubeEmbed } from "@/lib/format";
import type { Post } from "@/lib/posts";
import { getPrompt } from "@/lib/writing";
import { setTitle } from "@/lib/speaking";
import ProgressSummaryCard from "@/components/ProgressSummaryCard";
import type { ProgressSummary } from "@/lib/progress/summary";
import { refreshMySummary } from "./summary-actions";
import { loadCustomIelts } from "@/lib/ielts-custom";
import LevelSync from "@/components/progress/LevelSync";
import { LessonResultsList, StudyWeekCard, type LevelCheck } from "@/components/progress/StudyCards";
import { loadStudyStats, EMPTY_STATS, type LessonResult } from "@/lib/progress/study";

export const metadata = { title: "My dashboard" };

type Cls = { id: string; name: string; level: string; description: string };
type Board = { student_id: string; display_name: string; submitted: number; avg_pct: number | null };

/** Monday of the week (Vietnam time) as YYYY-MM-DD. */
function weekKey(d: Date) {
  const vn = new Date(d.getTime() + 7 * 3600_000);
  const day = (vn.getUTCDay() + 6) % 7;
  vn.setUTCDate(vn.getUTCDate() - day);
  return vn.toISOString().slice(0, 10);
}

function greeting() {
  const h = (new Date().getUTCHours() + 7) % 24;
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

export default async function StudentHome() {
  const { supabase, user, profile } = await requireRole("student");
  await loadCustomIelts();

  // Everything that only needs the student's id starts at once, alongside the class list.
  const mine = Promise.all([
    supabase.from("submissions").select("assignment_id, score, feedback, graded_at, submitted_at").eq("student_id", user.id),
    publishedPosts().then((all) => ({ data: all.filter((p) => p.kind === "news").slice(0, 1) })),
    supabase.from("pig_pens").select("pig_name, kg, streak, talks").eq("student_id", user.id).maybeSingle(),
    supabase.from("writing_attempts").select("id, task, prompt_id, overall, created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(3),
    supabase.from("speaking_attempts").select("id, mode, set_id, overall, created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(3),
    supabase.from("progress_summaries").select("summary, engine, updated_at").eq("student_id", user.id).maybeSingle(),
    supabase.from("student_notes").select("id, kind, body, author_name, created_at").eq("student_id", user.id).order("created_at", { ascending: false }).limit(6),
  ]);
  const study = Promise.all([
    loadStudyStats(supabase, [user.id]),
    supabase.from("lesson_results").select("slug, title, level, score, total, done_parts, all_parts, updated_at").eq("student_id", user.id).order("updated_at", { ascending: false }).limit(200),
    supabase.from("level_checks").select("level, score, total, taken_at").eq("student_id", user.id).order("taken_at", { ascending: false }).limit(1),
  ]);

  const { data: memberships } = await supabase.from("class_members").select("classes(id, name, level, description)").eq("student_id", user.id);
  const classes = (memberships ?? []).map((m) => m.classes as unknown as Cls | null).filter((c): c is Cls => !!c);
  const classIds = classes.map((c) => c.id);

  const [[{ data: assignments }, { data: materials }, board], [{ data: subs }, { data: latest }, { data: pigRow }, { data: writingRows }, { data: speakingRows }, { data: summaryRow }, { data: noteRows }]] =
    await Promise.all([
      Promise.all([
        classIds.length
          ? supabase.from("assignments").select("*").in("class_id", classIds).order("due_at", { ascending: true, nullsFirst: false })
          : Promise.resolve({ data: [] as never[] }),
        classIds.length
          ? supabase.from("materials").select("*").in("class_id", classIds).order("created_at", { ascending: false })
          : Promise.resolve({ data: [] as never[] }),
        classIds.length ? supabase.rpc("class_leaderboard", { cid: classIds[0] }) : Promise.resolve({ data: null, error: null }),
      ]),
      mine,
    ]);
  const [statsMap, { data: lessonRows }, { data: levelRows }] = await study;
  const stats = statsMap.get(user.id) ?? EMPTY_STATS;
  const lessons = (lessonRows ?? []) as LessonResult[];
  const levelCheck = ((levelRows ?? []) as LevelCheck[])[0] ?? null;
  const pig = pigRow as { pig_name: string; kg: number; streak: number; talks: number } | null;
  const writing = (writingRows ?? []) as { id: string; task: number; prompt_id: string; overall: number; created_at: string }[];
  const speaking = (speakingRows ?? []) as { id: string; mode: string; set_id: string; overall: number; created_at: string }[];
  const notes = (noteRows ?? []) as { id: string; kind: string; body: string; author_name: string; created_at: string }[];

  const subBy = new Map((subs ?? []).map((s) => [s.assignment_id, s]));
  const filePaths = (materials ?? []).filter((m) => m.storage_path).map((m) => m.storage_path as string);
  const signed = new Map<string, string>();
  if (filePaths.length) {
    const { data } = await supabase.storage.from("materials").createSignedUrls(filePaths, 3600);
    data?.forEach((d) => d.path && d.signedUrl && signed.set(d.path, d.signedUrl));
  }

  const all = assignments ?? [];
  const now = Date.now();
  const todo = all.filter((a) => !subBy.has(a.id));
  const done = all.length - todo.length;
  const graded = all
    .filter((a) => subBy.get(a.id)?.score != null)
    .map((a) => ({ a, s: subBy.get(a.id)!, pct: Math.round((Number(subBy.get(a.id)!.score) / Number(a.max_score)) * 100) }))
    .sort((x, y) => String(x.a.due_at ?? x.s.graded_at).localeCompare(String(y.a.due_at ?? y.s.graded_at)));
  const avg = graded.length ? Math.round(graded.reduce((t, g) => t + g.pct, 0) / graded.length) : null;
  const points = done * 50 + graded.reduce((t, g) => t + g.pct, 0);

  const skillData: Record<string, number | null> = {};
  for (const s of SKILLS) {
    const v = graded.filter((g) => g.a.skill === s).map((g) => g.pct);
    skillData[s] = v.length ? Math.round(v.reduce((x, y) => x + y, 0) / v.length) : null;
  }

  // Weekly streak: consecutive weeks (up to this week) with at least one task handed in
  const weeks = new Set((subs ?? []).map((s) => weekKey(new Date(s.submitted_at))));
  let streak = 0;
  const cursor = new Date();
  if (!weeks.has(weekKey(cursor))) cursor.setUTCDate(cursor.getUTCDate() - 7);
  while (weeks.has(weekKey(cursor))) {
    streak++;
    cursor.setUTCDate(cursor.getUTCDate() - 7);
  }

  const leaderboard = ((board.data as Board[] | null) ?? [])
    .sort((a, b) => (b.avg_pct ?? -1) - (a.avg_pct ?? -1) || b.submitted - a.submitted);
  const myRank = leaderboard.findIndex((b) => b.student_id === user.id) + 1;

  const feedback = [...graded].reverse().filter((g) => g.s.feedback).slice(0, 3);
  const lesson = (latest as Post[] | null)?.[0];

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="container-x space-y-8 py-8 sm:py-10">
        {/* Welcome */}
        <section className="grid gap-6 lg:grid-cols-[1.5fr_1fr] [&>*]:min-w-0">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-brand-600 p-7 text-white shadow-[0_2px_4px_rgba(18,17,23,0.04),0_16px_40px_-20px_rgba(18,17,23,0.28)] sm:p-9">
            <p className="font-hand text-2xl text-lime-300">{greeting()},</p>
            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{firstName(profile.full_name)}!</h1>
            <p className="mt-3 max-w-lg text-white/85">
              {classes.length
                ? todo.length
                  ? `You have ${todo.length} task${todo.length > 1 ? "s" : ""} to do.${streak > 1 ? ` ${streak} weeks in a row of handing in work!` : " Keep your streak alive!"}`
                  : "You're all caught up. Why not read this week's story again?"
                : "You're not in a class yet. Enter the code from your teacher to get started."}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {classes.map((c) => (
                <span key={c.id} className="chip border-white/0 bg-white text-ink">{c.name} · {c.level}</span>
              ))}
            </div>
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["🔥", `${stats.streak}`, `day streak`],
                ["⭐", points.toLocaleString("en-GB"), "points"],
                ["🎯", avg == null ? "–" : `${avg}%`, "average"],
                ["🏆", myRank ? `#${myRank}` : "–", "in class"],
              ].map(([e, n, t]) => (
                <div key={t} className="rounded-2xl border border-line bg-white p-3 text-ink">
                  <p className="text-xs font-bold text-mute"><span aria-hidden="true">{e}</span> {t}</p>
                  <p className="mt-0.5 font-display text-3xl font-bold">{n}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            {lesson && (
              <Link href={`/library/${lesson.slug}`} className="group flex-1 rounded-3xl border border-line bg-lime-300 p-6 transition hover:-translate-y-0.5 ">
                <p className="text-xs font-extrabold tracking-[0.12em] uppercase">This week&apos;s story</p>
                <p className="mt-2 font-display text-2xl leading-tight font-bold">{lesson.title}</p>
                <p className="mt-3 text-sm font-bold">Read, listen and take the quiz <span className="inline-block transition group-hover:translate-x-1">→</span></p>
              </Link>
            )}
            <div className="rounded-3xl border border-line bg-white p-6">
              <JoinClassForm />
            </div>
          </div>
        </section>

        <LevelSync />
        {/* Saved study progress: streak, weekly goal, lessons (migration 008) */}
        <section className="grid gap-6 lg:grid-cols-[1fr_1.2fr] [&>*]:min-w-0" id="my-week">
          <div className="space-y-3">
            <StudyWeekCard stats={stats} you level={levelCheck} />
            {!levelCheck && (
              <Link href="/level-test" className="flex items-center justify-between gap-3 rounded-3xl border border-line bg-sky-100 p-4 font-bold transition hover:-translate-y-0.5">
                <span>Take the free level check. Your teacher sees your result.</span>
                <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
          <LessonResultsList rows={lessons} you limit={6} />
        </section>

        {/* IELTS progress: automatic summary + teacher notes */}
        <section className="grid gap-6 lg:grid-cols-[1.5fr_1fr] [&>*]:min-w-0" id="progress">
          <div className="card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="h2 text-2xl">My IELTS progress</h2>
              {summaryRow && (
                <form action={refreshMySummary}><button className="btn-soft" title="Update the summary (once every 10 minutes)">↻ Update</button></form>
              )}
            </div>
            <div className="mt-3">
              <ProgressSummaryCard summary={(summaryRow?.summary as ProgressSummary) ?? null} engine={summaryRow?.engine} updatedAt={summaryRow?.updated_at}>
                {!summaryRow && (writing.length > 0 || speaking.length > 0) && (
                  <form action={refreshMySummary} className="mt-3"><button className="btn-soft">Make my summary now</button></form>
                )}
              </ProgressSummaryCard>
            </div>
          </div>
          <div className="rounded-3xl border border-line bg-butter-100 p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="h2 text-2xl">From your teacher</h2>
              <span className="text-2xl" aria-hidden="true">💌</span>
            </div>
            <ul className="mt-3 space-y-2">
              {notes.map((n) => (
                <li key={n.id} className="rounded-2xl bg-white p-3">
                  <p className="text-xs font-bold text-mute">{n.kind === "praise" ? "🎉 Well done" : n.kind === "reminder" ? "⏰ Reminder" : "💡 Advice"} · {n.author_name || "Your teacher"} · {fmtDate(n.created_at)}</p>
                  <p className="mt-1 text-sm leading-6 whitespace-pre-wrap">{n.body}</p>
                </li>
              ))}
              {!notes.length && <li className="text-sm text-ink-2">Advice, reminders and encouragement from your teacher will appear here.</li>}
            </ul>
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] [&>*]:min-w-0">
          <div className="space-y-8">
            {/* To do */}
            <section className="card">
              <div className="flex items-center justify-between gap-3">
                <h2 className="h2 text-2xl">Up next</h2>
                <span className="text-sm font-bold text-mute">{done}/{all.length} handed in</span>
              </div>
              <div className="mt-3 h-3 overflow-hidden rounded-full border border-line bg-paper">
                <div className="h-full bg-lime-500" style={{ width: `${all.length ? (done / all.length) * 100 : 0}%` }} />
              </div>
              <ul className="mt-5 space-y-3">
                {todo.map((a) => {
                  const late = a.due_at && new Date(a.due_at).getTime() < now;
                  return (
                    <li key={a.id}>
                      <Link href={`/student/assignments/${a.id}`} className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-4 transition hover:bg-paper">
                        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line text-xs font-extrabold ${SKILL_COLOR[a.skill][1]}`}>
                          {SKILL_LABEL[a.skill].slice(0, 2).toUpperCase()}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-bold">{a.title}</span>
                          <span className="block text-sm text-mute">{SKILL_LABEL[a.skill]} · due {fmtDate(a.due_at)}</span>
                        </span>
                        <span className={`badge hidden sm:inline-flex ${late ? "bg-rose-100 text-rose-500" : "bg-butter-300"}`}>{late ? `Late · ${relTime(a.due_at)}` : `Due ${relTime(a.due_at)}`}</span>
                      </Link>
                    </li>
                  );
                })}
                {!todo.length && <li className="rounded-2xl bg-lime-100 p-4 font-semibold">Nothing to do right now. Great job! 🎉</li>}
              </ul>
            </section>

            {/* Progress */}
            <section className="grid gap-6 md:grid-cols-2">
              <div className="card">
                <h2 className="h2">Strengths and next steps</h2>
                <p className="mb-5 text-sm text-mute">Your average mark in each skill.</p>
                <SkillBars data={skillData} />
              </div>
              <div className="card flex flex-col">
                <h2 className="h2">Your results over time</h2>
                <p className="mb-5 text-sm text-mute">Every marked task, oldest to newest.</p>
                <Sparkline values={graded.map((g) => g.pct)} />
                {graded.length > 1 && (
                  <p className="mt-auto pt-4 text-sm font-semibold">
                    {graded[graded.length - 1].pct >= graded[0].pct ? "📈 Up " : "📉 Down "}
                    {Math.abs(graded[graded.length - 1].pct - graded[0].pct)} percentage points since your first marked task.
                  </p>
                )}
              </div>
            </section>

            {/* All tasks */}
            <section className="card">
              <h2 className="h2 text-2xl">All tasks</h2>
              <ul className="mt-4 divide-y divide-line">
                {all.map((a) => {
                  const s = subBy.get(a.id);
                  return (
                    <li key={a.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                      <Link href={`/student/assignments/${a.id}`} className="font-semibold hover:text-brand-600">{a.title}</Link>
                      <span className="flex items-center gap-2 text-sm text-mute">
                        {SKILL_LABEL[a.skill]}
                        {!s && <span className="badge bg-butter-300 text-ink">To do</span>}
                        {s && !s.graded_at && <span className="badge bg-sky-100 text-sky-700">Handed in</span>}
                        {s?.graded_at && <span className="badge bg-lime-300 text-ink">Marked{s.score != null ? ` · ${s.score}/${a.max_score}` : ""}</span>}
                      </span>
                    </li>
                  );
                })}
                {!all.length && <li className="py-3 text-mute">No tasks yet.</li>}
              </ul>
            </section>
          </div>

          <div className="space-y-8">
            {/* Pig Talk */}
            <section className="rounded-3xl border border-line bg-rose-100 p-6">
              <div className="flex items-center gap-3">
                <PigFace className="pig-bob h-12 w-12" />
                <div>
                  <h2 className="h2 text-2xl">Pig Talk</h2>
                  <p className="text-sm text-ink-2">
                    {pig && pig.talks > 0
                      ? `${pig.pig_name} weighs ${Number(pig.kg).toFixed(1)} kg (${stageOf(Number(pig.kg)).name})${pig.streak > 1 ? ` · ${pig.streak}-day streak` : ""}.`
                      : "Take a break: talk about the news and grow your pig."}
                  </p>
                </div>
              </div>
              <PlayPigButton className="btn btn-accent mt-4 w-full">{pig && pig.talks > 0 ? `Feed ${pig.pig_name}` : "Play now"}</PlayPigButton>
            </section>

            {/* IELTS Writing */}
            <section className="rounded-3xl border border-line bg-sky-100 p-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="h2 text-2xl">IELTS Writing</h2>
                <span className="text-2xl" aria-hidden="true">✍️</span>
              </div>
              {writing.length ? (
                <ul className="mt-3 space-y-2">
                  {writing.map((w) => (
                    <li key={w.id}>
                      <Link href={`/writing/attempts/${w.id}`} className="flex items-center justify-between gap-3 rounded-xl bg-white px-3 py-2 text-sm hover:bg-paper-2">
                        <span className="min-w-0 truncate font-semibold">
                          Task {w.task} · {getPrompt(w.prompt_id)?.title ?? w.prompt_id}
                        </span>
                        <span className="shrink-0 font-extrabold">Band {Number(w.overall).toFixed(1)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-ink-2">100 Task 1 and Task 2 questions with plans, Band 9 samples and instant marking.</p>
              )}
              <div className="mt-4 flex gap-2">
                <Link href="/writing" className="btn btn-accent flex-1">{writing.length ? "Write again" : "Start writing"}</Link>
                {writing.length > 0 && <Link href="/writing/progress" className="btn-ghost flex-1">My progress</Link>}
              </div>
            </section>

            {/* IELTS Speaking */}
            <section className="rounded-3xl border border-line bg-lime-100 p-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="h2 text-2xl">IELTS Speaking</h2>
                <span className="text-2xl" aria-hidden="true">🎤</span>
              </div>
              {speaking.length ? (
                <ul className="mt-3 space-y-2">
                  {speaking.map((w) => (
                    <li key={w.id}>
                      <Link href={`/speaking/attempts/${w.id}`} className="flex items-center justify-between gap-3 rounded-xl bg-white px-3 py-2 text-sm hover:bg-paper-2">
                        <span className="min-w-0 truncate font-semibold">{setTitle(w.set_id)}</span>
                        <span className="shrink-0 font-extrabold">Band {Number(w.overall).toFixed(1)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-ink-2">Part 1, 2 and 3 practice with Band 9 answers to listen to, a full mock test and instant marking.</p>
              )}
              <div className="mt-4 flex gap-2">
                <Link href="/speaking/mock" className="btn btn-accent flex-1">{speaking.length ? "Mock test" : "Start speaking"}</Link>
                <Link href={speaking.length ? "/speaking/progress" : "/speaking"} className="btn-ghost flex-1">{speaking.length ? "My progress" : "All questions"}</Link>
              </div>
            </section>

            {/* Leaderboard */}
            <section className="card-pop">
              <div className="flex items-center justify-between">
                <h2 className="h2">Class leaderboard</h2>
                <span className="text-2xl" aria-hidden="true">🏆</span>
              </div>
              <p className="text-sm text-mute">{classes[0]?.name ?? "Join a class to see it"}</p>
              <ol className="mt-4 space-y-2">
                {leaderboard.slice(0, 6).map((b, i) => {
                  const me = b.student_id === user.id;
                  return (
                    <li key={b.student_id} className={`flex items-center gap-3 rounded-2xl px-3 py-2 ${me ? "border border-line bg-lime-100" : "bg-paper"}`}>
                      <span className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-extrabold ${i < 3 ? ["bg-butter-300", "bg-line", "bg-tang-100"][i] : "bg-white"}`}>{i + 1}</span>
                      <span className="flex-1 truncate font-semibold">{me ? "You" : b.display_name}</span>
                      <span className="text-xs font-bold text-mute">{b.submitted} tasks</span>
                      <span className="w-11 text-right font-display text-lg font-bold">{b.avg_pct == null ? "–" : `${b.avg_pct}%`}</span>
                    </li>
                  );
                })}
                {!leaderboard.length && <li className="text-sm text-mute">The leaderboard appears once your class has marked work.</li>}
              </ol>
            </section>

            {/* Feedback */}
            <section className="card">
              <h2 className="h2">Latest feedback</h2>
              <div className="mt-4 space-y-3">
                {feedback.map((g) => (
                  <Link key={g.a.id} href={`/student/assignments/${g.a.id}`} className="block rounded-2xl border border-line bg-butter-100 p-4 transition hover:-translate-y-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-bold">{g.a.title}</p>
                      <span className="badge bg-white">{g.s.score}/{g.a.max_score}</span>
                    </div>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-ink-2">{g.s.feedback}</p>
                  </Link>
                ))}
                {!feedback.length && <p className="text-sm text-mute">Your teacher&apos;s comments will appear here.</p>}
              </div>
            </section>

            {/* Materials */}
            <section className="card">
              <h2 className="h2">Class materials</h2>
              <ul className="mt-4 space-y-2">
                {(materials ?? []).map((m) => {
                  const embed = m.kind === "video" ? youtubeEmbed(m.url) : null;
                  const href = m.storage_path ? signed.get(m.storage_path) : m.url;
                  const icon = m.kind === "file" ? "📄" : m.kind === "video" ? "▶️" : "🔗";
                  return (
                    <li key={m.id} className="rounded-2xl border border-line bg-paper p-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-lg" aria-hidden="true">{icon}</span>
                        <span className="min-w-0 flex-1 text-sm font-semibold">{m.title}</span>
                        {!embed && href && (
                          <a href={href} target={href.startsWith("/") ? undefined : "_blank"} rel="noreferrer" className="btn-soft shrink-0">
                            {m.kind === "file" ? "Download" : "Open"}
                          </a>
                        )}
                      </div>
                      {embed && (
                        <iframe className="mt-3 aspect-video w-full rounded-xl border border-line" src={embed} title={m.title} allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen />
                      )}
                    </li>
                  );
                })}
                {!materials?.length && <li className="text-sm text-mute">No materials yet.</li>}
              </ul>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
