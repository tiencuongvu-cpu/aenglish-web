"use client";

import { useActionState, useEffect } from "react";
import { signIn, signUpStudent, signUpTeacher } from "@/app/auth/actions";

// The sign-in actions answer in English (Aenglish's rule); ADSAT says the same in Vietnamese.
const VI: [RegExp, string][] = [
  [/Demo mode: use/, "Bản thử: hãy dùng tài khoản mẫu ở bên dưới."],
  [/Demo mode/, "Bản thử không tạo tài khoản thật. Hãy đăng nhập bằng tài khoản mẫu."],
  [/Too many sign-in/, "Bạn đã thử quá nhiều lần. Hãy đợi vài phút rồi thử lại."],
  [/Too many new accounts/, "Mạng này vừa tạo quá nhiều tài khoản. Hãy thử lại sau một giờ."],
  [/confirm your email first/, "Tài khoản này chưa xác nhận email. Hãy mở email ADSAT đã gửi (xem cả thư rác). Nếu link hết hạn, đăng ký lại bằng chính email này để nhận link mới."],
  [/not correct/, "Email, tên đăng nhập hoặc mật khẩu chưa đúng. ADSAT có tài khoản và mật khẩu riêng: nếu bạn mới chỉ có tài khoản Aenglish, hãy bấm Tạo tài khoản học sinh bên dưới và dùng chính email đó."],
  [/is an Aenglish account/, "Email này mới có tài khoản ở Aenglish, chưa có ở ADSAT. Hãy bấm Tạo tài khoản học sinh bên dưới, dùng chính email này cũng được."],
  [/already has/, "Email này đã có tài khoản ADSAT. Hãy đăng nhập, hoặc bấm Quên mật khẩu ở trang đăng nhập."],
  [/couldn't send the confirmation/, "ADSAT chưa gửi được email xác nhận. Hãy bấm lại sau vài phút."],
  [/real email/, "Email chưa đúng, ví dụ mai@gmail.com."],
  [/stronger password/, "Mật khẩu này dễ đoán quá. Hãy chọn mật khẩu khác, có cả chữ và số."],
  [/at least 8/, "Mật khẩu cần ít nhất 8 ký tự."],
  [/full name and email/, "Hãy điền họ tên và email."],
  [/Please enter/, "Hãy điền tên đăng nhập và mật khẩu."],
  [/qualifications/, "Hãy kể ngắn về bằng cấp, điểm SAT và kinh nghiệm dạy (ít nhất 20 ký tự)."],
  [/^Application sent/, "Đã gửi hồ sơ. Hãy mở email vừa gửi để xác nhận. ADSAT duyệt xong sẽ báo qua email."],
  [/^Thank you/, "Đã tạo tài khoản. Hãy mở email ADSAT vừa gửi (xem cả thư rác) và bấm xác nhận. ADSAT duyệt xong là luyện tập, thi thử và sách mở ngay; trong lúc chờ bạn xem được mọi bài học và video."],
];
const vi = (t: string) => VI.find(([r]) => r.test(t))?.[1] ?? "Chưa thực hiện được. Hãy thử lại.";

function Field({ id, label, ...rest }: { id: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return <div><label className="label" htmlFor={id}>{label}</label><input className="input" id={id} name={id} required {...rest} /></div>;
}

export function AdsatLogin() {
  const [state, action, sending] = useActionState(signIn, undefined), go = state?.go, busy = sending || !!go;
  useEffect(() => { if (go) location.assign(go); }, [go]);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="site" value="andsat" />
      <Field id="login" label="Email hoặc tên đăng nhập" autoComplete="username" />
      <Field id="password" label="Mật khẩu" type="password" autoComplete="current-password" />
      {state?.error && <p role="alert" className="rounded-xl bg-rose-100 px-3 py-2 text-sm font-semibold text-rose-500">{vi(state.error)}</p>}
      <button className="btn w-full py-3" disabled={busy}>{busy ? "Đang đăng nhập…" : "Đăng nhập"}</button>
    </form>
  );
}

export function AdsatJoin() {
  const [state, action, busy] = useActionState(signUpStudent, undefined);
  if (state?.ok) return <p role="status" className="rounded-2xl bg-lime-100 p-5 leading-7">{vi(state.ok)}</p>;
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="site" value="andsat" />
      <p className="rounded-2xl bg-butter-100 p-4 text-sm leading-6">Đã học ở Aenglish? Bạn dùng lại chính email đó được. ADSAT là tài khoản riêng, nên hãy đặt mật khẩu cho ADSAT; tài khoản Aenglish giữ nguyên.</p>
      <Field id="full_name" label="Họ và tên" autoComplete="name" />
      <Field id="email" label="Email" type="email" autoComplete="email" />
      <Field id="password" label="Mật khẩu cho ADSAT (ít nhất 8 ký tự)" type="password" autoComplete="new-password" minLength={8} />
      {state?.error && <p role="alert" className="rounded-xl bg-rose-100 px-3 py-2 text-sm font-semibold text-rose-500">{vi(state.error)}</p>}
      <button className="btn btn-accent w-full py-3" disabled={busy}>{busy ? "Đang tạo…" : "Tạo tài khoản học sinh"}</button>
      <p className="text-sm text-mute">Em dưới 18 tuổi cần bố mẹ đồng ý.</p>
    </form>
  );
}

export function AdsatTeach() {
  const [state, action, busy] = useActionState(signUpTeacher, undefined);
  if (state?.ok) return <p role="status" className="rounded-2xl bg-lime-100 p-5 leading-7">{vi(state.ok)}</p>;
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="site" value="andsat" />
      <p className="rounded-2xl bg-butter-100 p-4 text-sm leading-6">Đã học ở Aenglish? Bạn dùng lại chính email đó được. ADSAT là tài khoản riêng, nên hãy đặt mật khẩu cho ADSAT; tài khoản Aenglish giữ nguyên.</p>
      <Field id="full_name" label="Họ và tên" autoComplete="name" />
      <Field id="email" label="Email" type="email" autoComplete="email" />
      <Field id="password" label="Mật khẩu cho ADSAT (ít nhất 8 ký tự)" type="password" autoComplete="new-password" minLength={8} />
      <div><label className="label" htmlFor="bio">Bằng cấp, điểm SAT, kinh nghiệm dạy</label><textarea id="bio" name="bio" className="input min-h-28" required minLength={20} maxLength={1500} /></div>
      {state?.error && <p role="alert" className="rounded-xl bg-rose-100 px-3 py-2 text-sm font-semibold text-rose-500">{vi(state.error)}</p>}
      <button className="btn btn-accent w-full py-3" disabled={busy}>{busy ? "Đang gửi…" : "Gửi hồ sơ"}</button>
    </form>
  );
}
