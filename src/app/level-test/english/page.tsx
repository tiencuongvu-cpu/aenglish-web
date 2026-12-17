import Link from "next/link";
import PlacementRunner from "@/components/placement/PlacementRunner";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getSessionProfile } from "@/lib/auth";
import { publicGeneral } from "@/lib/placement/general";

export const metadata = {
  title: "English level check (A1 to C2)",
  description: "Free English level check: grammar, vocabulary, reading and listening from A1 to C2. Get your level, a skill report and the Core English course that fits you.",
};

export default async function EnglishCheck() {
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
            <p className="eyebrow mt-4">Core English A1 to C2</p>
            <h1 className="section-title mt-2">English level check</h1>
          </div>
          <PlacementRunner kind="general" data={publicGeneral()} name={profile?.full_name ?? undefined} signedIn={!!profile} />
        </div>
      </main>
      <div className="print:hidden">
        <SiteFooter />
      </div>
    </>
  );
}
