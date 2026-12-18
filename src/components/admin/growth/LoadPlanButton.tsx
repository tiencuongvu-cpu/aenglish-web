"use client";

import { useState } from "react";
import { stateLabel, useBusy } from "@/lib/use-action";

/** "Load the plan": puts the plan's tasks in (rows already there stay as they are). */
export default function LoadPlanButton({ action, label = "Load the 2027–2028 plan", note }: { action: () => Promise<{ ok?: string; error?: string } | undefined>; label?: string; note?: string }) {
  const [busy, run, done] = useBusy();
  const [msg, setMsg] = useState<{ ok?: string; error?: string } | undefined>();
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" className="btn btn-accent btn-lg" disabled={busy} onClick={() => run(async () => { const r = await action(); setMsg(r); return r; })}>
        {stateLabel(busy, done, label, "Loading…", "Loaded")}
      </button>
      {note && !msg && <span className="text-sm text-mute">{note}</span>}
      {msg?.error && <span className="text-sm font-semibold text-rose-500">{msg.error}</span>}
      {msg?.ok && <span className="text-sm font-semibold text-lime-700">{msg.ok}</span>}
    </div>
  );
}
