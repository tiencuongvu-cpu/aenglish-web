import AdsatHeader from "./AdsatHeader";
import AdsatAdminNav from "./AdsatAdminNav";
import { requireAdsat } from "@/lib/andsat/site";

/** Header and menu around every admin page while the admin works in ADSAT (own pages and the shared ones). */
export default async function AdminFrame({ children }: { children: React.ReactNode }) {
  const { supabase, profile } = await requireAdsat("admin");
  const [{ count: waiting }, { count: msgs }] = await Promise.all([
    supabase.from("profiles").select("id", { count: "exact", head: true }).in("role", ["teacher", "student"]).eq("status", "pending"),
    supabase.from("messages").select("id", { count: "exact", head: true }).eq("handled", false).ilike("body", "[ADSAT]%"),
  ]);
  return (
    <>
      <AdsatHeader name={profile.full_name} role="admin" />
      <div className="container-x grid grid-cols-1 gap-6 py-6 sm:py-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-10">
        <AdsatAdminNav waiting={waiting ?? 0} messages={msgs ?? 0} />
        <main className="min-w-0 space-y-8">{children}</main>
      </div>
    </>
  );
}
