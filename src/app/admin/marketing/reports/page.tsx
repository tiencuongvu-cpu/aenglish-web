import Link from "next/link";
import MarketingHeader from "@/components/admin/marketing/MarketingHeader";
import { MonthColumns } from "@/components/admin/marketing/Meters";
import { requireRole } from "@/lib/auth";
import {
  fourWeeksTracked,
  loadMarketing,
  millions,
  pct,
  targetFor,
  type MonthFigures,
} from "@/lib/growth/marketing-data";
import { CHANNEL_LABEL, COST_CAPS, CURRENT_BUDGET } from "@/lib/growth/marketing-plan";
import { addDays, weekStart } from "@/lib/growth/repeat-tasks";
import { vnToday } from "@/lib/schedule";

export const metadata = {
  title: "Marketing reports",
  robots: { index: false },
};
export const dynamic = "force-dynamic";

const monthName = (m: string) =>
  new Date(`${m}-01T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

function cell(v: number, t?: [number, number]) {
  if (!t) return <span>{v.toLocaleString("en-US")}</span>;
  const tone = v >= t[0] ? "text-lime-700" : "text-ink";
  return (
    <span className={tone}>
      <b>{v.toLocaleString("en-US")}</b>
      <span className="text-xs text-mute">
        {" "}
        / {t[0]}–{t[1]}
      </span>
    </span>
  );
}

function summary(m: MonthFigures) {
  const t = targetFor(m.month);
  return [
    `Aenglish marketing, ${monthName(m.month)} (budget ${CURRENT_BUDGET.label} a month)`,
    `Level checks: ${m.checks} (target ${t.checks[0]}–${t.checks[1]})`,
    `Trial requests: ${m.trials} (target ${t.trials[0]}–${t.trials[1]}), ${pct(m.trials, m.checks)}% of level checks`,
    `Registrations: ${m.registrations}`,
    `New paying students: ${m.newStudents} (target ${t.students[0]}–${t.students[1]}), fees ${m.newStudentFees.toLocaleString("en-US")}đ`,
    `Teachers: ${m.teacherSignups} signed up, ${m.teachersApproved} approved (target ${t.teachers[0]}–${t.teachers[1]})`,
    `Spent: ${m.spend.toLocaleString("en-US")}đ; posts: ${m.posts}; enquiries entered: ${m.leads}`,
    m.spend > 0 && m.newStudents > 0
      ? `Cost per new student: ${Math.round(m.spend / m.newStudents).toLocaleString("en-US")}đ`
      : "",
  ]
    .filter(Boolean)
    .join("\n");
}

export default async function MarketingReportsPage() {
  const { supabase } = await requireRole("admin");
  const today = vnToday();
  const d = await loadMarketing(supabase, today);
  const months = [...d.months].reverse();
  const cur = d.months[d.months.length - 1];
  const lastWeek = addDays(weekStart(today), -7);
  const weekRows = d.numbers.filter((r) => r.week_start === lastWeek);

  return (
    <>
      <MarketingHeader
        active="reports"
        title="Results against the plan"
      />

      <section className="card p-5 sm:p-6" aria-labelledby="rep-months">
        <p className="eyebrow">Month by month</p>
        <h2 id="rep-months" className="h2 mt-1">
          Every figure, with its target
        </h2>
        <p className="mt-1 text-sm text-mute">
          Green means the low end of the target was reached. All figures are
          live; spend, posts and enquiries come from the Weekly numbers tab.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[860px] text-sm">
            <thead>
              <tr className="border-b-2 border-ink text-left text-xs font-extrabold uppercase tracking-wide text-mute">
                <th className="py-2 pr-3">Month</th>
                <th className="px-2 py-2">Level checks</th>
                <th className="px-2 py-2">Trials</th>
                <th className="px-2 py-2">To trial</th>
                <th className="px-2 py-2">Registrations</th>
                <th className="px-2 py-2">New paying</th>
                <th className="px-2 py-2">New-student fees</th>
                <th className="px-2 py-2">Teachers</th>
                <th className="px-2 py-2">Spent</th>
                <th className="px-2 py-2">Cost per student</th>
              </tr>
            </thead>
            <tbody>
              {months.map((m) => {
                const t = targetFor(m.month);
                const cps =
                  m.spend > 0 && m.newStudents > 0
                    ? Math.round(m.spend / m.newStudents)
                    : null;
                return (
                  <tr key={m.month} className="border-b border-line">
                    <th
                      scope="row"
                      className="py-2.5 pr-3 text-left font-bold whitespace-nowrap"
                    >
                      {monthName(m.month)}
                    </th>
                    <td className="px-2">{cell(m.checks, t.checks)}</td>
                    <td className="px-2">{cell(m.trials, t.trials)}</td>
                    <td className="px-2">
                      {m.checks ? `${pct(m.trials, m.checks)}%` : "–"}
                    </td>
                    <td className="px-2">{cell(m.registrations)}</td>
                    <td className="px-2">{cell(m.newStudents, t.students)}</td>
                    <td className="px-2 whitespace-nowrap">
                      {millions(m.newStudentFees)}
                    </td>
                    <td className="px-2">
                      {cell(m.teacherSignups, t.teachers)}
                    </td>
                    <td className="px-2 whitespace-nowrap">
                      {millions(m.spend)}
                    </td>
                    <td
                      className={`px-2 whitespace-nowrap ${cps && cps > COST_CAPS.perCoreStudent ? "font-bold text-rose-500" : ""}`}
                    >
                      {cps ? millions(cps) : "–"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-mute">
          Cost caps once money is spent: Core student{" "}
          {millions(COST_CAPS.perCoreStudent)}, IELTS student{" "}
          {millions(COST_CAPS.perIeltsStudent)}, approved teacher{" "}
          {millions(COST_CAPS.perTeacher)}. Level checks count signed-in
          students; test accounts are left out.
        </p>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card p-5 sm:p-6" aria-labelledby="rep-chart">
          <h2 id="rep-chart" className="h2">
            The funnel over time
          </h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-2">
            <MonthColumns
              label="Trial requests"
              data={d.months
                .slice(-6)
                .map((m) => ({
                  month: m.month,
                  value: m.trials,
                  low: targetFor(m.month).trials[0],
                }))}
            />
            <MonthColumns
              label="Teachers signed up"
              data={d.months
                .slice(-6)
                .map((m) => ({
                  month: m.month,
                  value: m.teacherSignups,
                  low: targetFor(m.month).teachers[0],
                }))}
            />
          </div>
        </section>
        <section className="card p-5 sm:p-6" aria-labelledby="rep-week">
          <h2 id="rep-week" className="h2">
            Last week by channel
          </h2>
          <p className="mt-1 text-sm text-mute">
            {fourWeeksTracked(d.numbers, today)
              ? "The last 4 weeks are all entered."
              : "Some of the last 4 weeks are missing."}{" "}
            <Link
              href="/admin/marketing/numbers"
              className="font-bold underline"
            >
              Weekly numbers
            </Link>
          </p>
          {weekRows.length === 0 ? (
            <p className="mt-4 rounded-2xl bg-paper-2 p-4 text-sm">
              Nothing entered for last week yet.
            </p>
          ) : (
            <ul className="mt-4 space-y-2">
              {[...weekRows]
                .sort((a, b) => b.leads - a.leads)
                .map((r) => (
                  <li
                    key={r.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border-2 border-line p-3 text-sm"
                  >
                    <span className="font-bold">
                      {CHANNEL_LABEL[r.channel] ?? r.channel}
                    </span>
                    <span className="text-mute">
                      {r.leads} enquiries · {r.posts} posts
                      {r.spend ? ` · ${millions(r.spend)}` : ""}
                    </span>
                  </li>
                ))}
            </ul>
          )}
        </section>
      </div>

      <section className="card p-5 sm:p-6" aria-labelledby="rep-agent">
        <p className="eyebrow">For the Claude Marketing Agent</p>
        <h2 id="rep-agent" className="h2 mt-1">
          This month in plain text
        </h2>
        <p className="mt-1 text-sm text-mute">
          Copy this into the Aenglish Marketing project on Claude when you ask
          for the weekly or monthly report, so the agent works from the same
          numbers.
        </p>
        <textarea
          readOnly
          rows={9}
          className="input mt-4 font-mono text-sm"
          value={summary(cur)}
          aria-label="This month's numbers as text"
        />
      </section>
    </>
  );
}
