"use client";

import { useState } from "react";
import type { VState } from "@/app/andsat/actions";
import { useBusy } from "@/lib/use-action";

/** One button for one action ("tell" shows its answer). With "ask" it checks first, because the step cannot be undone. */
export default function Act({ action, label, ask, yes = "Đồng ý", tell = false, className = "btn-soft" }: { action: () => Promise<VState>; label: string; ask?: string; yes?: string; tell?: boolean; className?: string }) {
  const [open, setOpen] = useState(false);
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");
  const [busy, run] = useBusy();
  const go = () => run(async () => { const r = await action(); setErr(r?.error ?? ""); setOk(tell ? (r?.ok ?? "") : ""); if (!r?.error) setOpen(false); return r; });
  return (
    <span className="inline-flex flex-wrap items-center gap-2 text-sm">
      {open ? <><span>{ask}</span><button type="button" disabled={busy} onClick={go} className="btn-soft text-rose-500">{busy ? "Đang làm…" : yes}</button><button type="button" onClick={() => setOpen(false)} className="font-bold underline">Thôi</button></>
        : <button type="button" disabled={busy} onClick={ask ? () => setOpen(true) : go} className={className}>{busy ? "Đang làm…" : label}</button>}
      {ok && <span role="status" className="font-semibold text-lime-700">{ok}</span>}
      {err && <span role="alert" className="font-semibold text-rose-500">{err}</span>}
    </span>
  );
}
