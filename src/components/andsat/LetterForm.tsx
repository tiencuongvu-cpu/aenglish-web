"use client";

import { useState } from "react";
import { saveLetter } from "@/app/andsat/life-ops";
import type { Bi } from "@/lib/bilingual";
import { useBusy } from "@/lib/use-action";

export type LetterMonth = { period: string; label: string; saved: Bi | null; draft: Bi; sent: string | null };
/** The teacher's monthly letter to parents: Vietnamese and English side by side, a draft from the month's numbers, save or email. */
export default function LetterForm({ studentId, months, email }: { studentId: string; months: LetterMonth[]; email: string | null }) {
  const [at, setAt] = useState(months[0].period);
  const [text, setText] = useState<Record<string, Bi>>(() => Object.fromEntries(months.map((m) => [m.period, m.saved ?? { vi: "", en: "" }])));
  const [msg, setMsg] = useState<{ ok?: string; error?: string }>({});
  const [sure, setSure] = useState(false);
  const [busy, run] = useBusy();
  const m = months.find((x) => x.period === at)!, b = text[at];
  const put = (x: Partial<Bi>) => { setText((t) => ({ ...t, [at]: { ...t[at], ...x } })); setMsg({}); };
  const go = (send: boolean) => run(async () => { const r = await saveLetter(studentId, at, b, send); if (r.vi !== undefined || r.en !== undefined) put({ vi: r.vi ?? b.vi, en: r.en ?? b.en }); setMsg({ ok: r.ok, error: r.error }); setSure(false); return r; });
  return (
    <div className="card mt-4 space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <label><span className="label">Tháng</span><select className="input" value={at} onChange={(e) => { setAt(e.target.value); setMsg({}); setSure(false); }}>{months.map((x) => <option key={x.period} value={x.period}>{x.label}{x.sent ? ", đã gửi" : x.saved ? ", đã lưu" : ""}</option>)}</select></label>
        <button type="button" className="btn-soft" onClick={() => put(m.draft)}>{b.vi || b.en ? "Soạn lại từ số liệu" : "Soạn từ số liệu"}</button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <label><span className="label">Tiếng Việt</span><textarea className="input min-h-72" maxLength={3900} value={b.vi} onChange={(e) => put({ vi: e.target.value })} /></label>
        <label><span className="label">Tiếng Anh</span><textarea lang="en" className="input min-h-72" maxLength={3900} value={b.en} onChange={(e) => put({ en: e.target.value })} /></label>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className="btn" disabled={busy} onClick={() => go(false)}>{busy ? "Đang lưu…" : "Lưu, hiện trên trang phụ huynh"}</button>
        {email && (sure ? <span className="inline-flex flex-wrap items-center gap-2 text-sm">Gửi tới {email}?<button type="button" className="btn-soft" disabled={busy} onClick={() => go(true)}>Gửi</button><button type="button" className="font-bold underline" onClick={() => setSure(false)}>Thôi</button></span> : <button type="button" className="btn-soft" disabled={busy} onClick={() => setSure(true)}>Lưu và gửi email</button>)}
      </div>
      <p role="status" className="text-sm font-semibold">{msg.ok && <span className="text-lime-700">{msg.ok}</span>}{msg.error && <span className="text-rose-500">{msg.error}</span>}</p>
      <p className="text-sm text-mute">{m.sent ? `Đã gửi email ngày ${m.sent}. ` : ""}{email ? "" : "Chưa có email phụ huynh nên chỉ hiện trên trang phụ huynh. "}Để trống một thứ tiếng thì trang tự dịch khi lưu, và chờ bạn đọc lại rồi mới gửi.</p>
    </div>
  );
}
