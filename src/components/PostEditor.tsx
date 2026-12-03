"use client";

import { useActionState } from "react";
import { savePost } from "@/app/teacher/post-actions";

export default function PostEditor({ isAdmin }: { isAdmin: boolean }) {
  const [state, action, pending] = useActionState(savePost, undefined);
  return (
    <form action={action} className="grid gap-4 sm:grid-cols-4">
      <div className="sm:col-span-3">
        <label className="label" htmlFor="title">Tiêu đề</label>
        <input className="input" id="title" name="title" required placeholder="VD: Chúc mừng Lan tiến bộ Writing từ 5.5 lên 6.5" />
      </div>
      <div>
        <label className="label" htmlFor="kind">Loại bài</label>
        <select className="input" id="kind" name="kind" defaultValue="shoutout">
          <option value="shoutout">Vinh danh (shout-out)</option>
          <option value="news">English from the News</option>
          <option value="blog">Blog</option>
        </select>
      </div>
      <div className="sm:col-span-3">
        <label className="label" htmlFor="excerpt">Tóm tắt (hiện trên thẻ ở trang chủ)</label>
        <input className="input" id="excerpt" name="excerpt" />
      </div>
      <div>
        <label className="label" htmlFor="level">Trình độ (bài tin tức)</label>
        <input className="input" id="level" name="level" placeholder="VD: B1–B2" />
      </div>
      <div className="sm:col-span-4">
        <label className="label" htmlFor="body">Nội dung (cách đoạn bằng một dòng trống)</label>
        <textarea className="input h-48" id="body" name="body" />
      </div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-4">
        {isAdmin && (
          <label className="flex items-center gap-2 text-sm font-medium">
            <input type="checkbox" name="publish" className="h-4 w-4" /> Đăng ngay lên trang chủ
          </label>
        )}
        <button className="btn" disabled={pending}>{pending ? "Đang lưu..." : "Lưu bài viết"}</button>
        {state?.ok && <span className="text-sm text-green-700">{state.ok}</span>}
        {state?.error && <span className="text-sm text-red-600">{state.error}</span>}
      </div>
      <p className="text-xs text-mute sm:col-span-4">
        Vinh danh học viên chỉ khi học viên (và phụ huynh nếu dưới 18 tuổi) đã đồng ý. Không đăng họ tên đầy đủ hoặc ảnh khi chưa được phép.
      </p>
    </form>
  );
}
