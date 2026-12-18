import Link from "next/link";
import PrintButton from "@/components/PrintButton";
import ResearchHeader from "@/components/admin/research/ResearchHeader";
import { requireRole } from "@/lib/auth";
import { kappaWord, type Agreement } from "@/lib/growth/agreement";
import { SAMPLE_STUDENTS, sampleResults } from "@/lib/growth/sample-study";

export const metadata = { title: "Sample paper (made-up numbers) · Research & Scholarship" };

const pct = (x: number) => `${Math.round(x * 100)}%`;
const f2 = (x: number | null | undefined) => (x == null ? "–" : x.toFixed(2));
const signed = (x: number) => (x > 0 ? "+" : x < 0 ? "−" : "") + Math.abs(x).toFixed(2);

function Row({ name, a }: { name: string; a: Agreement | null }) {
  return (
    <tr className="border-t border-line">
      <td className="py-1.5 pr-3">{name}</td>
      <td className="py-1.5 pr-3 text-center">{a?.n ?? 0}</td>
      <td className="py-1.5 pr-3 text-center">{a ? pct(a.exact) : "–"}</td>
      <td className="py-1.5 pr-3 text-center">{a ? pct(a.within05) : "–"}</td>
      <td className="py-1.5 pr-3 text-center">{f2(a?.mae)}</td>
      <td className="py-1.5 pr-3 text-center">{a ? signed(a.bias) : "–"}</td>
      <td className="py-1.5 pr-3 text-center">{f2(a?.kappa)}</td>
      <td className="py-1.5 text-center">{f2(a?.r)}</td>
    </tr>
  );
}

function Head() {
  return (
    <thead className="text-xs text-mute uppercase">
      <tr><th className="py-1.5 pr-3 text-left">Compared</th><th className="py-1.5 pr-3">n</th><th className="py-1.5 pr-3">Exact</th><th className="py-1.5 pr-3">±0.5</th><th className="py-1.5 pr-3">MAE</th><th className="py-1.5 pr-3">Bias</th><th className="py-1.5 pr-3">QWK</th><th className="py-1.5">r</th></tr>
    </thead>
  );
}

/** A side note in the margin: which part of the real dashboard each part of the paper comes from. Hidden when printed. */
function Note({ children }: { children: React.ReactNode }) {
  return <aside className="rounded-xl border-2 border-dashed border-brand-500 bg-brand-50 p-3 text-sm not-italic print:hidden">💡 {children}</aside>;
}

/** What the Study 1 paper could look like, built on invented numbers so cô An can see the finish line. */
export default async function SamplePaper() {
  await requireRole("admin");
  const r = sampleResults();
  const ai = r.aiMean;
  const hr = r.r1r2;
  const [low, mid, high] = r.groups;
  const aiHigher = ai.bias > 0;
  const lowWorst = (low.a?.mae ?? 0) > (mid.a?.mae ?? 0) && (low.a?.mae ?? 0) > (high.a?.mae ?? 0);
  const closeToHumans = (ai.kappa ?? 0) >= (hr.kappa ?? 0) - 0.1;

  return (
    <>
      <div className="print:hidden">
        <ResearchHeader active="project" title="Sample paper: Study 1" lead="What the finished paper could look like. Every number is invented; the shape is real." />
      </div>

      <div className="flex flex-wrap items-center gap-3 print:hidden">
        <Link href="/admin/research/project#sample" className="btn-soft">← Back to the project</Link>
        <PrintButton className="btn">🖨 Print / Save as PDF</PrintButton>
        <span className="text-sm text-mute">The blue notes show where each part comes from on this site. They are left out when you print.</span>
      </div>

      <p className="rounded-2xl border-2 border-ink bg-rose-100 p-4 font-semibold">
        SAMPLE FOR LEARNING ONLY. All data, numbers and results on this page are made up ({r.scripts.length} pretend essays from a fixed random seed). They show the form of the real paper, not its findings. Do not send, quote or publish any of it.
      </p>

      <article className="card mx-auto max-w-4xl space-y-6 leading-relaxed print:border-0 print:p-0 print:shadow-none">
        <header className="space-y-2 border-b-2 border-ink pb-4 text-center">
          <p className="text-xs font-bold tracking-wide text-rose-500 uppercase">Sample with invented data</p>
          <h2 className="font-display text-2xl font-bold sm:text-3xl">How closely do AI bands match trained raters? Evidence from IELTS Academic Writing Task 2 essays by Vietnamese learners</h2>
          <p>[Your full name]¹ · [Adviser&apos;s name]²</p>
          <p className="text-sm text-mute">¹ Aenglish, Hanoi, Vietnam · ² [Department, University]</p>
        </header>

        <section className="space-y-2">
          <h3 className="font-display text-lg font-bold">Abstract</h3>
          <p>
            AI marking of IELTS Writing is now widely used by Vietnamese learners, yet little is known about how closely it agrees with trained human raters on their essays. This study compared AI-generated overall bands with the bands of two independent, trained raters for {r.scripts.length} Academic Writing Task 2 essays written by {SAMPLE_STUDENTS} adult and teenage learners at a Vietnamese IELTS school. Raters worked blind to learner identity and AI bands. The AI and the raters&apos; average agreed exactly on {pct(ai.exact)} of essays and within half a band on {pct(ai.within05)} (quadratic weighted kappa = {f2(ai.kappa)}; mean absolute difference = {f2(ai.mae)} bands). The two raters agreed with each other at κ = {f2(hr.kappa)}.
            {` The AI marked ${Math.abs(ai.bias).toFixed(2)} bands ${aiHigher ? "higher" : "lower"} than the raters on average,`}
            {lowWorst ? " and the gap was largest for essays the raters placed below Band 5.5." : " and the gap varied by band level."} The findings suggest that AI bands can support practice and feedback, but should not replace a teacher&apos;s judgement for weaker writers or for high-stakes decisions.
          </p>
          <p className="text-sm"><b>Keywords:</b> automated essay scoring, IELTS, writing assessment, inter-rater agreement, Vietnam, EFL</p>
          <Note>An abstract is written last, but it is what conference committees read first. The AsiaCALL abstract (task due 30 May 2027) is a shorter version of this paragraph.</Note>
        </section>

        <section className="space-y-2">
          <h3 className="font-display text-lg font-bold">1. Introduction</h3>
          <p>Each year many Vietnamese learners take IELTS Academic for university entry, scholarships and work. Writing is often their weakest skill, and feedback from a qualified teacher is slow and costly. AI tools that give an instant band and comments have become popular, but learners and teachers rarely know how far to trust the band.</p>
          <p>Research on automated scoring has long asked whether machine scores agree with human raters (Attali &amp; Burstein, 2006; Williamson, Xi &amp; Breyer, 2012), and recent work has tested large language models on learner essays (Mizumoto &amp; Eguchi, 2023). Few studies use IELTS Task 2 essays from Vietnamese learners, rated blind by trained raters, in a real school setting.</p>
          <p>This study asks: <b>(RQ1)</b> How closely do AI overall bands agree with trained human raters? <b>(RQ2)</b> Does agreement differ for weaker, middle and stronger essays? <b>(RQ3)</b> Does the AI mark systematically higher or lower than human raters?</p>
          <Note>Your research question is already written in the plan. The introduction only explains why it matters and what is missing in earlier work; your adviser helps choose the right earlier studies.</Note>
        </section>

        <section className="space-y-2">
          <h3 className="font-display text-lg font-bold">2. Method</h3>
          <p><b>Participants and essays.</b> {SAMPLE_STUDENTS} learners at Aenglish, an IELTS school in Hanoi, gave written consent (with a parent for those under 18) for their essays to be used anonymously. They wrote {r.scripts.length} Academic Task 2 essays on the school&apos;s online platform during normal classes. Each essay received an anonymous code; names were removed before rating.</p>
          <p><b>AI marking.</b> The platform&apos;s AI marker gives an overall band from 0 to 9 in half bands, following the public IELTS Writing band descriptors. AI bands were stored automatically and kept from the raters.</p>
          <p><b>Human rating.</b> Two experienced IELTS teachers, independent of the study team, were trained on the public band descriptors with 10 practice essays not used in the study. Each then marked all {r.scripts.length} essays separately, without seeing learner names, each other&apos;s bands or the AI band. The average of the two raters was used as the human reference.</p>
          <p><b>Analysis.</b> Following a plan registered on OSF before rating began, we report exact agreement, agreement within half a band, mean absolute difference (MAE), mean difference (bias), quadratic weighted kappa (QWK; Cohen, 1968) and Pearson&apos;s r. Kappa values were read with the usual labels of Landis and Koch (1977). Rater–rater agreement serves as the benchmark the AI should approach.</p>
          <p><b>Ethics.</b> The study was approved by the ethics committee of [University] (ref. [number]). Taking part was voluntary and did not affect learning; participants could withdraw at any time.</p>
          <Note>Every step here is a task you will have ticked: consent forms (Stage 1), ethics approval (by 28 Feb 2027), OSF registration (by 15 Mar), rater training (by 31 Mar). The method section simply reports what you did.</Note>
        </section>

        <section className="space-y-3">
          <h3 className="font-display text-lg font-bold">3. Results</h3>
          <p>Raters&apos; average bands ranged from {r.meanBand.min.toFixed(2)} to {r.meanBand.max.toFixed(2)} (mean {r.meanBand.raters.toFixed(2)}, SD {r.meanBand.sdRaters.toFixed(2)}). The mean AI band was {r.meanBand.ai.toFixed(2)}.</p>
          <p><b>RQ1.</b> Table 1 shows agreement for all essays. The AI agreed with the raters&apos; average within half a band on {pct(ai.within05)} of essays, with QWK = {f2(ai.kappa)} ({kappaWord(ai.kappa)}). The two raters agreed with each other at QWK = {f2(hr.kappa)} ({kappaWord(hr.kappa)}).</p>
          <div className="overflow-x-auto">
            <p className="text-sm font-semibold">Table 1. Agreement between AI bands and human raters (all essays)</p>
            <table className="mt-1 w-full min-w-[620px] text-sm"><Head /><tbody>
              <Row name="AI vs raters' average" a={r.aiMean} />
              <Row name="AI vs rater 1" a={r.aiR1} />
              <Row name="AI vs rater 2" a={r.aiR2} />
              <Row name="Rater 1 vs rater 2" a={r.r1r2} />
            </tbody></table>
            <p className="mt-1 text-xs text-mute">Bias = first minus second; positive means the first marks higher. QWK = quadratic weighted kappa.</p>
          </div>
          <Note>Table 1 is exactly the Study 1 table on the <Link href="/admin/research/reports" className="font-bold underline">Reports</Link> tab, row for row. When the real essays are rated, you copy those numbers here.</Note>
          <p><b>RQ2.</b> Table 2 splits the essays by the raters&apos; average band. {lowWorst ? `The AI was least accurate for essays below Band 5.5 (MAE ${f2(low.a?.mae)}, bias ${signed(low.a?.bias ?? 0)}), where it tended to give higher bands than the raters.` : "Agreement differed between band levels."} {high.a && high.a.bias < 0 ? `For essays at Band 7.0 and above it marked slightly lower (bias ${signed(high.a.bias)}).` : ""}</p>
          <div className="overflow-x-auto">
            <p className="text-sm font-semibold">Table 2. AI vs raters&apos; average, by band level</p>
            <table className="mt-1 w-full min-w-[620px] text-sm"><Head /><tbody>
              {r.groups.map((g) => <Row key={g.label} name={g.label} a={g.a} />)}
            </tbody></table>
            <p className="mt-1 text-xs text-mute">Kappa is lower inside each group because each covers a narrow range of bands; compare MAE and bias across groups instead.</p>
          </div>
          <Note>This table is the one extra step for the real paper: your adviser or Claude splits the exported data by band level. The site&apos;s anonymous export gives everything needed.</Note>
          <p><b>RQ3.</b> {aiHigher ? `Overall, the AI gave higher bands than the raters (bias ${signed(ai.bias)})${lowWorst ? ", mostly because of the weaker essays" : ""}.` : `Overall, the AI gave lower bands than the raters (bias ${signed(ai.bias)}).`}</p>
        </section>

        <section className="space-y-2">
          <h3 className="font-display text-lg font-bold">4. Discussion</h3>
          <p>{closeToHumans ? "Agreement between the AI and the raters came close to, but stayed below, agreement between the two raters themselves." : "Agreement between the AI and the raters stayed clearly below agreement between the two raters."} For practice and quick feedback this level may be useful: most bands fell within half a band of the human reference. The upward lean for weaker essays matters, however. A learner at Band 5 who is told Band 5.5 or 6 may feel ready for the test too early. Teachers should check AI bands for weaker writers, and AI tools should tell users how uncertain their bands are.</p>
          <p><b>Implications for teachers in Vietnam.</b> Use AI bands as a first look between lessons, not as a final mark; review weaker essays yourself; and teach learners what the band descriptors mean, so they can judge feedback for themselves.</p>
          <p><b>Limitations.</b> Essays came from one school and one AI marker; only overall bands were compared, not the four criteria; and the first author works at the school that runs the platform, which is why raters were independent and blind and the analysis was registered in advance.</p>
          <Note>Limitations are a strength, not a weakness: reviewers trust a paper that names its limits. Study 2 (does AI feedback help?) answers the obvious next question.</Note>
        </section>

        <section className="space-y-2">
          <h3 className="font-display text-lg font-bold">5. Conclusion</h3>
          <p>On {r.scripts.length} IELTS Task 2 essays by Vietnamese learners, AI overall bands agreed with trained raters within half a band most of the time, close to the agreement between two human raters, but leaned high for weaker writers. AI marking can support learning when a teacher stays in the loop.</p>
        </section>

        <section className="space-y-2 text-sm">
          <h3 className="font-display text-lg font-bold">Declarations</h3>
          <p><b>Conflict of interest.</b> The first author teaches at and runs Aenglish, which provides the AI marking studied here. The raters were independent of the school&apos;s management, and the analysis plan was registered before rating.</p>
          <p><b>Data availability.</b> Anonymised bands are available from the authors on request, with the ethics committee&apos;s agreement. Essays are not shared, to protect participants.</p>
          <p><b>Use of AI tools.</b> [State here how AI helped with drafting or language, as the journal asks.]</p>
        </section>

        <section className="space-y-2 text-sm">
          <h3 className="font-display text-lg font-bold">References</h3>
          <ul className="space-y-1 pl-4 -indent-4">
            <li>Attali, Y., &amp; Burstein, J. (2006). Automated essay scoring with e-rater V.2. <i>Journal of Technology, Learning, and Assessment, 4</i>(3).</li>
            <li>Cohen, J. (1968). Weighted kappa: Nominal scale agreement provision for scaled disagreement or partial credit. <i>Psychological Bulletin, 70</i>(4), 213–220.</li>
            <li>IELTS. (n.d.). <i>IELTS Writing band descriptors (public version)</i>. IELTS partners.</li>
            <li>Landis, J. R., &amp; Koch, G. G. (1977). The measurement of observer agreement for categorical data. <i>Biometrics, 33</i>(1), 159–174.</li>
            <li>Mizumoto, A., &amp; Eguchi, M. (2023). Exploring the potential of using an AI language model for automated essay scoring. <i>Research Methods in Applied Linguistics, 2</i>(2), 100050.</li>
            <li>Williamson, D. M., Xi, X., &amp; Breyer, F. J. (2012). A framework for evaluation and use of automated scoring. <i>Educational Measurement: Issues and Practice, 31</i>(1), 2–13.</li>
          </ul>
          <Note>These are real, well-known works, but check each one in the library before the real paper, and add newer studies with your adviser. A real paper usually cites 30 to 50 works.</Note>
        </section>
      </article>
    </>
  );
}
