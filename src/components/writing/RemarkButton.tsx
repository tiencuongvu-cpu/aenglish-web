"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

/** Ask the AI examiner to mark an attempt that only has a quick estimate. */
export default function RemarkButton({ attemptId, api = "/api/writing" }: { attemptId: string; api?: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  async function go() {
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch(api, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "remark", attemptId }) });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Please try again later.");
      router.refresh();
    } catch (e) {
      setMsg((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" className="btn btn-blue" onClick={go} disabled={busy}>{busy ? "Marking… (up to a minute)" : "Mark again with AI"}</button>
      {msg && <span className="text-sm font-semibold text-rose-500" role="alert">{msg}</span>}
    </div>
  );
}
