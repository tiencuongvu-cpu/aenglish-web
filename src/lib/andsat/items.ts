/**
 * Real numbers for every question, from the work of all ADSAT students: how many got it right at the first try, the middle
 * time and the wrong answer chosen most. Only totals leave this file, never who answered, and only from MIN students on.
 * A Math type whose numbers change counts as one question.
 */
import { Eng } from "@/lib/andsat/engine";
import { createAdminClient } from "@/lib/supabase/server";

export const MIN = 5, SURE = 15;
export type Item = { id: string; skill: string; d: string; n: number; pct: number; sec: number; wrong: string; wrongPct: number; flag: "" | "easy" | "hard" };
type Mod = { qs?: string[]; ans?: Record<string, unknown>; time?: Record<string, number> };
/* our own rule of thumb for what each level should look like at the first try: [too hard below, too easy above], in % right */
const BAND: Record<string, [number, number]> = { E: [60, 101], M: [40, 88], H: [20, 78], X: [-1, 62] };

export async function itemStats(): Promise<{ items: Item[]; students: number; results: number }> {
  const admin = createAdminClient(), rows: { user_id: string; created_at: string; detail: { mods?: Mod[] } | null }[] = [];
  for (let i = 0; i < 6; i++) {
    const { data } = await admin.from("andsat_results").select("user_id, created_at, detail").order("created_at", { ascending: false }).range(i * 500, i * 500 + 499);
    rows.push(...((data ?? []) as typeof rows));
    if ((data?.length ?? 0) < 500) break;
  }
  const people = [...new Set(rows.map((r) => r.user_id))], students = new Set<string>();
  for (let i = 0; i < people.length; i += 200) {
    const { data } = await admin.from("profiles").select("id").eq("role", "student").in("id", people.slice(i, i + 200));
    (data ?? []).forEach((p) => students.add(p.id as string));
  }
  const by = new Map<string, { id: string; n: number; ok: number; t: number[]; w: Map<string, number> }>(), met = new Set<string>();
  let results = 0;
  for (const r of rows.reverse()) { // oldest first: only a student's first answer counts
    if (!students.has(r.user_id)) continue;
    results++;
    for (const m of r.detail?.mods ?? []) for (const id of m.qs ?? []) {
      const key = id.startsWith("m.") ? id.split(".").slice(0, 2).join(".") : id, a = m.ans?.[id];
      if (a === undefined || a === null || a === "" || met.has(r.user_id + key)) continue;
      const q = Eng.get(id);
      if (!q) continue;
      met.add(r.user_id + key);
      const o = by.get(key) ?? { id, n: 0, ok: 0, t: [], w: new Map<string, number>() };
      o.n++;
      if (Eng.right(q, a as never)) o.ok++;
      // letters of a question with new numbers every time do not mean the same thing twice
      else if (!id.startsWith("m.")) { const k = q.type === "spr" ? String(a) : "ABCD"[Number(a)] ?? ""; o.w.set(k, (o.w.get(k) ?? 0) + 1); }
      const s = Number(m.time?.[id]);
      if (s > 2 && s < 900) o.t.push(s);
      by.set(key, o);
    }
  }
  const items = [...by.values()].filter((o) => o.n >= MIN).map((o) => {
    const q = Eng.get(o.id)!, pct = Math.round((o.ok / o.n) * 100), t = o.t.sort((a, b) => a - b), w = [...o.w].sort((a, b) => b[1] - a[1])[0], [lo, hi] = BAND[q.d] ?? [-1, 101];
    return { id: o.id, skill: q.skill, d: q.d, n: o.n, pct, sec: Math.round(t[Math.floor(t.length / 2)] ?? 0), wrong: w?.[0] ?? "", wrongPct: w ? Math.round((w[1] / o.n) * 100) : 0, flag: o.n < SURE ? "" : pct < lo ? "hard" : pct > hi ? "easy" : "" } as Item;
  });
  return { items, students: students.size, results };
}
