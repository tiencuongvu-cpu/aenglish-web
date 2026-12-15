"use client";

import { useState } from "react";
import { recordFileMaterial } from "@/app/teacher/actions";

export default function MaterialUpload({ classId }: { classId: string }) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const file = fd.get("file") as File | null;
    const title = String(fd.get("title") || "").trim() || file?.name || "Material";
    if (!file || file.size === 0) return setMsg("Please choose a file first.");
    if (file.size > 50 * 1024 * 1024) return setMsg("That file is bigger than 50 MB. Please compress it, or put videos on YouTube and add the link.");
    setBusy(true);
    setMsg(null);
    const safe = file.name.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\w.-]+/g, "_");
    const path = `${classId}/${Date.now()}-${safe}`;
    // Loaded only when needed, so the page itself opens faster (the upload library is about 70 KB).
    const { createClient } = await import("@/lib/supabase/client");
    const supabase = createClient();
    const { error } = await supabase.storage.from("materials").upload(path, file);
    if (error) {
      setBusy(false);
      return setMsg(`Upload failed: ${error.message}`);
    }
    try {
      await recordFileMaterial(classId, title, path);
      form.reset();
      setMsg("✓ Uploaded.");
    } catch (e) {
      setMsg(`Upload failed: ${(e as Error).message}`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3 sm:grid-cols-3 sm:items-end">
      <div>
        <label className="label">Title</label>
        <input className="input" name="title" placeholder="e.g. Unit 1 worksheet" />
      </div>
      <div>
        <label className="label">File (PDF, image, audio…)</label>
        <input className="input" type="file" name="file" />
      </div>
      <button className="btn" disabled={busy}>{busy ? "Uploading…" : "Upload file"}</button>
      {msg && <p className="text-sm font-semibold text-mute sm:col-span-3">{msg}</p>}
    </form>
  );
}
