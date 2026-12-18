import LoadPlanButton from "@/components/admin/growth/LoadPlanButton";
import ResearchHeader from "@/components/admin/research/ResearchHeader";
import ScholarshipCards, { ScholarshipForm } from "@/components/admin/research/ScholarshipCards";
import { requireRole } from "@/lib/auth";
import { loadResearch, SCH_STATUS_LABEL, SCH_STATUS_STYLE, type Scholarship } from "@/lib/growth/research-data";
import { vnToday } from "@/lib/schedule";
import { loadPlan } from "../actions";

export const metadata = { title: "Scholarships · Research & Scholarship" };

const ORDER: Scholarship["status"][] = ["watching", "preparing", "submitted", "interview", "offer", "accepted", "declined", "skipped"];

/** One card per scholarship: conditions, the round's dates, documents still to prepare and where the application stands. */
export default async function ResearchScholarships() {
  await requireRole("admin");
  const d = await loadResearch();
  const today = vnToday();
  const evidence = [
    ["Leadership", "Co-founder and academic lead of Aenglish: a team of teachers and a 9-course programme."],
    ["Measured impact", "Students, average band gain, teachers supported: the numbers under Reports."],
    ["Giving back", "100 free online places a year for students in hard-to-reach areas, from June 2027."],
    ["Research", "AsiaCALL 2027 talk, a journal paper submitted, an IELTS research proposal."],
    ["Return plan", "Study language assessment and education technology to bring Aenglish to students across Vietnam."],
  ];
  return (
    <>
      <ResearchHeader active="scholarships" title="Scholarships" lead="The main round is August 2027 to April 2028, once you have a conference paper, Aenglish's impact numbers and a lecturer's letter. A PhD comes later, from 2030." />

      <section className="flex flex-wrap gap-2">
        {ORDER.filter((s) => d.scholarships.some((x) => x.status === s)).map((s) => (
          <span key={s} className={`chip border-2 border-ink font-bold ${SCH_STATUS_STYLE[s]}`}>{SCH_STATUS_LABEL[s]} · {d.scholarships.filter((x) => x.status === s).length}</span>
        ))}
      </section>

      {d.ready && d.scholarships.length === 0 ? (
        <section className="card bg-brand-50">
          <h2 className="h2">No scholarships yet</h2>
          <p className="mt-2 text-ink-2">Load the plan to add Chevening, Erasmus Mundus, Fulbright, Australia Awards and MEXT with their conditions, estimated dates and documents.</p>
          <div className="mt-4"><LoadPlanButton action={loadPlan} /></div>
        </section>
      ) : (
        <ScholarshipCards items={d.scholarships} today={today} />
      )}

      <section className="card bg-paper-2/60">
        <h2 className="h2">What Aenglish puts in your application</h2>
        <p className="mt-1 text-sm text-mute">Panels look for real work, measured results and a plan to give back. Each line below is something this section helps you prove.</p>
        <ul className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          {evidence.map(([h, t]) => (
            <li key={h} className="rounded-2xl border-2 border-ink bg-white p-3"><b className="block">{h}</b><span className="text-sm text-ink-2">{t}</span></li>
          ))}
        </ul>
      </section>

      <details className="card">
        <summary className="cursor-pointer font-display text-xl font-bold">+ Add another scholarship</summary>
        <div className="mt-4"><ScholarshipForm /></div>
      </details>
    </>
  );
}
