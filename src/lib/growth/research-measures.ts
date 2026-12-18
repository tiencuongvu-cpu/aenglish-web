import type { ResearchData } from "./research-data";
import { progress } from "./dates";

/**
 * The numbers that say whether the programme is on track: each with its target, today's value and where
 * the value comes from, so every figure on the dashboard can be traced to its source.
 */
export type Measure = { label: string; now: number; target: number; unit?: string; by: string; source: string; href: string; fmt?: (n: number) => string };

export function researchMeasures(d: ResearchData): Measure[] {
  const consentedStudents = new Set(d.consents.filter((c) => !c.withdrawn_on).map((c) => c.student_id)).size;
  const submitted = d.scholarships.filter((s) => ["submitted", "interview", "offer", "accepted", "declined"].includes(s.status)).length;
  const docs = d.scholarships.filter((s) => !["skipped", "declined"].includes(s.status)).flatMap((s) => s.checklist);
  const docsPct = docs.length ? Math.round((docs.filter((x) => x.done).length / docs.length) * 100) : 0;
  const kappa = d.study1.aiVsMean?.kappa ?? null;
  return [
    { label: "Consented Task 2 scripts in Study 1", now: d.study1.inStudy, target: 100, by: "31 Mar 2027", source: "AI-marked Writing Task 2 by students with active consent", href: "/admin/research/data" },
    { label: "Scripts rated by both raters", now: d.study1.doubleRated, target: 200, by: "20 May 2027", source: "Rater bands entered under Research data", href: "/admin/research/data#rating" },
    { label: "AI and human agreement (weighted kappa)", now: kappa === null ? 0 : Math.round(kappa * 100), target: 60, unit: "κ×100", by: "20 May 2027", source: "AI band against the raters' average, Reports", href: "/admin/research/reports", fmt: (n) => (kappa === null ? "–" : (n / 100).toFixed(2)) },
    { label: "Students who agreed to research", now: consentedStudents, target: 150, by: "31 May 2027", source: "Signed forms recorded under Research data", href: "/admin/research/data#consent" },
    { label: "Scholarship documents ready", now: docsPct, target: 100, unit: "%", by: "31 Jul 2027", source: "Document ticks on each scholarship card", href: "/admin/research/scholarships", fmt: (n) => `${n}%` },
    { label: "Scholarship applications submitted", now: submitted, target: 2, by: "31 Dec 2027", source: "Status on each scholarship card", href: "/admin/research/scholarships" },
    { label: "Plan tasks done", now: progress(d.tasks).done, target: Math.max(1, progress(d.tasks).total), by: "Sep 2028", source: "Tasks tab", href: "/admin/research/tasks" },
  ];
}
