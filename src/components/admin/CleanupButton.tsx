"use client";

import { useState } from "react";
import { stateLabel, useBusy } from "@/lib/use-action";

/** A delete button that asks first, then shows what happened. */
export default function CleanupButton({ run, confirmText, label = "Delete" }: { run: () => Promise<{ ok?: string; error?: string }>; confirmText: string; label?: string }) {
  const [msg, setMsg] = useState<{ ok?: string; error?: string } | null>(null);
  const [busy, start, busyDone] = useBusy();
  if (msg?.ok) return <span className="text-sm font-semibold text-ink-2">✓ {msg.ok}</span>;
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <button type="button" className="btn-danger" disabled={busy} onClick={() => confirm(confirmText) && start(async () => { const r = await run(); setMsg(r); return r; })}>
        {stateLabel(busy, busyDone, label, "Deleting…", "Deleted")}
      </button>
      {msg?.error && <span className="text-sm font-semibold text-rose-500">{msg.error}</span>}
    </span>
  );
}
