import { Suspense } from "react";
import AppHeader from "@/components/AppHeader";
import AdminFrame from "@/components/andsat/AdminFrame";
import { isAdsat } from "@/lib/andsat/site";
import AdminNav from "@/components/admin/AdminNav";
import { requireRole } from "@/lib/auth";
import { loadMarketingTaskRows } from "@/lib/growth/marketing-data";
import { MARKETING_TASKS, PLAN_START } from "@/lib/growth/marketing-plan";
import { mergeTasks, reminders } from "@/lib/growth/repeat-tasks";
import { addDays, vnToday } from "@/lib/schedule";

export const metadata = { title: { default: "Admin", template: "%s · Admin · Aenglish" } };

/** Every admin page shares this frame: the header and the menu on the left. */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (await isAdsat()) return <AdminFrame>{children}</AdminFrame>;
  const { supabase, profile } = await requireRole("admin");
  const [{ count: drafts }, { count: msgs }, { count: waiting }, regs, research, marketing] = await Promise.all([
    supabase.from("posts").select("id", { count: "exact", head: true }).eq("published", false),
    supabase.from("messages").select("id", { count: "exact", head: true }).eq("handled", false),
    supabase.from("profiles").select("id", { count: "exact", head: true }).in("role", ["teacher", "student"]).eq("status", "pending"),
    // New course registrations (status comes with update 021; before it the badge stays at 0).
    supabase.from("messages").select("id", { count: "exact", head: true }).eq("topic", "course").eq("status", "new"),
    // Research & Scholarship tasks late or due in the next 3 days (update 034; before it the badge stays at 0).
    supabase.from("admin_tasks").select("id", { count: "exact", head: true }).eq("module", "research").in("status", ["todo", "doing"]).lte("due_on", addDays(vnToday(), 3)),
    // Marketing tasks late or due today, repeating ones included (updates 034 + 035; before them it stays at 0).
    loadMarketingTaskRows(),
  ]);
  const today = vnToday();
  const mkt = marketing.ready ? reminders(mergeTasks(MARKETING_TASKS, marketing.rows, today, false, PLAN_START), today) : null;
  return (
    <>
      <AppHeader name={profile.full_name} role="admin" />
      <div className="container-x grid grid-cols-1 gap-6 py-6 sm:py-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-10">
        <Suspense fallback={null}>
          <AdminNav badges={{ posts: drafts ?? 0, messages: msgs ?? 0, people: waiting ?? 0, registrations: regs.error ? 0 : (regs.count ?? 0), research: research.error ? 0 : (research.count ?? 0), marketing: mkt ? mkt.overdue.length + mkt.today.length : 0 }} />
        </Suspense>
        <main className="min-w-0 space-y-8">{children}</main>
      </div>
    </>
  );
}
