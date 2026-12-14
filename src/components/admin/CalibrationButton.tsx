"use client";

import { useState, useTransition } from "react";
import { runCalibration } from "@/app/admin/calibration-actions";

export default function CalibrationButton() {
  const [busy, start] = useTransition();
  const [msg, setMsg] = useState<{ ok?: string; error?: string } | null>(null);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" className="btn" disabled={busy} onClick={() => start(async () => setMsg(await runCalibration()))}>
        {busy ? "Starting…" : "Run the check again"}
      </button>
      {msg?.ok && <p className="text-sm font-semibold text-emerald-700">{msg.ok}</p>}
      {msg?.error && <p className="text-sm font-semibold text-rose-700">{msg.error}</p>}
    </div>
  );
}
