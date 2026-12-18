import Link from "next/link";
import { CURRENT_BUDGET, MARKETING_INTRO } from "@/lib/growth/marketing-plan";

const STEP_TONE = ["bg-sky-100", "bg-butter-100", "bg-lilac-100", "bg-lime-100", "bg-tang-100", "bg-brand-50"];

/** The big picture on the Marketing overview (same frame as Research & Scholarship): vision, purpose and the six-step path. */
export default function MarketingIntro() {
  return (
    <section className="paper-grid overflow-hidden rounded-3xl border-2 border-ink bg-white shadow-[6px_6px_0_var(--color-ink)]">
      <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="eyebrow">The idea · {MARKETING_INTRO.eyebrow}</p>
          <h2 className="mt-3 font-display text-4xl leading-tight font-bold sm:text-5xl">{MARKETING_INTRO.title}</h2>
          <p className="mt-5 text-lg leading-8 text-ink-2">{MARKETING_INTRO.vision}</p>
          <p className="mt-4 text-ink-2">{MARKETING_INTRO.purpose}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/admin/marketing/guide" className="btn btn-accent">📘 Read the guide</Link>
            <Link href="/admin/marketing/tasks" className="btn btn-white">See every task</Link>
            <Link href="/admin/marketing/numbers" className="btn btn-white">Enter this week&apos;s numbers</Link>
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-2xl border-2 border-ink bg-butter-100 p-4">
            <p className="text-sm font-bold text-mute">The rule for every đồng</p>
            <p className="mt-1 font-display text-lg font-bold">Most new students and teachers for each đồng and each hour. We start at {CURRENT_BUDGET.label} and spend only when the numbers say so.</p>
          </div>
          <div className="rounded-2xl border-2 border-ink bg-white p-4">
            <p className="text-sm font-bold text-mute">Who does what</p>
            <ul className="mt-2 space-y-2 text-sm">
              <li><b>An:</b> about one hour a day: posts, replies, trial lessons, Friday numbers.</li>
              <li><b>Claude agent:</b> drafts the posts, scripts and the Monday report.</li>
              <li><b>Vu:</b> decides each move up in budget.</li>
            </ul>
          </div>
        </div>
      </div>
      <ol className="grid gap-px border-t-2 border-ink bg-ink sm:grid-cols-3 lg:grid-cols-6" aria-label="The path">
        {MARKETING_INTRO.path.map((s, i) => (
          <li key={s.label} className={`${STEP_TONE[i % STEP_TONE.length]} p-4`}>
            <p className="flex items-center gap-2 text-sm font-extrabold">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-xs text-white">{i + 1}</span>
              {s.label}
            </p>
            <p className="mt-1.5 text-sm leading-5 text-ink-2">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
