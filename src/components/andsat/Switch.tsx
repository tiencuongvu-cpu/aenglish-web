"use client";

import { useState } from "react";
import type { VState } from "@/app/andsat/actions";
import { useBusy } from "@/lib/use-action";

/** An on/off switch that saves at once. */
export default function Switch({ initial, action, words }: { initial: boolean; action: (on: boolean) => Promise<VState>; words: [on: string, off: string] }) {
  const [on, setOn] = useState(initial);
  const [err, setErr] = useState("");
  const [busy, run] = useBusy();
  return (
    <button type="button" role="switch" aria-checked={on} disabled={busy} className="flex min-h-11 items-center gap-3 font-bold"
      onClick={() => run(async () => { const r = await action(!on); setErr(r?.error ?? ""); if (!r?.error) setOn(!on); return r; })}>
      <span className={`relative h-8 w-14 shrink-0 rounded-full border-2 border-ink transition ${on ? "bg-lime-300" : "bg-paper-2"}`}><span className={`absolute top-0.5 h-6 w-6 rounded-full border-2 border-ink bg-white transition-all ${on ? "left-6" : "left-0.5"}`} /></span>
      {on ? words[0] : words[1]}
      {err && <span role="alert" className="text-sm text-rose-500">{err}</span>}
    </button>
  );
}
