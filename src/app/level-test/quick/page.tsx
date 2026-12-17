import Link from "next/link";
import LevelTest from "@/components/LevelTest";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { publishedPosts } from "@/lib/content/cache";
import { getSettings } from "@/lib/content/settings";
import { levelsCovered } from "@/lib/format";

export const metadata = { title: "Quick level guess", description: "18 quick questions from A1 to C2: a first guess at your level in about 5 minutes." };

export default async function LevelTestPage() {
  const [{ levelTest, levels }, posts] = await Promise.all([getSettings(), publishedPosts()]);
  // Three recent lessons for each level, suggested with the result.
  const picks: Record<string, { slug: string; title: string; excerpt: string | null }[]> = {};
  for (const p of posts) {
    if (p.kind !== "news" || !p.level) continue;
    for (const lv of levelsCovered(p.level)) {
      const list = (picks[lv] ??= []);
      if (list.length < 3 && !list.some((x) => x.slug === p.slug)) list.push({ slug: p.slug, title: p.title, excerpt: p.excerpt });
    }
  }
  return (
    <>
      <SiteHeader />
      <main className="dot-grid border-b border-line">
        <div className="container-x grid gap-10 py-14 lg:grid-cols-[1fr_1.6fr] lg:py-20">
          <div>
            <p className="eyebrow">Quick level guess</p>
            <h1 className="section-title mt-3">A first guess at your level in 5 minutes</h1>
            <p className="mt-5 text-lg text-ink-2">{levelTest.length} grammar and vocabulary questions, from A1 (Beginner) to C2 (Proficiency). The questions get harder as you go.</p>
            <ul className="mt-6 space-y-2 font-semibold">
              <li>✓ No account needed</li>
              <li>✓ Based on the CEFR scale</li>
            </ul>
            <p className="mt-6 rounded-2xl bg-tang-100 p-4 text-sm">
              This is a quick guess. To choose a course, take the <Link href="/level-test/english" className="font-bold underline">English level check</Link> (grammar, vocabulary, reading and listening, with a report you can download) or the <Link href="/level-test/ielts" className="font-bold underline">IELTS level check</Link>.
            </p>
          </div>
          <LevelTest questions={levelTest} levels={levels} picks={picks} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
