"use client";

import { useActionState } from "react";
import { signIn } from "./actions";

export default function LoginPage() {
  const [state, action, pending] = useActionState(signIn, undefined);
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <form action={action} className="card w-full max-w-sm space-y-4">
        <div>
          <p className="text-sm font-semibold text-blue-700">An English</p>
          <h1 className="h1">Đăng nhập</h1>
        </div>
        <div>
          <label className="label" htmlFor="login">Tên đăng nhập hoặc email</label>
          <input className="input" id="login" name="login" autoComplete="username" required />
        </div>
        <div>
          <label className="label" htmlFor="password">Mật khẩu</label>
          <input className="input" id="password" name="password" type="password" autoComplete="current-password" required />
        </div>
        {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
        <button className="btn w-full" disabled={pending}>
          {pending ? "Đang đăng nhập..." : "Đăng nhập"}
        </button>
        <p className="text-xs text-slate-500">Chưa có tài khoản? Giáo viên sẽ cấp tài khoản cho bạn.</p>
      </form>
    </main>
  );
}
