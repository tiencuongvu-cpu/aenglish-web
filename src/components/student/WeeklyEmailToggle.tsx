"use client";

import { useState } from "react";
import { setWeeklyEmail } from "@/app/student/email-actions";
import { useBusy } from "@/lib/use-action";

/** An on/off email switch (saved straight away): the weekly story email by default. */
export default function WeeklyEmailToggle({
  initial,
  action = setWeeklyEmail,
  label = "Weekly story email",
  bilingual = false,
}: {
  initial: boolean;
  /** Any on/off server action (the weekly email by default; also the automatic notices). */
  action?: (on: boolean) => Promise<{ ok?: string; error?: string }>;
  label?: string;
  /** English and Vietnamese (the parent page). */
  bilingual?: boolean;
}) {
  const [on, setOn] = useState(initial);
  const [msg, setMsg] = useState<{ ok?: string; error?: string } | null>(null);
  const [pending, start, done] = useBusy();
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={label}
        disabled={pending}
        onClick={() => {
          const next = !on;
          setMsg(null);
          start(async () => {
            const r = await action(next);
            if (r.ok) setOn(next);
            setMsg(r);
          });
        }}
        className={`relative h-8 w-14 shrink-0 rounded-full border-2 border-ink transition ${on ? "bg-lime-300" : "bg-paper-2"}`}
      >
        <span className={`absolute top-0.5 h-6 w-6 rounded-full border-2 border-ink bg-white transition-all ${on ? "left-6" : "left-0.5"}`} />
      </button>
      <span className="text-sm font-bold">{pending ? `Saving…${bilingual ? " · Đang lưu…" : ""}` : `${done ? "✓ " : ""}${on ? "On" : "Off"}${bilingual ? (on ? " · Đang bật" : " · Đang tắt") : ""}`}</span>
      {msg?.ok && <span className="text-sm text-lime-700">{msg.ok}</span>}
      {msg?.error && <span className="text-sm font-semibold text-rose-500">{msg.error}</span>}
    </div>
  );
}
