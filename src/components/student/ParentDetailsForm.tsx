"use client";

import { useEffect, useState } from "react";
import { useFormAction } from "@/lib/use-action";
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

/**
 * Saves, then leaves a note for ParentSavedNote: once the form is complete the page reloads without
 * this form (the one-step box disappears), so the "Saved" message has to be shown by the page.
 */
async function saveAndTell(prev: Result, fd: FormData): Promise<Result> {
  const r = await saveParentDetails(prev, fd);
  if (r?.ok) {
    try {
      sessionStorage.setItem(SAVED_KEY, String(Date.now()));
    } catch {}
    window.dispatchEvent(new Event(SAVED_KEY));
  }
  return r;
}

const SAVED_KEY = "parent-details-saved";

/** "Saved" message that stays after the form has gone (shown for a few seconds after a save). */
export function ParentSavedNote() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const check = () => {
      let at = 0;
      try {
        at = Number(sessionStorage.getItem(SAVED_KEY) ?? 0);
        if (at) sessionStorage.removeItem(SAVED_KEY);
      } catch {}
      if (at && Date.now() - at < 60_000) setShow(true);
    };
    check();
    window.addEventListener(SAVED_KEY, check);
    return () => window.removeEventListener(SAVED_KEY, check);
  }, []);
  if (!show) return null;
  return (
    <p className="rounded-2xl border-2 border-ink bg-lime-100 p-3 text-sm font-bold" role="status" data-parent-saved>
      ✓ Saved. Thank you! Your details are kept and your class pages are open.
      <span className="block font-semibold">Đã lưu. Cảm ơn bạn! Thông tin đã được lưu và trang lớp học đã mở.</span>
    </p>
  );
}

/** Date of birth and parent details; English on top, Vietnamese underneath (Vu's rule for student pages). */
export default function ParentDetailsForm({ initial }: { initial: Initial }) {
  const [state, submit, pending] = useFormAction<Result>(saveAndTell, undefined);
  const [birth, setBirth] = useState(initial.birth_date ?? "");
  const age = ageFrom(birth);
  const needed = age === null || age < 18;
  const today = new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10);
  const req = needed ? <span className="text-tang-600"> *</span> : <span className="font-normal text-mute"> (optional / không bắt buộc)</span>;
  return (
    <form onSubmit={submit} className="space-y-4" data-parent-form>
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
