import AdsatHeader from "./AdsatHeader";
import AdsatAdminNav from "./AdsatAdminNav";
import { requireAdsat } from "@/lib/andsat/site";

/** Header and menu around every admin page while the admin works in ADSAT (own pages and the shared ones). */
export default async function AdminFrame({ children }: { children: React.ReactNode }) {
  const { supabase, profile } = await requireAdsat("admin");
  const [{ count: waiting }, { count: msgs }, { count: regs }] = await Promise.all([
    supabase.from("profiles").select("id", { count: "exact", head: true }).in("role", ["teacher", "student"]).eq("status", "pending"),
    supabase.from("messages").select("id", { count: "exact", head: true }).eq("handled", false).neq("topic", "course").ilike("body", "[ADSAT]%"),
    supabase.from("messages").select("id", { count: "exact", head: true }).eq("status", "new").eq("topic", "course").ilike("body", "[ADSAT]%"),
  ]);
  return (
    <>
      <AdsatHeader name={profile.full_name} role="admin" />
      <div className="container-x adesk grid grid-cols-1 gap-6 py-6 lg:grid-cols-[212px_minmax(0,1fr)] lg:gap-8 lg:py-0">
        <AdsatAdminNav n={{ waiting: waiting ?? 0, messages: msgs ?? 0, regs: regs ?? 0 }} />
        <main className="min-w-0 space-y-8 lg:py-6 has-[.desk]:lg:py-0">{children}</main>
      </div>
    </>
  );
}
