/**
 * ADSAT's page guard. ADSAT is its own platform with its own people (Vu, 31 Dec 2026); it only sits under /andsat until it
 * gets its own address. See src/lib/school.ts for how the two schools are kept apart.
 */
import { redirect } from "next/navigation";
import { adsatHome, getSessionProfile, scoped } from "@/lib/auth";
import { currentSchool } from "@/lib/school";

/** Is this page or action part of ADSAT? */
export const isAdsat = async () => (await currentSchool()) === "adsat";

export { A } from "./links";
export { adsatHome } from "@/lib/auth";
export { classDsat } from "@/lib/class-course";

export async function requireAdsat(role: "admin" | "teacher" | "student") {
  const { supabase, user, profile } = await getSessionProfile();
  if (!user || !profile) redirect("/andsat/login");
  const ok = role === "student" ? profile.role === "student" && profile.status !== "rejected" : profile.status === "active" && (profile.role === "admin" || (role === "teacher" && profile.role === "teacher"));
  if (!ok) redirect(adsatHome(profile));
  return { supabase: await scoped(supabase, profile), user, profile };
}
