import Link from "next/link";
import { DayBars } from "@/components/Charts";
import LevelChip from "@/components/LevelChip";
import { requireRole } from "@/lib/auth";
import { publishedPosts } from "@/lib/content/cache";
import { KIND_LABEL, postDate, type Post } from "@/lib/posts";
import { addDays, fromVn, vnToday } from "@/lib/schedule";
import { studyDaysByKind, viewStats, type ViewRow } from "@/lib/stats";

export const metadata = { title: "Lesson views" };

const KIND_NAMES: [string, string][] = [
  ["lesson", "Library lessons"],
  ["writing", "IELTS Writing"],
  ["speaking", "IELTS Speaking"],
  ["pig", "Pig Talk"],
  ["review", "Word review"],
  ["game", "Word of the Week"],
  ["level", "Level check"],
];

type Page = PromiseLike<{ data: unknown; error: { message: string } | null }>;

/** Reads every row in pages of 1000 (Supabase sends at most 1000 rows per request), up to 20,000. */
async function allRows<T>(page: (from: number, to: number) => Page): Promise<T[]> {
  const out: T[] = [];
  for (let from = 0; from < 20000; from += 1000) {
    const { data, error } = await page(from, from + 999);
    if (error) throw new Error(error.message);
    const rows = (data ?? []) as T[];
    out.push(...rows);
    if (rows.length < 1000) break;
  }
  return out;
}

/** Lesson views (migration 010) and learning activity from the study tables, for the admin. */
export default async function StatsPage() {
  const { supabase } = await requireRole("admin");
  const today = vnToday();
  const from30 = addDays(today, -29);
  const since = fromVn(from30, "00:00")!;
  const head = { count: "exact" as const, head: true };

  const problem: { views?: string } = {};
  const [views, lessons, studyRows, results, results30, writing, writing30, speaking, speaking30] = await Promise.all([
    allRows<ViewRow>((a, b) => supabase.from("post_views").select("slug, day, views, members").gte("day", from30).order("day").order("slug").range(a, b)).catch((e: Error) => {
      problem.views = e.message;
      return [] as ViewRow[];
    }),
    publishedPosts(),
    allRows<{ student_id: string; day: string; kind: string }>((a, b) =>
      supabase.from("study_log").select("student_id, day, kind").gte("day", from30).order("day").order("student_id").range(a, b),
    ).catch(() => []),
    supabase.from("lesson_results").select("slug", head),
    supabase.from("lesson_results").select("slug", head).gte("updated_at", since),
    supabase.from("writing_attempts").select("created_at", head),
    supabase.from("writing_attempts").select("created_at", head).gte("created_at", since),
    supabase.from("speaking_attempts").select("created_at", head),
    supabase.from("speaking_attempts").select("created_at", head).gte("created_at", since),
  ]);

  const s = viewStats(views, lessons as Post[]);
  // Test accounts (migration 011) don't count as learning activity.
  const { data: testRows } = await supabase.from("profiles").select("id").eq("is_test", true);
  const testIds = new Set(((testRows ?? []) as { id: string }[]).map((r) => r.id));
  const study = studyDaysByKind(studyRows.filter((r) => !testIds.has(r.student_id)));
  const tiles: [string, string | number, string, string][] = [
    ["Views, last 7 days", s.last7.views, `${s.last7.members} by members`, "bg-sky-100"],
    ["Views, last 30 days", s.last30.views, `${s.last30.members} by members`, "bg-brand-50"],
    ["Students who studied", study.students, `${study.studentDays} study days in 30 days`, "bg-lime-100"],
    ["Lesson exercises saved", results30.count ?? 0, `${results.count ?? 0} in all`, "bg-lilac-100"],
  ];
  const practice: [string, number, number][] = [
    ["Writing tasks marked", writing30.count ?? 0, writing.count ?? 0],
    ["Speaking answers marked", speaking30.count ?? 0, speaking.count ?? 0],
  ];
  const kinds = KIND_NAMES.filter(([k]) => study.byKind[k] || k === "lesson" || k === "writing" || k === "speaking");

  return (
    <>
      <div>
        <p className="eyebrow">Admin</p>
        <h1 className="h1 mt-2">Lesson views</h1>
        <p className="mt-2 max-w-2xl text-mute">
          How often each lesson is opened (once per browser per day; robots and previews don&apos;t count) and how much students practise. No names and no IP addresses are kept: only the lesson, the day and two numbers.
        </p>
      </div>

      {problem.views && (
        <p className="card border-tang-400 bg-tang-100 text-sm">
          <strong>Views can&apos;t be read yet.</strong> Run <code>supabase/migrations/010-engagement.sql</code> once in the Supabase SQL Editor ({problem.views}).
        </p>
      )}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {tiles.map(([l, v, sub, bg]) => (
          <div key={l} className={`rounded-3xl border border-line p-5 ${bg}`}>
            <p className="text-sm font-bold text-mute">{l}</p>
            <p className="mt-1 font-display text-4xl font-bold">{v}</p>
            <p className="mt-1 text-xs font-semibold text-mute">{sub}</p>
          </div>
        ))}
      </div>

      <section className="card space-y-3">
        <h2 className="h2">Views per day</h2>
        <p className="text-sm text-mute">The last 30 days, Vietnam time. Hover a bar to see the day.</p>
        <DayBars data={s.perDay} />
      </section>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section className="card space-y-3">
          <h2 className="h2">Top 10 lessons</h2>
          <p className="text-sm text-mute">Most opened in the last 30 days.</p>
          {s.top.length ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-ink text-left text-xs tracking-wide text-mute uppercase">
                    <th className="py-2 pr-2">#</th>
                    <th className="py-2 pr-2">Lesson</th>
                    <th className="py-2 pr-2 text-right">Views</th>
                    <th className="py-2 text-right">Members</th>
                  </tr>
                </thead>
                <tbody>
                  {s.top.map((t, i) => (
                    <tr key={t.slug} className="border-b border-line last:border-0">
                      <td className="py-2 pr-2 font-bold text-mute">{i + 1}</td>
                      <td className="py-2 pr-2">
                        <Link href={`/library/${t.slug}`} target="_blank" className="font-semibold hover:underline">{t.lesson?.title ?? t.slug}</Link>
                        {t.lesson && (
                          <span className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-mute">
                            {t.lesson.level && <LevelChip level={t.lesson.level} />}
                            {KIND_LABEL[t.lesson.kind as Post["kind"]] ?? t.lesson.kind}
                          </span>
                        )}
                      </td>
                      <td className="py-2 pr-2 text-right font-display text-lg font-bold">{t.views}</td>
                      <td className="py-2 text-right font-semibold">{t.members}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-mute">No views yet. They start counting when students open lessons.</p>
          )}
        </section>

        <section className="card space-y-3">
          <h2 className="h2">Learning activity</h2>
          <p className="text-sm text-mute">Study days in the last 30 days (one student studying on one day).</p>
          <ul className="divide-y divide-line">
            {kinds.map(([k, name]) => (
              <li key={k} className="flex items-center justify-between py-2 text-sm">
                <span className="font-semibold">{name}</span>
                <span className="font-display text-lg font-bold">{study.byKind[k] ?? 0}</span>
              </li>
            ))}
          </ul>
          <ul className="divide-y divide-line border-t-2 border-ink">
            {practice.map(([name, n30, all]) => (
              <li key={name} className="flex items-center justify-between py-2 text-sm">
                <span className="font-semibold">{name}</span>
                <span>
                  <span className="font-display text-lg font-bold">{n30}</span> <span className="text-xs text-mute">in 30 days · {all} in all</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="card space-y-3">
        <h2 className="h2">Not opened in the last 30 days</h2>
        <p className="text-sm text-mute">
          {s.unseen.length
            ? `${s.unseen.length} live ${s.unseen.length === 1 ? "lesson or tip" : "lessons and tips"} with no views. Share one with a class, or set it as class work.`
            : "Every live lesson was opened at least once. 🎉"}
        </p>
        {s.unseen.length > 0 && (
          <ul className="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
            {s.unseen.slice(0, 40).map((l) => (
              <li key={l.slug} className="flex items-baseline justify-between gap-3 border-b border-line py-1.5">
                <Link href={`/library/${l.slug}`} target="_blank" className="truncate font-semibold hover:underline">{l.title}</Link>
                <span className="shrink-0 text-xs text-mute">{postDate({ published_at: l.published_at, created_at: l.published_at ?? "" })}</span>
              </li>
            ))}
          </ul>
        )}
        {s.unseen.length > 40 && <p className="text-xs text-mute">…and {s.unseen.length - 40} more.</p>}
      </section>
    </>
  );
}
