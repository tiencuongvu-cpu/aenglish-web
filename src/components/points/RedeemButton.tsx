"use client";

import { useState } from "react";
import { useBusy } from "@/lib/use-action";
import { spendPointsOnBill } from "@/app/points/actions";

/** "Use my points" on one unpaid bill. Asks first, because points spent on a bill can't be moved to another. */
export default function RedeemButton({ feeId, percent, points }: { feeId: string; percent: number; points: number }) {
  const [msg, setMsg] = useState<{ ok?: string; error?: string } | null>(null);
  const [busy, start] = useBusy();
  if (msg?.ok) return <p className="text-sm font-semibold text-lime-700" role="status">✓ {msg.ok}</p>;
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <button
        type="button"
        className="btn-lime text-sm"
        disabled={busy}
        onClick={() => {
          if (!confirm(`Use ${points} points for ${percent}% off this bill? Points used on a bill can't be moved to another bill.`)) return;
          start(async () => {
            const r = await spendPointsOnBill(feeId);
            setMsg(r);
            return r;
          });
        }}
      >
        {busy ? "Using points…" : `Use ${points} points: ${percent}% off`}
      </button>
      {msg?.error && <span className="text-sm font-semibold text-rose-500" role="alert">{msg.error}</span>}
    </span>
  );
}
