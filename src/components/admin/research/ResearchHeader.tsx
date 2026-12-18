import Link from "next/link";
import SectionTabs from "@/components/admin/growth/SectionTabs";
import { dueSoon } from "@/lib/growth/dates";
import { loadResearch } from "@/lib/growth/research-data";
import { researchTabs } from "@/lib/growth/research-nav";
import { vnToday } from "@/lib/schedule";

/** Title, the "run update 034" note when needed, and the tab row: the top of every Research & Scholarship page. */
export default async function ResearchHeader({ active, title, lead }: { active: string; title: string; lead?: string }) {
  const d = await loadResearch();
  const urgent = dueSoon(d.tasks, 3, vnToday()).length;
  return (
    <div className="space-y-5">
      <div>
        <p className="eyebrow">Growth · Research &amp; Scholarship</p>
        <h1 className="h1 mt-2">{title}</h1>
        {lead && <p className="mt-2 max-w-3xl text-lg text-ink-2">{lead}</p>}
      </div>
      <SectionTabs tabs={researchTabs({ tasks: urgent })} active={active} />
      {!d.ready && (
        <p className="rounded-2xl border-2 border-ink bg-butter-300 p-4 text-sm">
          <b>One step first:</b> run <code>supabase/migrations/034-growth-research.sql</code> in Supabase. It adds the tables for tasks, files, scholarships and research consent. Until then this section shows the plan but cannot save. <Link href="/admin/research/guide" className="font-bold underline">Read the guide meanwhile</Link>.
        </p>
      )}
    </div>
  );
}
