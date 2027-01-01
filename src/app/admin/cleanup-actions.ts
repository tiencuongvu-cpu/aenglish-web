"use server";

/** Admin clean-up: delete one empty class or one unused student account, after checking again. */
import { revalidatePath } from "next/cache";
import type { School } from "@/lib/school";
import { emptyClasses, unusedStudents } from "@/lib/cleanup";
import { createAdminClient, createClient } from "@/lib/supabase/server";

async function admin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("You are not signed in.");
  const { data: p } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (p?.role !== "admin") throw new Error("Only the admin can do this.");
  return user.id;
}

export async function deleteEmptyClass(classId: string, school: School = "aenglish"): Promise<{ ok?: string; error?: string }> {
  await admin();
  const [c] = await emptyClasses(classId, school === "adsat" ? "adsat" : "aenglish");
  if (!c) return { error: "This class is not empty any more (it has students, tasks or files), so it was kept." };
  const { error } = await createAdminClient().from("classes").delete().eq("id", classId);
  if (error) return { error: error.message };
  revalidatePath("/admin", "layout");
  return { ok: `Deleted the class “${c.name}”.` };
}

export async function deleteUnusedStudent(studentId: string, school: School = "aenglish"): Promise<{ ok?: string; error?: string }> {
  const me = await admin();
  if (studentId === me) return { error: "You can't delete your own account." };
  const [s] = await unusedStudents(studentId, school === "adsat" ? "adsat" : "aenglish");
  if (!s) return { error: "This account has been used (class, work or study), so it was kept." };
  const { error } = await createAdminClient().auth.admin.deleteUser(studentId);
  if (error) return { error: error.message };
  revalidatePath("/admin", "layout");
  return { ok: `Deleted the account of ${s.full_name || s.username || "the student"}.` };
}
