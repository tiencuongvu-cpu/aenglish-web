import Link from "next/link";
import LevelChip from "@/components/LevelChip";
import { fmtDate } from "@/lib/format";
import { GOAL_LABEL, lastSeen, pct, quietFor, WEEKLY_GOAL, type LessonResult, type PulseRow, type StudyStats } from "@/lib/progress/study";

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
export type LevelCheck = { level: string; score: number; total: number; taken_at: string };

/** Streak, this week's days and the weekly goal. `you` switches the wording for the student. */
export function StudyWeekCard({ stats, you, name, level }: { stats: StudyStats; you: boolean; name?: string; level?: LevelCheck | null }) {
  const todayIdx = (new Date(Date.now() + 7 * 3600_000).getUTCDay() + 6) % 7;
  const goals = Object.keys(WEEKLY_GOAL) as (keyof typeof WEEKLY_GOAL)[];
  const allDone = stats.goalDone >= stats.goalTotal;
  return (
    <section className="card space-y-5" data-study-week>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-line text-3xl ${stats.streak ? "bg-tang-500" : "bg-paper-2"}`} aria-hidden="true">🔥</span>
          <div>
            <p className="font-display text-3xl leading-none font-bold">
              {stats.streak} day{stats.streak === 1 ? "" : "s"}
            </p>
            <p className="mt-1 text-sm font-semibold text-mute">
              {you
                ? stats.today
                  ? "Study streak. You studied today, great!"
                  : stats.streak
                    ? "Study streak. Do one exercise today to keep it!"
                    : "Study streak. Check one quiz today to start one."
                : `Study streak · best ${stats.best} · last active ${lastSeen(stats.lastDay)}`}
            </p>
          </div>
        </div>
        {level && (
          <div className="flex items-center gap-3 rounded-2xl border border-line bg-paper px-4 py-2">
            <LevelChip level={level.level} />
            <div className="text-xs">
              <p className="font-bold">Level check</p>
              <p className="text-mute">{level.score}/{level.total} · {fmtDate(level.taken_at)}</p>
            </div>
          </div>
        )}
      </div>

      <div>
        <p className="text-xs font-extrabold tracking-[0.12em] text-mute uppercase">This week</p>
        <ol className="mt-2 grid grid-cols-7 gap-1.5">
          {DAYS.map((d, i) => (
            <li
              key={i}
              className={`flex h-10 items-center justify-center rounded-xl border text-sm font-bold ${stats.weekDays[i] ? "border-ink bg-lime-300" : i === todayIdx ? "border-dashed border-ink bg-white" : "border-line bg-paper"}`}
              title={stats.weekDays[i] ? "Studied" : i === todayIdx ? "Today" : ""}
            >
              {stats.weekDays[i] ? "✓" : d}
            </li>
          ))}
        </ol>
      </div>

      <div>
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-xs font-extrabold tracking-[0.12em] text-mute uppercase">Weekly goal</p>
          <p className="text-sm font-bold">{allDone ? "Goal reached 🎉" : `${stats.goalDone}/${stats.goalTotal}`}</p>
        </div>
        <ul className="mt-2 space-y-2">
          {goals.map((k) => {
            const n = stats.week[k];
            const goal = WEEKLY_GOAL[k];
            const [label, one] = GOAL_LABEL[k];
            const href = k === "lesson" ? "/library" : `/${k}`;
            return (
              <li key={k} className="flex items-center gap-3">
                <span className="w-20 shrink-0 text-sm font-bold">{label}</span>
                <span className="h-3 flex-1 overflow-hidden rounded-full border border-line bg-paper">
                  <span className={`block h-full ${n >= goal ? "bg-lime-300" : "bg-butter-300"}`} style={{ width: `${Math.min(100, (n / goal) * 100)}%` }} />
                </span>
                <span className="w-10 text-right text-sm font-bold tabular-nums">{Math.min(n, 99)}/{goal}</span>
                {you && n < goal && (
                  <Link href={href} className="hidden text-xs font-bold text-brand-600 hover:underline sm:inline" title={`Do a ${one}`}>Go →</Link>
                )}
              </li>
            );
          })}
        </ul>
        {stats.week.pig > 0 && <p className="mt-2 text-xs text-mute">Plus {stats.week.pig} day{stats.week.pig > 1 ? "s" : ""} of Pig Talk this week.</p>}
      </div>
      {!you && name && <p className="text-xs text-mute">{name} was active on {stats.activeDays30} of the last 30 days.</p>}
    </section>
  );
}

/** Lessons a student has worked on, newest first, with their best score. */
export function LessonResultsList({ rows, you, limit }: { rows: Pick<LessonResult, "slug" | "title" | "level" | "score" | "total" | "done_parts" | "all_parts" | "updated_at">[]; you: boolean; limit?: number }) {
  const list = limit ? rows.slice(0, limit) : rows;
  const done = rows.filter((r) => r.all_parts && r.done_parts >= r.all_parts).length;
  const avg = rows.length ? Math.round(rows.reduce((t, r) => t + pct(r.score, r.total), 0) / rows.length) : null;
  return (
    <section className="card" data-lesson-results>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="h2 text-2xl">{you ? "My News Lessons" : "News Lessons"}</h2>
        {rows.length > 0 && (
          <p className="text-sm font-semibold text-mute">
            {done} done · {rows.length - done} started{avg != null ? ` · average ${avg}%` : ""}
          </p>
        )}
      </div>
      <ul className="mt-4 divide-y divide-line">
        {list.map((r) => {
          const p = pct(r.score, r.total);
          const complete = r.all_parts > 0 && r.done_parts >= r.all_parts;
          return (
            <li key={r.slug} className="flex flex-wrap items-center gap-3 py-3">
              <Link href={`/library/${r.slug}`} prefetch={false} className="min-w-0 flex-1 font-semibold hover:text-brand-700">
                <span className="block truncate">{r.title || r.slug}</span>
                <span className="text-xs font-normal text-mute">
                  {complete ? "All exercises checked" : `${r.done_parts} of ${r.all_parts} exercises`} · {fmtDate(r.updated_at)}
                </span>
              </Link>
              {r.level && <LevelChip level={r.level} className="border px-2 py-0.5" />}
              <span className={`badge ${p >= 80 ? "bg-lime-300" : p >= 50 ? "bg-butter-300" : "bg-rose-100"} text-ink`}>{r.score}/{r.total}</span>
            </li>
          );
        })}
        {!rows.length && (
          <li className="py-3 text-sm text-mute">
            {you ? (
              <>
                No lessons yet. Open <Link href="/library" className="font-bold text-brand-600 underline">a lesson</Link>, check a quiz and your score appears here.
              </>
            ) : (
              "No lesson exercises checked yet."
            )}
          </li>
        )}
      </ul>
      {limit && rows.length > limit && <p className="mt-2 text-sm text-mute">+ {rows.length - limit} more</p>}
    </section>
  );
}

/** Teacher / admin table: who is studying this week, streaks, lessons and level checks. */
export function PulseTable({ rows, extraLabel }: { rows: PulseRow[]; extraLabel?: string }) {
  const sorted = [...rows].sort((a, b) => b.stats.goalDone - a.stats.goalDone || b.stats.streak - a.stats.streak || String(b.stats.lastDay).localeCompare(String(a.stats.lastDay)));
  return (
    <div className="overflow-x-auto" data-pulse-table>
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead>
          <tr className="border-b-2 border-ink text-xs font-extrabold tracking-wide text-mute uppercase">
            <th className="py-2 pr-3">Student</th>
            {extraLabel && <th className="py-2 pr-3">{extraLabel}</th>}
            <th className="py-2 pr-3">Last active</th>
            <th className="py-2 pr-3">Streak</th>
            <th className="py-2 pr-3">This week</th>
            <th className="py-2 pr-3">Weekly goal</th>
            <th className="py-2 pr-3">News Lessons</th>
            <th className="py-2">Level check</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {sorted.map((r) => {
            const quiet = quietFor(r);
            const goalOk = r.stats.goalDone >= r.stats.goalTotal;
            return (
              <tr key={r.id} className={quiet ? "bg-rose-100/40" : ""}>
                <td className="py-2.5 pr-3 font-bold">
                  <Link href={`/teacher/students/${r.id}`} className="hover:text-brand-700 hover:underline">{r.name}</Link>
                </td>
                {extraLabel && <td className="py-2.5 pr-3 text-mute">{r.extra || "–"}</td>}
                <td className={`py-2.5 pr-3 ${quiet ? "font-bold text-rose-600" : ""}`}>{lastSeen(r.stats.lastDay)}</td>
                <td className="py-2.5 pr-3 tabular-nums">{r.stats.streak ? `🔥 ${r.stats.streak}` : "–"}</td>
                <td className="py-2.5 pr-3 whitespace-nowrap text-xs">
                  📖 {r.stats.week.lesson} · ✍️ {r.stats.week.writing} · 🎙️ {r.stats.week.speaking}
                  {r.stats.week.pig ? ` · 🐷 ${r.stats.week.pig}` : ""}
                </td>
                <td className="py-2.5 pr-3">
                  <span className={`badge ${goalOk ? "bg-lime-300" : r.stats.goalDone ? "bg-butter-300" : "bg-paper-2"} text-ink`}>{r.stats.goalDone}/{r.stats.goalTotal}</span>
                </td>
                <td className="py-2.5 pr-3 text-xs">
                  {r.lessons ? (
                    <>
                      <strong>{r.lessonsDone}</strong> done of {r.lessons}
                      {r.lessonAvg != null ? ` · ${r.lessonAvg}%` : ""}
                    </>
                  ) : (
                    "–"
                  )}
                </td>
                <td className="py-2.5">{r.level ? <LevelChip level={r.level.level} className="border px-2 py-0.5" /> : <span className="text-xs text-mute">not yet</span>}</td>
              </tr>
            );
          })}
          {!rows.length && (
            <tr>
              <td colSpan={8} className="py-3 text-mute">No students yet.</td>
            </tr>
          )}
        </tbody>
      </table>
      <p className="mt-3 text-xs text-mute">
        Weekly goal = {WEEKLY_GOAL.lesson} lessons + {WEEKLY_GOAL.writing} writing + {WEEKLY_GOAL.speaking} speaking, Monday to Sunday. Pink rows: nothing for 7 days or more. Click a name for details and to write a note.
      </p>
    </div>
  );
}
