import Link from "next/link";
import ResearchHeader from "@/components/admin/research/ResearchHeader";
import { requireRole } from "@/lib/auth";
import { PROGRAMME, SOURCES, STAGES, STUDIES } from "@/lib/growth/research-plan";
import { sampleResults } from "@/lib/growth/sample-study";

export const metadata = { title: "The project · Research & Scholarship" };

const B = "/admin/research";

/** The chain from everyday teaching to a scholarship: each link points to where it is tracked. */
const CHAIN: { step: string; what: string; href: string; tab: string }[] = [
  { step: "Teach", what: "Students write IELTS Task 2 essays on Aenglish, as they do now.", href: "/admin", tab: "The whole site" },
  { step: "Ask", what: "Students who agree sign a consent form. No form, no data.", href: `${B}/data#consent`, tab: "Research data" },
  { step: "Measure", what: "Two trained teachers mark the same essays without seeing the AI band.", href: `${B}/data#rating`, tab: "Research data" },
  { step: "Compare", what: "The site works out how closely AI and teachers agree.", href: `${B}/reports`, tab: "Reports" },
  { step: "Share", what: "A talk at AsiaCALL 2027 in Hanoi, then a journal paper.", href: `${B}/tasks?stage=S2`, tab: "Tasks" },
  { step: "Prove", what: "Talk, paper, impact report and letters from your adviser.", href: `${B}/files`, tab: "Files" },
  { step: "Apply", what: "Chevening, Erasmus Mundus, Fulbright, Australia Awards.", href: `${B}/scholarships`, tab: "Scholarships" },
  { step: "Study", what: "A master's from September 2028 at the earliest, then a PhD, then back to teach.", href: `${B}/calendar`, tab: "Calendar" },
];

/** What scholarship panels look for, and the piece of this project that answers it. */
const PANEL: [string, string, string][] = [
  ["Leadership and influence", "You lead a school, a team of teachers and an online platform, and you lead a study with a university lecturer.", "Files: teacher list, platform numbers, Reports"],
  ["A clear study plan", "Your research question leads straight to a master's in Applied Linguistics, TESOL or Educational Technology.", "Tasks: “Choose 3 study fields and 6 target universities”"],
  ["Academic promise", "A conference talk and a paper under review, written with a university co-author.", "Tasks: Stage 2 and Stage 3 deadlines"],
  ["Networking", "AsiaCALL, VietTESOL or CamTESOL, your adviser, the teachers who answer the survey.", "Files: talk slides, survey summary"],
  ["Impact on Vietnam", "Measured gains for real students, 100 free online places, a public report for parents.", "Reports: impact summary each month"],
  ["A return plan", "Come back to train teachers and lead Aenglish's academic programme, with a world-recognised degree.", "Files: your essays"],
];

/** Hours a week each stage asks of you: an honest estimate so you can plan your teaching around it. */
const HOURS: [string, string, string][] = [
  ["S1 · Prepare", "about 4 hours", "Forms, the shortlist, finding an adviser, ethics paperwork"],
  ["S2 · First study", "about 6 hours", "Rater meetings, reading results with the adviser, the abstract, IELTS practice"],
  ["S3 · Publish and apply", "about 7 hours", "Your essays, the talk, the paper; this is the busiest half year"],
  ["S4 · Finish and go", "about 4 hours", "Fulbright and Australia Awards forms, interviews, the handover"],
];

const RISKS: [string, string][] = [
  ["Too few students agree to take part", "Start asking in January, explain it in class, and remember 150 scripts is enough for Study 1. Count shows live under Research data."],
  ["The AI turns out to mark badly", "That is still a result worth publishing, and the plan already says to report bad results. Panels respect honest research; it also tells Aenglish what to fix."],
  ["People ask whether you are judging your own product", "That is why the raters are independent and blind, the analysis plan is registered on OSF before the data is seen, and a university lecturer co-authors. You declare the link in the paper."],
  ["No adviser says yes by March", "Ask 3 to 5 lecturers at once; AsiaCALL and VietTESOL are good places to meet more. Study 1 can start while you look."],
  ["The journal rejects the paper", "Most papers are rejected once. Use the reviewers' comments, improve it, and send it to the next journal on the list. A paper “under review” still counts in an application."],
  ["IELTS below 7.5 in June", "Most schemes and universities ask for 6.5 or less; 7.5 is our safety margin. Take it again in September, before Chevening closes."],
  ["Teaching gets too busy", "Stages are planned around school terms. If a month slips, move the dates under Tasks and the reminders follow."],
];

const FAQ: [string, string][] = [
  ["Do I need to be a researcher already?", "No. Study 1 is a careful comparison of marks, the most common first study in language assessment. Your adviser guides the method, the site does the counting, and Claude drafts what you ask for."],
  ["Why AI marking? Is it a fashionable topic?", "It is a real question for every IELTS teacher in Vietnam right now, and you have something rare: a working platform with real students. That makes your study hard to copy, which is what panels notice."],
  ["Will my name be on the paper?", "Yes, as first author, because you lead the study. Your adviser is co-author. Authorship is agreed in writing at the first meeting (a task in Stage 1)."],
  ["What does it cost?", "Very little: the conference fee and the IELTS test. The IELTS joint-funded research round, if it opens, could fund Study 2."],
  ["What if I don't get a scholarship the first time?", "The plan applies to five schemes across two years, so one “no” is expected. Each round improves the next, and the research keeps its value for your teaching and for Aenglish."],
  ["Who writes my essays?", "You do. Panels want your own voice and check for it. Claude only comments on drafts when you ask."],
];

export default async function ResearchProject() {
  await requireRole("admin");
  const r = sampleResults();
  return (
    <>
      <ResearchHeader active="project" title="The project, explained" lead="What this programme is, why it works, how each step leads to the next, and what it asks of you. Read it once slowly; it is the reason behind every task." />

      <nav className="card flex flex-wrap gap-2 text-sm" aria-label="On this page">
        {[["minute", "1. In one minute"], ["chain", "2. From teaching to a scholarship"], ["panels", "3. What panels look for"], ["research", "4. The research, simply"], ["paper", "5. How a paper is made"], ["honest", "6. Keeping it honest"], ["time", "7. Time it takes"], ["risks", "8. If things go wrong"], ["faq", "9. Questions"], ["sample", "10. A sample paper"]].map(([id, l]) => (
          <a key={id} href={`#${id}`} className="chip">{l}</a>
        ))}
      </nav>

      <section id="minute" className="card-pop paper-grid space-y-4 scroll-mt-24">
        <p className="eyebrow">1 · The project in one minute</p>
        <h2 className="h2">Turn the teaching you already do into the evidence a scholarship needs</h2>
        <p className="max-w-3xl text-lg text-ink-2">{PROGRAMME.vision}</p>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {[
            ["What", "Three small studies on AI marking of IELTS Writing, using consented work from Aenglish students."],
            ["Why", "Panels choose people with real work, real impact and a clear plan. Research with your name on it shows all three."],
            ["When", "January 2027 to September 2028, in four stages of 3 to 9 months."],
            ["What you get", "A conference talk, 1 to 2 papers, an impact report, strong letters, and 4 to 5 scholarship applications."],
          ].map(([h, t]) => (
            <div key={h} className="rounded-2xl border-2 border-ink bg-white p-4">
              <p className="font-display text-lg font-bold">{h}</p>
              <p className="mt-1 text-sm text-ink-2">{t}</p>
            </div>
          ))}
        </div>
        <p className="text-ink-2"><b>The question at the centre:</b> {PROGRAMME.question}</p>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold">One job, three results:</span>
          {PROGRAMME.oneJobThreeResults.map((x) => <span key={x} className="badge bg-lime-300">{x}</span>)}
        </div>
      </section>

      <section id="chain" className="space-y-3 scroll-mt-24">
        <h2 className="section-title">2 · From teaching to a scholarship, link by link</h2>
        <p className="max-w-3xl text-ink-2">Each link makes the next one possible, and each has a place on this site where you can see it move. Press a link to open that place.</p>
        <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {CHAIN.map((c, i) => (
            <li key={c.step}>
              <Link href={c.href} className="card relative block h-full transition hover:-translate-y-0.5">
                <span className="absolute -top-3 -left-2 grid h-8 w-8 place-items-center rounded-full border-2 border-ink bg-butter-300 font-display font-bold">{i + 1}</span>
                <p className="font-display text-xl font-bold">{c.step}</p>
                <p className="mt-1 text-sm text-ink-2">{c.what}</p>
                <p className="mt-2 text-xs font-bold text-brand-700">{c.tab} →</p>
              </Link>
            </li>
          ))}
        </ol>
        <div className="grid gap-3 md:grid-cols-4">
          {STAGES.map((s, i) => (
            <Link key={s.key} href={`${B}/tasks?stage=${s.key}`} className="rounded-2xl border-2 border-ink bg-white p-3 text-sm transition hover:-translate-y-0.5">
              <p className="eyebrow">Stage {i + 1} · {s.months}</p>
              <p className="font-display text-lg font-bold">{s.name}</p>
              <p className="mt-1 text-ink-2"><b>Finished when:</b> {s.doneWhen}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="panels" className="card space-y-3 scroll-mt-24">
        <h2 className="h2">3 · What scholarship panels look for, and where this project answers it</h2>
        <p className="max-w-3xl text-ink-2">Every scheme words it differently, but the same six things come up again and again in their official criteria. Read each scheme&apos;s own page before you write (links at the bottom).</p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="text-xs text-mute uppercase"><tr><th className="py-2 pr-3">They look for</th><th className="py-2 pr-3">This project gives you</th><th className="py-2">Where you see it</th></tr></thead>
            <tbody>
              {PANEL.map(([a, b, c]) => (
                <tr key={a} className="border-t border-line align-top"><td className="py-2 pr-3 font-semibold">{a}</td><td className="py-2 pr-3">{b}</td><td className="py-2 text-xs text-mute">{c}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="research" className="space-y-3 scroll-mt-24">
        <h2 className="section-title">4 · The research, explained simply</h2>
        <p className="max-w-3xl text-ink-2">Three studies, each small enough to finish while you teach. Study 1 comes first because it needs only essays you already collect, and its result is the base for the other two.</p>
        <div className="grid gap-3 lg:grid-cols-3">
          {STUDIES.map((s) => (
            <div key={s.key} className="card space-y-2">
              <p className="eyebrow">{s.months}</p>
              <h3 className="font-display text-xl font-bold">{s.name}</h3>
              <p className="text-sm text-ink-2">{s.aim}</p>
              <p className="text-sm"><b>Target:</b> {s.target} {s.unit}</p>
              <p className="text-sm"><b>Becomes:</b> {s.output}</p>
            </div>
          ))}
        </div>
        <div className="card space-y-3">
          <h3 className="font-display text-xl font-bold">Study 1, step by step</h3>
          <ol className="list-decimal space-y-2 pl-5 text-ink-2">
            <li><b>Collect.</b> Students who signed the form write Task 2 essays as usual. “Add consented scripts” brings them into the study as codes like S1-001, without names.</li>
            <li><b>Mark blind.</b> Two teachers trained on the public band descriptors mark every essay. They never see the student or the AI band.</li>
            <li><b>Compare.</b> The Reports tab compares the AI band with each teacher and with their average. It also compares the two teachers with each other: that is the bar the AI has to reach.</li>
            <li><b>Look closer.</b> Check whether the AI does better or worse for weak, middle or strong essays. Teachers care most about this.</li>
            <li><b>Write it up.</b> Results and limits in 2 pages first, then the AsiaCALL abstract, then the full paper.</li>
          </ol>
          <h3 className="pt-2 font-display text-lg font-bold">The numbers in the Reports table, in plain words</h3>
          <ul className="grid gap-2 text-sm md:grid-cols-2">
            <li className="rounded-xl border-2 border-ink bg-white p-3"><b>Exact:</b> how often both give the same half band. In IELTS even two examiners often differ by half a band, so this is never close to 100%.</li>
            <li className="rounded-xl border-2 border-ink bg-white p-3"><b>±0.5:</b> how often they are within half a band. This is the number most readers look at first.</li>
            <li className="rounded-xl border-2 border-ink bg-white p-3"><b>MAE:</b> the average gap in bands. 0.40 means the two are 0.4 of a band apart on average.</li>
            <li className="rounded-xl border-2 border-ink bg-white p-3"><b>Bias:</b> whether one side marks higher. +0.15 means the AI gives about 0.15 of a band more.</li>
            <li className="rounded-xl border-2 border-ink bg-white p-3"><b>κ (kappa):</b> agreement after taking chance into account, from 0 to 1. Above 0.61 is “substantial”, above 0.81 “almost perfect”.</li>
            <li className="rounded-xl border-2 border-ink bg-white p-3"><b>r:</b> whether higher teacher marks go with higher AI marks, from −1 to 1.</li>
          </ul>
          <p className="text-sm text-ink-2">In the sample paper below, made-up data gives κ {r.aiMean.kappa?.toFixed(2)} for the AI and {r.r1r2.kappa?.toFixed(2)} between the two teachers. A real result like that would say “the AI is close to a second teacher, but not quite as good”, which is an honest, useful finding.</p>
        </div>
      </section>

      <section id="paper" className="card space-y-3 scroll-mt-24">
        <h2 className="h2">5 · How a paper is made, from data to journal</h2>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          {[
            ["Plan", "Write the question and the analysis before seeing the data, and register it on OSF."],
            ["Run", "Collect, mark blind, let the site count. Don't change the plan because a number looks bad."],
            ["Write", "Introduction, Method, Results, Discussion. Results first, because they are facts; the rest grows around them."],
            ["Talk", "Present it at AsiaCALL. Questions from the room make the paper better."],
            ["Submit", "Send it to Language Testing in Asia. Reviewers answer, usually after a few months; you revise and resubmit."],
          ].map(([h, t], i) => (
            <div key={h} className="rounded-2xl border-2 border-ink bg-white p-3 text-sm">
              <p className="font-display text-lg font-bold">{i + 1}. {h}</p>
              <p className="mt-1 text-ink-2">{t}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-ink-2">A paper is a story in a fixed order: what we don&apos;t know yet, what we did, what we found, what it means and where it falls short. The <a href="#sample" className="font-bold underline">sample paper</a> shows that shape with Study 1.</p>
      </section>

      <section id="honest" className="card bg-sky-100 space-y-3 scroll-mt-24">
        <h2 className="h2">6 · Keeping it honest, so people trust it</h2>
        <p className="max-w-3xl text-ink-2">You run Aenglish and Aenglish built the AI marker, so readers will ask whether the study is fair. Five rules answer that question before anyone asks it. Each one is already a task.</p>
        <ul className="grid gap-2 text-sm md:grid-cols-2">
          {[
            "Consent first: voluntary, no effect on learning, can be withdrawn; parents agree for under-18s.",
            "Ethics approval from your adviser's university before any data is used.",
            "Independent raters who never see names or AI bands.",
            "The analysis plan registered on OSF before the results are known.",
            "The link with Aenglish declared in every abstract and paper, and bad results reported too.",
          ].map((t) => <li key={t} className="rounded-xl border-2 border-ink bg-white p-3">✓ {t}</li>)}
        </ul>
        <p className="text-sm"><Link href={`${B}/guide#rules`} className="font-bold underline">Data rules in the guide →</Link></p>
      </section>

      <section id="time" className="card space-y-3 scroll-mt-24">
        <h2 className="h2">7 · How much time it takes</h2>
        <p className="max-w-3xl text-ink-2">These are estimates of your own hours, beyond what Claude, the raters and your adviser do. The busiest stretch is July to December 2027, so plan a lighter teaching load then if you can.</p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-xs text-mute uppercase"><tr><th className="py-2 pr-3">Stage</th><th className="py-2 pr-3">Your time each week</th><th className="py-2">Mostly on</th></tr></thead>
            <tbody>{HOURS.map(([a, b, c]) => <tr key={a} className="border-t border-line"><td className="py-2 pr-3 font-semibold">{a}</td><td className="py-2 pr-3">{b}</td><td className="py-2 text-ink-2">{c}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="risks" className="card space-y-3 scroll-mt-24">
        <h2 className="h2">8 · If things go wrong</h2>
        <p className="max-w-3xl text-ink-2">Every plan meets problems. These are the likely ones, and what we do about each.</p>
        <ul className="space-y-2 text-sm">
          {RISKS.map(([a, b]) => <li key={a} className="rounded-xl border-2 border-ink bg-white p-3"><b>{a}.</b> <span className="text-ink-2">{b}</span></li>)}
        </ul>
      </section>

      <section id="faq" className="card space-y-3 scroll-mt-24">
        <h2 className="h2">9 · Questions you may have</h2>
        <div className="space-y-2">
          {FAQ.map(([q, a]) => (
            <details key={q} className="rounded-xl border-2 border-ink bg-white p-3">
              <summary className="cursor-pointer font-semibold">{q}</summary>
              <p className="mt-2 text-sm text-ink-2">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="sample" className="card-pop space-y-3 scroll-mt-24 bg-butter-100">
        <p className="eyebrow">10 · See the finish line</p>
        <h2 className="h2">A sample paper for Study 1, with made-up numbers</h2>
        <p className="max-w-3xl text-ink-2">To make the goal concrete, here is what the finished Study 1 paper could look like: title, abstract, method, results tables, discussion and references. Every number in it is invented from {r.scripts.length} pretend essays, worked out by the same formulas as the Reports tab. When your real essays are rated, the Reports tab fills the same table with real numbers.</p>
        <p className="rounded-xl border-2 border-ink bg-rose-100 p-3 text-sm font-semibold">The sample is for learning only. Never send it, quote it or use its numbers anywhere.</p>
        <Link href={`${B}/project/sample-paper`} className="btn btn-accent">Read the sample paper →</Link>
      </section>

      <section className="card space-y-2 text-sm">
        <h2 className="font-display text-lg font-bold">Official pages</h2>
        <p className="text-ink-2">Dates and rules change every year; these pages are the source to check.</p>
        <ul className="flex flex-wrap gap-2">
          {SOURCES.map(([name, url]) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="chip">{name} ↗</a></li>)}
        </ul>
      </section>
    </>
  );
}
