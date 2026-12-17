"use server";

/** Saves a filled-in assessment form for the whole class at once (Vu, 17 Dec 2026; migration 032). */
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { CAN_DO, formView, tableMissing } from "@/lib/assessment-entries";
import { classRole } from "@/lib/class-access";
import { teacherCtx } from "@/lib/teacher-ctx";

const UUID = /^[0-9a-f-]{36}$/i;
const txt = (v: FormDataEntryValue | null, max: number) => String(v ?? "").trim().slice(0, max);

export async function saveAssessments(fd: FormData) {
  const classId = txt(fd.get("class_id"), 40);
  const formId = txt(fd.get("form_id"), 40);
  const sessionId = txt(fd.get("session_id"), 40);
  if (!UUID.test(classId)) throw new Error("Unknown class.");
  const form = formView(formId);
  if (!form) throw new Error("Unknown form.");
  const ctx = await teacherCtx();
  if (!(await classRole(ctx.supabase, classId))) throw new Error("This is not one of your classes.");
  const { data: cls } = await ctx.supabase.from("classes").select("course").eq("id", classId).maybeSingle();
  if ((cls?.course ?? "") !== form.level) throw new Error("This form belongs to another course.");
  const { data: members } = await ctx.supabase.from("class_members").select("student_id").eq("class_id", classId);
  const crit = new Set(form.criteria.map((c) => c.id));
  const now = new Date().toISOString();
  const rows = [];
  for (const { student_id: sid } of (members ?? []) as { student_id: string }[]) {
    const ratings: Record<string, number> = {};
    for (const id of crit) {
      const n = Number(fd.get(`r:${sid}:${id}`));
      if (n >= 1 && n <= 4) ratings[id] = n;
    }
    const canDo: Record<string, string> = {};
    form.canDo.forEach((line, i) => {
      const v = txt(fd.get(`cd:${sid}:${i}`), 10);
      if ((CAN_DO as readonly string[]).includes(v)) canDo[line.slice(0, 200)] = v;
    });
    const overall = txt(fd.get(`o:${sid}`), 200);
    const next = txt(fd.get(`n:${sid}`), 300);
    const comment = txt(fd.get(`c:${sid}`), 2000);
    const touched = Object.keys(ratings).length || Object.keys(canDo).length || overall || next || comment;
    if (!touched) continue;
    rows.push({
      class_id: classId,
      student_id: sid,
      form_id: form.id,
      stage: form.stage,
      session_id: UUID.test(sessionId) ? sessionId : null,
      ratings,
      can_do: canDo,
      overall: form.overall && form.overall.options.includes(overall) ? overall : null,
      next_step: form.next.includes(next) ? next : null,
      comment: comment || null,
      shared: fd.get(`hide:${sid}`) !== "1",
      teacher_id: ctx.userId,
      updated_at: now,
    });
  }
  if (rows.length) {
    const { error } = await ctx.supabase.from("assessment_entries").upsert(rows, { onConflict: "class_id,student_id,form_id" });
    if (error) throw new Error(tableMissing(error) ? "Assessment forms are not switched on yet (database update 032)." : error.message);
  }
  revalidatePath(`/teacher/classes/${classId}`);
  revalidatePath("/student");
  const q = new URLSearchParams({ form: form.id, saved: String(rows.length) });
  if (UUID.test(sessionId)) q.set("session", sessionId);
  redirect(`/teacher/classes/${classId}/assess?${q}`);
}
