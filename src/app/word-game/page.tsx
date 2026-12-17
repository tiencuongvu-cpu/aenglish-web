import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import WordGame from "@/components/WordGame";

export const metadata = {
  title: "Word of the Week – a word game",
  description: "Guess this week's word from our News Lessons in six tries. A new word every Monday. Free, no account needed.",
};

/** The page itself is static; the game asks /api/game for this week's word (the answer stays on the server). */
export default function WordGamePage() {
  return (
    <>
      <SiteHeader />
      <main className="dot-grid border-b border-line">
        <div className="container-x py-8 sm:py-12">
          <div className="mx-auto mb-6 max-w-2xl text-center">
            <p className="eyebrow">Take a break</p>
            <h1 className="section-title mt-2">Word of the Week</h1>
            <p className="mt-3 text-lg text-ink-2">
              This week&apos;s word comes from the key vocabulary of our latest News Lessons. Type a word and press Enter. Green = right letter, right place. Yellow = in the word, but somewhere else. Grey = not in the word.
            </p>
          </div>
          <div className="card-pop mx-auto max-w-xl p-4 sm:p-6">
            <WordGame />
          </div>
          <p className="mt-8 text-center text-sm font-semibold text-mute">
            Want more words? <Link href="/library?type=news" className="text-brand-600 underline decoration-2 underline-offset-4 hover:text-brand-700">Read this week&apos;s News Lessons</Link> or <Link href="/play" className="text-brand-600 underline decoration-2 underline-offset-4 hover:text-brand-700">talk about them with Pig Talk</Link>.
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
