"use client";

import { useState } from "react";
import { backupNow, testRestore } from "@/app/admin/backup-actions";
import { stateLabel, useBusy } from "@/lib/use-action";

export default function BackupButtons() {
  const [busy, start, done] = useBusy();
  const [busy2, start2, done2] = useBusy();
  const [msg, setMsg] = useState<{ ok?: string; error?: string } | null>(null);
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn" disabled={busy || busy2} onClick={() => start(async () => { const r = await backupNow(); setMsg(r); return r; })}>
          {stateLabel(busy, done, "Make a backup now", "Backing up…", "Backed up")}
        </button>
        <button type="button" className="btn-ghost" disabled={busy || busy2} onClick={() => start2(async () => { const r = await testRestore(); setMsg(r); return r; })}>
          {stateLabel(busy2, done2, "Test that the newest backup restores", "Testing…", "Tested")}
        </button>
      </div>
      {msg?.ok && <p className="text-sm font-semibold text-emerald-700">{msg.ok}</p>}
      {msg?.error && <p className="text-sm font-semibold text-rose-700">{msg.error}</p>}
    </div>
  );
}
