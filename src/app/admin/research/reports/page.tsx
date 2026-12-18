import Link from "next/link";
import PrintButton from "@/components/PrintButton";
import ProgressRing from "@/components/admin/growth/ProgressRing";
import ResearchHeader from "@/components/admin/research/ResearchHeader";
import { requireRole } from "@/lib/auth";
import { kappaWord, type Agreement } from "@/lib/growth/agreement";
import { dueSoon, isOpen, niceDate, progress } from "@/lib/growth/dates";
import { loadResearch, SCH_STATUS_LABEL } from "@/lib/growth/research-data";
import { STAGES } from "@/lib/growth/research-plan";
import { vnToday } from "@/lib/schedule";

export const metadata = { title: "Reports · Research & Scholarship" };

const pct = (x: number) => `${Math.round(x * 100)}%`;
const f2 = (x: number | null) => (x === null ? "–" : x.toFixed(2));

function AgreeRow({ name, a }: { name: string; a: Agreement | null }) {
  return (
    <tr className="border-t border-line">
      <td className="py-2 pr-3 font-semibold">{name}</td>
      <td className="py-2 pr-3 text-center">{a?.n ?? 0}</td>
      <td className="py-2 pr-3 text-center">{a ? pct(a.exact) : "–"}</td>
      <td className="py-2 pr-3 text-center">{a ? pct(a.within05) : "–"}</td>
      <td className="py-2 pr-3 text-center">{a ? a.mae.toFixed(2) : "–"}</td>
      <td className="py-2 pr-3 text-center">{a ? (a.bias > 0 ? "+" : "") + a.bias.toFixed(2) : "–"}</td>
      <td className="py-2 pr-3 text-center">{f2(a?.kappa ?? null)}<span className="block text-[10px] text-mute">{a ? kappaWord(a.kappa) : ""}</span></td>
      <td className="py-2 text-center">{f2(a?.r ?? null)}</td>
    </tr>
  );
}

/** A one-page impact summary to save as PDF for scholarship applications and investors, plus Study 1's agreement numbers. */
export default async function ResearchReports() {
  await requireRole("admin");
  const d = await loadResearch();
  const today = vnToday();
  const month = today.slice(0, 7);
  const all = progress(d.tasks);
  const doneThisMonth = d.tasks.filter((t) => t.status === "done" && t.done_at && t.done_at.slice(0, 7) === month);
  const comingUp = dueSoon(d.tasks, 45, today).slice(0, 6);
  const late = d.tasks.filter((t) => isOpen(t) && t.due_on && t.due_on < today).length;
  const consented = new Set(d.consents.filter((c) => !c.withdrawn_on).map((c) => c.student_id)).size;
  const s = d.study1;

  return (
    <>
      <div className="print:hidden">
        <ResearchHeader active="reports" title="Reports" lead="Live numbers, ready to save as PDF at the end of each month and to attach to scholarship applications or investor notes." />
      </div>
      <div className="flex flex-wrap items-center gap-3 print:hidden">
        <PrintButton className="btn btn-accent">🖨 Print / Save as PDF</PrintButton>
        <span className="text-sm text-mute">Tip: in the print window choose “Save as PDF”, and turn off headers and footers.</span>
      </div>

      <article className="card space-y-6 print:border-0 print:p-0 print:shadow-none" data-impact-report>
        <header className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-ink pb-4">
          <div>
            <p className="eyebrow">Aenglish · Research &amp; Scholarship</p>
            <h2 className="font-display text-3xl font-bold">Impact summary</h2>
            <p className="text-sm text-mute">As of {niceDate(today)} · numbers read live from aenglish.online</p>
          </div>
          <ProgressRing pct={all.pct} label="Plan done" />
        </header>

        <section>
          <h3 className="section-title">Platform</h3>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ["Students", d.platform.students],
              ["Task 2 essays marked by AI", d.platform.task2Ai],
              ["Level checks taken", d.platform.levelChecks],
              ["Students in research (consented)", consented],
            ].map(([l, n]) => (
              <div key={l as string} className="rounded-2xl border-2 border-ink p-3">
                <p className="font-display text-3xl font-bold">{n as number}</p>
                <p className="text-xs text-mute">{l}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="section-title">Study 1: how closely AI bands match trained raters</h3>
          <p className="mt-1 text-sm text-ink-2">{s.inStudy} scripts in the study, {s.doubleRated} rated by both independent raters. Exact = same half band; ±0.5 = within half a band; MAE = average difference in bands; bias above 0 means the first marks higher; κ = quadratic weighted kappa; r = Pearson correlation.</p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="text-xs text-mute uppercase">
                <tr><th className="py-2 pr-3 text-left">Compared</th><th className="py-2 pr-3">n</th><th className="py-2 pr-3">Exact</th><th className="py-2 pr-3">±0.5</th><th className="py-2 pr-3">MAE</th><th className="py-2 pr-3">Bias</th><th className="py-2 pr-3">κ</th><th className="py-2">r</th></tr>
              </thead>
              <tbody>
                <AgreeRow name="AI vs raters' average" a={s.aiVsMean} />
                <AgreeRow name="AI vs rater 1" a={s.aiVsR1} />
                <AgreeRow name="AI vs rater 2" a={s.aiVsR2} />
                <AgreeRow name="Rater 1 vs rater 2" a={s.r1VsR2} />
              </tbody>
            </table>
          </div>
          {s.doubleRated < 30 && <p className="mt-2 text-xs text-mute">Fewer than 30 double-rated scripts: treat these numbers as a first look, not a result.</p>}
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="section-title">Progress by stage</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {STAGES.map((st) => {
                const p = progress(d.tasks.filter((t) => t.stage === st.key));
                return (
                  <li key={st.key} className="flex items-center gap-3">
                    <span className="w-40 shrink-0 font-semibold">{st.key} {st.name}</span>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-line"><span className="block h-full bg-lime-500" style={{ width: `${p.pct}%` }} /></span>
                    <span className="w-12 text-right">{p.done}/{p.total}</span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 text-sm">{doneThisMonth.length} task{doneThisMonth.length === 1 ? "" : "s"} done this month{late ? ` · ${late} late` : ""}.</p>
            {doneThisMonth.length > 0 && <ul className="mt-1 list-disc pl-5 text-sm text-ink-2">{doneThisMonth.slice(0, 6).map((t) => <li key={t.id}>{t.title}</li>)}</ul>}
          </div>
          <div>
            <h3 className="section-title">Scholarships</h3>
            <ul className="mt-3 space-y-1 text-sm">
              {d.scholarships.map((x) => (
                <li key={x.id} className="flex justify-between gap-3 border-b border-line py-1">
                  <span className="font-semibold">{x.name}</span>
                  <span className="text-mute">{SCH_STATUS_LABEL[x.status]} · {x.checklist.filter((c) => c.done).length}/{x.checklist.length} docs{x.closes_on ? ` · closes ${niceDate(x.closes_on)}` : ""}</span>
                </li>
              ))}
              {d.scholarships.length === 0 && <li className="text-mute">None yet.</li>}
            </ul>
            <h3 className="section-title mt-5">Coming up (45 days)</h3>
            <ul className="mt-2 space-y-1 text-sm">
              {comingUp.map((t) => <li key={t.id}><b>{niceDate(t.due_on)}</b> · {t.title}</li>)}
              {comingUp.length === 0 && <li className="text-mute">Nothing dated in the next 45 days.</li>}
            </ul>
          </div>
        </section>
        <p className="border-t border-line pt-3 text-xs text-mute">Research data is used only with written consent (parents too for under-18s) and exported under anonymous codes. Cô An and Vu study their own product: independent raters are used and all results are reported.</p>
      </article>
      <p className="text-sm text-mute print:hidden">Numbers come from: Research data (consent, scripts, bands), Tasks, Scholarships and the site&apos;s own records. <Link href="/admin/research/guide#measures" className="font-bold underline">How each number is counted</Link>.</p>
    </>
  );
}
