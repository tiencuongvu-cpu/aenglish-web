/**
 * "Pick from your students" on the class page (server only): active student accounts that are not
 * in this class yet, with the classes they are in now. Teachers cannot read other students' profiles
 * through Row Level Security, so the list is read with the service role, but ONLY after the caller's
 * own client has shown that they manage this class (RLS hides other teachers' classes; the admin sees all).
 */
import { createAdminClient, createClient } from "@/lib/supabase/server";
import { belongs, classSchool, type School } from "@/lib/school";
import { canManage, classRole } from "@/lib/class-access";
import { realAuthEmail } from "@/lib/school-accounts";

type Supa = Awaited<ReturnType<typeof createClient>>;

export type StudentCandidate = { id: string; full_name: string; username: string | null; classes: string[]; hint?: string };

/** "h•••@gmail.com": enough to tell two accounts with the same name apart, without showing the address. */
const maskEmail = (e: string) => {
  const [user, domain] = e.split("@");
  return domain ? `${user.slice(0, 1)}•••@${domain}` : "";
};

/** How many accounts the picker loads (newest first); search happens in the browser. */
export const PICKER_LIMIT = 500;

export async function studentCandidates(supabase: Supa, classId: string): Promise<{ list: StudentCandidate[]; more: boolean }> {
  if (!canManage(await classRole(supabase, classId))) return { list: [], more: false };

  const admin = createAdminClient();
  const [{ data: rows }, { data: inClass }, { data: cls }] = await Promise.all([
    admin.from("profiles").select("*").eq("role", "student").eq("status", "active").order("created_at", { ascending: false }).limit(PICKER_LIMIT + 1),
    admin.from("class_members").select("student_id").eq("class_id", classId),
    admin.from("classes").select("*").eq("id", classId).maybeSingle(),
  ]);
  const school = classSchool((cls ?? {}) as { course?: string | null; course_request?: string | null });
  const members = new Set((inClass ?? []).map((m) => m.student_id as string));
  const all = (rows ?? []) as { id: string; full_name: string | null; username: string | null; role: string; school?: School }[];
  const more = all.length > PICKER_LIMIT;
  const people = all.slice(0, PICKER_LIMIT).filter((p) => !members.has(p.id) && belongs(p, school));

  // Their current classes, in small batches so the request address stays short.
  const classesOf = new Map<string, string[]>();
  const ids = people.map((p) => p.id);
  for (let i = 0; i < ids.length; i += 100) {
    const { data } = await admin.from("class_members").select("student_id, classes(name)").in("student_id", ids.slice(i, i + 100));
    for (const m of data ?? []) {
      const name = (m.classes as unknown as { name: string } | null)?.name;
      if (!name) continue;
      const sid = m.student_id as string;
      classesOf.set(sid, [...(classesOf.get(sid) ?? []), name]);
    }
  }

  // Sign-in emails (masked) for accounts without a username, so two students with the same name can be told apart.
  const emailOf = new Map<string, string>();
  if (people.some((p) => !p.username)) {
    try {
      for (let page = 1; page <= 5; page++) {
        const { data } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
        for (const u of data?.users ?? []) if (u.email) emailOf.set(u.id, realAuthEmail(u.email));
        if ((data?.users?.length ?? 0) < 1000) break;
      }
    } catch {
      // no hint, the list still works
    }
  }

  const list = people
    .map((p) => ({
      id: p.id,
      full_name: String(p.full_name ?? "").trim() || "(no name)",
      username: p.username,
      classes: (classesOf.get(p.id) ?? []).sort(),
      hint: !p.username && emailOf.get(p.id) ? maskEmail(emailOf.get(p.id)!) : undefined,
    }))
    .sort((a, b) => a.full_name.localeCompare(b.full_name, "vi"));
  return { list, more };
}
