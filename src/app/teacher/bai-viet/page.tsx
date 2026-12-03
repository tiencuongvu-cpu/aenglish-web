import Link from "next/link";
import AppHeader from "@/components/AppHeader";
import ConfirmButton from "@/components/ConfirmButton";
import PostEditor from "@/components/PostEditor";
import { requireRole } from "@/lib/auth";
import { KIND_LABEL, postDate } from "@/lib/posts";
import { deleteDraft } from "../post-actions";

export const metadata = { title: "Bài viết" };

export default async function TeacherPosts() {
  const { supabase, user, profile } = await requireRole("teacher");
  const { data: posts } = await supabase
    .from("posts")
    .select("id, kind, title, slug, published, published_at, created_at")
    .eq("author_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="container-x space-y-8 py-10">
        <div>
          <p className="eyebrow">Trang chủ An English</p>
          <h1 className="h1">Bài viết của tôi</h1>
          <p className="mt-2 max-w-2xl text-mute">
            Viết lời vinh danh học viên, bài English from the News hoặc blog. {profile.role === "admin" ? "Bạn là quản trị nên có thể đăng ngay." : "Bài sẽ được quản trị duyệt trước khi hiện trên trang chủ."}
          </p>
        </div>
        <section className="card"><PostEditor isAdmin={profile.role === "admin"} /></section>
        <section className="card">
          <h2 className="h2 mb-3">Đã viết</h2>
          <ul className="divide-y divide-line">
            {(posts ?? []).map((p) => (
              <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <p className="font-medium">{p.title}</p>
                  <p className="text-xs text-mute">{KIND_LABEL[p.kind as keyof typeof KIND_LABEL] ?? p.kind} · {postDate(p)}</p>
                </div>
                <div className="flex items-center gap-3">
                  {p.published ? (
                    <Link href={`/tin-tuc/${p.slug}`} className="badge bg-green-100 text-green-800">Đã đăng · xem</Link>
                  ) : (
                    <>
                      <span className="badge bg-amber-100 text-amber-800">Chờ duyệt</span>
                      <form action={deleteDraft.bind(null, p.id)}><ConfirmButton message="Xóa bản nháp này?">Xóa</ConfirmButton></form>
                    </>
                  )}
                </div>
              </li>
            ))}
            {!posts?.length && <li className="py-3 text-mute">Chưa có bài nào.</li>}
          </ul>
        </section>
      </main>
    </>
  );
}
