"use client";

import { useState } from "react";
import type { VState } from "@/app/andsat/actions";
import { useBusy } from "@/lib/use-action";

export const ATT: Record<string, [string, string]> = { present: ["Có mặt", "bg-lime-100"], late: ["Muộn", "bg-butter-300"], absent: ["Vắng", "bg-rose-100"], excused: ["Có phép", "bg-sky-100"] };
type Mark = { status: string; note: string | null };

/** The register of one lesson: everyone starts as present, so only the exceptions need a tap. */
export default function Register({ students, marks, action }: { students: { id: string; full_name: string }[]; marks: Record<string, Mark>; action: (m: { student_id: string; status: string; note?: string }[]) => Promise<VState> }) {
  const [st, setSt] = useState<Record<string, Mark>>(() => Object.fromEntries(students.map((s) => [s.id, marks[s.id] ?? { status: "present", note: "" }])));
  const [msg, setMsg] = useState<VState>();
  const [busy, run] = useBusy();
  return (
    <div>
      <ul className="divide-y divide-line">
        {students.map((s) => (
          <li key={s.id} className="flex flex-wrap items-center gap-2 py-2.5">
            <b className="min-w-36 flex-1">{s.full_name}</b>
            <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={`Điểm danh ${s.full_name}`}>
              {Object.entries(ATT).map(([v, [l, bg]]) => <button key={v} type="button" role="radio" aria-checked={st[s.id].status === v} onClick={() => setSt({ ...st, [s.id]: { ...st[s.id], status: v } })} className={`min-h-10 rounded-full border-2 px-3 text-sm font-bold ${st[s.id].status === v ? `border-ink ${bg}` : "border-line text-mute"}`}>{l}</button>)}
            </div>
            <input className="input w-full py-1.5 text-sm sm:max-w-52" placeholder="Ghi chú" aria-label={`Ghi chú cho ${s.full_name}`} value={st[s.id].note ?? ""} onChange={(e) => setSt({ ...st, [s.id]: { ...st[s.id], note: e.target.value } })} />
          </li>
        ))}
      </ul>
      <button type="button" className="btn mt-3" disabled={busy} onClick={() => run(async () => { const r = await action(students.map((s) => ({ student_id: s.id, status: st[s.id].status, note: st[s.id].note ?? "" }))); setMsg(r); return r; })}>{busy ? "Đang lưu…" : "Lưu điểm danh"}</button>
      <span role="status" className={`ml-3 text-sm font-semibold ${msg?.error ? "text-rose-500" : "text-lime-700"}`}>{msg?.error ?? msg?.ok}</span>
    </div>
  );
}
