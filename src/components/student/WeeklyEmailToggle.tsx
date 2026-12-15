"use client";

import { useState } from "react";
import { setWeeklyEmail } from "@/app/student/email-actions";
import { useBusy } from "@/lib/use-action";

/** The on/off switch for the weekly story email (saved straight away). */
export default function WeeklyEmailToggle({ initial }: { initial: boolean }) {
  const [on, setOn] = useState(initial);
  const [msg, setMsg] = useState<{ ok?: string; error?: string } | null>(null);
  const [pending, start, done] = useBusy();
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label="Weekly story email"
        disabled={pending}
        onClick={() => {
          const next = !on;
          setMsg(null);
          start(async () => {
            const r = await setWeeklyEmail(next);
            if (r.ok) setOn(next);
            setMsg(r);
          });
        }}
        className={`relative h-8 w-14 shrink-0 rounded-full border-2 border-ink transition ${on ? "bg-lime-300" : "bg-paper-2"}`}
      >
        <span className={`absolute top-0.5 h-6 w-6 rounded-full border-2 border-ink bg-white transition-all ${on ? "left-6" : "left-0.5"}`} />
      </button>
      <span className="text-sm font-bold">{pending ? "Saving…" : done ? (on ? "✓ On" : "✓ Off") : on ? "On" : "Off"}</span>
      {msg?.ok && <span className="text-sm text-lime-700">{msg.ok}</span>}
      {msg?.error && <span className="text-sm font-semibold text-rose-500">{msg.error}</span>}
    </div>
  );
}
