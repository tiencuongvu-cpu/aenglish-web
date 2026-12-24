import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { buildCalendar, gridRange, monthTitle, parseMonth, shiftMonth, type CalDay, type CalItem, type CalPost } from "@/lib/calendar";
import { KIND_LABEL } from "@/lib/posts";
import { addDays, fromVn, vnToday } from "@/lib/schedule";
import { loadGrowthEvents } from "@/lib/school-calendar-growth";
import { EVENT_ICON, plural, EVENT_STYLE, LAYERS, hideHref, loadSchoolEvents, parseHidden, type SchoolEvent } from "@/lib/school-calendar";

export const metadata = { title: "School calendar" };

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

function Event({ e, wide = false }: { e: SchoolEvent; wide?: boolean }) {
  return (
    <Link
      href={e.href}
      title={`${e.title} · ${e.sub}`}
      className={`block rounded-lg border-2 px-1.5 py-1 text-xs leading-tight font-semibold hover:shadow-[2px_2px_0_var(--color-ink)] ${EVENT_STYLE[e.layer]} ${e.warn ? "ring-2 ring-rose-500" : ""} ${wide ? "py-2 text-sm" : ""}`}
      data-event={e.layer}
    >
      <span className="mr-1" aria-hidden>{EVENT_ICON[e.layer]}</span>
      {e.time && e.layer !== "classes" && <span className="mr-1 font-bold">{e.time}</span>}
      <span className={wide ? "" : "line-clamp-2"}>{e.title}</span>
      <span className={`block font-normal text-ink-2 ${wide ? "" : "line-clamp-1"}`}>{e.sub}</span>
    </Link>
  );
}

/** A day's boxes in the month grid: the first few, then "+N more" that opens in place. */
function DayItems({ events, posts }: { events: SchoolEvent[]; posts: CalItem[] }) {
  const all = [...posts.map((p) => ({ k: `p-${p.id}`, el: <Item key={p.id} p={p} /> })), ...events.map((e) => ({ k: e.id, el: <Event key={e.id} e={e} /> }))];
  const SHOW = 4;
  return (
    <>
      {all.slice(0, SHOW).map((x) => x.el)}
      {all.length > SHOW && (
        <details className="text-xs">
          <summary className="cursor-pointer font-bold text-brand-600">+{all.length - SHOW} more</summary>
          <div className="mt-1 space-y-1">{all.slice(SHOW).map((x) => x.el)}</div>
        </details>
      )}
    </>
  );
}

/**
 * cô An's school calendar: every class session (with its teachers), homework and tests due, fees due,
 * trial lesson requests, level checks and News Lessons on their day (Vietnam time). Admin only; reads the site's own data.
 */
export default async function CalendarPage({ searchParams }: { searchParams: Promise<{ m?: string; hide?: string }> }) {
  const { supabase } = await requireRole("admin");
  const sp = await searchParams;
  const month = parseMonth(sp.m);
  const hidden = parseHidden(sp.hide);
  const showContent = !hidden.has("content");
  const { start, end } = gridRange(month);
  const today = vnToday();
  const weekEnd = addDays(today, 6);
  // One read covers the month grid and the next 7 days, even when the week runs into another month.
  const lo = start < today ? start : today;
  const hi = end > weekEnd ? end : weekEnd;
  const from = fromVn(lo, "00:00")!;
  const to = fromVn(addDays(hi, 1), "00:00")!;
  const cols = "id, kind, title, level, published, published_at, created_at";
  const [dated, undated, schoolEvents, growth] = await Promise.all([
    showContent ? supabase.from("posts").select(cols).gte("published_at", from).lt("published_at", to).limit(1000) : Promise.resolve({ data: [] }),
    // Drafts never given a date sit on the day they were written.
    showContent ? supabase.from("posts").select(cols).is("published_at", null).gte("created_at", from).lt("created_at", to).limit(1000) : Promise.resolve({ data: [] }),
    loadSchoolEvents(supabase, lo, hi, today, hidden),
    loadGrowthEvents(lo, hi, today, hidden),
  ]);
  const events = [...schoolEvents, ...growth].sort((a, b) => a.day.localeCompare(b.day) || (a.time || "99").localeCompare(b.time || "99"));
  const posts = [...((dated.data ?? []) as CalPost[]), ...((undated.data ?? []) as CalPost[])];
  const days = buildCalendar(month, posts).map((d) => (showContent ? d : { ...d, items: [], slot: null }));
  const byDay = new Map<string, SchoolEvent[]>();
  for (const e of events) byDay.set(e.day, [...(byDay.get(e.day) ?? []), e]);
  const inMonth = days.filter((d) => d.inMonth);
  const monthEvents = events.filter((e) => e.day.startsWith(month));
  const n = (layer: SchoolEvent["layer"]) => monthEvents.filter((e) => e.layer === layer).length;
  const thisMonth = today.slice(0, 7);
  const weeks = Array.from({ length: days.length / 7 }, (_, i) => days.slice(i * 7, i * 7 + 7));
  const phoneDays = inMonth.filter((d) => d.items.length || d.slot || d.isToday || byDay.get(d.date)?.length);
  const base = month === thisMonth ? "/admin/calendar" : `/admin/calendar?m=${month}`;
  const withHide = (href: string) => (hidden.size ? `${href}${href.includes("?") ? "&" : "?"}hide=${[...hidden].join(",")}` : href);

  // The next 7 days, as a list: what cô An needs to plan the week.
  const postsByDay = new Map<string, CalItem[]>();
  if (showContent) for (const d of buildCalendar(today.slice(0, 7), posts).concat(weekEnd.slice(0, 7) !== today.slice(0, 7) ? buildCalendar(weekEnd.slice(0, 7), posts) : [])) if (d.inMonth) postsByDay.set(d.date, d.items);
  const week = Array.from({ length: 7 }, (_, i) => addDays(today, i)).map((date) => ({ date, events: byDay.get(date) ?? [], posts: postsByDay.get(date) ?? [] }));
  const weekCount = week.reduce((t, d) => t + d.events.length + d.posts.length, 0);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="h1 mt-2">School calendar</h1>
          <p className="mt-2 max-w-2xl text-mute">
            The whole school on one calendar (Vietnam time): class sessions and who teaches them, homework and tests due, fees due, trial lesson requests, level checks, marketing tasks, research and scholarship dates, and News Lessons. Click anything to open it. Use the buttons to hide what you don&apos;t need.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/classes" className="btn-ghost">🏫 Classes</Link>
          <Link href="/admin/posts/generate" className="btn btn-accent">✨ Make a lesson with AI</Link>
        </div>
      </div>

      <nav className="flex flex-wrap gap-2 text-sm font-semibold" aria-label="Show on the calendar" data-layers>
        {LAYERS.map((l) => {
          const on = !hidden.has(l.key);
          return (
            <Link
              key={l.key}
              href={hideHref(base, hidden, l.key)}
              aria-pressed={on}
              className={`rounded-full border-2 px-3 py-1 ${on ? `${l.chip} shadow-[2px_2px_0_var(--color-ink)]` : "border-line bg-white text-mute line-through"}`}
            >
              <span aria-hidden>{l.icon}</span> {l.label}
            </Link>
          );
        })}
      </nav>

      <section className="card space-y-3" data-next-week>
        <h2 className="h2 text-2xl">Next 7 days</h2>
        {weekCount ? (
          <ol className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {week
              .filter((d) => d.events.length || d.posts.length || d.date === today)
              .map((d) => (
                <li key={d.date} className={`rounded-2xl border p-3 ${d.date === today ? "border-2 border-ink bg-lime-100" : "border-line"}`}>
                  <p className="mb-2 text-sm font-bold">
                    {dayLabel(d.date)}
                    {d.date === today && <span className="badge ml-2 bg-ink text-paper">Today</span>}
                  </p>
                  <div className="space-y-1.5">
                    {d.events.map((e) => (
                      <Event key={e.id} e={e} wide />
                    ))}
                    {d.posts.map((p) => (
                      <Item key={p.id} p={p} wide />
                    ))}
                    {!d.events.length && !d.posts.length && <p className="text-sm text-mute">Nothing today.</p>}
                  </div>
                </li>
              ))}
          </ol>
        ) : (
          <p className="text-mute">Nothing on the calendar for the next 7 days.</p>
        )}
      </section>

      <section className="card space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav className="flex items-center gap-2" aria-label="Month">
            <Link href={withHide(`/admin/calendar?m=${shiftMonth(month, -1)}`)} className="btn-soft" aria-label="Previous month">←</Link>
            <h2 className="h2 min-w-44 text-center">{monthTitle(month)}</h2>
            <Link href={withHide(`/admin/calendar?m=${shiftMonth(month, 1)}`)} className="btn-soft" aria-label="Next month">→</Link>
            {month !== thisMonth && <Link href={withHide("/admin/calendar")} className="chip bg-paper-2 hover:bg-line">This month</Link>}
          </nav>
          <p className="text-sm font-semibold text-mute" data-month-count>
            {plural(n("classes"), "class session")} · {plural(n("homework"), "homework day")} · {plural(n("fees"), "fee day")} · {plural(n("people"), "request or level check", "requests and level checks")} · {plural(n("marketing"), "marketing item")} · {plural(n("research"), "research item")}
            {showContent ? ` · ${plural(inMonth.reduce((t, d) => t + d.items.length, 0), "post")}` : ""}
          </p>
        </div>

        {showContent && (
          <ul className="flex flex-wrap gap-2 text-xs font-semibold" aria-label="Key for posts">
            <li className="rounded-lg border-2 border-brand-600 bg-brand-100 px-2 py-0.5">News Lesson · live</li>
            <li className="rounded-lg border-2 border-sky-700 bg-sky-100 px-2 py-0.5">Study tip</li>
            <li className="rounded-lg border-2 border-tang-600 bg-butter-300 px-2 py-0.5">Hall of Fame</li>
            <li className="rounded-lg border-2 border-brand-600 bg-white px-2 py-0.5">⏰ Scheduled (outline)</li>
            <li className="rounded-lg border-2 border-dashed border-brand-500 bg-white px-2 py-0.5">Draft (dashed)</li>
            <li className="rounded-lg border-2 border-rose-500 bg-white px-2 py-0.5 ring-2 ring-rose-500">Red ring = needs you</li>
          </ul>
        )}

        {/* Big screens: the month grid */}
        <div className="hidden overflow-hidden rounded-2xl border-2 border-ink sm:block">
          <div className="grid grid-cols-7 border-b-2 border-ink bg-paper-2 text-center text-xs font-bold tracking-wide uppercase">
            {WEEK.map((w, i) => (
              <div key={w} className={`py-2 ${showContent && (i === 0 || i === 3) ? "text-brand-600" : "text-mute"}`}>{w}</div>
            ))}
          </div>
          {weeks.map((wk) => (
            <div key={wk[0].date} className="grid grid-cols-7 border-b border-line last:border-b-0">
              {wk.map((d) => (
                <div
                  key={d.date}
                  aria-current={d.isToday ? "date" : undefined}
                  className={`min-h-32 min-w-0 space-y-1 border-r border-line p-1.5 last:border-r-0 ${d.inMonth ? "" : "bg-paper-2/60 opacity-60"} ${d.isToday ? "bg-lime-100 ring-2 ring-ink ring-inset" : ""}`}
                >
                  <p className="flex items-center justify-between text-xs font-bold">
                    <span className={d.isToday ? "rounded-full bg-ink px-1.5 text-paper" : "text-mute"}>{Number(d.date.slice(8))}</span>
                    {d.isToday && <span className="text-[10px] tracking-wide text-ink uppercase">Today</span>}
                  </p>
                  <DayItems events={byDay.get(d.date) ?? []} posts={d.items} />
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
                {(byDay.get(d.date) ?? []).map((e) => (
                  <Event key={e.id} e={e} wide />
                ))}
                {d.items.map((p) => (
                  <Item key={p.id} p={p} wide />
                ))}
                <Slot day={d} wide />
                {!d.items.length && !d.slot && !byDay.get(d.date)?.length && <p className="text-sm text-mute">Nothing on this day.</p>}
              </div>
            </li>
          ))}
          {!phoneDays.length && <li className="text-center text-mute">Nothing this month.</li>}
        </ol>
      </section>
    </>
  );
}
