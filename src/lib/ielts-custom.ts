/**
 * IELTS questions the admin added (table ielts_items, migration 009), merged into the built-in bank.
 *
 * Call `await loadCustomIelts()` at the start of any page, route or action that looks up Writing
 * questions or Speaking sets. After that, the usual sync helpers (getPrompt, TASK1, getSet, PART2,
 * questionsFor…) include the admin's PUBLISHED items too. The list is cached (tag IELTS_TAG) and
 * only re-applied when something changed. Drafts are never merged: the admin previews them with
 * draftItem().
 */
import { cached } from "@/lib/content/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { registerCustomSets } from "@/lib/speaking";
import type { SpeakSet } from "@/lib/speaking/types";
import { registerCustomPrompts } from "@/lib/writing";
import type { WritingPrompt } from "@/lib/writing/types";

export const IELTS_TAG = "ielts-items";

type Row = { id: string; kind: "writing" | "speaking"; data: unknown; updated_at: string };

const getRows = cached(
  async (): Promise<Row[]> => {
    const { data, error } = await createPublicClient().from("ielts_items").select("id, kind, data, updated_at").eq("published", true).order("published_at", { ascending: true });
    if (error) throw new Error(error.message);
    return (data as Row[]) ?? [];
  },
  "ielts-items-v1",
  [IELTS_TAG],
  600,
);

let applied = "";

/** Merge the published admin questions into the bank (cheap when nothing changed). Never throws. */
export async function loadCustomIelts() {
  let rows: Row[];
  try {
    rows = await getRows();
  } catch {
    return; // table not created yet (migration 009 not run) or database unreachable: built-in bank only
  }
  const stamp = rows.map((r) => `${r.id}@${r.updated_at}`).join("|");
  if (stamp === applied) return;
  applied = stamp;
  registerCustomPrompts(rows.filter((r) => r.kind === "writing").map((r) => r.data as WritingPrompt));
  registerCustomSets(rows.filter((r) => r.kind === "speaking").map((r) => r.data as SpeakSet));
}

/** A draft (or published) item, read as the signed-in admin, for the preview pages. */
export async function draftItem(supabase: { from: (t: string) => unknown }, id: string): Promise<{ data: unknown; published: boolean } | null> {
  if (!/^(t1|t2|p1|p2)-x-/.test(id)) return null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data } = await (supabase as any).from("ielts_items").select("data, published").eq("id", id).maybeSingle();
  return (data as { data: unknown; published: boolean } | null) ?? null;
}

/** Any saved item, published or not (service role), for students' old feedback pages. Server only. */
export async function storedItem(id: string): Promise<unknown | null> {
  if (!/^(t1|t2|p1|p2)-x-/.test(id)) return null;
  const { createAdminClient } = await import("@/lib/supabase/server");
  const { data } = await createAdminClient().from("ielts_items").select("data").eq("id", id).maybeSingle();
  return (data as { data: unknown } | null)?.data ?? null;
}
