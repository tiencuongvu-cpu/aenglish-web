import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import TrialForm from "@/components/TrialForm";

export const metadata = {
  title: "Book a free trial lesson",
  description: "Try a small-group English or Academic IELTS class for free. Tell us your level, goal and free times, and we will email you to book a lesson.",
};

export default async function TrialPage({ searchParams }: { searchParams: Promise<{ level?: string }> }) {
  const { level } = await searchParams;
  return (
    <>
      <SiteHeader />
      <main className="paper-grid">
        <div className="container-x grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.35fr] lg:items-start">
          <div className="space-y-6">
            <div>
              <p className="eyebrow">Free trial lesson</p>
              <h1 className="section-title mt-3">Try a class before you join.</h1>
              <p className="mt-5 max-w-md text-lg text-ink-2">One free lesson with the teacher, at your level. You see how the class works, and the teacher tells you which class fits you best.</p>
            </div>
            <ol className="space-y-3">
              {[
                ["Send this form", "It takes one minute."],
                ["We email you within one working day", "with a time that suits you."],
                ["Join the lesson online", "and get a short note on your level and next steps."],
              ].map(([a, b], i) => (
                <li key={a} className="flex gap-4 rounded-2xl border border-line bg-white p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-tang-500 font-display font-bold">{i + 1}</span>
                  <p><b>{a}</b> <span className="text-ink-2">{b}</span></p>
                </li>
              ))}
            </ol>
            <p className="text-sm text-mute">
              Not sure of your level? <Link href="/level-test" className="font-bold text-ink underline decoration-2 underline-offset-4">Take the free level check</Link> first.
            </p>
          </div>
          <div className="card-pop bg-white">
            <TrialForm defaultLevel={level?.toUpperCase()} />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
