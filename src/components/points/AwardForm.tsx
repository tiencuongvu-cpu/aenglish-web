"use client";

import { useRef, useState } from "react";
import { useBusy } from "@/lib/use-action";
import { awardPoints } from "@/app/points/actions";
import { MAX_AWARD } from "@/lib/points";

const QUICK = [10, 20, 50];

/** A teacher gives a student extra points with a short reason the student can read. */
export default function AwardForm({ studentId }: { studentId: string }) {
  const form = useRef<HTMLFormElement>(null);
  const [msg, setMsg] = useState<{ ok?: string; error?: string } | null>(null);
  const [busy, start] = useBusy();
  return (
    <form
      ref={form}
      className="flex flex-wrap items-end gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        start(async () => {
          const r = await awardPoints(studentId, fd);
          setMsg(r);
          if (r.ok) form.current?.reset();
          return r;
        });
      }}
    >
      <label className="label">
        Points
        <input name="points" type="number" min={1} max={MAX_AWARD} defaultValue={20} list="award-quick" className="input w-24" required />
        <datalist id="award-quick">{QUICK.map((q) => <option key={q} value={q} />)}</datalist>
      </label>
      <label className="label min-w-56 flex-1">
        Reason (the student sees it)
        <input name="reason" maxLength={200} className="input" placeholder="e.g. Best Task 2 essay this week" required />
      </label>
      <button className="btn" disabled={busy}>{busy ? "Giving…" : "Give points"}</button>
      {msg && <p className={`basis-full text-sm font-semibold ${msg.error ? "text-rose-500" : "text-lime-700"}`} role={msg.error ? "alert" : "status"}>{msg.error ?? `✓ ${msg.ok}`}</p>}
    </form>
  );
}
