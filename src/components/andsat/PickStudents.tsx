"use client";

import { useState } from "react";
import type { VState } from "@/app/andsat/actions";
import VForm from "./VForm";

const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase();

/** Put students who already have an account into the class: search, tick, add. */
export default function PickStudents({ list, action }: { list: { id: string; name: string; note: string }[]; action: (prev: VState, f: FormData) => Promise<VState> }) {
  const [q, setQ] = useState("");
  const [on, setOn] = useState<string[]>([]);
  const key = fold(q.trim());
  // Ticked students stay in view (and in the form) whatever is typed next.
  const shown = [...list.filter((s) => on.includes(s.id)), ...list.filter((s) => !on.includes(s.id) && (!key || fold(`${s.name} ${s.note}`).includes(key))).slice(0, 12)];
  return (
    <VForm action={async (p, f) => { const r = await action(p, f); if (r?.ok) setOn([]); return r; }} label={on.length ? `Thêm ${on.length} em vào lớp` : "Thêm vào lớp"} busyLabel="Đang thêm…" className="mt-4 space-y-4" reset={false}>
      <label className="block"><span className="label">Tìm theo tên hoặc tên đăng nhập</span><input type="search" className="input" value={q} onChange={(e) => setQ(e.target.value)} /></label>
      {shown.length ? <ul className="grid gap-x-6 sm:grid-cols-2">{shown.map((s) => <li key={s.id}><label className="flex min-h-11 cursor-pointer items-center gap-3"><input type="checkbox" name="student_id" value={s.id} checked={on.includes(s.id)} onChange={(e) => setOn(e.target.checked ? [...on, s.id] : on.filter((x) => x !== s.id))} className="h-5 w-5 shrink-0" /><span><b>{s.name}</b> <span className="text-sm text-mute">{s.note}</span></span></label></li>)}</ul> : <p>Không tìm thấy em nào.</p>}
    </VForm>
  );
}
