"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { recordFileMaterial } from "@/app/teacher/actions";

export default function MaterialUpload({ classId }: { classId: string }) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const file = fd.get("file") as File | null;
    const title = String(fd.get("title") || "").trim() || file?.name || "Tài liệu";
    if (!file || file.size === 0) return setMsg("Chọn một file trước.");
    if (file.size > 50 * 1024 * 1024) return setMsg("File lớn hơn 50 MB. Hãy nén lại hoặc đưa video lên YouTube.");
    setBusy(true);
    setMsg(null);
    const safe = file.name.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\w.-]+/g, "_");
    const path = `${classId}/${Date.now()}-${safe}`;
    const supabase = createClient();
    const { error } = await supabase.storage.from("materials").upload(path, file);
    if (error) {
      setBusy(false);
      return setMsg(`Tải lên thất bại: ${error.message}`);
    }
    await recordFileMaterial(classId, title, path);
    form.reset();
    setBusy(false);
    setMsg("Đã tải lên.");
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3 sm:grid-cols-3 sm:items-end">
      <div>
        <label className="label">Tên tài liệu</label>
        <input className="input" name="title" placeholder="VD: Unit 1 – Worksheet" />
      </div>
      <div>
        <label className="label">File (PDF, ảnh, audio...)</label>
        <input className="input" type="file" name="file" />
      </div>
      <button className="btn" disabled={busy}>{busy ? "Đang tải..." : "Tải lên"}</button>
      {msg && <p className="text-sm text-slate-600 sm:col-span-3">{msg}</p>}
    </form>
  );
}
