"use client";

import type { ReactNode } from "react";
import type { VState } from "@/app/andsat/actions";
import { useFormAction } from "@/lib/use-action";

/** A Vietnamese form for a server action: says what happened next to the button. */
export default function VForm({ action, children, label, busyLabel = "Đang lưu…", className = "space-y-4", button = "btn", reset = true }: { action: (prev: VState, f: FormData) => Promise<VState>; children: ReactNode; label: string; busyLabel?: string; className?: string; button?: string; reset?: boolean }) {
  const [state, submit, busy] = useFormAction<VState>(action, undefined, { reset });
  return (
    <form onSubmit={submit} className={className}>
      {children}
      <div>
        <button className={button} disabled={busy}>{busy ? busyLabel : label}</button>
        <p role="status" className="text-sm font-semibold">
          {state?.ok && <span className="mt-2 block text-lime-700">{state.ok}</span>}
          {state?.error && <span className="mt-2 block text-rose-500">{state.error}</span>}
        </p>
      </div>
    </form>
  );
}
