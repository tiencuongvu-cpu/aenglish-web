import Link from "next/link";
import PigBoard from "@/components/pig/PigBoard";
import PigGameLoader from "@/components/pig/PigGameLoader";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getSettings } from "@/lib/content/settings";

export const metadata = {
  title: "Pig Talk – a speaking game",
  description: "Take a break and talk about the news with a cheeky pig. Good English makes your pig grow, and the biggest pigs go into the Hall of Fame.",
};

export default async function PlayPage() {
  const { game } = await getSettings();
  return (
    <>
      <SiteHeader />
      <main className="dot-grid border-b border-line">
        <div className="container-x py-8 sm:py-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Take a break</p>
              <h1 className="section-title mt-2">Pig Talk</h1>
              <p className="mt-2 max-w-2xl text-lg text-ink-2">
                Your pig tells you a piece of this week&apos;s news and asks you about it. Answer out loud: clear, correct English makes it grow, short or wrong answers make it shrink.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/hall-of-fame#pig-board" className="btn-ghost">See the biggest pigs →</Link>
              <Link href="/word-game" className="btn-ghost">Word of the Week →</Link>
            </div>
          </div>
          {game.enabled ? (
            <div className="card-pop p-3 sm:p-5">
              <PigGameLoader />
            </div>
          ) : (
            <p className="card text-center text-lg">Pig Talk is resting right now. Please come back later!</p>
          )}
          <div className="mt-10">
            <PigBoard limit={5} />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
