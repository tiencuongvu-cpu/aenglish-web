"use client";

import { useActionState } from "react";
import { signIn } from "@/app/auth/actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState(signIn, undefined);
  return (
    <form action={action} className="space-y-4">
      <div>
        <label className="label" htmlFor="login">Email hoặc tên đăng nhập</label>
        <input className="input" id="login" name="login" autoComplete="username" required />
      </div>
      <div>
        <label className="label" htmlFor="password">Mật khẩu</label>
        <input className="input" id="password" name="password" type="password" autoComplete="current-password" required />
      </div>
      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
      <button className="btn w-full py-3" disabled={pending}>{pending ? "Đang đăng nhập..." : "Đăng nhập"}</button>
    </form>
  );
}
