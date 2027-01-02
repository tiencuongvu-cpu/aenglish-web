import Link from "next/link";
import AdsatHeader from "@/components/andsat/AdsatHeader";
import { questionLine } from "@/components/andsat/bits";
import { SKILLS, skillName } from "@/lib/andsat/engine";
import { itemStats, MIN, SURE, type Item } from "@/lib/andsat/items";
import { requireAdsat } from "@/lib/andsat/site";

export const metadata = { title: "Số liệu từng câu" };
const LEVEL: Record<string, string> = { E: "Dễ", M: "Vừa", H: "Khó", X: "Cực khó" };
const SORTS: [string, string, (a: Item, b: Item) => number][] = [["sai", "Sai nhiều nhất", (a, b) => a.pct - b.pct], ["lau", "Làm lâu nhất", (a, b) => b.sec - a.sec], ["bay", "Dính bẫy nhiều nhất", (a, b) => b.wrongPct - a.wrongPct], ["lech", "Lệch mức khó", (a, b) => b.n - a.n]];

export default async function Items({ searchParams }: { searchParams: Promise<{ xep?: string; ky?: string }> }) {
  const { profile } = await requireAdsat("teacher");
  const p = await searchParams, sort = SORTS.find((s) => s[0] === p.xep) ?? SORTS[0], sk = p.ky && SKILLS[p.ky] ? p.ky : "";
  const { items, students, results } = await itemStats();
  const list = items.filter((x) => (!sk || x.skill === sk) && (sort[0] !== "lech" || x.flag)).sort(sort[2]), skills = [...new Set(items.map((x) => x.skill))];
  const href = (o: { xep?: string; ky?: string }) => `/andsat/teacher/so-lieu?xep=${o.xep ?? sort[0]}${(o.ky ?? sk) ? `&ky=${o.ky ?? sk}` : ""}`;
  return (
    <>
      <AdsatHeader name={profile.full_name} role={profile.role} />
      <main className="container-x space-y-6 py-8 sm:py-10">
        <div><h1 className="h1">Câu nào khó thật</h1><p className="mt-2 max-w-2xl">Số liệu gộp từ {results} bài của {students} học sinh ADSAT, chỉ tính lần làm đầu tiên của mỗi em. Một câu hiện ra khi có ít nhất {MIN} em đã làm, không ghi tên em nào.</p></div>
        {!items.length ? <p className="card max-w-2xl">Chưa câu nào đủ {MIN} em làm. Khi lớp làm bài nhiều hơn, trang này cho biết câu nào cả lớp hay sai, sai vì bẫy nào và nhãn mức khó của câu nào chưa đúng.</p> : <>
          <nav aria-label="Xếp theo" className="flex flex-wrap gap-2">{SORTS.map(([k, l]) => <Link key={k} href={href({ xep: k })} className={k === sort[0] ? "btn" : "btn-ghost"} aria-current={k === sort[0] ? "true" : undefined}>{l}</Link>)}</nav>
          <form className="flex flex-wrap items-end gap-3"><input type="hidden" name="xep" value={sort[0]} /><label><span className="label">Kỹ năng</span><select name="ky" defaultValue={sk} className="input">{[<option key="" value="">Mọi kỹ năng</option>, ...skills.map((s) => <option key={s} value={s}>{skillName(s)}</option>)]}</select></label><button className="btn-soft">Lọc</button></form>
          {sort[0] === "lech" && <p className="max-w-2xl text-sm">Chỉ xét câu có từ {SURE} em làm. Mốc so sánh là quy ước của ADSAT, không phải của College Board: câu Dễ mà dưới 60% em đúng, hay câu Cực khó mà trên 62% em đúng, là nên xem lại nhãn.</p>}
          {list.length ? <ul className="card divide-y divide-line">{list.slice(0, 60).map((x) => (
            <li key={x.id} className="grid gap-x-6 gap-y-2 py-3 md:grid-cols-[minmax(0,1fr)_300px] md:items-center">
              <div><p className="text-sm"><b>{skillName(x.skill)}</b> <span className="text-mute">{LEVEL[x.d]}, {x.n} em đã làm</span>{x.flag && <span className="badge ml-2 bg-butter-300">{x.flag === "easy" ? "Dễ hơn nhãn" : "Khó hơn nhãn"}</span>}</p><p lang="en" className="mt-1 text-sm leading-6">{questionLine(x.id)}</p><a href={`/andsat/index.html#cau-${x.id}`} target="_blank" rel="noopener" className="text-sm font-bold text-brand-700 underline">Mở câu và lời chữa</a> <a href={`/andsat/index.html#chieu-${x.id}`} target="_blank" rel="noopener" className="ml-3 text-sm font-bold text-brand-700 underline">Chiếu lên lớp</a></div>
              <div className="text-sm"><p className="flex justify-between"><span>Đúng lần đầu</span><b>{x.pct}%</b></p><div className="mt-1 h-2 overflow-hidden rounded-full bg-paper-2"><div className="h-full bg-brand-600" style={{ width: `${x.pct}%` }} /></div><p className="mt-2 text-mute">{x.sec ? `Thường mất ${x.sec} giây` : ""}{x.wrong ? `${x.sec ? ". " : ""}${x.wrongPct}% chọn nhầm ${x.wrong}` : ""}</p></div>
            </li>))}</ul> : <p className="card">Không có câu nào trong nhóm này.</p>}
        </>}
      </main>
    </>
  );
}
