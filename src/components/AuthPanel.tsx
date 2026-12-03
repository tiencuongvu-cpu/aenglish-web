"use client";

import { useActionState, useState } from "react";
import { signIn, signUpStudent, signUpTeacher } from "@/app/auth/actions";

export default function AuthPanel({ role, notice }: { role: "student" | "teacher"; notice?: string }) {
  const [tab, setTab] = useState<"login" | "register">("login");
  const [loginState, loginAction, loginPending] = useActionState(signIn, undefined);
  const [regState, regAction, regPending] = useActionState(role === "student" ? signUpStudent : signUpTeacher, undefined);

  return (
    <div className="w-full max-w-md">
      <div className="mb-6 grid grid-cols-2 rounded-xl bg-paper p-1 text-sm font-semibold">
        {(["login", "register"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`rounded-lg py-2.5 transition ${tab === t ? "bg-white text-ink shadow-sm" : "text-mute hover:text-ink"}`}
          >
            {t === "login" ? "Đăng nhập" : "Đăng ký"}
          </button>
        ))}
      </div>
      {notice && <p className="mb-4 rounded-xl bg-coral-100 px-4 py-3 text-sm text-coral-600">{notice}</p>}

      {tab === "login" ? (
        <form action={loginAction} className="space-y-4">
          <div>
            <label className="label" htmlFor="login">{role === "student" ? "Email hoặc tên đăng nhập" : "Email"}</label>
            <input className="input" id="login" name="login" autoComplete="username" required />
          </div>
          <div>
            <label className="label" htmlFor="password">Mật khẩu</label>
            <input className="input" id="password" name="password" type="password" autoComplete="current-password" required />
          </div>
          {loginState?.error && <p className="text-sm text-red-600">{loginState.error}</p>}
          <button className="btn w-full py-3" disabled={loginPending}>{loginPending ? "Đang đăng nhập..." : "Đăng nhập"}</button>
          {role === "student" && (
            <p className="text-xs leading-5 text-mute">Nếu giáo viên đã cấp tài khoản, dùng tên đăng nhập giáo viên đưa cho bạn.</p>
          )}
        </form>
      ) : regState?.ok ? (
        <div className="rounded-2xl border border-green-200 bg-green-50 p-5 text-sm leading-6 text-green-800">{regState.ok}</div>
      ) : (
        <form action={regAction} className="space-y-4">
          <div>
            <label className="label" htmlFor="full_name">Họ và tên</label>
            <input className="input" id="full_name" name="full_name" autoComplete="name" required />
          </div>
          <div>
            <label className="label" htmlFor="email">Email</label>
            <input className="input" id="email" name="email" type="email" autoComplete="email" required />
          </div>
          <div>
            <label className="label" htmlFor="new-password">Mật khẩu (ít nhất 8 ký tự)</label>
            <input className="input" id="new-password" name="password" type="password" autoComplete="new-password" minLength={8} required />
          </div>
          {role === "teacher" && (
            <div>
              <label className="label" htmlFor="bio">Giới thiệu ngắn</label>
              <textarea
                className="input h-28"
                id="bio"
                name="bio"
                placeholder="Bằng cấp, chứng chỉ (IELTS, TESOL...), số năm dạy, trình độ bạn muốn dạy"
                required
              />
            </div>
          )}
          {regState?.error && <p className="text-sm text-red-600">{regState.error}</p>}
          <button className="btn w-full py-3" disabled={regPending}>
            {regPending ? "Đang gửi..." : role === "student" ? "Tạo tài khoản học viên" : "Gửi đăng ký giáo viên"}
          </button>
          <p className="text-xs leading-5 text-mute">
            {role === "student"
              ? "Sau khi đăng ký, nhập mã lớp giáo viên đưa để vào lớp. Học viên dưới 18 tuổi cần có sự đồng ý của phụ huynh."
              : "Tài khoản giáo viên cần quản trị An English duyệt trước khi tạo lớp."}
          </p>
        </form>
      )}
    </div>
  );
}
