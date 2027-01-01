"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { addDoc, removeDoc } from "@/app/andsat/actions";
import type { Doc } from "@/lib/andsat/hand-in";

const KIND: Record<string, string> = { file: "Tệp", video: "Video", link: "Đường dẫn" };

/** Materials of a class; with classId, each one can be deleted. */
export default function Docs({ list, classId }: { list: Doc[]; classId?: string }) {
  const [ask, setAsk] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const router = useRouter();
  return (
    <div>
      <ul className="divide-y divide-line">{list.map((d) => (
        <li key={d.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
          <span>{d.href ? <a href={d.href} target="_blank" rel="noopener" className="font-bold text-brand-700 underline">{d.title}</a> : <b>{d.title}</b>}<span className="ml-2 text-sm text-mute">{KIND[d.kind] ?? ""}</span></span>
          {classId && (ask === d.id
            ? <span className="flex gap-2"><button type="button" className="btn-danger" disabled={busy} onClick={async () => { setBusy(true); const r = await removeDoc(classId, d.id); setBusy(false); setErr(r?.error ?? ""); setAsk(""); router.refresh(); }}>{busy ? "Đang xóa…" : "Xóa hẳn"}</button><button type="button" className="btn-soft" onClick={() => setAsk("")}>Giữ lại</button></span>
            : <button type="button" className="btn-soft" onClick={() => setAsk(d.id)}>Xóa</button>)}
        </li>))}</ul>
      {err && <p role="status" className="mt-2 font-semibold text-rose-500">{err}</p>}
    </div>
  );
}

export function AddDocs({ classId }: { classId: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget, fd = new FormData(form), file = fd.get("file") as File | null, url = String(fd.get("url") ?? "").trim();
    const title = String(fd.get("title") ?? "").trim() || (url ? "" : (file?.name ?? ""));
    if (!url && !file?.size) return setMsg({ ok: false, t: "Hãy chọn tệp hoặc dán đường dẫn." });
    if (file && file.size > 50 * 1024 * 1024) return setMsg({ ok: false, t: "Tệp lớn hơn 50 MB. Với video, hãy đưa lên YouTube rồi dán đường dẫn." });
    setBusy(true); setMsg(null);
    try {
      let path: string | undefined;
      if (!url && file) {
        const { createClient } = await import("@/lib/supabase/client");
        path = `${classId}/${Date.now()}-${file.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w.-]+/g, "_")}`;
        const { error } = await createClient().storage.from("materials").upload(path, file);
        if (error) throw error;
      }
      const r = await addDoc(classId, title, url ? { url } : { path });
      setMsg({ ok: !!r?.ok, t: r?.ok ?? r?.error ?? "" });
      if (r?.ok) { form.reset(); router.refresh(); }
    } catch {
      setMsg({ ok: false, t: "Chưa tải lên được. Kiểm tra mạng rồi thử lại." });
    } finally { setBusy(false); }
  }
  return (
    <form onSubmit={send} className="grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
      <label className="sm:col-span-2"><span className="label">Tên tài liệu</span><input name="title" className="input" maxLength={200} /></label>
      <label><span className="label">Tệp (tối đa 50 MB)</span><input name="file" type="file" className="input" /></label>
      <label><span className="label">Hoặc đường dẫn, ví dụ video YouTube</span><input name="url" type="url" className="input" placeholder="https://" /></label>
      <div className="sm:col-span-2"><button className="btn" disabled={busy}>{busy ? "Đang tải lên…" : "Thêm tài liệu"}</button>{msg && <p role="status" className={`mt-3 font-semibold ${msg.ok ? "text-lime-700" : "text-rose-500"}`}>{msg.t}</p>}</div>
    </form>
  );
}
