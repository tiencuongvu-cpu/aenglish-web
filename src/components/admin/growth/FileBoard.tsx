"use client";

import { useState } from "react";
import { deleteFile, saveFile } from "@/app/admin/growth-actions";
import type { FileRow, Module } from "@/lib/growth/types";
import { stateLabel, useBusy, useFormAction } from "@/lib/use-action";

type Result = { ok?: string; error?: string } | undefined;
const STATUS = { draft: ["Draft", "bg-butter-300"], review: ["Being checked", "bg-sky-100"], final: ["Final", "bg-lime-300"] } as const;

function FileForm({ module, kinds, file, onDone }: { module: Module; kinds: string[]; file?: FileRow; onDone?: () => void }) {
  const [state, submit, busy, done] = useFormAction<Result>(
    async (p, fd) => {
      const r = await saveFile(p, fd);
      if (!r?.error) onDone?.();
      return r;
    },
    undefined,
    { reset: !file },
  );
  return (
    <form onSubmit={submit} className="grid gap-3 sm:grid-cols-6">
      <input type="hidden" name="module" value={module} />
      {file && <input type="hidden" name="id" value={file.id} />}
      <label className="sm:col-span-3">
        <span className="label">Name</span>
        <input name="title" className="input" required maxLength={200} defaultValue={file?.title} placeholder="e.g. Consent form, Vietnamese" />
      </label>
      <label className="sm:col-span-3">
        <span className="label">Link (Google Drive, Claude Doc or any page)</span>
        <input name="url" type="url" className="input" defaultValue={file?.url ?? ""} placeholder="https://" maxLength={500} />
      </label>
      <label className="sm:col-span-2">
        <span className="label">Kind</span>
        <input name="kind" className="input" list={`kinds-${module}`} defaultValue={file?.kind ?? ""} maxLength={40} />
        <datalist id={`kinds-${module}`}>{kinds.map((k) => <option key={k} value={k} />)}</datalist>
      </label>
      <label className="sm:col-span-2">
        <span className="label">Status</span>
        <select name="status" className="input" defaultValue={file?.status ?? "draft"}>
          <option value="draft">Draft</option>
          <option value="review">Being checked</option>
          <option value="final">Final</option>
        </select>
      </label>
      <label className="sm:col-span-2">
        <span className="label">Notes</span>
        <input name="notes" className="input" defaultValue={file?.notes ?? ""} maxLength={2000} />
      </label>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-6">
        <button className="btn btn-accent" disabled={busy}>{stateLabel(busy, done, file ? "Save changes" : "Add file", "Saving…", file ? "Saved" : "Added")}</button>
        {file && onDone && <button type="button" className="btn-ghost" onClick={onDone}>Cancel</button>}
        {state?.error && <p className="text-sm font-semibold text-rose-500">{state.error}</p>}
      </div>
    </form>
  );
}

function FileItem({ f, kinds }: { f: FileRow; kinds: string[] }) {
  const [editing, setEditing] = useState(false);
  const [busy, run] = useBusy();
  if (editing) return <li className="rounded-2xl border-2 border-ink bg-butter-100 p-4"><FileForm module={f.module} kinds={kinds} file={f} onDone={() => setEditing(false)} /></li>;
  const [label, style] = STATUS[f.status];
  return (
    <li className={`flex flex-wrap items-center gap-3 rounded-2xl border-2 border-ink bg-white p-3 ${busy ? "opacity-60" : ""}`}>
      <span aria-hidden className="text-2xl">📄</span>
      <div className="min-w-0 flex-1">
        {f.url ? (
          <a href={f.url} target="_blank" rel="noopener noreferrer" className="font-bold hover:text-brand-700 hover:underline">{f.title} ↗</a>
        ) : (
          <b>{f.title}</b>
        )}
        <p className="text-sm text-mute">{[f.kind, f.notes].filter(Boolean).join(" · ") || "No notes"}</p>
      </div>
      <span className={`badge ${style}`}>{label}</span>
      <button type="button" className="btn-soft" onClick={() => setEditing(true)}>Edit</button>
      <button type="button" className="btn-soft text-rose-500" disabled={busy} onClick={() => confirm(`Remove "${f.title}" from the list? The file itself stays where it is.`) && run(() => deleteFile(f.id, f.module))}>Remove</button>
    </li>
  );
}

/** Working documents: links with a status, grouped by kind. The files stay in Drive or wherever they live. */
export default function FileBoard({ module, files, kinds }: { module: Module; files: FileRow[]; kinds: string[] }) {
  const groups = [...new Set([...kinds, ...files.map((f) => f.kind ?? "Other")])].filter((k) => files.some((f) => (f.kind ?? "Other") === k));
  return (
    <div className="space-y-6">
      <section className="card">
        <h2 className="h2">Add a file</h2>
        <p className="mt-1 text-sm text-mute">Paste the link to a Google Drive file, a Claude Doc or any page. Only you and Vu see this list.</p>
        <div className="mt-4"><FileForm module={module} kinds={kinds} /></div>
      </section>
      {files.length === 0 ? (
        <p className="rounded-2xl border-2 border-dashed border-line p-6 text-center text-mute">No files yet. Start with the documents the checklist below asks for.</p>
      ) : (
        groups.map((g) => (
          <section key={g}>
            <h3 className="section-title">{g}</h3>
            <ul className="mt-3 space-y-2">{files.filter((f) => (f.kind ?? "Other") === g).map((f) => <FileItem key={f.id} f={f} kinds={kinds} />)}</ul>
          </section>
        ))
      )}
    </div>
  );
}
