import Link from "next/link";
import type { Post } from "@/lib/posts";
import { levelsCovered } from "@/lib/format";
import { courseOfLevel, vnd } from "@/lib/course/catalogue";
import { listPrice, offerLabel, offerOpen, offerPrice, type Pricing } from "@/lib/course/pricing";

type LessonRow = { slug: string; done_parts?: number | null; all_parts?: number | null };

const DAY = 86_400_000;
const NEW_DAYS = 7;

/** The free lessons a student has not finished yet, newest first, their level first. "New" = out in the last 7 days. */
export function newLessons(posts: Post[], lessons: LessonRow[], level: string | undefined, now = Date.now()) {
  const finished = new Set(lessons.filter((l) => Number(l.all_parts) > 0 && Number(l.done_parts) >= Number(l.all_parts)).map((l) => l.slug));
  const started = new Set(lessons.map((l) => l.slug));
  const out = posts
    .filter((p) => p.kind === "news" && !finished.has(p.slug))
    .map((p) => {
      const at = new Date(p.published_at ?? p.created_at).getTime();
      return { p, at, isNew: at <= now && now - at <= NEW_DAYS * DAY, started: started.has(p.slug), mine: !!level && levelsCovered(p.level).includes(level) };
    })
    .filter((x) => x.at <= now)
    .sort((a, b) => Number(b.isNew) - Number(a.isNew) || Number(b.mine) - Number(a.mine) || b.at - a.at);
  return { list: out.slice(0, 3), newCount: out.filter((x) => x.isNew && !x.started).length };
}

/** "New for you": the latest free lessons, each worth points once. */
export function NewForYou({ items }: { items: ReturnType<typeof newLessons>["list"] }) {
  if (!items.length) return null;
  return (
    <section className="card p-6 sm:p-8" id="new-lessons" data-new-for-you>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">New for you</p>
          <h2 className="h2 mt-1 text-2xl">News Lessons waiting for you</h2>
        </div>
        <Link href="/points" className="text-sm font-bold text-brand-600 hover:underline">How points work →</Link>
      </div>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {items.map(({ p, isNew, started, mine }) => (
          <li key={p.slug}>
            <Link href={`/library/${p.slug}`} className="block h-full rounded-2xl border border-line bg-white p-4 transition hover:-translate-y-0.5 hover:border-ink">
              <p className="flex flex-wrap gap-1.5 text-xs font-bold">
                {isNew && <span className="rounded-full bg-tang-500 px-2 py-0.5 text-ink">New</span>}
                {p.level && <span className="rounded-full bg-paper-2 px-2 py-0.5">{p.level}{mine ? " · your level" : ""}</span>}
                {started && <span className="rounded-full bg-butter-100 px-2 py-0.5">Started</span>}
              </p>
              <p className="mt-2 line-clamp-2 font-bold">{p.title}</p>
              <p className="mt-2 text-xs font-bold text-mute">+10 points when you finish, +5 more at 80%</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** A quiet suggestion for free learners, shown only after they have finished 3 lessons or taken a level check. */
export function CourseNudge({ level, lessonsDone, checked, pricing }: { level?: string; lessonsDone: number; checked: boolean; pricing: Pricing }) {
  if (lessonsDone < 3 && !checked) return null;
  const c = level ? courseOfLevel(level) : undefined;
  const open = offerOpen(pricing);
  const list = c ? listPrice(c, pricing) : 0;
  const pts = pricing.pointsMax > 0;
  return (
    <section className="rounded-3xl border-2 border-dashed border-line bg-white p-5 sm:p-6" data-course-nudge>
      <p className="text-sm font-bold text-mute">
        {lessonsDone >= 3 ? `You have finished ${lessonsDone} News Lessons. Well done!` : `Your level check says ${level}.`}
      </p>
      <p className="mt-1 font-display text-xl font-bold">
        {c ? `Ready for more? ${c.name} takes you further.` : "Ready for more? A full course takes you further."}
      </p>
      <p className="mt-2 text-sm text-ink-2">
        Every unit in order, a teacher who marks your work, homework that keeps you going and a certificate at the end.
        {c && (open ? ` ${vnd(offerPrice(list, pricing))} instead of ${vnd(list)} if you register by ${offerLabel(pricing)}${pts ? `, and your points can take up to ${pricing.pointsMax}% more off` : ""}.` : ` ${vnd(list)}${pts ? `, and your points can take up to ${pricing.pointsMax}% off` : ""}.`)}
      </p>
      <Link href={c ? `/courses/${c.slug}` : "/courses"} className="btn-soft mt-3 inline-flex">See the course</Link>
    </section>
  );
}
