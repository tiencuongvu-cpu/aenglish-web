import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getSettings } from "@/lib/content/settings";

export const metadata = { title: "Contact us", description: "Questions about courses, levels or teaching with An English? Send us a message." };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { topic } = await searchParams;
  const { contact: CONTACT } = await getSettings();
  return (
    <>
      <SiteHeader />
      <main className="paper-grid">
        <div className="container-x grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.35fr] lg:items-start">
          <div className="space-y-8">
            <div>
              <p className="eyebrow">Contact</p>
              <h1 className="section-title mt-3">Say hello. We read every message.</h1>
              <p className="mt-5 max-w-md text-lg text-ink-2">
                Ask about a course, your level, or teaching with us. Parents are very welcome to write too.
              </p>
            </div>
            <dl className="space-y-4">
              <div className="flex gap-4 rounded-2xl border-2 border-ink bg-white p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
                </span>
                <div className="min-w-0">
                  <dt className="text-sm font-bold text-mute">Email</dt>
                  <dd className="font-semibold break-all"><a href={`mailto:${CONTACT.email}`} className="hover:text-brand-700">{CONTACT.email}</a></dd>
                </div>
              </div>
              <div className="flex gap-4 rounded-2xl border-2 border-ink bg-white p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-butter-100" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
                </span>
                <div>
                  <dt className="text-sm font-bold text-mute">Office hours</dt>
                  <dd className="font-semibold">{CONTACT.hours}</dd>
                  <dd className="text-sm text-mute">{CONTACT.replyTime}</dd>
                </div>
              </div>
            </dl>
            <div className="rounded-2xl bg-lime-100 p-5">
              <p className="font-display text-lg font-semibold">Quicker answers</p>
              <ul className="mt-2 space-y-1.5 text-sm font-semibold">
                <li><Link href="/level-test" className="underline decoration-2 underline-offset-4 hover:text-brand-700">Find your level in 3 minutes</Link></li>
                <li><Link href="/courses" className="underline decoration-2 underline-offset-4 hover:text-brand-700">See all courses, A2 to C1</Link></li>
                <li><Link href="/#faq" className="underline decoration-2 underline-offset-4 hover:text-brand-700">Read the questions people ask most</Link></li>
              </ul>
            </div>
          </div>
          <section className="card-pop p-6 sm:p-8" aria-label="Send us a message">
            <h2 className="h2 mb-5">Send a message</h2>
            <ContactForm defaultTopic={topic ?? "course"} />
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
