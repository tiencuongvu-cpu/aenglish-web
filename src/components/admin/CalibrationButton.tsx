"use client";

import { useState } from "react";
import { runCalibration } from "@/app/admin/calibration-actions";
import { stateLabel, useBusy } from "@/lib/use-action";

export default function CalibrationButton() {
  const [busy, start, busyDone] = useBusy();
  const [msg, setMsg] = useState<{ ok?: string; error?: string } | null>(null);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" className="btn" disabled={busy} onClick={() => start(async () => { const r = await runCalibration(); setMsg(r); return r; })}>
        {stateLabel(busy, busyDone, "Run the check again", "Starting…", "Started")}
      </button>
      {msg?.ok && <p className="text-sm font-semibold text-emerald-700">{msg.ok}</p>}
      {msg?.error && <p className="text-sm font-semibold text-rose-700">{msg.error}</p>}
    </div>
  );
}
