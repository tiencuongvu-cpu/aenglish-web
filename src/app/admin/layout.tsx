import AppHeader from "@/components/AppHeader";
import AdminNav from "@/components/admin/AdminNav";
import { requireRole } from "@/lib/auth";

export const metadata = { title: { default: "Admin", template: "%s · Admin · Aenglish" } };

/** Every admin page shares this frame: the header and the menu on the left. */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { supabase, profile } = await requireRole("admin");
  const [{ count: drafts }, { count: msgs }, { count: waiting }] = await Promise.all([
    supabase.from("posts").select("id", { count: "exact", head: true }).eq("published", false),
    supabase.from("messages").select("id", { count: "exact", head: true }).eq("handled", false),
    supabase.from("profiles").select("id", { count: "exact", head: true }).in("role", ["teacher", "student"]).eq("status", "pending"),
  ]);
  return (
    <>
      <AppHeader name={profile.full_name} role="admin" />
      <div className="container-x grid gap-6 py-6 sm:py-8 lg:grid-cols-[220px_1fr] lg:gap-10">
        <AdminNav badges={{ posts: drafts ?? 0, messages: msgs ?? 0, people: waiting ?? 0 }} />
        <main className="min-w-0 space-y-8">{children}</main>
      </div>
    </>
  );
}
