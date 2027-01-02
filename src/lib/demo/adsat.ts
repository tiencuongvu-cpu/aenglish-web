/** Two months of ADSAT study for the demo class, so every report can be tried (demo mode only; the same every time). */
import { Content, Eng, markResult, type Progress } from "@/lib/andsat/engine";
import { FX_ADSAT } from "./fixtures";

type Row = Record<string, unknown>;
type Q = { id: string; skill: string; sec: string; d: string; type: string; ans: number | number[] };
type Paper = { mods: { qs: string[]; ans: Record<string, unknown>; time: Record<string, number> }[]; mi: number; qi: number };
const eng = Eng as unknown as { start(k: string, key: string): Paper; next(s: Paper): string; result(s: Paper): Row; get(id: string): Q | null };
const DAY = 86_400_000, C = "dc500000-0000-4000-8000-000000000001", TEACHER = "d4000000-0000-4000-8000-000000000001";
// [chance of a right answer, questions a day, share of days studied, goal]
const KIDS: Record<number, [number, number, number, number]> = { 1: [0.74, 24, 0.85, 1450], 2: [0.86, 30, 0.92, 1500], 3: [0.58, 14, 0.5, 1300], 4: [0.79, 20, 0.75, 1450], 5: [0.68, 18, 0.6, 1400], 6: [0.9, 34, 0.9, 1550], 7: [0.63, 9, 0.35, 1300], 8: [0.72, 21, 0.7, 1400] };

export function demoAdsat(): Record<string, Row[]> {
  let seed = 20270102;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const vn = (t: number) => new Date(t + 7 * 3600_000).toISOString().slice(0, 10), now = Date.now();
  const kids = FX_ADSAT.filter((p) => p.role === "student" && p.status === "active" && p.username !== "my.adsat"), skills = Object.keys(Content.SKILLS);
  const bank = skills.map((s) => Eng.pick({ skills: [s], diff: "ALL", n: 30, seed: 11 }).map((id) => eng.get(id)).filter((q): q is Q => !!q));
  const progress: Row[] = [], results: Row[] = [];
  const miss = (q: Q) => (q.type === "spr" ? "7" : (Number(q.ans) + 1 + Math.floor(rnd() * 3)) % 4);
  const hit = (q: Q) => (q.type === "spr" ? String(Array.isArray(q.ans) ? q.ans[0] : q.ans) : q.ans);
  kids.forEach((p, k) => {
    const [base, per, share, goal] = KIDS[k + 1] ?? KIDS[1], bent = skills.map(() => (rnd() - 0.5) * 0.45);
    const d: { att: Record<string, { n: number; c: number; ok: boolean; t: number }>; log: Record<string, [number, number, number, number][]>; err: Record<string, Row>; days: Record<string, number> } = { att: {}, log: {}, err: {}, days: {} };
    const note = (q: Q, ok: boolean, secs: number, t: number, src: string, w: unknown) => {
      const a = (d.att[q.id] ??= { n: 0, c: 0, ok, t }); a.n++; if (ok) a.c++; a.ok = ok; a.t = t;
      const L = (d.log[q.skill] ??= []); L.push(["EMHX".indexOf(q.d), ok ? 1 : 0, secs, t]); if (L.length > 40) L.shift();
      d.days[vn(t)] = (d.days[vn(t)] ?? 0) + 1;
      if (ok) return;
      const age = (now - t) / DAY, done = age > 30 && rnd() < 0.55, c = rnd(), end = t + 30 * DAY;
      d.err[q.id] = { cause: c < 0.18 ? null : c < 0.42 ? 0 : c < 0.58 ? 1 : c < 0.72 ? 2 : c < 0.88 ? 3 : c < 0.95 ? 4 : 5, note: rnd() < 0.15 ? "Khi thấy hai mệnh đề độc lập thì cần dấu chấm hoặc chấm phẩy." : "", box: done ? 3 : rnd() < 0.3 ? 1 : 0, due: vn(t + (rnd() < 0.5 ? 2 : 9) * DAY + (age > 9 ? (age - 6 + rnd() * 9) * DAY : 0)), t, u: done ? Math.min(now, end) : t, back: rnd() < 0.18 ? 1 : 0, w, src, sec: secs, ...(done ? { done: true } : {}) };
    };
    for (let ago = 55; ago >= 0; ago--) {
      const t = now - ago * DAY - 3 * 3600_000, up = (55 - ago) / 55 * 0.1;
      if (ago % 13 === (k * 3) % 13 && ago < 53 && share > 0.4) {
        // A full mock test, marked by the real marker.
        const s = eng.start("full", String(1 + Math.floor((55 - ago) / 13)));
        for (let m = 0; m < 4; m++) {
          const mod = s.mods[m];
          for (const id of mod.qs) { const q = eng.get(id)!, ok = rnd() < base + up + bent[skills.indexOf(q.skill)] * 0.6 - ("HX".includes(q.d) ? 0.12 : 0); const a = ok ? hit(q) : miss(q), sec = Math.round(25 + rnd() * 90); mod.ans[id] = a; mod.time[id] = sec; note(q, ok, sec, t, `Mock test ${1 + Math.floor((55 - ago) / 13)}`, a); }
          if (m < 3) { eng.next(s); s.mi++; }
        }
        const r = markResult({ ...eng.result(s), id: `demo-${k}-${ago}`, date: t });
        if (r) results.push({ id: `da500000-0000-4000-8000-${String(k * 100 + ago).padStart(12, "0")}`, user_id: p.id, client_id: r.clientId, kind: r.kind, key: r.key, name: r.name, rw: r.rw, math: r.math, total: r.total, correct: r.correct, questions: r.questions, seconds: r.seconds, skills: r.skills, detail: r.detail, assignment_id: null, created_at: new Date(t).toISOString() });
      } else if (rnd() < share) {
        for (let i = Math.round(per * (0.5 + rnd())); i > 0; i--) { const s = Math.floor(rnd() * skills.length), q = bank[s][Math.floor(rnd() * bank[s].length)]; if (!q) continue; const ok = rnd() < base + up + bent[s] - ("HX".includes(q.d) ? 0.15 : 0); note(q, ok, Math.round(20 + rnd() * 100), t, rnd() < 0.15 ? "Video: " + Content.SKILLS[q.skill][2] : rnd() < 0.2 ? "Bài tập Reading & Writing" : Content.SKILLS[q.skill][2], ok ? undefined : miss(q)); }
      }
    }
    // Course ticks: some students are ahead, some stopped, one has only old ticks without a date, one has none.
    const wk: Record<string, number | true> = {}, done = [3, 7, 1, 4, 2, 9, 0, 2][k] ?? 2, stop = [0, 1, 12, 2, 9, 0, 0, 3][k] ?? 1;
    if (done) Content.COURSE15.weeks.slice(0, done + 1).forEach((w, i) => { const L = Eng.parts(w), t = (j: number) => (k === 7 ? true as const : now - (stop + (done - i) * 5 + (i < done ? 1 - j / L.length : (3 - j) * 0.3)) * DAY); L.slice(0, i < done ? L.length : 3).forEach((p2, j) => { wk[`a${i}.${p2}`] = t(j); }); if (i < done) wk[`a${i}`] = t(L.length - 1); });
    if (k === 2) ["a", "r", "b", "m", "o", "v", "e", "c"].forEach((p2) => { wk[`n0.${p2}`] = now - 40 * DAY; });
    const data = { ...d, wk, tests: [], voc: {}, off: {}, read: Object.fromEntries([...skills.slice(0, 4 + k * 2), "sach-np-01", "sach-np-02", "sach-math-01"].map((s, i) => [s, vn(now - (i * 3 + k) * DAY)])), vid: Object.fromEntries(skills.slice(0, 2 + ((k * 3) % 9)).map((s, i) => [`${s.toLowerCase()}-1`, { t: 0, at: now, done: vn(now - (i * 4 + k) * DAY) }])), plan: { now: 1200, goal, date: "2027-05-01", min: 60 }, name: p.full_name } as unknown as Progress;
    progress.push({ user_id: p.id, data, stats: Eng.summary(data), updated_at: new Date(now).toISOString() });
  });
  const at = (days: number, h = 12) => new Date(Date.parse(`${vn(now + days * DAY)}T00:00:00Z`) + h * 3600_000).toISOString();
  // Fees of the last three months: almost everyone has paid, two still owe this month's.
  const months = [-2, -1, 0].map((n) => { const d = new Date(now); return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1)).toISOString().slice(0, 7); });
  const bills = months.flatMap((m, j) => kids.map((p, k) => { const paid = j < 2 || k < 5; return { id: `dfa00000-0000-4000-8000-0000000${j}${String(k).padStart(4, "0")}`, student_id: p.id, class_id: C, period: m, amount: 2_400_000, discount: 0, status: paid ? "paid" : "due", paid_on: paid ? `${m}-0${1 + (k % 2)}` : null, due_date: `${m}-05`, reminded_at: null, note: null, created_by: null, created_at: `${m}-01T02:00:00Z` }; }));
  return {
    classes: [{ id: C, teacher_id: TEACHER, name: "W501-1450", description: "Thứ Ba và thứ Bảy, 19:00 tới 20:30.", join_code: "SAT145", course: "S15", created_at: at(-50), level: null }],
    class_members: kids.map((p) => ({ class_id: C, student_id: p.id, joined_at: at(-49) })),
    class_sessions: [-4, 0, 3].map((n, i) => ({ id: `df500000-0000-4000-8000-00000000000${i + 1}`, class_id: C, starts_at: at(n), minutes: 90, topic: ["Boundaries và dấu chấm phẩy", "Hệ phương trình bằng Desmos", "Chữa mock test"][i], place: null })),
    attendance: kids.map((p, k) => ({ session_id: "df500000-0000-4000-8000-000000000001", student_id: p.id, status: k === 2 ? "absent" : k === 4 ? "late" : k === 6 ? "excused" : "present", note: null, marked_by: TEACHER, marked_at: at(-4, 21), joined_at: null, source: "teacher" })),
    assignments: [["set:BOU-TRA-MIX-15-4", "Tuần 3 · Ngữ pháp", -6], ["set:SYS-LF-MIX-15-9", "Tuần 3 · Algebra", -2], ["full:4", "Mock test 4", 3]].map(([item, title, due], i) => ({ id: `de500000-0000-4000-8000-00000000000${i + 1}`, class_id: C, title, instructions: null, ielts_kind: "dsat", ielts_item: item, max_score: item === "full:4" ? 1600 : 10, due_at: at(due as number), created_at: at((due as number) - 6) })),
    submissions: kids.flatMap((p, k) => [1, 2].filter((i) => (k + i) % 4 !== 0).map((i) => ({ id: `db500000-0000-4000-8000-0000000000${k}${i}`, assignment_id: `de500000-0000-4000-8000-00000000000${i}`, student_id: p.id, score: 6 + ((k * 3 + i) % 5) * 0.9, submitted_at: at(-3), graded_at: null, attempt_path: null, content: "" }))),
    andsat_progress: progress, andsat_results: results, fee_records: bills,
    fee_payments: bills.filter((b) => b.paid_on).map((b) => ({ id: b.id.replace("dfa", "dfb"), fee_id: b.id, amount: b.amount, paid_on: b.paid_on!, method: "bank", note: null, created_by: null, created_at: `${b.paid_on}T03:00:00Z` })),
  };
}
