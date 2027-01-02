/** Questions students asked about one test question, and the teachers' answers: both live in andsat_comments. */
import type { createClient } from "@/lib/supabase/server";

type Supa = Awaited<ReturnType<typeof createClient>>;
export type Say = { id: string; student_id: string; qid: string; author_id: string | null; author_name: string; body: string; created_at: string };
export type Thread = { student: string; name: string; qid: string; says: Say[]; open: boolean; last: string };

/** Threads that a student started, newest first. Row Level Security keeps a teacher to the students they teach. */
export async function askThreads(supabase: Supa): Promise<Thread[]> {
  const since = new Date(Date.now() - 120 * 86_400_000).toISOString();
  const { data } = await supabase.from("andsat_comments").select("id, student_id, qid, author_id, author_name, body, created_at").gte("created_at", since).order("created_at", { ascending: false }).limit(1000);
  const by = new Map<string, Say[]>();
  for (const c of (data ?? []) as Say[]) { const k = `${c.student_id} ${c.qid}`; by.set(k, [c, ...(by.get(k) ?? [])]); }
  return [...by.values()].filter((s) => s.some((c) => c.author_id === c.student_id)).map((s) => {
    const last = s[s.length - 1];
    return { student: last.student_id, name: s.find((c) => c.author_id === c.student_id)!.author_name, qid: last.qid, says: s, open: last.author_id === last.student_id, last: last.created_at };
  });
}
