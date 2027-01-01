import type { Badge } from "@/lib/andsat/awards";

export default function Badges({ list }: { list: Badge[] }) {
  return (
    <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((b) => (
        <li key={b.id} className={`card ${b.got ? "bg-butter-100" : ""}`}>
          <p className="font-display text-xl font-bold">{b.name}</p>
          <p className="text-sm text-mute">{b.got ? "Đã đạt" : "Chưa đạt"}</p>
          {b.need ? <><p className="mt-3 text-sm">Mức tiếp theo: {b.how}</p><span className="mt-2 block h-2.5 rounded-full bg-paper-2"><span className="block h-full rounded-full bg-brand-500" style={{ width: `${Math.min(100, Math.round((b.have / b.need) * 100))}%` }} /></span><p className="mt-1 text-sm text-mute">{b.have}/{b.need}</p></> : <p className="mt-3 text-sm">{b.how}</p>}
        </li>
      ))}
    </ul>
  );
}
