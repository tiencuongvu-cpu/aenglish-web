import { notFound } from "next/navigation";
import { membersGate } from "@/components/MembersOnly";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import ScoreReport from "@/components/tests/ScoreReport";
import { getMock } from "@/lib/ielts-tests/mock";

type P = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: P) {
  const m = getMock((await params).id);
  return { title: m ? `Predicted Score Report · ${m.title}` : "Predicted Score Report", robots: { index: false } };
}

export default async function ReportPage({ params }: P) {
  const gate = await membersGate("Tests");
  if (gate) return gate;
  const m = getMock((await params).id);
  if (!m) notFound();
  return (
    <>
      <div className="print:hidden">
        <SiteHeader />
      </div>
      <main className="bg-paper-2/60 print:bg-white">
        <div className="container-x max-w-3xl py-8 sm:py-10 print:max-w-none print:p-0">
          <ScoreReport mock={m} />
        </div>
      </main>
      <div className="print:hidden">
        <SiteFooter />
      </div>
    </>
  );
}
