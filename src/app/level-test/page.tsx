import LevelTest from "@/components/LevelTest";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getSettings } from "@/lib/content/settings";

export const metadata = { title: "Free level check", description: "12 quick questions from A2 to C1. Find the right An English class in about 3 minutes." };

export default async function LevelTestPage() {
  const { levelTest, levels } = await getSettings();
  return (
    <>
      <SiteHeader />
      <main className="dot-grid border-b-2 border-ink">
        <div className="container-x grid gap-10 py-14 lg:grid-cols-[1fr_1.6fr] lg:py-20">
          <div>
            <p className="eyebrow">Free level check</p>
            <h1 className="section-title mt-3">Find your level in about 3 minutes</h1>
            <p className="mt-5 text-lg text-ink-2">{levelTest.length} grammar and vocabulary questions, from A2 (Elementary) to C1 (Advanced). The questions get harder as you go.</p>
            <ul className="mt-6 space-y-2 font-semibold">
              <li>✓ No account needed</li>
              <li>✓ Instant result with a class suggestion</li>
              <li>✓ Based on the CEFR scale</li>
            </ul>
          </div>
          <LevelTest questions={levelTest} levels={levels} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
