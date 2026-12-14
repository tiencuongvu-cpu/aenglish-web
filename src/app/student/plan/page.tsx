import Link from "next/link";
import AppHeader from "@/components/AppHeader";
import PlanBuilder from "@/components/plan/PlanBuilder";
import { requireRole } from "@/lib/auth";

export const metadata = { title: "My IELTS study plan", robots: { index: false } };

/** A rough IELTS band for each CEFR level from the level check, as a starting guess. */
const CEFR_BAND: Record<string, number> = { A1: 3.5, A2: 4, B1: 5, B2: 6, C1: 7, C2: 8.5 };

export default async function StudyPlanPage() {
  const { supabase, user, profile } = await requireRole("student");
  const { data } = await supabase.from("level_checks").select("level").eq("student_id", user.id).order("taken_at", { ascending: false }).limit(1);
  const level = (data?.[0] as { level?: string } | undefined)?.level;
  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="bg-paper-2/60">
        <div className="container-x max-w-3xl space-y-5 py-8 sm:py-10">
          <Link href="/student" className="text-sm font-semibold text-mute hover:text-ink">← My dashboard</Link>
          <header>
            <p className="eyebrow">IELTS Academic</p>
            <h1 className="mt-1 font-display text-4xl font-extrabold tracking-tight">My study plan</h1>
            <p className="mt-2 text-ink-2">Tell us where you are and where you want to be. You get a plan for every week until your exam, with links straight to the right practice. Tick tasks off as you go.</p>
          </header>
          <PlanBuilder levelBand={level ? (CEFR_BAND[level] ?? null) : null} />
        </div>
      </main>
    </>
  );
}
