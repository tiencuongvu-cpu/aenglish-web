import { questionLine } from "@/components/andsat/bits";
import { Eng, SKILLS, skillName, type Mistake } from "@/lib/andsat/engine";
import { A, requireAdsat } from "@/lib/andsat/site";

export const metadata = { title: "Ngân hàng câu hỏi" };

export default async function Bank() {
  const { supabase } = await requireAdsat("admin");
  const { data } = await supabase.from("andsat_progress").select("err:data->err").limit(1000);
  const miss = new Map<string, number>();
  for (const r of (data ?? []) as unknown as { err: Record<string, Mistake> | null }[]) for (const q of Object.keys(r.err ?? {})) miss.set(q, (miss.get(q) ?? 0) + 1);
  const top = [...miss].filter(([q]) => Eng.get(q)).sort((a, b) => b[1] - a[1]).slice(0, 20);
  const rw: Record<string, Record<string, number>> = {};
  const RW = Eng.RW.filter((q) => q.sec === "R");
  for (const q of RW) { const o = (rw[q.skill] ??= {}); o[q.d] = (o[q.d] ?? 0) + 1; }
  const L = ["E", "M", "H", "X"];
  return (
    <>
      <div><h1 className="h1">Ngân hàng câu hỏi</h1><p className="mt-2">{RW.length.toLocaleString("vi-VN")} câu Reading and Writing viết sẵn và {Eng.mocks().length} mock test. Câu Toán sinh từ mẫu nên mỗi lần luyện ra số khác nhau.</p></div>
      <section>
        <h2 className="h2 text-2xl">Reading and Writing theo kỹ năng</h2>
        <div className="card mt-4 overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="text-mute"><th className="py-2 pr-4 font-semibold">Kỹ năng</th>{["Dễ", "Vừa", "Khó", "Cực khó", "Tổng"].map((x) => <th key={x} className="px-3 py-2 text-right font-semibold">{x}</th>)}</tr></thead>
          <tbody className="divide-y divide-line">{Object.keys(SKILLS).filter((s) => SKILLS[s][0] === "R").map((s) => <tr key={s}><td className="py-2 pr-4"><a href={A(`bai-${s.toLowerCase()}`)} className="font-semibold underline">{skillName(s)}</a></td>{L.map((d) => <td key={d} className="px-3 py-2 text-right">{rw[s]?.[d] ?? 0}</td>)}<td className="px-3 py-2 text-right font-bold">{L.reduce((a, d) => a + (rw[s]?.[d] ?? 0), 0)}</td></tr>)}</tbody></table></div>
      </section>
      <section>
        <h2 className="h2 text-2xl">Câu học sinh hay sai nhất</h2>
        {top.length ? <ol className="card mt-4 divide-y divide-line">{top.map(([q, n]) => <li key={q} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3 text-sm"><p className="max-w-2xl"><b>{skillName(Eng.get(q)!.skill)}</b> <span lang="en">{questionLine(q)}</span></p><p className="whitespace-nowrap"><b>{n} em sai</b> · <a href={A(`cau-${q}`)} className="font-bold text-brand-700 underline">Xem câu</a></p></li>)}</ol> : <p className="mt-3">Chưa có dữ liệu. Danh sách hiện ra khi học sinh bắt đầu luyện.</p>}
      </section>
    </>
  );
}
