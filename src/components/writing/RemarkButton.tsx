"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { sendForMarking } from "@/lib/marking-client";

/** Ask the AI examiner to mark an attempt that only has a quick estimate. */
export default function RemarkButton({ attemptId, api = "/api/writing" }: { attemptId: string; api?: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const running = useRef(false);
  async function go() {
    if (running.current) return;
    running.current = true;
    setBusy(true);
    setMsg(null);
    try {
      await sendForMarking(api, { action: "remark", attemptId });
      router.refresh();
    } catch (e) {
      setMsg((e as Error).message);
    } finally {
      running.current = false;
      setBusy(false);
    }
  }
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" className="btn btn-blue" onClick={go} disabled={busy}>{busy ? "Marking… (1–2 minutes)" : "Mark again with AI"}</button>
      {msg && <span className="text-sm font-semibold text-rose-500" role="alert">{msg}</span>}
    </div>
  );
}
