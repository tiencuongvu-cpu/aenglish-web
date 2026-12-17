import Link from "next/link";
import { notFound } from "next/navigation";
import { membersGate } from "@/components/MembersOnly";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import MockBoard from "@/components/tests/MockBoard";
import { getMock } from "@/lib/ielts-tests/mock";

type P = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: P) {
  const m = getMock((await params).id);
  return { title: m ? `IELTS ${m.title}` : "IELTS mock test", robots: { index: false } };
}

export default async function MockPage({ params }: P) {
  const gate = await membersGate("Tests");
  if (gate) return gate;
  const m = getMock((await params).id);
  if (!m) notFound();
  return (
    <>
      <SiteHeader />
      <main className="bg-paper-2/60">
        <div className="container-x max-w-3xl space-y-5 py-8 sm:py-10">
          <Link href="/tests#mock" className="text-sm font-semibold text-mute hover:text-ink">← All tests</Link>
          <header>
            <p className="eyebrow">Academic IELTS · full mock test · about 2 hours 45 minutes</p>
            <h1 className="mt-1 font-display text-4xl font-extrabold tracking-tight">{m.title}</h1>
            <p className="mt-2 text-ink-2">
              All four skills in the real order. You can do them in one sitting, like exam day, or one section at a time. Your bands are kept on this device, and each section&apos;s feedback is saved to your account.
            </p>
          </header>
          <MockBoard mock={m} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
