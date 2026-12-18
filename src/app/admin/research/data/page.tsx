import Link from "next/link";
import { Bar } from "@/components/admin/growth/ProgressRing";
import LoadPlanButton from "@/components/admin/growth/LoadPlanButton";
import ConsentPanel from "@/components/admin/research/ConsentPanel";
import RatingTable from "@/components/admin/research/RatingTable";
import ResearchHeader from "@/components/admin/research/ResearchHeader";
import { requireRole } from "@/lib/auth";
import { loadResearch } from "@/lib/growth/research-data";
import { STUDIES } from "@/lib/growth/research-plan";
import { vnToday } from "@/lib/schedule";
import { addConsentedSamples } from "../actions";

export const metadata = { title: "Research data · Research & Scholarship" };

/** Consent, the Study 1 scripts and the raters' bands. Only students who agreed appear here, under a code. */
export default async function ResearchData() {
  const { supabase } = await requireRole("admin");
  const d = await loadResearch();
  const today = vnToday();
  const { data: st } = await supabase.from("profiles").select("id, full_name, birth_date, is_test").eq("role", "student").order("full_name").limit(2000);
  const cut = `${Number(today.slice(0, 4)) - 18}${today.slice(4)}`;
  const students = ((st ?? []) as { id: string; full_name: string | null; birth_date: string | null; is_test?: boolean | null }[])
    .filter((s) => !s.is_test)
    .map((s) => ({ id: s.id, name: s.full_name || "Student", under18: !!s.birth_date && s.birth_date > cut }));
  const s1 = d.samples.filter((s) => s.study === "study1" && s.active);
  const left = d.samples.filter((s) => s.study === "study1" && !s.active).length;
  const study1 = STUDIES[0];

  return (
    <>
      <ResearchHeader active="data" title="Research data" lead="Who agreed to take part, the Writing scripts in each study, and the independent raters' bands. Names never leave this page; files you export use codes only." />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Students on the site", d.platform.students, "All student accounts", "/admin/people"],
          ["Task 2 essays marked by AI", d.platform.task2Ai, "Every student, all time", "/admin/progress"],
          ["Level checks taken", d.platform.levelChecks, "The free level check", "/admin/progress"],
          ["Consented Task 2 essays", d.platform.consentedTask2, "By students who agreed", "#consent"],
        ].map(([l, n, sub, href]) => (
          <Link key={l as string} href={href as string} className="card card-pop">
            <p className="text-sm font-bold text-mute">{l}</p>
            <p className="mt-1 font-display text-4xl font-bold">{n as number}</p>
            <p className="text-xs text-mute">{sub}</p>
          </Link>
        ))}
      </section>
      <p className="-mt-4 text-xs text-mute">Counts only. Research uses work from students who agreed, and only after the ethics approval.</p>

      <section id="consent" className="scroll-mt-28 space-y-4">
        <h2 className="h1">1 · Consent</h2>
        <p className="max-w-3xl text-ink-2">Research consent is separate from everything else on the site and from marketing consent. Students under 18 need a parent&apos;s agreement too (the form checks the date of birth). Withdrawing takes their work out of the data and every export at once.</p>
        <ConsentPanel students={students} consents={d.consents} today={today} />
      </section>

      <section id="study1" className="scroll-mt-28 card space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="h1">2 · {study1.name}</h2>
            <p className="mt-1 max-w-3xl text-ink-2">{study1.aim}</p>
          </div>
          <LoadPlanButton action={addConsentedSamples} label="Add consented scripts" note="Adds every new AI-marked Task 2 by students who agreed, each under a code like S1-001." />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <div><p className="text-sm font-bold">In the study: {s1.length} / 200</p><Bar value={s1.length} max={200} /></div>
          <div><p className="text-sm font-bold">Rated by rater 1: {d.study1.rated1}</p><Bar value={d.study1.rated1} max={Math.max(1, s1.length)} color="bg-sky-700" /></div>
          <div><p className="text-sm font-bold">Rated by both: {d.study1.doubleRated}</p><Bar value={d.study1.doubleRated} max={Math.max(1, s1.length)} color="bg-lime-500" /></div>
        </div>
        {left > 0 && <p className="text-sm text-mute">{left} script{left === 1 ? "" : "s"} left the study because consent was withdrawn.</p>}
        <div className="rounded-2xl border-2 border-ink bg-butter-100 p-4 text-sm">
          <b>How rating works.</b> 1) Download the scripts for raters: codes and essays only, no names, no AI bands. Read them once and remove any name a student wrote inside an essay. 2) Each rater marks on their own with the public band descriptors. 3) Type their bands below with “Blind” on. 4) Agreement appears under Reports.
          <div className="mt-3 flex flex-wrap gap-2">
            <a href="/admin/research/export?file=scripts" className="btn btn-white">⬇ Scripts for raters (CSV)</a>
            <a href="/admin/research/export?file=bands" className="btn btn-white">⬇ Anonymous bands for analysis (CSV)</a>
          </div>
        </div>
        <div id="rating" className="scroll-mt-28">
          <h3 className="h2">Enter the raters&apos; bands</h3>
          <div className="mt-3"><RatingTable samples={s1} /></div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        {STUDIES.slice(1).map((s) => (
          <div key={s.key} className="card">
            <span className="badge bg-lilac-100">{s.months}</span>
            <h2 className="mt-2 h2">{s.name}</h2>
            <p className="mt-2 text-sm text-ink-2">{s.aim}</p>
            <p className="mt-2 text-sm"><b>Target:</b> {s.target} {s.unit}. <b>Output:</b> {s.output}</p>
            <p className="mt-2 text-xs text-mute">{s.key === "study2" ? "Uses the same consent and rating tools when it starts in June 2027; its tasks are under Tasks, stage S3." : "A teacher survey: answers are collected outside the site and the count goes in the task's steps."}</p>
          </div>
        ))}
      </section>
    </>
  );
}
