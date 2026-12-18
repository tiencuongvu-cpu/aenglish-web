import Link from "next/link";
import ProgressRing, { Bar } from "@/components/admin/growth/ProgressRing";
import Roadmap from "@/components/admin/growth/Roadmap";
import TaskItem from "@/components/admin/growth/TaskItem";
import LoadPlanButton from "@/components/admin/growth/LoadPlanButton";
import ResearchHeader from "@/components/admin/research/ResearchHeader";
import { requireRole } from "@/lib/auth";
import { daysUntil, dueSoon, isOpen, niceDate, progress } from "@/lib/growth/dates";
import { loadResearch, SCH_STATUS_LABEL } from "@/lib/growth/research-data";
import { researchMeasures } from "@/lib/growth/research-measures";
import { PROGRAMME, SEED_SCHOLARSHIPS, SEED_TASKS, STAGES, STUDIES } from "@/lib/growth/research-plan";
import { vnToday } from "@/lib/schedule";
import { loadPlan } from "./actions";

export const metadata = { title: "Research & Scholarship" };

const STAGE_TONE = ["bg-sky-100", "bg-lilac-100", "bg-butter-100", "bg-lime-100"];

/** Research & Scholarship, the dashboard: why, the road, where things stand, what needs doing now. */
export default async function ResearchOverview() {
  await requireRole("admin");
  const d = await loadResearch();
  const today = vnToday();
  const stages = STAGES.map((s) => ({ key: s.key, name: s.name }));
  const all = progress(d.tasks);
  const now = dueSoon(d.tasks, 14, today);
  const next = d.tasks.filter((t) => isOpen(t) && t.kind !== "task" && t.due_on && t.due_on >= today).slice(0, 3);
  const current = STAGES.find((s) => today >= s.start && today <= s.end) ?? (today < STAGES[0].start ? STAGES[0] : STAGES[STAGES.length - 1]);
  const nextSch = d.scholarships.filter((s) => s.closes_on && s.closes_on >= today && !["declined", "skipped", "accepted"].includes(s.status))[0];
  const measures = researchMeasures(d);
  const empty = d.ready && d.tasks.length === 0;

  return (
    <>
      <ResearchHeader active="overview" title="Research & Scholarship" />

      {/* The big picture, Learn-online style */}
      <section className="paper-grid overflow-hidden rounded-3xl border-2 border-ink bg-white shadow-[6px_6px_0_var(--color-ink)]">
        <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow">The path · 2027 to 2028</p>
            <h2 className="mt-3 font-display text-4xl leading-tight font-bold sm:text-5xl">From your classroom to a master&apos;s abroad</h2>
            <p className="mt-5 text-lg leading-8 text-ink-2">{PROGRAMME.vision}</p>
            <p className="mt-4 text-ink-2">{PROGRAMME.purpose}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {PROGRAMME.oneJobThreeResults.map((r, i) => (
                <span key={r} className={`chip border-2 border-ink font-bold ${["bg-lime-300", "bg-sky-100", "bg-butter-300"][i]}`}>✓ {r}</span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/admin/research/guide" className="btn btn-accent">📘 Read the guide</Link>
              <Link href="/admin/research/tasks" className="btn btn-white">See every task</Link>
            </div>
          </div>
          <div className="space-y-4">
            <div className="rounded-2xl border-2 border-ink bg-butter-100 p-4">
              <p className="text-sm font-bold text-mute">The research question</p>
              <p className="mt-1 font-display text-lg font-bold">{PROGRAMME.question}</p>
            </div>
            <div className="rounded-2xl border-2 border-ink bg-white p-4">
              <p className="text-sm font-bold text-mute">Who does what</p>
              <ul className="mt-2 space-y-2 text-sm">
                {PROGRAMME.team.map(([who, what]) => (
                  <li key={who}><b>{who}:</b> {what}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {empty && (
        <section className="card border-brand-600 bg-brand-50">
          <h2 className="h2">Start here: load the plan</h2>
          <p className="mt-2 text-ink-2">One click puts the 2027–2028 plan in: {SEED_TASKS.length} tasks, milestones and deadlines over four stages, and {SEED_SCHOLARSHIPS.length} scholarship cards with their documents. You can change anything afterwards.</p>
          <div className="mt-4"><LoadPlanButton action={loadPlan} /></div>
        </section>
      )}

      {/* Where things stand */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Link href="/admin/research/tasks" className="card card-pop flex items-center gap-4">
          <ProgressRing pct={all.pct} label="Plan done" />
          <div>
            <p className="text-sm font-bold text-mute">Whole plan</p>
            <p className="font-display text-2xl font-bold">{all.done} of {all.total}</p>
            <p className="text-sm text-mute">tasks done · now in {current.key} {current.name}</p>
          </div>
        </Link>
        <Link href={next[0] ? `/admin/research/tasks#t-${next[0].id}` : "/admin/research/calendar"} className="card card-pop">
          <p className="text-sm font-bold text-mute">Next milestone or deadline</p>
          {next[0] ? (
            <>
              <p className="mt-1 font-display text-4xl font-bold">{daysUntil(next[0].due_on!, today)}<span className="ml-1 text-base font-semibold text-mute">days</span></p>
              <p className="line-clamp-2 text-sm font-semibold">{next[0].title}</p>
              <p className="text-xs text-mute">{niceDate(next[0].due_on)}</p>
            </>
          ) : (
            <p className="mt-2 text-sm text-mute">Nothing ahead yet.</p>
          )}
        </Link>
        <Link href="/admin/research/data" className="card card-pop">
          <p className="text-sm font-bold text-mute">Study 1 scripts</p>
          <p className="mt-1 font-display text-4xl font-bold">{d.study1.inStudy}<span className="ml-1 text-base font-semibold text-mute">/ 200</span></p>
          <div className="mt-2"><Bar value={d.study1.inStudy} max={200} /></div>
          <p className="mt-2 text-xs text-mute">{d.study1.doubleRated} rated by both raters · {d.platform.consentedTask2} consented Task 2 on the site</p>
        </Link>
        <Link href="/admin/research/scholarships" className="card card-pop">
          <p className="text-sm font-bold text-mute">Scholarships</p>
          {nextSch ? (
            <>
              <p className="mt-1 font-display text-2xl font-bold">{nextSch.name}</p>
              <p className="text-sm">{SCH_STATUS_LABEL[nextSch.status]} · closes {niceDate(nextSch.closes_on)}</p>
              <p className="text-xs text-mute">{daysUntil(nextSch.closes_on!, today)} days left · {nextSch.checklist.filter((c) => c.done).length}/{nextSch.checklist.length} documents ready</p>
            </>
          ) : (
            <p className="mt-2 text-sm text-mute">{d.scholarships.length ? "No round open ahead." : "Load the plan to add the five scholarships."}</p>
          )}
        </Link>
      </section>

      {/* The road */}
      <section className="card">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="h2">The road, January 2027 to September 2028</h2>
            <p className="mt-1 text-sm text-mute">Four stages; the bar in each fills as its tasks are done.</p>
          </div>
          <Link href="/admin/research/calendar" className="btn-soft">Month by month →</Link>
        </div>
        <div className="mt-8"><Roadmap stages={STAGES} tasks={d.tasks} tasksHref="/admin/research/tasks" /></div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        {/* Needs you now */}
        <section className="card">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="h2">Needs you in the next 2 weeks</h2>
              <p className="mt-1 text-sm text-mute">Late ones first. Tick the box when it is done; open a task to tick its steps.</p>
            </div>
            <Link href="/admin/research/tasks?show=open" className="btn-soft">All open tasks →</Link>
          </div>
          {now.length ? (
            <ul className="mt-4 space-y-2">{now.slice(0, 8).map((t) => <TaskItem key={t.id} task={t} stages={stages} today={today} compact />)}</ul>
          ) : (
            <p className="mt-4 rounded-2xl border-2 border-dashed border-line p-6 text-center text-mute">Nothing due in the next two weeks. {next[0] ? `Next up: ${next[0].title}, ${niceDate(next[0].due_on)}.` : ""}</p>
          )}
        </section>

        {/* Reminders */}
        <section className="card bg-butter-100">
          <h2 className="h2">🔔 Reminders</h2>
          <p className="mt-1 text-sm text-ink-2">An email goes to the admin address 30, 14 and 3 days before each dated task, and once if it is late. Here is what is coming within 30 days.</p>
          <ul className="mt-4 space-y-2 text-sm">
            {dueSoon(d.tasks, 30, today)
              .slice(0, 8)
              .map((t) => {
                const n = daysUntil(t.due_on!, today);
                return (
                  <li key={t.id} className="flex items-start gap-3 rounded-xl border-2 border-ink bg-white p-2">
                    <span className={`w-14 shrink-0 rounded-lg px-1 py-0.5 text-center text-xs font-bold ${n < 0 ? "bg-rose-500 text-white" : n <= 3 ? "bg-tang-500" : n <= 14 ? "bg-butter-300" : "bg-paper-2"}`}>{n < 0 ? `${-n}d late` : n === 0 ? "today" : `${n}d`}</span>
                    <Link href={`/admin/research/tasks#t-${t.id}`} className="font-semibold hover:underline">{t.title}</Link>
                  </li>
                );
              })}
            {dueSoon(d.tasks, 30, today).length === 0 && <li className="text-mute">Nothing in the next 30 days.</li>}
          </ul>
          {next.length > 0 && (
            <>
              <p className="mt-5 text-sm font-bold">Next three milestones and deadlines</p>
              <ol className="mt-2 space-y-1 text-sm">{next.map((t) => <li key={t.id}>◆ <b>{niceDate(t.due_on)}</b> · {t.title}</li>)}</ol>
            </>
          )}
        </section>
      </div>

      {/* Measures */}
      <section className="card">
        <h2 className="h2">Measures: are we on track?</h2>
        <p className="mt-1 text-sm text-mute">Every number is live and comes from the source shown; click one to see where it comes from.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="text-xs text-mute uppercase">
              <tr><th className="py-2 pr-3">Measure</th><th className="py-2 pr-3">Now</th><th className="py-2 pr-3">Target</th><th className="w-40 py-2 pr-3">Progress</th><th className="py-2">Source</th></tr>
            </thead>
            <tbody>
              {measures.map((m) => {
                const pct = Math.min(100, Math.round((m.now / Math.max(1, m.target)) * 100));
                return (
                  <tr key={m.label} className="border-t border-line align-top">
                    <td className="py-2 pr-3"><Link href={m.href} className="font-semibold hover:underline">{m.label}</Link><span className="block text-xs text-mute">by {m.by}</span></td>
                    <td className="py-2 pr-3 font-display text-lg font-bold">{m.fmt ? m.fmt(m.now) : m.now}</td>
                    <td className="py-2 pr-3">{m.fmt ? m.fmt(m.target) : m.target}</td>
                    <td className="py-2 pr-3"><Bar value={pct} max={100} color={pct >= 100 ? "bg-lime-500" : "bg-brand-600"} /></td>
                    <td className="py-2 text-xs text-mute">{m.source}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Four stages */}
      <section>
        <h2 className="h2">Four stages, each with a clear finish line</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {STAGES.map((s, i) => {
            const p = progress(d.tasks.filter((t) => t.stage === s.key));
            const here = s.key === current.key;
            return (
              <Link key={s.key} href={`/admin/research/tasks?stage=${s.key}`} className={`card card-pop ${STAGE_TONE[i]} ${here ? "ring-4 ring-tang-500" : ""}`}>
                <div className="flex items-center justify-between">
                  <span className="badge bg-white">{s.key} · {s.months}</span>
                  {here && <span className="badge bg-tang-500">You are here</span>}
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold">{s.name}</h3>
                <p className="mt-2 text-sm text-ink-2">{s.goal}</p>
                <p className="mt-3 text-sm"><b>Done when:</b> {s.doneWhen}</p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex-1"><Bar value={p.done} max={p.total} color="bg-lime-500" /></div>
                  <span className="text-sm font-bold">{p.done}/{p.total}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Three studies */}
      <section className="rounded-3xl border border-line bg-paper-2/40 p-6">
        <p className="eyebrow">The research</p>
        <h2 className="h1 mt-2">Three studies, from quick to deep</h2>
        <p className="mt-2 max-w-3xl text-ink-2">All three use work students already do on Aenglish, only with their consent and only under an anonymous code.</p>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {STUDIES.map((s) => {
            const now = s.key === "study1" ? d.study1.doubleRated : d.samples.filter((x) => x.study === s.key && x.active).length;
            return (
              <Link key={s.key} href="/admin/research/data" className="card card-pop block">
                <span className="badge bg-lilac-100">{s.months}</span>
                <h3 className="mt-3 font-display text-xl font-bold">{s.name}</h3>
                <p className="mt-2 text-sm text-ink-2">{s.aim}</p>
                <div className="mt-4"><Bar value={now} max={s.target} /></div>
                <p className="mt-1 text-xs font-semibold text-mute">{now} of {s.target} {s.unit}</p>
                <p className="mt-3 text-xs text-mute"><b>Output:</b> {s.output}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Weekly routine */}
      <section className="card">
        <h2 className="h2">Your week here, about 6–8 hours</h2>
        <ol className="mt-4 grid gap-3 md:grid-cols-5">
          {[
            ["Monday", "Look at this page: the next deadlines and the Study 1 count.", "/admin/research"],
            ["Tasks", "Tick what you finished; open the next task and its steps.", "/admin/research/tasks?show=open"],
            ["Research data", "Record new consent forms, add consented scripts, enter raters' bands.", "/admin/research/data"],
            ["Scholarships", "Tick documents that are ready; check each round's dates.", "/admin/research/scholarships"],
            ["Month end", "Open Reports and save the one-page summary as a PDF.", "/admin/research/reports"],
          ].map(([h, t, href], i) => (
            <li key={h}>
              <Link href={href} className="block h-full rounded-2xl border-2 border-ink bg-white p-4 hover:bg-butter-100">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-ink font-bold text-white">{i + 1}</span>
                <b className="mt-2 block">{h}</b>
                <span className="text-sm text-ink-2">{t}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
