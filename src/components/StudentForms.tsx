"use client";

import { useActionState } from "react";

type State = { ok?: string; error?: string } | undefined;
type Action = (prev: State, formData: FormData) => Promise<State>;

export function AddStudentForm({ action }: { action: Action }) {
  const [state, formAction, pending] = useActionState(action, undefined);
  return (
    <form action={formAction} className="grid gap-3 sm:grid-cols-4 sm:items-end">
      <div>
        <label className="label">Họ tên</label>
        <input className="input" name="full_name" required />
      </div>
      <div>
        <label className="label">Tên đăng nhập</label>
        <input className="input" name="username" placeholder="vd: lan.nguyen" required />
      </div>
      <div>
        <label className="label">Mật khẩu (≥ 6 ký tự)</label>
        <input className="input" name="password" required minLength={6} />
      </div>
      <button className="btn" disabled={pending}>{pending ? "Đang thêm..." : "Thêm học viên"}</button>
      {state?.ok && <p className="text-sm text-green-700 sm:col-span-4">{state.ok}</p>}
      {state?.error && <p className="text-sm text-red-600 sm:col-span-4">{state.error}</p>}
    </form>
  );
}

export function ImportStudentsForm({ action }: { action: Action }) {
  const [state, formAction, pending] = useActionState(action, undefined);
  return (
    <form action={formAction} className="space-y-2">
      <label className="label">
        Nhập nhiều học viên: mỗi dòng <code>Họ tên,tên đăng nhập,mật khẩu</code> (có thể dán từ Excel đã lưu CSV)
      </label>
      <textarea
        className="input h-28 font-mono"
        name="csv"
        placeholder={"Nguyễn Thị Lan,lan.nguyen,lan12345\nTrần Minh Đức,duc.tran,duc12345"}
      />
      <button className="btn" disabled={pending}>{pending ? "Đang nhập..." : "Nhập danh sách"}</button>
      {state?.ok && <p className="text-sm text-green-700">{state.ok}</p>}
      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
    </form>
  );
}
