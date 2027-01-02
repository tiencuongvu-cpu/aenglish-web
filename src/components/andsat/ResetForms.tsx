"use client";

import { useActionState, useEffect } from "react";
import { requestPasswordReset, setNewPassword } from "@/app/auth/reset-actions";

const Err = ({ t }: { t: string }) => <p role="alert" className="rounded-xl bg-rose-100 px-3 py-2 text-sm font-semibold text-rose-500">{t}</p>;

export function AskReset() {
  const [state, action, busy] = useActionState(requestPasswordReset, undefined);
  if (state?.ok) return <p role="status" className="rounded-2xl bg-lime-100 p-5 leading-7">Nếu tài khoản có email, ADSAT vừa gửi link đặt mật khẩu mới. Link dùng một lần, trong vòng một giờ. Không thấy thì xem mục thư rác, hoặc nhờ thầy cô đặt lại mật khẩu.</p>;
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="site" value="andsat" />
      <div><label className="label" htmlFor="login">Email hoặc tên đăng nhập</label><input className="input" id="login" name="login" autoComplete="username" required /></div>
      {state?.error && <Err t="Hãy điền email hoặc tên đăng nhập." />}
      <button className="btn w-full py-3" disabled={busy}>{busy ? "Đang gửi…" : "Gửi link cho tôi"}</button>
    </form>
  );
}

export function NewPassword() {
  const [state, action, sending] = useActionState(setNewPassword, undefined), go = state?.go, busy = sending || !!go;
  useEffect(() => { if (go) location.assign(go); }, [go]);
  const e = state?.error ?? "";
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="site" value="andsat" />
      <div><label className="label" htmlFor="password">Mật khẩu mới (ít nhất 8 ký tự)</label><input className="input" id="password" name="password" type="password" autoComplete="new-password" minLength={8} required /></div>
      <div><label className="label" htmlFor="confirm">Nhập lại</label><input className="input" id="confirm" name="confirm" type="password" autoComplete="new-password" minLength={8} required /></div>
      {e && <Err t={/at least 8/.test(e) ? "Mật khẩu cần ít nhất 8 ký tự." : /not the same/.test(e) ? "Hai lần nhập chưa giống nhau." : /old password/.test(e) ? "Đây là mật khẩu cũ. Hãy chọn mật khẩu khác." : "Link đã hết hạn. Hãy xin link mới."} />}
      {state?.ok && <p role="status" className="rounded-xl bg-lime-100 px-3 py-2 text-sm font-semibold">Bản thử không đổi mật khẩu thật.</p>}
      <button className="btn w-full py-3" disabled={busy}>{busy ? "Đang lưu…" : "Lưu mật khẩu mới"}</button>
    </form>
  );
}
