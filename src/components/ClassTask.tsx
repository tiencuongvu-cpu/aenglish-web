import { fmtDate, relTime } from "@/lib/format";
import type { createClient } from "@/lib/supabase/server";

export type ClassTask = { id: string; title: string; instructions: string; due_at: string | null; handedIn: boolean };

/** The class task (?task=<assignment id>) a student opened this practice from, if it really is theirs. */
export async function classTaskFor(supabase: Awaited<ReturnType<typeof createClient>>, taskId: string | undefined, kind: "writing" | "speaking" | "reading" | "listening", itemId: string): Promise<ClassTask | null> {
  if (!taskId || !/^[0-9a-f-]{36}$/i.test(taskId)) return null;
  const { data: a } = await supabase.from("assignments").select("id, title, instructions, due_at, ielts_kind, ielts_item").eq("id", taskId).maybeSingle();
  if (!a || a.ielts_kind !== kind || a.ielts_item !== itemId) return null;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const { data: sub } = user ? await supabase.from("submissions").select("id").eq("assignment_id", a.id).eq("student_id", user.id).maybeSingle() : { data: null };
  return { id: a.id, title: a.title, instructions: a.instructions ?? "", due_at: a.due_at, handedIn: !!sub };
}

export function ClassTaskBanner({ task, what = "marked answer" }: { task: ClassTask; what?: string }) {
  return (
    <div className="mb-4 rounded-2xl border-2 border-ink bg-butter-100 p-4">
      <p className="text-xs font-extrabold tracking-wide uppercase">📌 Class task from your teacher</p>
      <p className="mt-1 font-display text-xl font-bold">{task.title}</p>
      <p className="text-sm text-ink-2">
        {task.due_at ? `Due ${fmtDate(task.due_at)} (${relTime(task.due_at)}). ` : ""}
        Your {what} is handed in automatically{task.handedIn ? ", and you have already handed one in: a new attempt replaces it until your teacher marks it." : "."}
      </p>
      {task.instructions && <p className="mt-2 text-sm leading-6 whitespace-pre-wrap">{task.instructions}</p>}
    </div>
  );
}
