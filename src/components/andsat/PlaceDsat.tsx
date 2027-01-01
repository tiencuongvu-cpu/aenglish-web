"use client";

import { useState } from "react";
import type { VState } from "@/app/andsat/actions";
import VForm from "./VForm";

type Props = { action: (p: VState, f: FormData) => Promise<VState>; classes: { id: string; name: string; fits: boolean }[]; matches: { id: string; full_name: string; username: string | null; status: string }[]; due: string; amount: string; username: string };

/** One step: the learner's account (found by email, or a new one), their class and the first bill. */
export default function PlaceDsat({ action, classes, matches, due, amount, username }: Props) {
  const [who, setWho] = useState(matches[0]?.id ?? "new");
  const fits = classes.filter((c) => c.fits), rest = classes.filter((c) => !c.fits);
  return (
    <VForm action={action} label="Xếp vào lớp" busyLabel="Đang xếp lớp…" reset={false} className="grid gap-4 rounded-2xl bg-paper p-4 sm:grid-cols-2">
      <label><span className="label">Lớp</span><select name="class_id" className="input" required defaultValue={fits[0]?.id ?? ""}><option value="">Chọn lớp</option>{fits.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}{rest.length > 0 && <optgroup label="Lớp của khóa kia">{rest.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</optgroup>}</select></label>
      <label><span className="label">Tài khoản của em</span><select name="student_id" className="input" value={who === "new" ? "" : who} onChange={(e) => setWho(e.target.value || "new")}>{matches.map((m) => <option key={m.id} value={m.id}>{m.full_name}{m.username ? ` (${m.username})` : ""}{m.status === "pending" ? ", đang chờ duyệt" : ""}</option>)}<option value="">{matches.length ? "Tạo tài khoản khác" : "Tạo tài khoản mới"}</option></select></label>
      {who === "new" && <>
        <label><span className="label">Tên đăng nhập</span><input name="username" className="input" required maxLength={30} autoCapitalize="none" autoComplete="off" defaultValue={username} /></label>
        <label><span className="label">Mật khẩu</span><input name="password" className="input" maxLength={60} autoComplete="off" placeholder="Ít nhất 6 ký tự" /><span className="mt-1 block text-xs text-mute">Em đã có tên đăng nhập thì để trống ô này.</span></label>
      </>}
      <label><span className="label">Học phí khoản đầu</span><input name="amount" className="input" inputMode="numeric" defaultValue={amount} placeholder="Để trống nếu chưa thu" /></label>
      <label><span className="label">Hạn đóng</span><input name="due" type="date" className="input" defaultValue={due} /></label>
    </VForm>
  );
}
