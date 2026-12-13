"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { POSTS_TAG } from "@/lib/content/cache";
import { redirect } from "next/navigation";
import { slugify } from "@/lib/posts";
import { refreshSummary } from "@/lib/progress/summary";
import { setTitle } from "@/lib/speaking";
import { createClient } from "@/lib/supabase/server";
import { getPrompt } from "@/lib/writing";
import { loadCustomIelts } from "@/lib/ielts-custom";

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

/** Active teacher or admin. Returns their client (RLS applies) and whether they are the admin. */
async function teacherCtx() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("You are not signed in.");
  const { data: p } = await supabase.from("profiles").select("role, status, full_name").eq("id", user.id).single();
  if (!p || !["teacher", "admin"].includes(p.role) || p.status !== "active") throw new Error("You do not have permission to do this.");
  return { supabase, userId: user.id, isAdmin: p.role === "admin", name: String(p.full_name ?? "") };
}

/** A teacher may act for a student only if the student is in one of their classes (or they are the admin). */
async function canTeach(supabase: Awaited<ReturnType<typeof createClient>>, studentId: string, isAdmin: boolean) {
  if (isAdmin) return true;
  const { data } = await supabase.from("profiles").select("id").eq("id", studentId).maybeSingle();
  return !!data; // profiles RLS only shows a teacher the students in their own classes
}

export async function addStudentNote(studentId: string, _prev: unknown, formData: FormData) {
  const { supabase, userId, isAdmin, name } = await teacherCtx();
  if (!(await canTeach(supabase, studentId, isAdmin))) return { error: "This student is not in your classes." };
  const body = str(formData, "body").slice(0, 2000);
  if (!body) return { error: "Write a note first." };
  const kind = ["advice", "reminder", "praise"].includes(str(formData, "kind")) ? str(formData, "kind") : "advice";
  const { error } = await supabase.from("student_notes").insert({ student_id: studentId, author_id: userId, author_name: name.slice(0, 120), kind, body });
  if (error) return { error: `Could not save: ${error.message}` };
  revalidatePath(`/teacher/students/${studentId}`);
  revalidatePath("/student");
  return { ok: "Saved. The student sees it on their dashboard." };
}

export async function deleteStudentNote(studentId: string, noteId: string) {
  const { supabase } = await teacherCtx();
  await supabase.from("student_notes").delete().eq("id", noteId);
  revalidatePath(`/teacher/students/${studentId}`);
  revalidatePath("/student");
}

export async function refreshStudentSummary(studentId: string) {
  const { supabase, isAdmin } = await teacherCtx();
  if (!(await canTeach(supabase, studentId, isAdmin))) return;
  await refreshSummary(studentId);
  revalidatePath(`/teacher/students/${studentId}`);
}

/** Honour a great IELTS answer: creates a Hall of Fame shout-out (a draft for teachers; published at once by the admin). */
export async function honourAttempt(kind: "writing" | "speaking", attemptId: string) {
  const { supabase, userId, isAdmin } = await teacherCtx();
  await loadCustomIelts();
  const { data: a } = await supabase.from(kind === "writing" ? "writing_attempts" : "speaking_attempts").select("*").eq("id", attemptId).maybeSingle();
  if (!a) throw new Error("Attempt not found.");
  const { data: st } = await supabase.from("profiles").select("full_name").eq("id", a.user_id).maybeSingle();
  const name = String(st?.full_name ?? "Our student").trim().split(/\s+/).pop() ?? "Our student";
  const band = Number(a.overall).toFixed(1);
  const what = kind === "writing" ? `IELTS Writing Task ${a.task} (${getPrompt(a.prompt_id)?.title ?? "practice"})` : `IELTS Speaking (${setTitle(a.set_id)})`;
  const title = `Well done, ${name}: Band ${band} in ${kind === "writing" ? "IELTS Writing" : "IELTS Speaking"} practice!`;
  const summary = (a.feedback as { summary?: string } | null)?.summary ?? "";
  const { data: post, error } = await supabase
    .from("posts")
    .insert({
      kind: "shoutout",
      title,
      slug: `${slugify(title)}-${Date.now().toString(36).slice(-4)}`,
      excerpt: `${name} reached an estimated Band ${band} in ${what}. Brilliant work!`,
      body: `${name} reached an estimated Band ${band} in ${what} on the Aenglish practice site.\n\n${summary ? `What the examiner liked: ${summary}\n\n` : ""}Keep it up, ${name}! Everyone can practise on the IELTS ${kind === "writing" ? "Writing" : "Speaking"} page.`,
      author_id: userId,
      published: isAdmin,
      published_at: isAdmin ? new Date().toISOString() : null,
    })
    .select("id")
    .single();
  if (error || !post) throw new Error(`Could not create the shout-out: ${error?.message ?? "unknown error"}`);
  revalidateTag(POSTS_TAG);
  revalidatePath("/hall-of-fame");
  revalidatePath("/teacher/posts");
  redirect(isAdmin ? `/admin/posts/${post.id}` : "/teacher/posts?honoured=1");
}

/** Set an IELTS Writing question or Speaking set as a class task (marked out of 9, handed in automatically). */
export async function createIeltsTask(classId: string, formData: FormData) {
  const { supabase } = await teacherCtx();
  await loadCustomIelts();
  const [kind, item] = str(formData, "item").split(":");
  if (kind !== "writing" && kind !== "speaking") return;
  let title = "";
  if (kind === "writing") {
    const p = getPrompt(item);
    if (!p) return;
    title = `IELTS Writing Task ${p.task}: ${p.title}`;
  } else {
    const t = setTitle(item);
    if (t === item) return;
    title = `IELTS Speaking: ${t}`;
  }
  const due = str(formData, "due_at");
  const { error } = await supabase.from("assignments").insert({
    class_id: classId,
    title,
    instructions: str(formData, "instructions"),
    skill: kind,
    max_score: 9,
    due_at: due ? new Date(`${due}:00+07:00`).toISOString() : null,
    ielts_kind: kind,
    ielts_item: item,
  });
  if (error) throw new Error(`Could not set the task: ${error.message}`);
  revalidatePath(`/teacher/classes/${classId}`);
}
