/**
 * The newest level check results of one student, one line per kind (English, IELTS), with the course each one
 * recommends and a link to the full report. For the student's dashboard, their teacher and cô An (Admin).
 * Server component: pass rows from placementsOf / latestPlacement (lib/placement/store).
 */
import Link from "next/link";
import { courseIntro, placementLine, type PlacementRow } from "@/lib/placement/store";
import { resultHref } from "@/lib/placement/types";

const date = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" });

export default function PlacementCard({ rows, who }: { rows: PlacementRow[]; who: "student" | "staff" }) {
  // Newest of each kind; a quick guess (no report) only when there is nothing better.
  const full = rows.filter((r) => r.result);
  const pick = (["general", "ielts"] as const).map((k) => full.find((r) => r.kind === k)).filter((r): r is PlacementRow => !!r);
  const shown = pick.length ? pick : rows.slice(0, 1);
  return (
    <section className="card space-y-3" id="level-checks">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-xl font-extrabold">Level checks</h2>
        {who === "student" && <Link href="/level-test" className="text-sm font-bold text-brand-600 underline">{shown.length ? "Take a check again" : "Take a level check"}</Link>}
      </div>
      {shown.length === 0 ? (
        <p className="text-sm text-ink-2">
          {who === "student" ? "No level check yet. The English check (A1 to C2) or the IELTS check gives your level and the course that fits you." : "No level check yet."}
        </p>
      ) : (
        <ul className="space-y-3">
          {shown.map((r) => {
            const c = courseIntro(r.course);
            return (
              <li key={r.id} className="rounded-2xl border border-line p-3">
                <p className="font-bold">{placementLine(r)}</p>
                <p className="text-xs text-mute">{date(r.taken_at)} · {r.score}/{r.total}</p>
                {r.result?.summary && <p className="mt-1 text-sm text-ink-2">{r.result.summary}</p>}
                <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm font-bold">
                  {r.result ? <Link href={resultHref(r.id)} className="text-brand-600 underline">Open the report</Link> : <span className="text-mute">Quick guess, no report</span>}
                  {who === "student" && c && <Link href={c.register} className="text-brand-600 underline">Register for {c.name}</Link>}
                  {who === "staff" && c && <Link href={c.href} className="text-brand-600 underline">About {c.name}</Link>}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
