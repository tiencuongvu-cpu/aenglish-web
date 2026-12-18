import Link from "next/link";
import ActionForm from "@/components/ActionForm";
import MarketingHeader from "@/components/admin/marketing/MarketingHeader";
import MarketingIntro from "@/components/admin/marketing/MarketingIntro";
import {
  ConditionList,
  Funnel,
  MonthColumns,
  TargetBar,
} from "@/components/admin/marketing/Meters";
import ReminderPanel from "@/components/admin/marketing/ReminderPanel";
import StageRoadmap from "@/components/admin/marketing/StageRoadmap";
import { toggleTask } from "@/app/admin/marketing/actions";
import { requireRole } from "@/lib/auth";
import {
  fourWeeksTracked,
  loadMarketing,
  millions,
  monthProgress,
  pct,
  targetFor,
} from "@/lib/growth/marketing-data";
import {
  CHANNEL_TARGETS,
  FLAG_CAPACITY,
  FLAG_VIDEOS,
  MARKETING_TASKS,
  PLAN_START,
  STAGES,
} from "@/lib/growth/marketing-plan";
import { mergeTasks, reminders } from "@/lib/growth/repeat-tasks";
import { vnToday } from "@/lib/schedule";

export const metadata = { title: "Marketing", robots: { index: false } };
export const dynamic = "force-dynamic";

const monthName = (m: string) =>
  new Date(`${m}-01T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

export default async function MarketingPage() {
  const { supabase } = await requireRole("admin");
  const today = vnToday();
  const d = await loadMarketing(supabase, today);
  const tasks = mergeTasks(MARKETING_TASKS, d.tasks, today, false, PLAN_START);
  const r = reminders(tasks, today);
  const month = today.slice(0, 7);
  const cur = d.months.find((m) => m.month === month)!;
  const prev = d.months.length > 1 ? d.months[d.months.length - 2] : undefined;
  const t = targetFor(month);
  const done = monthProgress(today);
  const flag = (k: string) => d.tasks.some((x) => x.key === k && !!x.done_on);

  // Five conditions for moving up from 0đ to 5 million đ a month (same as the agent's plan).
  const base = cur.checks >= 30 ? cur : (prev ?? cur);
  const conditions = [
    {
      key: FLAG_VIDEOS,
      label: "Three organic videos did twice the channel's usual views",
      how: "You judge this from TikTok and YouTube; tick when it is true.",
      met: flag(FLAG_VIDEOS),
      manual: true,
    },
    {
      key: "funnel",
      label:
        "30+ level checks a month, 25%+ go on to a trial, and at least one pays",
      how: `${monthName(base.month)}: ${base.checks} checks, ${pct(base.trials, base.checks)}% to a trial, ${base.newStudents} new paying. Read live from the website.`,
      met:
        base.checks >= 30 &&
        pct(base.trials, base.checks) >= 25 &&
        base.newStudents >= 1,
    },
    {
      key: FLAG_CAPACITY,
      label: "Room in classes for 10 more students",
      how: "Check Classes and teachers' time; tick when it is true.",
      met: flag(FLAG_CAPACITY),
      manual: true,
    },
    {
      key: "tracking",
      label: "Numbers entered for each of the last 4 weeks",
      how: "From the Weekly numbers tab, every Friday.",
      met: fourWeeksTracked(d.numbers, today),
    },
    {
      key: "fees",
      label: "Last month's new-student fees were 5 million đ or more",
      how: prev
        ? `${monthName(prev.month)}: ${millions(prev.newStudentFees)}, from Fees and revenue.`
        : "Counts from January 2027, from Fees and revenue.",
      met: !!prev && prev.newStudentFees >= 5_000_000,
    },
  ];
  const metCount = conditions.filter((c) => c.met).length;
  const milestones = (key: string) => tasks.filter((x) => x.stage === key);

  return (
    <>
      <MarketingHeader active="overview" title="Marketing" lead="Where new students and teachers come from, what to do today, and how this month compares with the plan. Every number here is read live from the website." />

      <MarketingIntro />

      <section
        aria-label={`${monthName(month)} at a glance`}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
      >
        {[
          {
            label: "Level checks",
            v: cur.checks,
            tg: t.checks,
            href: "/admin/progress",
            tone: "bg-sky-100",
          },
          {
            label: "Trial requests",
            v: cur.trials,
            tg: t.trials,
            href: "/admin/messages",
            tone: "bg-lilac-100",
          },
          {
            label: "Registrations",
            v: cur.registrations,
            tg: null,
            href: "/admin/registrations",
            tone: "bg-butter-100",
          },
          {
            label: "New paying students",
            v: cur.newStudents,
            tg: t.students,
            href: "/admin/fees",
            tone: "bg-lime-100",
          },
          {
            label: "New-student fees",
            v: cur.newStudentFees,
            tg: null,
            money: true,
            href: "/admin/fees",
            tone: "bg-tang-100",
          },
        ].map((k) => (
          <Link
            key={k.label}
            href={k.href}
            className={`card-pop block rounded-3xl p-4 ${k.tone}`}
          >
            <p className="text-xs font-extrabold uppercase tracking-wide text-ink-2">
              {k.label}
            </p>
            <p className="mt-1 font-display text-3xl font-bold">
              {"money" in k && k.money
                ? millions(k.v)
                : k.v.toLocaleString("en-US")}
            </p>
            <p className="mt-1 text-xs font-bold text-ink-2">
              {k.tg
                ? `Aim ${k.tg[0]}–${k.tg[1]} in ${monthName(month).split(" ")[0]}`
                : `This month · open →`}
            </p>
          </Link>
        ))}
      </section>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <ReminderPanel
          r={r}
          module="marketing"
          today={today}
          allHref="/admin/marketing/tasks"
        />
        <section className="card p-5 sm:p-6" aria-labelledby="mkt-month">
          <p className="eyebrow">This month</p>
          <h2 id="mkt-month" className="h2 mt-1">
            {monthName(month)} against its targets
          </h2>
          <p className="mt-1 text-sm text-mute">
            The black line shows where the month should be by today (
            {Math.round(done * 100)}% of the month gone).
          </p>
          <div className="mt-5 space-y-5">
            <TargetBar
              label="Level checks"
              value={cur.checks}
              target={t.checks}
              expected={done}
            />
            <TargetBar
              label="Trial requests"
              value={cur.trials}
              target={t.trials}
              expected={done}
            />
            <TargetBar
              label="New paying students"
              value={cur.newStudents}
              target={t.students}
              expected={done}
            />
            <TargetBar
              label="New teachers signed up"
              value={cur.teacherSignups}
              target={t.teachers}
              expected={done}
              hint={`${cur.teachersApproved} approved`}
            />
          </div>
          <h3 className="mt-7 font-display text-xl font-bold">
            The funnel this month
          </h3>
          <div className="mt-3">
            <Funnel
              steps={[
                {
                  label: "Level checks",
                  value: cur.checks,
                  note: "Signed-in students",
                },
                { label: "Trial requests", value: cur.trials, target: 0.3 },
                { label: "Registrations", value: cur.registrations },
                {
                  label: "New paying students",
                  value: cur.newStudents,
                  target: 0.2,
                },
              ]}
            />
          </div>
        </section>
      </div>

      <section aria-labelledby="mkt-road">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">Roadmap</p>
            <h2 id="mkt-road" className="h2 mt-1">
              Four stages to the end of 2027
            </h2>
          </div>
          <p className="text-sm font-bold text-mute">
            {d.totalChecks.toLocaleString("en-US")} level checks since 1
            December 2026
          </p>
        </div>
        <div className="mt-4">
          <StageRoadmap
            today={today}
            stages={STAGES.map((s) => ({
              ...s,
              done: milestones(s.key).filter((x) => x.done).length,
              total: milestones(s.key).length,
            }))}
          />
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card p-5 sm:p-6" aria-labelledby="mkt-up">
          <p className="eyebrow">Budget</p>
          <h2 id="mkt-up" className="h2 mt-1">
            Ready for 5 million đ a month? {metCount} of 5
          </h2>
          <p className="mt-1 text-sm text-mute">
            All five must be true. Checked again on the 1st of every month with
            Vu.
          </p>
          <div className="mt-4">
            <ConditionList
              items={conditions.map((c) => ({
                ...c,
                action: c.manual ? (
                  <ActionForm action={toggleTask}>
                    <input type="hidden" name="module" value="marketing" />
                    <input type="hidden" name="key" value={c.key} />
                    <input
                      type="hidden"
                      name="done"
                      value={c.met ? "0" : "1"}
                    />
                    <button
                      type="submit"
                      className="btn btn-soft px-3 py-1.5 text-xs"
                    >
                      {c.met ? "Untick" : "Tick"}
                    </button>
                  </ActionForm>
                ) : undefined,
              }))}
            />
          </div>
        </section>
        <section className="card p-5 sm:p-6" aria-labelledby="mkt-trend">
          <p className="eyebrow">Trend</p>
          <h2 id="mkt-trend" className="h2 mt-1">
            Month by month
          </h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-2">
            <MonthColumns
              label="Level checks (dashed: target)"
              data={d.months
                .slice(-6)
                .map((m) => ({
                  month: m.month,
                  value: m.checks,
                  low: targetFor(m.month).checks[0],
                }))}
            />
            <MonthColumns
              label="New paying students"
              data={d.months
                .slice(-6)
                .map((m) => ({
                  month: m.month,
                  value: m.newStudents,
                  low: targetFor(m.month).students[0],
                }))}
            />
          </div>
          <Link
            href="/admin/marketing/reports"
            className="btn btn-ghost mt-6 px-4 py-2 text-sm"
          >
            Full report →
          </Link>
        </section>
      </div>

      <section className="card p-5 sm:p-6" aria-labelledby="mkt-ch">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">Channels</p>
            <h2 id="mkt-ch" className="h2 mt-1">
              Followers against the 2027 targets
            </h2>
          </div>
          <Link
            href="/admin/marketing/numbers"
            className="btn btn-soft px-4 py-2 text-sm"
          >
            Enter this week →
          </Link>
        </div>
        <div className="mt-5 grid gap-6 md:grid-cols-3">
          {CHANNEL_TARGETS.map((c) => {
            const now = d.latestFollowers[c.channel]?.followers ?? 0;
            const next =
              c.by.find(([m]) => m >= month) ?? c.by[c.by.length - 1];
            return (
              <div key={c.channel}>
                <TargetBar
                  label={c.label}
                  value={now}
                  target={[next[1], next[1]]}
                  hint={`aim by ${monthName(next[0])}`}
                />
                <p className="mt-1 text-xs text-mute">
                  {d.latestFollowers[c.channel]
                    ? `Entered for the week of ${d.latestFollowers[c.channel].week}`
                    : "Not entered yet"}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="mkt-links">
        <h2 id="mkt-links" className="h2">
          Connected pages
        </h2>
        <p className="mt-1 text-sm text-mute">
          Every figure above comes from one of these. Open them to act.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [
              "/admin/messages",
              "✉️",
              "Messages",
              "Trial requests and enquiries",
            ],
            [
              "/admin/registrations",
              "📝",
              "Registrations",
              "Place students in classes",
            ],
            [
              "/admin/fees",
              "💵",
              "Fees and revenue",
              "New paying students and fees",
            ],
            [
              "/admin/prices",
              "🏷️",
              "Prices and offers",
              "The 30% offer and January's offer",
            ],
            ["/admin/teachers", "🧑‍🏫", "Teachers", "New teacher sign-ups"],
            [
              "/admin/progress",
              "📈",
              "Student progress",
              "Level checks and results",
            ],
            [
              "/admin/calendar",
              "🗓️",
              "Calendar",
              "News lessons and content dates",
            ],
            [
              "/level-test",
              "🎯",
              "Free level check",
              "Where every link should lead",
            ],
          ].map(([href, icon, label, text]) => (
            <Link
              key={href}
              href={href}
              className="card-pop flex items-start gap-3 rounded-2xl bg-white p-4"
            >
              <span className="text-2xl" aria-hidden="true">
                {icon}
              </span>
              <span>
                <span className="block font-bold">{label}</span>
                <span className="block text-sm text-mute">{text}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
