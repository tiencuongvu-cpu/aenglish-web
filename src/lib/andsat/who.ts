/** Pages about one student, opened by the student or by their teacher / the admin with ?em=<id>. */
import { redirect } from "next/navigation";
import { getSessionProfile } from "@/lib/auth";
import { adsatHome, requireAdsat } from "@/lib/andsat/site";

const UUID = /^[0-9a-f-]{36}$/i;
export async function studentOr(em: string | undefined) {
  const me = await getSessionProfile();
  if (me.profile?.role === "student") {
    const s = await requireAdsat("student");
    if (s.profile.status !== "active") redirect("/andsat/student");
    return { ...s, sid: s.user.id, name: s.profile.full_name, back: "/andsat/student" };
  }
  const s = await requireAdsat("teacher");
  const { data: p } = em && UUID.test(em) ? await s.supabase.from("profiles").select("id, full_name, role").eq("id", em).maybeSingle() : { data: null };
  if (!p || p.role !== "student") redirect(adsatHome(s.profile));
  return { ...s, sid: p.id as string, name: p.full_name as string, back: `/andsat/teacher/students/${p.id}` };
}
