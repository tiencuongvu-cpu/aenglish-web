import Link from "next/link";
import PlacementRunner from "@/components/placement/PlacementRunner";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getSessionProfile } from "@/lib/auth";
import { publicIelts, READING_MINUTES } from "@/lib/placement/ielts";

export const metadata = {
  title: "IELTS level check (Academic)",
  description: "Free Academic IELTS level check: Listening, Reading and grammar and vocabulary. Get an estimated band, a skill report and the IELTS course that fits you.",
};

export default async function IeltsCheck() {
  const { profile } = await getSessionProfile();
  return (
    <>
      <div className="print:hidden">
        <SiteHeader />
      </div>
      <main className="bg-paper-2/60 print:bg-white">
        <div className="container-x max-w-4xl py-10 sm:py-14 print:max-w-none print:p-0">
          <div className="mb-6 print:hidden">
            <Link href="/level-test" className="text-sm font-bold text-brand-600 underline">← Level checks</Link>
            <p className="eyebrow mt-4">Academic IELTS Band 5–7, 7–8, 8+</p>
            <h1 className="section-title mt-2">IELTS level check</h1>
          </div>
          <PlacementRunner kind="ielts" data={publicIelts()} readingMinutes={READING_MINUTES} name={profile?.full_name ?? undefined} signedIn={!!profile} />
        </div>
      </main>
      <div className="print:hidden">
        <SiteFooter />
      </div>
    </>
  );
}
