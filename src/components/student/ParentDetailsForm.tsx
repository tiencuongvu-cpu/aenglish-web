"use client";

import { useActionState, useState } from "react";
import { saveParentDetails } from "@/app/student/parent-actions";

type Result = { ok?: string; error?: string } | undefined;
type Initial = { birth_date: string | null; parent_name: string | null; parent_email: string | null; parent_phone: string | null };

function ageFrom(birth: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birth)) return null;
  const today = new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10);
  const [y, m, d] = birth.split("-").map(Number);
  const [ty, tm, td] = today.split("-").map(Number);
  return ty - y - (tm < m || (tm === m && td < d) ? 1 : 0);
}

/** Date of birth and parent details; English on top, Vietnamese underneath (Vu's rule for student pages). */
export default function ParentDetailsForm({ initial }: { initial: Initial }) {
  const [state, action, pending] = useActionState<Result, FormData>(saveParentDetails, undefined);
  const [birth, setBirth] = useState(initial.birth_date ?? "");
  const age = ageFrom(birth);
  const needed = age === null || age < 18;
  const today = new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10);
  const req = needed ? <span className="text-tang-600"> *</span> : <span className="font-normal text-mute"> (optional / không bắt buộc)</span>;
  return (
    <form action={action} className="space-y-4" data-parent-form>
      <div>
        <label className="label" htmlFor="pd-birth">
          Your date of birth<span className="text-tang-600"> *</span>
          <span className="block text-xs font-normal text-mute">Ngày sinh của bạn</span>
        </label>
        <input className="input max-w-xs" id="pd-birth" name="birth_date" type="date" required min="1920-01-01" max={today} value={birth} onChange={(e) => setBirth(e.target.value)} />
        {age !== null && (
          <p className="mt-1 text-xs text-mute">
            {age < 18 ? "You are under 18: your parent's details are needed." : "You are 18 or over: parent details are optional."}
            <span className="block">{age < 18 ? "Bạn dưới 18 tuổi: cần thông tin phụ huynh." : "Bạn từ 18 tuổi trở lên: thông tin phụ huynh không bắt buộc."}</span>
          </p>
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="label" htmlFor="pd-name">
            Parent&apos;s full name{req}
            <span className="block text-xs font-normal text-mute">Họ tên phụ huynh</span>
          </label>
          <input className="input" id="pd-name" name="parent_name" required={needed} maxLength={120} autoComplete="off" defaultValue={initial.parent_name ?? ""} />
        </div>
        <div>
          <label className="label" htmlFor="pd-email">
            Parent&apos;s email{req}
            <span className="block text-xs font-normal text-mute">Email phụ huynh</span>
          </label>
          <input className="input" id="pd-email" name="parent_email" type="email" required={needed} maxLength={254} autoComplete="off" defaultValue={initial.parent_email ?? ""} />
        </div>
        <div>
          <label className="label" htmlFor="pd-phone">
            Parent&apos;s mobile{req}
            <span className="block text-xs font-normal text-mute">Số di động phụ huynh</span>
          </label>
          <input className="input" id="pd-phone" name="parent_phone" type="tel" inputMode="tel" required={needed} maxLength={20} placeholder="0912 345 678" autoComplete="off" defaultValue={initial.parent_phone ?? ""} />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button className="btn btn-accent" disabled={pending}>{pending ? "Saving… / Đang lưu…" : "Save / Lưu"}</button>
        {state?.ok && <p className="text-sm font-bold text-brand-600" role="status">{state.ok}</p>}
        {state?.error && <p className="text-sm font-bold text-rose-500" role="alert">{state.error}</p>}
      </div>
    </form>
  );
}
