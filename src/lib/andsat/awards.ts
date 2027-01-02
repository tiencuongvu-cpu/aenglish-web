/** Badges and the course certificate, worked out from what is already saved: the same numbers always give the same answer. */
import type { Stats } from "@/lib/andsat/engine";
import type { Result } from "@/lib/andsat/data";

const next = (d: string) => new Date(Date.parse(`${d}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10);
/** Longest run of study days, and the run that is still going (today or yesterday). */
export function streaks(days: Record<string, number> | undefined, today: string) {
  const list = Object.keys(days ?? {}).filter((d) => (days ?? {})[d] > 0).sort();
  let best = 0, run = 0, prev = "";
  for (const d of list) { run = prev && next(prev) === d ? run + 1 : 1; best = Math.max(best, run); prev = d; }
  return { best, now: prev && (prev === today || next(prev) === today) ? run : 0 };
}

export type Badge = { id: string; name: string; how: string; have: number; need: number | null; got: number | null };
type Family = [id: string, tiers: number[], name: (n: number) => string, how: (n: number) => string];
const FAMILIES: Family[] = [
  ["streak", [3, 7, 14, 30, 60], (n) => `${n} ngày liền`, (n) => `Học ${n} ngày liên tục`],
  ["n", [100, 500, 1500, 4000], (n) => `${n} câu`, (n) => `Làm ${n} câu`],
  ["mock", [1, 5, 15, 30], (n) => (n === 1 ? "Mock test đầu tiên" : `${n} mock test`), (n) => `Thi trọn ${n} mock test`],
  ["score", [1000, 1200, 1450, 1500, 1600], (n) => `Chạm ${n}`, (n) => `Đạt ${n} trong một mock test`],
  ["fixed", [10, 50, 200], (n) => `Sửa xong ${n} lỗi`, (n) => `Làm đúng lại ${n} câu trong sổ lỗi, mỗi câu ba lần cách ngày`],
  ["skill", [3, 10, 20, 30], (n) => `Vững ${n} kỹ năng`, (n) => `Đúng từ 85% ở ${n} kỹ năng, mỗi kỹ năng ít nhất 15 câu`],
];
export function badges(st: Partial<Stats>, results: Pick<Result, "total">[], today: string): Badge[] {
  const full = results.filter((r) => r.total);
  const have: Record<string, number> = {
    streak: streaks(st.days, today).best, n: st.n ?? 0, mock: full.length, score: Math.max(0, ...full.map((r) => r.total!)),
    fixed: st.fixed ?? 0, skill: Object.values(st.sk ?? {}).filter((v) => (v[1] ?? 0) >= 85 && v[2] >= 15).length,
  };
  return FAMILIES.map(([id, tiers, name, how]) => {
    const got = tiers.filter((t) => have[id] >= t).at(-1) ?? null, need = tiers.find((t) => have[id] < t) ?? null;
    return { id, got, need, have: have[id], name: name(got ?? need!), how: need ? how(need) : "Đã đạt mức cao nhất" };
  });
}

/** What a class must show before its certificate is issued. */
export const CERT = { tasks: 8, handed: 80, came: 80, mocks: 2 };
export type CertFacts = { set: number; handed: number; lessons: number; came: number; mocks: number };
export function certSteps(f: CertFacts) {
  const pct = (a: number, b: number) => (b ? Math.floor((a / b) * 100) : 0);
  return [
    { ok: f.set >= CERT.tasks && pct(f.handed, f.set) >= CERT.handed, text: `Nộp ít nhất ${CERT.handed}% số bài thầy cô giao, lớp giao từ ${CERT.tasks} bài trở lên`, now: `Đã nộp ${f.handed}/${f.set} bài` },
    { ok: !f.lessons || pct(f.came, f.lessons) >= CERT.came, text: `Đi học ít nhất ${CERT.came}% số buổi đã điểm danh`, now: f.lessons ? `Đã đi ${f.came}/${f.lessons} buổi` : "Lớp chưa điểm danh buổi nào nên chưa tính" },
    { ok: f.mocks >= CERT.mocks, text: `Thi trọn ít nhất ${CERT.mocks} mock test`, now: `Đã thi ${f.mocks} mock test` },
  ];
}
