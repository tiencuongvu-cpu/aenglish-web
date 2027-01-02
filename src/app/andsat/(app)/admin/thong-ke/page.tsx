import { A, requireAdsat } from "@/lib/andsat/site";
import { daysAgo, resultsOf, vnDate } from "@/lib/andsat/data";
import { SKILLS } from "@/lib/andsat/engine";

export const metadata = { title: "Thống kê học liệu" };
const KIND: Record<string, string> = { full: "Thi thử đầy đủ", rw: "Đề Reading and Writing", math: "Đề Toán", code: "Bài thầy cô giao, mã đề", diag: "Bài chẩn đoán" };

export default async function Stats() {
  const { supabase } = await requireAdsat("admin");
  const since = daysAgo(29), all = (await resultsOf(supabase, null, 5000)).filter((r) => vnDate(r.created_at) >= since);
  const { data: staff } = await supabase.from("profiles").select("id").in("role", ["admin", "teacher"]);
  const own = new Set((staff ?? []).map((x) => x.id as string)), list = all.filter((r) => !own.has(r.user_id));
  const days = Array.from({ length: 30 }, (_, i) => daysAgo(29 - i)), perDay = days.map((d) => list.filter((r) => vnDate(r.created_at) === d).reduce((a, r) => a + r.questions, 0)), top = Math.max(1, ...perDay);
  const kinds = new Map<string, number>(), names = new Map<string, { n: number; who: Set<string>; ok: number; q: number }>(), sk = new Map<string, [number, number]>();
  for (const r of list) {
    kinds.set(KIND[r.kind] ?? "Bài luyện", (kinds.get(KIND[r.kind] ?? "Bài luyện") ?? 0) + 1);
    const x = names.get(r.name || "Bài luyện") ?? { n: 0, who: new Set<string>(), ok: 0, q: 0 };
    x.n++; x.who.add(r.user_id); x.ok += r.correct; x.q += r.questions; names.set(r.name || "Bài luyện", x);
    for (const [s, v] of Object.entries(r.skills ?? {})) { const t = sk.get(s) ?? [0, 0]; t[0] += v[0]; t[1] += v[1]; sk.set(s, t); }
  }
  const hard = [...sk].filter(([s, v]) => SKILLS[s] && v[1] >= 5).map(([s, v]) => ({ s, p: Math.round((v[0] / v[1]) * 100), n: v[1] })).sort((a, b) => a.p - b.p);
  const tiles: [string, string | number][] = [["Người làm bài", new Set(list.map((r) => r.user_id)).size], ["Lượt làm bài", list.length], ["Câu đã làm", list.reduce((a, r) => a + r.questions, 0).toLocaleString("vi-VN")], ["Giờ làm bài", Math.round(list.reduce((a, r) => a + r.seconds, 0) / 360) / 10]];
  return (
    <>
      <div><h1 className="h1">Thống kê học liệu</h1><p className="mt-2 max-w-2xl">30 ngày qua, học sinh dùng gì nhiều nhất và đang sai ở đâu nhiều nhất. Không tính bài của thầy cô.</p></div>
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">{tiles.map(([l, v]) => <div key={l} className="card p-4"><dt className="text-sm text-mute">{l}</dt><dd className="mt-1 font-display text-2xl font-bold">{v}</dd></div>)}</dl>
      {!list.length ? <p className="card">Chưa có học sinh nào nộp bài trong 30 ngày qua. Số liệu hiện ở đây sau bài đầu tiên.</p> : <>
        <section><h2 className="h2 text-2xl">Số câu mỗi ngày</h2><div className="card mt-4"><div className="flex h-36 items-end gap-1" role="img" aria-label={`Nhiều nhất ${top} câu một ngày`}>{perDay.map((n, i) => <span key={days[i]} title={`${days[i].slice(8)}/${days[i].slice(5, 7)}: ${n} câu`} className={`flex-1 rounded-t ${n ? "bg-brand-500" : "bg-paper-2"}`} style={{ height: `${Math.max(3, (n / top) * 100)}%` }} />)}</div><p className="mt-2 flex justify-between text-sm text-mute"><span>{days[0].slice(8)}/{days[0].slice(5, 7)}</span><span>Nhiều nhất {top} câu</span><span>Hôm nay</span></p></div></section>
        <section className="grid gap-8 lg:grid-cols-2">
          <div><h2 className="h2 text-2xl">Kỹ năng sai nhiều nhất</h2>{hard.length ? <ul className="card mt-4 divide-y divide-line">{hard.slice(0, 10).map((x) => <li key={x.s} className="flex items-center justify-between gap-3 py-2.5 text-sm"><a href={A(`bai-${x.s.toLowerCase()}`)} className="font-bold underline">{SKILLS[x.s][2]}</a><span className="whitespace-nowrap">đúng {x.p}% trong {x.n} câu</span></li>)}</ul> : <p className="mt-4">Mỗi kỹ năng hiện ở đây khi đã có đủ câu để tính.</p>}</div>
          <div><h2 className="h2 text-2xl">Bài được làm nhiều nhất</h2><ul className="card mt-4 divide-y divide-line">{[...names].sort((a, b) => b[1].n - a[1].n).slice(0, 10).map(([t, x]) => <li key={t} className="flex items-center justify-between gap-3 py-2.5 text-sm"><b>{t}</b><span className="text-right whitespace-nowrap">{x.n} lượt, {x.who.size} người, đúng {Math.round((x.ok / Math.max(1, x.q)) * 100)}%</span></li>)}</ul></div>
        </section>
        <section><h2 className="h2 text-2xl">Loại bài</h2><p className="mt-3">{[...kinds].sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k}: ${n}`).join(" · ")}</p></section>
      </>}
    </>
  );
}
