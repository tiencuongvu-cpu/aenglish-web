import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import RegisterForm from "./RegisterForm";
import { COURSES, SERIES_NAME, vnd } from "@/lib/course/catalogue";
import { listPrice, offerLabel, offerOpen, offerPrice } from "@/lib/course/pricing";
import { COURSES_TITLE } from "@/lib/course/series";
import { getPricing } from "@/lib/course/pricing-server";

export const metadata = { title: "Register for a course", description: `Register for an Aenglish course: ${COURSES_TITLE}. We confirm your place, class times and fee by email within one working day.` };
export const dynamic = "force-dynamic";

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ course?: string }> }) {
  const { course } = await searchParams;
  const pricing = await getPricing();
  const open = offerOpen(pricing);
  const options = COURSES.map((c) => ({
    slug: c.slug,
    label: c.name,
    group: SERIES_NAME[c.series],
    price: open ? `${vnd(offerPrice(listPrice(c, pricing), pricing))} with the ${pricing.offer.name.toLowerCase()} (${pricing.offer.pct}% off ${vnd(listPrice(c, pricing))}, register by ${offerLabel(pricing)})` : `${vnd(listPrice(c, pricing))}`,
  }));
  return (
    <>
      <SiteHeader />
      <main className="paper-grid">
        <div className="container-x grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.35fr] lg:items-start">
          <div className="space-y-6">
            <div>
              <p className="eyebrow">Register for a course</p>
              <h1 className="section-title mt-3">Save your place.</h1>
              <p className="mt-5 max-w-md text-lg text-ink-2">Choose a course and tell us when you can come. There is no payment on the site: we confirm everything with you first.</p>
            </div>
            <ol className="space-y-3">
              {[
                ["Send this form", "It takes one minute."],
                ["We email you within one working day", "to confirm your place, the class times and the fee."],
                ["Your course opens", "once your place is confirmed: you get a class code and the units appear on your dashboard."],
              ].map(([a, b], i) => (
                <li key={a} className="flex gap-4 rounded-2xl border border-line bg-white p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-tang-500 font-display font-bold">{i + 1}</span>
                  <p><b>{a}</b> <span className="text-ink-2">{b}</span></p>
                </li>
              ))}
            </ol>
            {open && <p className="rounded-2xl bg-butter-100 p-4 text-sm"><b>{pricing.offer.name}:</b> {pricing.offer.pct}% off for registrations by {offerLabel(pricing)}{pricing.pointsMax > 0 ? `, and up to ${pricing.pointsMax}% more off with Aenglish points` : ""}.</p>}
            <p className="text-sm text-mute">
              Not sure which course? <Link href="/level-test" className="font-bold text-ink underline decoration-2 underline-offset-4">Take the level check</Link> or <Link href="/courses" className="font-bold text-ink underline decoration-2 underline-offset-4">compare the courses</Link>.
            </p>
          </div>
          <div className="card-pop bg-white">
            <RegisterForm courses={options} defaultCourse={course} />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
