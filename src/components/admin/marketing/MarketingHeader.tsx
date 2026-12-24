import Link from "next/link";
import SectionTabs from "@/components/admin/growth/SectionTabs";
import { loadMarketingTaskRows } from "@/lib/growth/marketing-data";
import { marketingTabs } from "@/lib/growth/marketing-nav";
import { CURRENT_BUDGET, MARKETING_TASKS, PLAN_START, STAGES } from "@/lib/growth/marketing-plan";
import { daysBetween, mergeTasks, reminders } from "@/lib/growth/repeat-tasks";
import { vnToday } from "@/lib/schedule";
import { getSettings } from "@/lib/content/settings";
import { offerOpen } from "@/lib/course/pricing";

/** Title, where things stand, the tab row and the "run updates 034 and 035" note: the top of every Marketing page. */
export default async function MarketingHeader({ active, title, lead }: { active: string; title: string; lead?: string }) {
  const today = vnToday();
  const { rows, ready } = await loadMarketingTaskRows();
  const r = reminders(mergeTasks(MARKETING_TASKS, rows, today, false, PLAN_START), today);
  const due = r.overdue.length + r.today.length;
  const stage = STAGES.find((s) => today >= s.start && today <= s.end) ?? STAGES[today < STAGES[0].start ? 0 : STAGES.length - 1];
  // The offer chip follows Admin > Prices and offers.
  const { pricing } = await getSettings();
  const offerLeft = offerOpen(pricing) ? daysBetween(today, pricing.offer.ends) : -1;
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Growth · Marketing</p>
          <h1 className="h1 mt-2">{title}</h1>
          {lead && <p className="mt-2 max-w-3xl text-lg text-ink-2">{lead}</p>}
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="chip border-2 border-ink bg-butter-100 font-bold">Budget {CURRENT_BUDGET.label} a month</span>
          <span className="chip border-2 border-ink bg-sky-100 font-bold">Stage: {stage.name}</span>
          {offerLeft >= 0 && (
            <span className="chip border-2 border-ink bg-rose-100 font-bold">{pricing.offer.pct}% offer: {offerLeft === 0 ? "last day" : `${offerLeft} days left`}</span>
          )}
        </div>
      </div>
      <SectionTabs tabs={marketingTabs({ tasks: due })} active={active} />
      {!ready && (
        <p className="rounded-2xl border-2 border-ink bg-butter-300 p-4 text-sm">
          <b>One step first:</b> run <code>supabase/migrations/034-growth-research.sql</code> and then <code>035-marketing.sql</code> in Supabase. They add the tables for tasks, files and weekly numbers. Until then this section shows the plan and the live website numbers but cannot save ticks.{" "}
          <Link href="/admin/marketing/guide" className="font-bold underline">Read the guide meanwhile</Link>.
        </p>
      )}
    </div>
  );
}
