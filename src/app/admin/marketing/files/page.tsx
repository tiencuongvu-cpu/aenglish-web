import FileBoard from "@/components/admin/growth/FileBoard";
import MarketingHeader from "@/components/admin/marketing/MarketingHeader";
import { requireRole } from "@/lib/auth";
import { loadMarketingFiles } from "@/lib/growth/marketing-data";

export const metadata = { title: "Files · Marketing", robots: { index: false } };
export const dynamic = "force-dynamic";

const KINDS = ["Brand and design", "Video scripts", "Posts and captions", "Offers and prices", "Partner schools", "Teacher recruitment", "Reports"];
const NEEDED: [string, string][] = [
  ["Brand and design", "Logo, colours, Canva templates for posts, thumbnails and the course poster"],
  ["Video scripts", "The week's TikTok and YouTube Shorts scripts the Claude agent drafts"],
  ["Posts and captions", "Facebook posts, group challenges and Zalo messages, ready to copy"],
  ["Offers and prices", "This month's offer, the price list and the referral card"],
  ["Partner schools", "Letter to schools and clubs, the free workshop plan, the contact list"],
  ["Teacher recruitment", "The teacher job post, the interview questions, the trial-lesson checklist"],
  ["Reports", "The Monday report and the month-end summary (from Reports)"],
];

/** Links to the working documents of Marketing with their status. The files themselves stay in Drive or a Claude Doc. */
export default async function MarketingFiles() {
  await requireRole("admin");
  const files = await loadMarketingFiles();
  return (
    <>
      <MarketingHeader active="files" title="Files" lead="Every working document in one list: templates, scripts, posts, offers, letters to schools and the teacher job post. Keep the files in Google Drive or a Claude Doc and paste the link here." />
      <section className="card bg-butter-100">
        <h2 className="h2">What you will use most</h2>
        <ul className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {NEEDED.map(([k, t]) => {
            const n = files.filter((f) => f.kind === k).length;
            const fin = files.filter((f) => f.kind === k && f.status === "final").length;
            return (
              <li key={k} className="rounded-2xl border-2 border-ink bg-white p-3">
                <b className="flex items-center justify-between">{k}<span className={`badge ${n ? "bg-lime-300" : "bg-paper-2"}`}>{fin}/{n} final</span></b>
                <span className="mt-1 block text-sm text-ink-2">{t}</span>
              </li>
            );
          })}
        </ul>
      </section>
      <FileBoard module="marketing" files={files} kinds={KINDS} />
    </>
  );
}
