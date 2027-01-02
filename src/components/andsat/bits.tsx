/** Small pieces shared by ADSAT's dashboards. */
import { CAUSES, DIFF_VI, Eng, LEVEL_VI, SKILLS, skillName, type Mistake, type Stats } from "@/lib/andsat/engine";
import { dayVi, scoreText, type Result } from "@/lib/andsat/data";
import { A } from "@/lib/andsat/site";

export const LV_TONE = ["bg-paper-2 text-mute", "bg-rose-100", "bg-butter-100", "bg-sky-100", "bg-lime-100"];

export function NeedsUpdate() {
  return <p className="rounded-2xl bg-butter-100 p-4 font-semibold">Phần lưu tiến độ ADSAT đã sẵn sàng nhưng chưa bật: cơ sở dữ liệu cần bản cập nhật 039.</p>;
}

/** Thirty skills in two columns; colour and words both say the level. */
export function SkillMap({ sk }: { sk: Stats["sk"] | undefined }) {
  const col = (sec: "R" | "M", title: string) => (
    <div>
      <h3 className="font-bold">{title}</h3>
      <ul className="mt-2 divide-y divide-line">
        {Object.entries(SKILLS).filter(([, s]) => s[0] === sec).map(([id, s]) => {
          const v = sk?.[id];
          return (
            <li key={id} className="flex items-center justify-between gap-3 py-2 text-sm">
              <a href={A(`bai-${id.toLowerCase()}`)} className="min-w-0 hover:underline">{s[2]}</a>
              <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${LV_TONE[v?.[0] ?? 0]}`}>{v ? `${LEVEL_VI[v[0]]}${v[1] !== null ? ` · ${v[1]}%` : ""}` : "Chưa làm"}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
  return <div className="grid gap-8 md:grid-cols-2">{col("R", "Reading and Writing")}{col("M", "Math")}</div>;
}

export function ResultTable({ list, names }: { list: Result[]; names?: Map<string, string> }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead><tr className="text-mute">{names && <th className="py-2 pr-4 font-semibold">Học sinh</th>}<th className="py-2 pr-4 font-semibold">Bài</th><th className="py-2 pr-4 font-semibold">Kết quả</th><th className="py-2 pr-4 font-semibold">Thời gian</th><th className="py-2 font-semibold">Ngày</th></tr></thead>
        <tbody className="divide-y divide-line">
          {list.map((r) => (
            <tr key={r.id}>
              {names && <td className="py-2 pr-4 font-bold whitespace-nowrap"><a href={`/andsat/teacher/students/${r.user_id}`} className="hover:underline">{names.get(r.user_id) ?? "Học sinh"}</a></td>}
              <td className="min-w-44 py-2 pr-4"><a href={A(`kq-${r.id}`)} className="font-semibold text-brand-700 underline">{r.name || "Bài luyện"}</a></td>
              <td className="py-2 pr-4 whitespace-nowrap"><b>{scoreText(r)}</b>{r.total ? <span className="text-mute"> (R&amp;W {r.rw}, Math {r.math})</span> : null}</td>
              <td className="py-2 pr-4 whitespace-nowrap">{Math.max(1, Math.round(r.seconds / 60))} phút</td>
              <td className="py-2 whitespace-nowrap">{dayVi(r.created_at)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Full-test scores over time: one bar per test, with the number on it. */
export function ScoreBars({ list, goal }: { list: Result[]; goal?: number }) {
  const full = list.filter((r) => r.total).slice(0, 8).reverse();
  if (!full.length) return <p className="text-sm text-mute">Chưa có mock test đầy đủ nào. Điểm hiện ở đây sau bài đầu tiên.</p>;
  return (
    <ol className="space-y-2">
      {full.map((r) => (
        <li key={r.id} className="grid grid-cols-[52px_1fr_48px] items-center gap-3 text-sm">
          <span className="text-mute">{dayVi(r.created_at)}</span>
          <span className="h-3 overflow-hidden rounded-full bg-paper-2"><span className="block h-full rounded-full bg-brand-500" style={{ width: `${((r.total! - 400) / 1200) * 100}%` }} /></span>
          <b>{r.total}</b>
        </li>
      ))}
      {goal ? <li className="text-sm text-mute">Mục tiêu: {goal}</li> : null}
    </ol>
  );
}

const plain = (s: string) => s.replace(/\$([^$]*)\$/g, "$1").replace(/\\(?:t|d)?frac\{([^}]*)\}\{([^}]*)\}/g, "$1/$2").replace(/\\[a-z]+|\\(?=[^a-z])|[{}]|\*\*/g, "").replace(/\s+/g, " ").trim();
export function questionLine(id: string) {
  const q = Eng.get(id) as unknown as { sec: string; q?: string; p?: string; p1?: string; notes?: string[] } | null;
  const t = q ? plain((q.sec === "M" ? q.q : q.p || q.p1 || q.notes?.[0]) ?? "") : "";
  return t.length > 130 ? `${t.slice(0, 130).replace(/\s\S*$/, "")}…` : t;
}

export type MistakeRow = Mistake & { id: string; skill: string; d: string };
export function mistakes(err: Record<string, Mistake> | undefined): MistakeRow[] {
  return Object.entries(err ?? {}).flatMap(([id, e]) => {
    const q = Eng.get(id);
    return q ? [{ ...e, id, skill: q.skill, d: q.d }] : [];
  }).sort((a, b) => (b.u ?? b.t) - (a.u ?? a.t));
}
export function MistakeHead({ m }: { m: MistakeRow }) {
  const q = Eng.get(m.id);
  const letter = q && q.type !== "spr" && m.w !== undefined && m.w !== null ? "ABCD"[Number(m.w)] : m.w;
  return (
    <>
      <p className="flex flex-wrap items-center gap-2 text-sm">
        <b>{skillName(m.skill)}</b>
        <span className="chip">{DIFF_VI[m.d]}</span>
        {m.cause !== null && m.cause !== undefined ? <span className="chip bg-rose-100">{CAUSES[m.cause]}</span> : <span className="chip">Chưa ghi nguyên nhân</span>}
        {(m.back ?? 0) > 0 && <span className="chip bg-butter-100">Sai lại {m.back} lần</span>}
        {m.done && <span className="chip bg-lime-100">Đã sửa xong</span>}
      </p>
      <p lang="en" className="mt-2 text-sm leading-6">{questionLine(m.id)}</p>
      <p className="mt-1 text-sm text-mute">{letter !== undefined && letter !== null && letter !== "" ? `Đã trả lời: ${letter}. ` : ""}{m.src ? `Từ bài: ${m.src}. ` : ""}<a href={A(`cau-${m.id}`)} className="font-bold text-brand-700 underline">Mở câu và lời chữa</a></p>
      {m.note && <p className="mt-2 rounded-xl bg-paper-2 px-3 py-2 text-sm"><b>Quy tắc của học sinh:</b> {m.note}</p>}
    </>
  );
}
