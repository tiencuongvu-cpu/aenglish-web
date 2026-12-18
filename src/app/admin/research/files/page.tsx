import FileBoard from "@/components/admin/growth/FileBoard";
import ResearchHeader from "@/components/admin/research/ResearchHeader";
import { requireRole } from "@/lib/auth";
import { loadResearch } from "@/lib/growth/research-data";

export const metadata = { title: "Files · Research & Scholarship" };

const KINDS = ["Consent and ethics", "Research drafts", "Scholarship essays", "CV and certificates", "Reference letters", "Reports"];
const NEEDED: [string, string][] = [
  ["Consent and ethics", "Consent form (student), consent form (under 18 with parent), ethics approval letter, OSF pre-registration"],
  ["Research drafts", "Study 1 protocol, AsiaCALL abstract, slides, journal paper, teacher survey"],
  ["Scholarship essays", "Leadership, networking, career and return plan, study plan"],
  ["CV and certificates", "Academic CV, degree and transcript, IELTS result, proof of work"],
  ["Reference letters", "Adviser, a second academic or employer"],
  ["Reports", "Monthly one-page impact summary (from Reports)"],
];

/** Links to working documents with their status. The files themselves stay in Drive or wherever they live. */
export default async function ResearchFiles() {
  await requireRole("admin");
  const d = await loadResearch();
  return (
    <>
      <ResearchHeader active="files" title="Files" lead="Every working document in one list: consent forms, ethics approval, drafts, essays, CV and letters. Keep the files in Google Drive or a Claude Doc and paste the link here." />
      <section className="card bg-butter-100">
        <h2 className="h2">What you will need, by the end of 2027</h2>
        <ul className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {NEEDED.map(([k, t]) => {
            const n = d.files.filter((f) => f.kind === k).length;
            const fin = d.files.filter((f) => f.kind === k && f.status === "final").length;
            return (
              <li key={k} className="rounded-2xl border-2 border-ink bg-white p-3">
                <b className="flex items-center justify-between">{k}<span className={`badge ${n ? "bg-lime-300" : "bg-paper-2"}`}>{fin}/{n} final</span></b>
                <span className="mt-1 block text-sm text-ink-2">{t}</span>
              </li>
            );
          })}
        </ul>
      </section>
      <FileBoard module="research" files={d.files} kinds={KINDS} />
    </>
  );
}
