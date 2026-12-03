"use client";

import { useActionState } from "react";
import { joinClass } from "@/app/student/actions";

export default function JoinClassForm({ compact = false }: { compact?: boolean }) {
  const [state, action, pending] = useActionState(joinClass, undefined);
  return (
    <form action={action} className="space-y-2">
      {!compact && <label className="label" htmlFor="code">Mã vào lớp (giáo viên gửi cho bạn)</label>}
      <div className="flex gap-2">
        <input
          className="input font-mono uppercase tracking-[0.2em]"
          id="code"
          name="code"
          maxLength={6}
          placeholder="ABC123"
          required
        />
        <button className="btn whitespace-nowrap" disabled={pending}>{pending ? "..." : "Vào lớp"}</button>
      </div>
      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
      {state?.ok && <p className="text-sm text-green-700">{state.ok}</p>}
    </form>
  );
}
