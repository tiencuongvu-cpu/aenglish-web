import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { buildCalendar, gridRange, monthTitle, parseMonth, shiftMonth, type CalDay, type CalItem, type CalPost } from "@/lib/calendar";
import { KIND_LABEL } from "@/lib/posts";
import { addDays, fromVn, vnToday } from "@/lib/schedule";

export const metadata = { title: "Content calendar" };

const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// One colour per kind; the border says the status (solid fill = live, outline = scheduled, dashed = draft).
const STYLE: Record<CalItem["kind"], Record<CalItem["status"], string>> = {
  news: {
    live: "border-brand-600 bg-brand-100",
    scheduled: "border-brand-600 bg-white",
    draft: "border-dashed border-brand-500 bg-white/60 text-ink-2",
  },
  blog: {
    live: "border-sky-700 bg-sky-100",
    scheduled: "border-sky-700 bg-white",
    draft: "border-dashed border-sky-700 bg-white/60 text-ink-2",
  },
  shoutout: {
    live: "border-tang-600 bg-butter-300",
    scheduled: "border-tang-600 bg-white",
    draft: "border-dashed border-tang-600 bg-white/60 text-ink-2",
  },
};
const STATUS_WORD: Record<CalItem["status"], string> = { live: "Live", scheduled: "Scheduled", draft: "Draft" };
const SLOT_LABEL = { news: "News Lesson (news)", topic: "News Lesson (IELTS topic)" };

const dayLabel = (date: string) => {
  const d = new Date(`${date}T00:00:00Z`);
  return `${WEEK[(d.getUTCDay() + 6) % 7]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
};

function Item({ p, wide = false }: { p: CalItem; wide?: boolean }) {
  return (
    <Link
      href={`/admin/posts/${p.id}`}
      title={`${STATUS_WORD[p.status]} · ${KIND_LABEL[p.kind]}${p.level ? ` · ${p.level}` : ""}: ${p.title}`}
      className={`block rounded-lg border-2 px-1.5 py-1 text-xs leading-tight font-semibold hover:shadow-[2px_2px_0_var(--color-ink)] ${STYLE[p.kind]?.[p.status] ?? STYLE.news[p.status]} ${wide ? "py-2 text-sm" : ""}`}
    >
      {p.status === "scheduled" && <span className="mr-1 font-bold text-sky-700">⏰ {p.time}</span>}
      {p.status === "draft" && <span className="mr-1 font-bold text-mute">Draft</span>}
      <span className={wide ? "" : "line-clamp-2"}>{p.title}</span>
    </Link>
  );
}

function Slot({ day, wide = false }: { day: CalDay; wide?: boolean }) {
  if (!day.slot || !day.inMonth) return null;
  return (
    <div className={`rounded-lg border border-dashed border-line px-1.5 py-1 text-xs text-mute ${wide ? "flex flex-wrap items-center gap-x-3 gap-y-1 py-2 text-sm" : ""}`}>
      <span className={wide ? "" : "sr-only"}>{SLOT_LABEL[day.slot]}: </span>
      <Link href={`/admin/posts/new?kind=news&date=${day.date}`} className="font-bold text-brand-600 hover:underline">+ add lesson</Link>
      <Link href="/admin/posts/generate" className={`font-semibold hover:underline ${wide ? "" : "ml-1"}`} title="Make a lesson with AI">✨ AI</Link>
    </div>
  );
}

/** Content calendar: every post on its day (Vietnam time), and the lesson days still empty. */
export default async function CalendarPage({ searchParams }: { searchParams: Promise<{ m?: string }> }) {
  const { supabase } = await requireRole("admin");
  const month = parseMonth((await searchParams).m);
  const { start, end } = gridRange(month);
  const from = fromVn(start, "00:00")!;
  const to = fromVn(addDays(end, 1), "00:00")!;
  const cols = "id, kind, title, level, published, published_at, created_at";
  const [dated, undated] = await Promise.all([
    supabase.from("posts").select(cols).gte("published_at", from).lt("published_at", to).limit(1000),
    // Drafts never given a date sit on the day they were written.
    supabase.from("posts").select(cols).is("published_at", null).gte("created_at", from).lt("created_at", to).limit(1000),
  ]);
  const posts = [...((dated.data ?? []) as CalPost[]), ...((undated.data ?? []) as CalPost[])];
  const days = buildCalendar(month, posts);
  const inMonth = days.filter((d) => d.inMonth);
  const count = (s: CalItem["status"]) => inMonth.reduce((t, d) => t + d.items.filter((i) => i.status === s).length, 0);
  const open = inMonth.filter((d) => d.slot).length;
  const thisMonth = vnToday().slice(0, 7);
  const weeks = Array.from({ length: days.length / 7 }, (_, i) => days.slice(i * 7, i * 7 + 7));
  const phoneDays = inMonth.filter((d) => d.items.length || d.slot || d.isToday);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="h1 mt-2">Content calendar</h1>
          <p className="mt-2 max-w-2xl text-mute">
            Every post on its day (Vietnam time). Mondays are for the News Lesson on a news story, Thursdays for the News Lesson on an IELTS topic. Click a post to open it.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/posts/generate" className="btn btn-accent">✨ Make a lesson with AI</Link>
          <Link href="/admin/posts/new?kind=news" className="btn-ghost">+ News Lesson</Link>
        </div>
      </div>

      <section className="card space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav className="flex items-center gap-2" aria-label="Month">
            <Link href={`/admin/calendar?m=${shiftMonth(month, -1)}`} className="btn-soft" aria-label="Previous month">←</Link>
            <h2 className="h2 min-w-44 text-center">{monthTitle(month)}</h2>
            <Link href={`/admin/calendar?m=${shiftMonth(month, 1)}`} className="btn-soft" aria-label="Next month">→</Link>
            {month !== thisMonth && <Link href="/admin/calendar" className="chip bg-paper-2 hover:bg-line">This month</Link>}
          </nav>
          <p className="text-sm font-semibold text-mute">
            {count("live")} live · {count("scheduled")} scheduled · {count("draft")} drafts{open ? ` · ${open} lesson ${open === 1 ? "day" : "days"} to fill` : ""}
          </p>
        </div>

        <ul className="flex flex-wrap gap-2 text-xs font-semibold" aria-label="Key">
          <li className="rounded-lg border-2 border-brand-600 bg-brand-100 px-2 py-0.5">News Lesson · live</li>
          <li className="rounded-lg border-2 border-sky-700 bg-sky-100 px-2 py-0.5">Study tip</li>
          <li className="rounded-lg border-2 border-tang-600 bg-butter-300 px-2 py-0.5">Hall of Fame</li>
          <li className="rounded-lg border-2 border-brand-600 bg-white px-2 py-0.5">⏰ Scheduled (outline)</li>
          <li className="rounded-lg border-2 border-dashed border-brand-500 bg-white px-2 py-0.5">Draft (dashed)</li>
        </ul>

        {/* Big screens: the month grid */}
        <div className="hidden overflow-hidden rounded-2xl border-2 border-ink sm:block">
          <div className="grid grid-cols-7 border-b-2 border-ink bg-paper-2 text-center text-xs font-bold tracking-wide uppercase">
            {WEEK.map((w, i) => (
              <div key={w} className={`py-2 ${i === 0 || i === 3 ? "text-brand-600" : "text-mute"}`}>{w}</div>
            ))}
          </div>
          {weeks.map((week) => (
            <div key={week[0].date} className="grid grid-cols-7 border-b border-line last:border-b-0">
              {week.map((d) => (
                <div
                  key={d.date}
                  aria-current={d.isToday ? "date" : undefined}
                  className={`min-h-32 space-y-1 border-r border-line p-1.5 last:border-r-0 ${d.inMonth ? "" : "bg-paper-2/60 opacity-60"} ${d.isToday ? "bg-lime-100 ring-2 ring-ink ring-inset" : ""}`}
                >
                  <p className="flex items-center justify-between text-xs font-bold">
                    <span className={d.isToday ? "rounded-full bg-ink px-1.5 text-paper" : "text-mute"}>{Number(d.date.slice(8))}</span>
                    {d.isToday && <span className="text-[10px] tracking-wide text-ink uppercase">Today</span>}
                  </p>
                  {d.items.map((p) => (
                    <Item key={p.id} p={p} />
                  ))}
                  <Slot day={d} />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Phones: a list of the days that have something */}
        <ol className="space-y-4 sm:hidden">
          {phoneDays.map((d) => (
            <li key={d.date} className={`rounded-2xl border p-3 ${d.isToday ? "border-2 border-ink bg-lime-100" : "border-line"}`}>
              <p className="mb-2 text-sm font-bold">
                {dayLabel(d.date)}
                {d.isToday && <span className="badge ml-2 bg-ink text-paper">Today</span>}
              </p>
              <div className="space-y-1.5">
                {d.items.map((p) => (
                  <Item key={p.id} p={p} wide />
                ))}
                <Slot day={d} wide />
                {!d.items.length && !d.slot && <p className="text-sm text-mute">Nothing on this day.</p>}
              </div>
            </li>
          ))}
          {!phoneDays.length && <li className="text-center text-mute">Nothing this month.</li>}
        </ol>
      </section>
    </>
  );
}
