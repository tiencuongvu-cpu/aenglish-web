import Link from "next/link";
import { membersGate } from "@/components/MembersOnly";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { Dashboard } from "@/components/tests/History";
import { LISTENING_TESTS, READING_TESTS } from "@/lib/ielts-tests";

export const metadata = { title: "My Reading and Listening progress", robots: { index: false } };

export default async function TestProgress() {
  const gate = await membersGate("Tests");
  if (gate) return gate;
  const names = Object.fromEntries([...READING_TESTS, ...LISTENING_TESTS].map((t) => [t.id, t.title]));
  return (
    <>
      <SiteHeader />
      <main className="container-x py-10">
        <Link href="/tests" className="text-sm font-bold text-mute hover:text-ink">← All tests</Link>
        <h1 className="h1 mt-2">My Reading and Listening progress</h1>
        <p className="mt-1 max-w-2xl text-ink-2">Your band in each test, your average over the last three, and the question types that cost you the most marks. Practise the weakest type first.</p>
        <div className="mt-6"><Dashboard names={names} /></div>
      </main>
      <SiteFooter />
    </>
  );
}
