"use client";

import { useState, useTransition } from "react";

/** A delete button that asks first, then shows what happened. */
export default function CleanupButton({ run, confirmText, label = "Delete" }: { run: () => Promise<{ ok?: string; error?: string }>; confirmText: string; label?: string }) {
  const [msg, setMsg] = useState<{ ok?: string; error?: string } | null>(null);
  const [busy, start] = useTransition();
  if (msg?.ok) return <span className="text-sm font-semibold text-ink-2">✓ {msg.ok}</span>;
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <button type="button" className="btn-danger" disabled={busy} onClick={() => confirm(confirmText) && start(async () => setMsg(await run()))}>
        {busy ? "Deleting…" : label}
      </button>
      {msg?.error && <span className="text-sm font-semibold text-rose-500">{msg.error}</span>}
    </span>
  );
}
