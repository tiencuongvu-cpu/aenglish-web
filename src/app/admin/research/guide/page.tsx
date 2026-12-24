import Link from "next/link";
import ResearchHeader from "@/components/admin/research/ResearchHeader";
import { requireRole } from "@/lib/auth";
import { PROGRAMME, SOURCES, STAGES, STUDIES } from "@/lib/growth/research-plan";

export const metadata = { title: "Guide · Research & Scholarship" };

const B = "/admin/research";

/** Each tab, click by click. */
const TABS: { name: string; href: string; what: string; steps: string[] }[] = [
  { name: "Overview", href: B, what: "Where you stand today, in one screen.", steps: ["Read the countdown to the next milestone and the next scholarship round.", "Look at “Needs you in the next 2 weeks” and tick what you finished.", "Check the measures table: green is on track, orange needs a push."] },
  { name: "The project", href: `${B}/project`, what: "The full explanation: why the plan works, the research in plain words, the time it takes, what can go wrong, and a sample paper.", steps: ["Read it once from the top before you start Stage 1.", "Open the sample paper to see what the finished Study 1 will look like (its numbers are made up).", "Come back to “If things go wrong” whenever something slips."] },
  { name: "Tasks", href: `${B}/tasks`, what: "Every step of the plan, grouped by stage.", steps: ["Use the chips to show open, late or done tasks, one stage or one person.", "Tick the box to finish a task, or open it to tick its small steps one by one.", "Change the status to “Doing” when you start, so the dashboard shows it.", "Press “Add a task” for anything new; give it a date so it gets a reminder."] },
  { name: "Calendar", href: `${B}/calendar`, what: "The same tasks and every scholarship round, month by month.", steps: ["Coloured markers: ◆ milestone, ⏰ deadline, ☐ task, 🎓 scholarship round.", "Press any item to jump to it."] },
  { name: "Research data", href: `${B}/data`, what: "Consent, Study 1 scripts and rater bands.", steps: ["When a signed form comes back, record it under “Record consent” (for under-18s, choose “student and parent”).", "Press “Add consented scripts” to bring in new AI-marked Task 2 essays as anonymous codes.", "Download the scripts CSV and send it to the raters. It has codes, not names or AI bands.", "Enter each rater’s band in the table. Keep “Blind” on so you don’t see the AI band while entering."] },
  { name: "Scholarships", href: `${B}/scholarships`, what: "One card per scholarship, with dates, status and documents.", steps: ["Move the status along: Watching → Preparing → Submitted → Interview → Offer.", "Tick each document as it becomes final.", "When a round opens, check the official page and correct the dates on the card."] },
  { name: "Files", href: `${B}/files`, what: "Links to every document: consent forms, drafts, essays, CV, references.", steps: ["Save the file in Google Drive or OneDrive, copy its link, press “Add a file”.", "Mark it Draft, Review or Final. Final files count towards your readiness."] },
  { name: "Reports", href: `${B}/reports`, what: "A one-page impact summary, live.", steps: ["At the end of each month press “Print / Save as PDF”.", "Keep the PDFs in Files under Reports. They become the evidence in your applications."] },
];

export default async function ResearchGuide() {
  await requireRole("admin");
  return (
    <>
      <ResearchHeader active="guide" title="Your guide" lead="From the big picture down to this week's task. Read it once from the top; afterwards jump to the part you need." />

      <nav className="card flex flex-wrap gap-2 text-sm" aria-label="On this page">
        {[["why", "1. Why this matters"], ["stages", "2. The four stages"], ["studies", "3. The research"], ["week", "4. Your week"], ["tabs", "5. Each tab, click by click"], ["measures", "6. How the numbers connect"], ["unsure", "7. When you're not sure"], ["rules", "8. Data rules"]].map(([id, l]) => (
          <a key={id} href={`#${id}`} className="chip">{l}</a>
        ))}
      </nav>

      <section id="why" className="card-pop paper-grid space-y-4 scroll-mt-24">
        <p className="eyebrow">1 · Why this matters</p>
        <h2 className="h2">Studying abroad is the long road for your teaching</h2>
        <p className="max-w-3xl text-lg text-ink-2">{PROGRAMME.vision}</p>
        <p className="max-w-3xl text-ink-2">{PROGRAMME.purpose}</p>
        <div className="flex flex-wrap gap-2">
          <span className="font-semibold">One job, three results:</span>
          {PROGRAMME.oneJobThreeResults.map((r) => <span key={r} className="badge bg-lime-300">{r}</span>)}
        </div>
        <p className="text-ink-2"><b>The research question:</b> {PROGRAMME.question}</p>
        <p><Link href={`${B}/project`} className="font-bold underline">The full explanation of the project, with a sample paper →</Link></p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {PROGRAMME.team.map(([who, does]) => <li key={who} className="rounded-2xl border-2 border-ink bg-white p-3 text-sm"><b>{who}</b>: {does}</li>)}
        </ul>
      </section>

      <section id="stages" className="space-y-3 scroll-mt-24">
        <h2 className="section-title">2 · The four stages</h2>
        <p className="text-ink-2">Each stage has one goal and a clear sign that it is finished. You only ever need to think about the stage you are in.</p>
        <div className="grid gap-3 md:grid-cols-2">
          {STAGES.map((s, i) => (
            <Link key={s.key} href={`${B}/tasks?stage=${s.key}`} className="card block transition hover:-translate-y-0.5">
              <p className="eyebrow">Stage {i + 1} · {s.months}</p>
              <h3 className="font-display text-xl font-bold">{s.name}</h3>
              <p className="mt-1 text-sm text-ink-2">{s.goal}</p>
              <p className="mt-2 text-sm"><b>Finished when:</b> {s.doneWhen}</p>
              <p className="mt-2 text-xs font-bold text-brand-700">See this stage’s tasks →</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="studies" className="space-y-3 scroll-mt-24">
        <h2 className="section-title">3 · The research, in three studies</h2>
        <p className="text-ink-2">The studies use what Aenglish already does every day: AI marking of Writing, teacher feedback and many teachers. Nothing extra is asked of students except their consent.</p>
        <div className="grid gap-3 md:grid-cols-3">
          {STUDIES.map((s) => (
            <div key={s.key} className="card text-sm">
              <p className="eyebrow">{s.months}</p>
              <h3 className="font-display text-lg font-bold">{s.name}</h3>
              <p className="mt-1 text-ink-2">{s.aim}</p>
              <p className="mt-2"><b>Target:</b> {s.target} {s.unit}</p>
              <p className="mt-1"><b>Leads to:</b> {s.output}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="week" className="card space-y-3 scroll-mt-24">
        <h2 className="section-title">4 · Your week (about 3–4 hours)</h2>
        <ol className="list-decimal space-y-2 pl-6 text-ink-2">
          <li><b>Monday, 10 minutes:</b> open <Link className="underline" href={B}>Overview</Link>, read what is due in the next two weeks, set one task to “Doing”.</li>
          <li><b>Two sessions in the week:</b> do the task. Tick its small steps as you go, so you can stop and pick up again.</li>
          <li><b>When a consent form comes back:</b> record it in <Link className="underline" href={`${B}/data#consent`}>Research data</Link> the same day.</li>
          <li><b>Friday, 15 minutes:</b> press “Add consented scripts”, enter any rater bands that came in, put new documents in <Link className="underline" href={`${B}/files`}>Files</Link>.</li>
          <li><b>Last day of the month:</b> save the <Link className="underline" href={`${B}/reports`}>Report</Link> as PDF.</li>
        </ol>
        <p className="text-sm text-mute">You also get an email digest in the morning when something is 30, 14 or 3 days away, or late.</p>
      </section>

      <section id="tabs" className="space-y-3 scroll-mt-24">
        <h2 className="section-title">5 · Each tab, click by click</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {TABS.map((t) => (
            <div key={t.name} className="card text-sm">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-bold">{t.name}</h3>
                <Link href={t.href} className="btn-soft">Open</Link>
              </div>
              <p className="text-ink-2">{t.what}</p>
              <ol className="mt-2 list-decimal space-y-1 pl-5">{t.steps.map((s) => <li key={s}>{s}</li>)}</ol>
            </div>
          ))}
        </div>
      </section>

      <section id="measures" className="card space-y-3 scroll-mt-24">
        <h2 className="section-title">6 · How the numbers connect</h2>
        <p className="text-ink-2">Every number on the dashboard comes from something you or a student did on the site. Nothing is typed in twice.</p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead className="text-left text-xs uppercase text-mute"><tr><th className="py-2 pr-3">You see</th><th className="py-2 pr-3">It comes from</th><th className="py-2">It feeds</th></tr></thead>
            <tbody>
              {[
                ["Students in research", "Consent you record in Research data", "Which scripts can join a study"],
                ["Scripts in Study 1", "Students’ AI-marked Writing Task 2, consented only", "Rating table, CSV for raters"],
                ["Rater bands", "What you enter in the rating table", "Agreement table in Reports, kappa measure"],
                ["Kappa, exact and ±0.5 agreement", "AI band against the raters’ bands", "Your AsiaCALL abstract and paper"],
                ["Plan progress", "Ticks and statuses in Tasks", "Overview ring, stage bars, Reports"],
                ["Documents ready", "Ticks on each scholarship card", "Readiness measure, Reports"],
                ["Students, essays, level checks", "The site’s own records", "Impact summary in Reports"],
              ].map(([a, b, c]) => <tr key={a} className="border-t border-line"><td className="py-2 pr-3 font-semibold">{a}</td><td className="py-2 pr-3">{b}</td><td className="py-2">{c}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-mute">The Marketing section uses the same task list and reminders, so the whole plan sits in one place.</p>
      </section>

      <section id="unsure" className="card space-y-2 scroll-mt-24">
        <h2 className="section-title">7 · When you’re not sure</h2>
        <ul className="list-disc space-y-1 pl-6 text-ink-2">
          <li><b>A date is near and the task is big:</b> split it into small steps in the task’s checklist and do the first one today.</li>
          <li><b>A scholarship date looks different on the official page:</b> the page wins. Edit the card.</li>
          <li><b>A research method question:</b> ask your adviser; write their answer in the task’s notes.</li>
          <li><b>You fall behind:</b> move the date, don’t delete the task. Late tasks stay visible so nothing is lost.</li>
          <li><b>Anything about the site:</b> ask Claude, or Vu.</li>
        </ul>
      </section>

      <section id="rules" className="card space-y-2 border-rose-500 scroll-mt-24">
        <h2 className="section-title">8 · Data rules</h2>
        <ul className="list-disc space-y-1 pl-6 text-ink-2">
          <li>Use a student’s work only after they sign the consent form. Under 18: the parent signs too.</li>
          <li>A student can withdraw at any time. Press Withdraw; their scripts leave the study and the exports at once.</li>
          <li>Raters see codes, never names. Read each essay before sending and remove any name or school written in it.</li>
          <li>Research data is never used for marketing. Marketing needs its own, separate consent.</li>
          <li>Report all results, including the ones that don’t favour AI marking. You and Vu run the product you study, so say so in every paper.</li>
        </ul>
      </section>

      <section className="text-sm text-mute">
        <p className="font-semibold text-ink">Official pages (check dates when a round opens)</p>
        <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
          {SOURCES.map(([name, url]) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="underline">{name}</a></li>)}
        </ul>
      </section>
    </>
  );
}
