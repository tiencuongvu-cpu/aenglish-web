/** The numbers on a teacher's or admin's tiles, from the small saved summary of each student. */
import { latestScore, week, type Result, type Saved } from "@/lib/andsat/data";
import { SKILLS } from "@/lib/andsat/engine";

const mean = (v: number[]) => (v.length ? v.reduce((a, b) => a + b, 0) / v.length : null);

export function summary(ids: string[], map: Map<string, Saved>, results: Result[]) {
  const by = new Map<string, Result[]>();
  for (const r of results) by.set(r.user_id, [...(by.get(r.user_id) ?? []), r]);
  const scores = ids.flatMap((i) => latestScore(by.get(i) ?? [])?.total ?? []), m = mean(scores);
  const st = ids.map((i) => map.get(i)?.stats), wk = st.map((s) => week(s).n);
  const skills = Object.keys(SKILLS).flatMap((s) => { const p = mean(st.map((x) => x?.sk?.[s]?.[1]).filter((x): x is number => typeof x === "number")); return p === null ? [] : [[s, Math.round(p)] as const]; }).sort((a, b) => a[1] - b[1]);
  const sum = (k: "err" | "due") => st.reduce((a, s) => a + (s?.[k] ?? 0), 0);
  return { avg: m === null ? null : Math.round(m / 10) * 10, tested: scores.length, week: wk.reduce((a, b) => a + b, 0), active: wk.filter(Boolean).length, weak: skills[0]?.[0] ?? "", weakPct: skills[0]?.[1] ?? null, err: sum("err"), due: sum("due") };
}
