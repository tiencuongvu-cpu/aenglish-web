import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import PointsBoard from "@/components/points/PointsBoard";
import PointsCard from "@/components/points/PointsCard";
import BoardToggle from "@/components/points/BoardToggle";
import { getSessionProfile, isMember } from "@/lib/auth";
import { examplePrices, MAX_AWARD, POINTS_PER_PERCENT, RULES, priceExample } from "@/lib/points";
import { offerLabel, offerOpen } from "@/lib/course/pricing";
import { getPricing } from "@/lib/course/pricing-server";
import { loadBoard, loadPoints } from "@/lib/points-data";
import { vnd } from "@/lib/fees";

export const metadata = {
  title: "Aenglish points",
  description: "Study, practise and do well to earn Aenglish points. 100 points = 1% off your next course, up to 20%, on top of the early-bird offer.",
};
export const dynamic = "force-dynamic";

type Range = "week" | "month" | "all";
const RANGES: [Range, string][] = [["week", "This week"], ["month", "This month"], ["all", "All time"]];

export default async function PointsPage({ searchParams }: { searchParams: Promise<{ board?: string }> }) {
  const sp = await searchParams;
  const range: Range = sp.board === "week" || sp.board === "all" ? sp.board : "month";
  const { supabase, profile } = await getSessionProfile();
  const member = !!profile && isMember(profile);
  const student = member && profile!.role === "student";
  const pricing = await getPricing();
  const MAX_PERCENT = pricing.pointsMax;
  const early = offerOpen(pricing) ? pricing.offer.pct : 0;
  const [mine, board, shown] = await Promise.all([
    student ? loadPoints(supabase) : Promise.resolve(null),
    member ? loadBoard(supabase, range, 20) : Promise.resolve(null),
    student ? supabase.from("profiles").select("points_board").eq("id", profile!.id).maybeSingle().then((r) => (r.data as { points_board?: boolean } | null)?.points_board !== false) : Promise.resolve(true),
  ]);

  return (
    <>
      <SiteHeader />
      <main className="paper-grid border-b border-line">
        <div className="container-x max-w-5xl space-y-10 py-12 sm:py-16">
          <header className="max-w-3xl">
            <p className="eyebrow">Aenglish points</p>
            <h1 className="section-title mt-3">Study well, pay less</h1>
            <p className="mt-4 text-lg text-ink-2">
              Every study day, finished lesson, practice essay, test and homework task earns points. Turn them into money off your next course:
              <strong> {POINTS_PER_PERCENT} points = 1% off, up to {MAX_PERCENT}%</strong>{early ? ", on top of the early-bird offer" : ""}.
            </p>
          </header>

          {mine && (
            <div className="space-y-3">
              <PointsCard s={mine} link={false} />
              {mine.percent > 0 && (
                <p className="text-sm text-ink-2">
                  To use your points, open an unpaid course bill on <Link href="/student#fees" className="font-bold text-brand-600 hover:underline">your dashboard</Link> and press “Use my points”.
                </p>
              )}
            </div>
          )}

          <section className="space-y-4">
            <h2 className="h2">How you earn points</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {RULES.map((r) => (
                <div key={r.key} className="card flex gap-3">
                  <span className="text-3xl" aria-hidden="true">{r.icon}</span>
                  <div>
                    <p className="font-bold">{r.label}</p>
                    <p className="text-sm text-ink-2">{r.how}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-sm text-mute">
              Points are worked out by the site from your saved work, so nothing has to be claimed. Writing and Speaking count 3 pieces a day, and each test counts once (your best try), so steady study earns the most. A teacher can add up to {MAX_AWARD} points at a time.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="h2">How points turn into money off</h2>
            <ol className="card list-decimal space-y-2 pl-8 text-ink-2">
              <li>Every {POINTS_PER_PERCENT} points gives 1% off the course price. {(MAX_PERCENT * POINTS_PER_PERCENT).toLocaleString("en-US")} points or more gives the top {MAX_PERCENT}%.</li>
              {early > 0 && <li>The early-bird offer comes first: register by {offerLabel(pricing)} for {early}% off. Points come on top, worked out on the full price.</li>}
              <li>Use your points on a course bill before you pay it. The points you use are taken off your balance, and you keep earning new ones.</li>
            </ol>
            <div className="card overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-mute">
                    <th className="py-2 pr-3">Course</th>
                    <th className="pr-3">Full price</th>
                    {early > 0 && <th className="pr-3">Early-bird −{early}%</th>}
                    <th className="pr-3">Points −{MAX_PERCENT}%</th>
                    <th className="pr-3">You pay (best case)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {examplePrices(pricing).map((p) => {
                    const e = priceExample(p.list, early, MAX_PERCENT);
                    return (
                      <tr key={p.name}>
                        <td className="py-2 pr-3 font-semibold">{p.name}</td>
                        <td className="pr-3 whitespace-nowrap">{vnd(e.list)}</td>
                        {early > 0 && <td className="pr-3 whitespace-nowrap">−{vnd(e.early)}</td>}
                        <td className="pr-3 whitespace-nowrap">−{vnd(e.points)}</td>
                        <td className="pr-3 whitespace-nowrap font-bold text-lime-700">{vnd(e.best)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <p className="mt-2 text-xs text-mute">Example: a busy month of study (20 study days, 8 lessons, 6 essays, 6 Speaking answers, 4 tests and 4 homework tasks) earns about 640 points (6% off), and more with good scores and bands.</p>
            </div>
            <p className="text-sm">
              <Link href="/courses" className="font-bold text-brand-600 hover:underline">See the courses →</Link>
            </p>
          </section>

          <section className="space-y-3" id="board">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="h2 mr-auto">Points board</h2>
              {member && (
                <nav className="flex gap-1" aria-label="Board period">
                  {RANGES.map(([k, label]) => (
                    <Link key={k} href={`/points?board=${k}#board`} aria-current={k === range ? "page" : undefined} className={`rounded-full border-2 border-ink px-3 py-1 text-sm font-bold ${k === range ? "bg-ink text-paper" : "bg-paper"}`}>{label}</Link>
                  ))}
                </nav>
              )}
            </div>
            {member ? (
              board ? (
                <PointsBoard rows={board} me={profile?.id} title={RANGES.find(([k]) => k === range)![1]} note="Only given names are shown. Students can leave the board at any time." />
              ) : (
                <p className="card text-mute">The points board opens soon.</p>
              )
            ) : (
              <p className="card text-ink-2">
                The board is for Aenglish students. <Link href="/login" className="font-bold text-brand-600 hover:underline">Sign in</Link> or <Link href="/join" className="font-bold text-brand-600 hover:underline">join</Link> to see it and start earning.
              </p>
            )}
            {student && mine && <BoardToggle shown={shown} />}
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
