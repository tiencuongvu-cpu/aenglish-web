import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getSessionProfile } from "@/lib/auth";
import { placementLine, placementsOf, type PlacementRow } from "@/lib/placement/store";
import { andList, SERIES } from "@/lib/course/series";
import { resultHref } from "@/lib/placement/types";

export const metadata = {
  title: "Free level checks",
  description: "Two free level checks: General English (A1 to C2) and Academic IELTS. Get your level, a report on each skill and the course that fits you.",
};

/** The courses each check is for, and who takes it, from the one list of courses (series.ts). */
const tagOf = (check: "english" | "ielts") => SERIES.filter((s) => s.check === check).map((s) => s.checkTag).join(" · ");
const whoOf = (check: "english" | "ielts") => SERIES.flatMap((s) => (s.check === check && "checkWho" in s ? [s.checkWho] : []));

const date = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" });

/** Two level checks, one for each course series, and a signed-in student's earlier results. */
export default async function LevelChecks() {
  const { supabase, profile } = await getSessionProfile();
  const mine: PlacementRow[] = profile?.role === "student" ? (await placementsOf(supabase, profile.id, 6)).filter((r) => r.result) : [];
  const cards = [
    {
      href: "/level-test/english",
      tag: tagOf("english"),
      title: "English level check",
      time: "20 to 30 minutes",
      who: `For ${andList(["anyone choosing a Core English course, from beginner to advanced", ...whoOf("english")])}.`,
      parts: ["Grammar and vocabulary, level by level, stopping when it gets too hard", "One reading text and one recording at your level"],
      bg: "bg-lime-100",
    },
    {
      href: "/level-test/ielts",
      tag: tagOf("ielts"),
      title: "IELTS level check",
      time: "About 45 minutes",
      who: `For ${andList(["learners at about B1 or above who are preparing for Academic IELTS", ...whoOf("ielts")])}.`,
      parts: ["Grammar and vocabulary from B2 to C2", "IELTS Listening Parts 2 to 4", "One Academic Reading passage, 20 minutes"],
      bg: "bg-sky-100",
    },
  ];
  return (
    <>
      <SiteHeader />
      <main className="dot-grid border-b border-line">
        <div className="container-x py-14 lg:py-20">
          <p className="eyebrow">Free level checks</p>
          <h1 className="section-title mt-3 max-w-3xl">Find your level and the course that fits you</h1>
          <p className="mt-5 max-w-2xl text-lg text-ink-2">
            Each check ends with your level, a report on each skill, the course we recommend and the classes for it. You can download the result as a PDF. Signed in, it is saved to your dashboard, and your teacher and cô An see it too.
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {cards.map((c) => (
              <Link key={c.href} href={c.href} className={`card-pop group flex flex-col p-6 transition hover:-translate-y-1 sm:p-8 ${c.bg}`}>
                <span className="text-xs font-extrabold tracking-[0.14em] text-brand-700 uppercase">{c.tag}</span>
                <span className="mt-2 font-display text-3xl font-extrabold">{c.title}</span>
                <span className="mt-1 font-bold text-ink-2">{c.time} · free</span>
                <span className="mt-4">{c.who}</span>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-2">
                  {c.parts.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <span className="btn btn-accent mt-6 self-start">Start the {c.title.toLowerCase()}</span>
              </Link>
            ))}
          </div>

          <p className="mt-6 text-sm text-ink-2">
            Not sure which? If you are aiming at an IELTS score and can read a newspaper article in English, take the IELTS check. Otherwise start with the English check: it tells you when you are ready for IELTS. In a hurry? Try the <Link href="/level-test/quick" className="font-bold underline">quick level guess</Link>.
          </p>

          {mine.length > 0 && (
            <section className="card mt-10 p-6">
              <h2 className="font-display text-xl font-extrabold">Your results</h2>
              <ul className="mt-3 divide-y divide-line">
                {mine.map((r) => (
                  <li key={r.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                    <span className="font-semibold">{placementLine(r)}</span>
                    <span className="text-sm text-mute">{date(r.taken_at)}</span>
                    <Link href={resultHref(r.id)} className="text-sm font-bold text-brand-600 underline">Open</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
