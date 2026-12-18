import { Suspense } from "react";
import AppHeader from "@/components/AppHeader";
import AdminNav from "@/components/admin/AdminNav";
import { requireRole } from "@/lib/auth";

export const metadata = { title: { default: "Admin", template: "%s · Admin · Aenglish" } };

/** Every admin page shares this frame: the header and the menu on the left. */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { supabase, profile } = await requireRole("admin");
  const [{ count: drafts }, { count: msgs }, { count: waiting }, regs] = await Promise.all([
    supabase.from("posts").select("id", { count: "exact", head: true }).eq("published", false),
    supabase.from("messages").select("id", { count: "exact", head: true }).eq("handled", false),
    supabase.from("profiles").select("id", { count: "exact", head: true }).in("role", ["teacher", "student"]).eq("status", "pending"),
    // New course registrations (status comes with update 021; before it the badge stays at 0).
    supabase.from("messages").select("id", { count: "exact", head: true }).eq("topic", "course").eq("status", "new"),
  ]);
  return (
    <>
      <AppHeader name={profile.full_name} role="admin" />
      <div className="container-x grid grid-cols-1 gap-6 py-6 sm:py-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-10">
        <Suspense fallback={null}>
          <AdminNav badges={{ posts: drafts ?? 0, messages: msgs ?? 0, people: waiting ?? 0, registrations: regs.error ? 0 : (regs.count ?? 0) }} />
        </Suspense>
        <main className="min-w-0 space-y-8">{children}</main>
      </div>
    </>
  );
}
