import MarketingHeader from "@/components/admin/marketing/MarketingHeader";
import { GuideSteps } from "@/components/admin/marketing/Meters";
import { requireRole } from "@/lib/auth";
import {
  BUDGET_LEVELS,
  CURRENT_BUDGET,
  MARKETING_GUIDE,
  MARKETING_INTRO,
  STAGES,
} from "@/lib/growth/marketing-plan";

export const metadata = { title: "Marketing guide", robots: { index: false } };

const nice = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

const AGENT = [
  [
    "Monday 7:30",
    "Plans the week: three target numbers and the content for each day.",
  ],
  [
    "Every morning",
    "Writes today's video script, posts and replies for you to check.",
  ],
  ["Wednesday", "Scores new teacher applications and drafts the invitations."],
  [
    "Friday 17:00",
    "Weekly report from the numbers you entered and the website.",
  ],
  ["1st of the month", "Monthly review and the five move-up conditions."],
  ["25th of the month", "Next month's content calendar."],
];

export default async function MarketingGuidePage() {
  await requireRole("admin");
  return (
    <>
      <MarketingHeader
        active="guide"
        title="How Marketing works, step by step"
      />

      <section className="card bg-brand-50 p-5 sm:p-6">
        <p className="eyebrow">The big picture</p>
        <p className="mt-2 max-w-4xl text-lg leading-7 text-ink-2">
          {MARKETING_INTRO.vision}
        </p>
        <p className="mt-3 max-w-4xl leading-7 text-ink-2">
          {MARKETING_INTRO.purpose}
        </p>
      </section>

      <section aria-labelledby="g-steps">
        <h2 id="g-steps" className="h2">
          Step by step
        </h2>
        <div className="mt-4">
          <GuideSteps steps={MARKETING_GUIDE} />
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card p-5 sm:p-6" aria-labelledby="g-stages">
          <h2 id="g-stages" className="h2">
            The four stages
          </h2>
          <ol className="mt-4 space-y-4">
            {STAGES.map((s, i) => (
              <li key={s.key} className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-tang-500 font-extrabold">
                  {i + 1}
                </span>
                <div>
                  <p className="font-bold">
                    {s.name}{" "}
                    <span className="text-sm text-mute">
                      · {nice(s.start)} – {nice(s.end)}
                    </span>
                  </p>
                  <p className="text-sm leading-5 text-ink-2">{s.goal}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section className="card p-5 sm:p-6" aria-labelledby="g-agent">
          <h2 id="g-agent" className="h2">
            What the Claude agent does
          </h2>
          <p className="mt-1 text-sm text-mute">
            It drafts and reports. You decide, post, send and pay.
          </p>
          <ul className="mt-4 space-y-2">
            {AGENT.map(([when, what]) => (
              <li
                key={when}
                className="flex gap-3 rounded-2xl bg-paper-2/60 p-3 text-sm"
              >
                <span className="w-32 shrink-0 font-extrabold">{when}</span>
                <span>{what}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="card p-5 sm:p-6" aria-labelledby="g-budget">
        <h2 id="g-budget" className="h2">
          Budget levels
        </h2>
        <p className="mt-1 text-sm text-mute">
          Aenglish starts at {CURRENT_BUDGET.label}. Move up only when all five
          conditions on the Overview are met.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {BUDGET_LEVELS.map((b) => (
            <div
              key={b.key}
              className={`rounded-3xl border-2 p-4 ${b.key === CURRENT_BUDGET.key ? "border-ink bg-butter-100" : "border-line bg-white"}`}
            >
              <p className="font-display text-2xl font-bold">{b.label}</p>
              <p className="text-xs font-extrabold uppercase text-mute">
                {b.key === CURRENT_BUDGET.key ? "Now" : "a month"}
              </p>
              <p className="mt-2 text-sm leading-5">{b.split}</p>
              <p className="mt-2 text-sm font-bold">
                New students: {b.students}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
