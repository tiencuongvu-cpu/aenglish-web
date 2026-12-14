import Link from "next/link";
import AppHeader from "@/components/AppHeader";
import StudentWork from "@/components/progress/StudentWork";
import { requireRole } from "@/lib/auth";
import { loadCustomIelts } from "@/lib/ielts-custom";
import { isWorkTab } from "@/lib/progress/work";

export const metadata = { title: "My work", robots: { index: false } };

/** Everything this student has done, kept for them and their teacher (Vu, 14 Dec 2026). */
export default async function MyWork({ searchParams }: { searchParams: Promise<{ tab?: string; open?: string }> }) {
  const { supabase, user, profile } = await requireRole("student");
  await loadCustomIelts();
  const sp = await searchParams;
  const tab = isWorkTab(sp.tab) ? sp.tab : "recent";
  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="container-x space-y-6 py-8 sm:py-10">
        <Link href="/student" className="text-sm font-bold text-brand-600 hover:underline">← My dashboard</Link>
        <header>
          <p className="eyebrow">Everything you did</p>
          <h1 className="h1 mt-1">My work</h1>
          <p className="mt-2 max-w-2xl text-mute">Every quiz answer, every piece of writing and every speaking practice is kept here. Your teacher sees the same page, so they can help you with what you find hard.</p>
        </header>
        <StudentWork supabase={supabase} studentId={user.id} you base="/student/work" tab={tab} open={sp.open ?? null} />
      </main>
    </>
  );
}
