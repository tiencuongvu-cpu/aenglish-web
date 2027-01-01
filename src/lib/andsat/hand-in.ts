/** Teachers' own tasks (assignments.ielts_item = "own"): the student hands in text or files and a teacher marks it. */
import type { createClient } from "@/lib/supabase/server";

type Supa = Awaited<ReturnType<typeof createClient>>;
export const OWN = "own";
export const filesOf = (path: string | null | undefined) => (path ?? "").split("\n").filter(Boolean);
export type FileLink = { name: string; url: string; image: boolean };
/** Links that work for one hour; Row Level Security decides whose files can be opened. */
export async function fileLinks(supabase: Supa, paths: string[]): Promise<Map<string, FileLink>> {
  if (!paths.length) return new Map();
  const { data } = await supabase.storage.from("submissions").createSignedUrls(paths, 3600);
  return new Map((data ?? []).flatMap((x, i) => (x.signedUrl ? [[paths[i], { name: paths[i].split("/").at(-1)!.replace(/^\d+-\d+-/, ""), url: x.signedUrl, image: /\.(jpe?g|png|webp|gif|heic)$/i.test(paths[i]) }] as const] : [])));
}
export type Waiting = { id: string; title: string; class_id: string; n: number };
/** The own tasks of these classes that have work waiting for a mark. */
export async function toGrade(supabase: Supa, classIds: string[]): Promise<Waiting[]> {
  if (!classIds.length) return [];
  const { data: t } = await supabase.from("assignments").select("id, title, class_id").in("class_id", classIds).eq("ielts_kind", "dsat").eq("ielts_item", OWN).limit(500);
  if (!t?.length) return [];
  const { data: s } = await supabase.from("submissions").select("assignment_id").in("assignment_id", t.map((x) => x.id)).is("graded_at", null).limit(2000);
  return t.map((x) => ({ id: x.id as string, title: x.title as string, class_id: x.class_id as string, n: (s ?? []).filter((y) => y.assignment_id === x.id).length })).filter((x) => x.n);
}

export type Doc = { id: string; title: string; href: string | null; kind: string };
/** A class's materials, newest first; files get a link that works for one hour. */
export async function classDocs(supabase: Supa, classId: string): Promise<Doc[]> {
  const { data } = await supabase.from("materials").select("id, title, kind, url, storage_path").eq("class_id", classId).order("created_at", { ascending: false }).limit(200);
  const paths = (data ?? []).flatMap((m) => (m.storage_path ? [m.storage_path as string] : []));
  const { data: urls } = paths.length ? await supabase.storage.from("materials").createSignedUrls(paths, 3600) : { data: [] };
  const at = new Map((urls ?? []).map((u, i) => [paths[i], u.signedUrl]));
  return (data ?? []).map((m) => ({ id: m.id as string, title: m.title as string, kind: m.kind as string, href: m.storage_path ? (at.get(m.storage_path as string) ?? null) : (m.url as string | null) }));
}
