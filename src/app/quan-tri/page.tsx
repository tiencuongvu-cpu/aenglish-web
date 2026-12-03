import Link from "next/link";
import AppHeader from "@/components/AppHeader";
import ConfirmButton from "@/components/ConfirmButton";
import { requireRole } from "@/lib/auth";
import { KIND_LABEL, postDate } from "@/lib/posts";
import { deletePost, setPublished, setTeacherStatus } from "./actions";

export const metadata = { title: "Quản trị" };

type Person = { id: string; full_name: string; bio: string | null; status: string; created_at: string };

export default async function AdminPage() {
  const { supabase, profile } = await requireRole("admin");
  const [{ data: teachers }, { count: studentCount }, { count: classCount }, { data: posts }] = await Promise.all([
    supabase.from("profiles").select("id, full_name, bio, status, created_at").eq("role", "teacher").order("created_at", { ascending: false }),
    supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "student"),
    supabase.from("classes").select("id", { count: "exact", head: true }),
    supabase
      .from("posts")
      .select("id, kind, title, slug, published, published_at, created_at, profiles(full_name)")
      .order("created_at", { ascending: false }),
  ]);
  const list = (teachers ?? []) as Person[];
  const pending = list.filter((t) => t.status === "pending");
  const others = list.filter((t) => t.status !== "pending");
  const drafts = (posts ?? []).filter((p) => !p.published).length;

  const stats: [string, number, string?][] = [
    ["Giáo viên chờ duyệt", pending.length, pending.length ? "text-coral-600" : ""],
    ["Giáo viên", others.filter((t) => t.status === "active").length],
    ["Học viên", studentCount ?? 0],
    ["Lớp", classCount ?? 0],
    ["Bài chờ đăng", drafts, drafts ? "text-coral-600" : ""],
  ];

  return (
    <>
      <AppHeader name={profile.full_name} role="admin" />
      <main className="container-x space-y-8 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Quản trị An English</p>
            <h1 className="h1">Tổng quan</h1>
          </div>
          <Link href="/teacher/bai-viet" className="btn">+ Viết bài mới</Link>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {stats.map(([label, n, cls]) => (
            <div key={label} className="card p-5">
              <p className="text-xs font-medium text-mute">{label}</p>
              <p className={`mt-1 text-3xl font-bold ${cls ?? ""}`}>{n}</p>
            </div>
          ))}
        </div>

        <section className="card space-y-4">
          <h2 className="h2">Giáo viên chờ duyệt</h2>
          {pending.length === 0 && <p className="text-mute">Không có hồ sơ nào đang chờ.</p>}
          <div className="grid gap-4 md:grid-cols-2">
            {pending.map((t) => (
              <div key={t.id} className="rounded-xl border border-line p-4">
                <p className="font-semibold">{t.full_name || "(chưa có tên)"}</p>
                <p className="text-xs text-mute">Đăng ký {postDate({ published_at: null, created_at: t.created_at })}</p>
                <p className="mt-2 whitespace-pre-wrap text-sm">{t.bio || "Không có giới thiệu."}</p>
                <div className="mt-3 flex gap-2">
                  <form action={setTeacherStatus.bind(null, t.id, "active")}><button className="btn">Duyệt</button></form>
                  <form action={setTeacherStatus.bind(null, t.id, "rejected")}><button className="btn-ghost">Từ chối</button></form>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="card space-y-3">
          <h2 className="h2">Bài viết trên trang chủ</h2>
          <ul className="divide-y divide-line">
            {(posts ?? []).map((p) => (
              <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <p className="font-medium">{p.title}</p>
                  <p className="text-xs text-mute">
                    {KIND_LABEL[p.kind as keyof typeof KIND_LABEL] ?? p.kind} ·{" "}
                    {(p.profiles as unknown as { full_name: string } | null)?.full_name ?? "—"} · {postDate(p)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {p.published ? (
                    <>
                      <Link href={`/tin-tuc/${p.slug}`} className="badge bg-green-100 text-green-800">Đang hiện</Link>
                      <form action={setPublished.bind(null, p.id, false)}><button className="btn-ghost px-3 py-1.5">Gỡ xuống</button></form>
                    </>
                  ) : (
                    <>
                      <span className="badge bg-amber-100 text-amber-800">Nháp</span>
                      <form action={setPublished.bind(null, p.id, true)}><button className="btn px-3 py-1.5">Đăng</button></form>
                    </>
                  )}
                  <form action={deletePost.bind(null, p.id)}><ConfirmButton message="Xóa hẳn bài này?">Xóa</ConfirmButton></form>
                </div>
              </li>
            ))}
            {!posts?.length && <li className="py-3 text-mute">Chưa có bài viết.</li>}
          </ul>
        </section>

        <section className="card space-y-3">
          <h2 className="h2">Đội ngũ giáo viên</h2>
          <ul className="divide-y divide-line">
            {others.map((t) => (
              <li key={t.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <p className="font-medium">{t.full_name}</p>
                  <p className="line-clamp-1 text-xs text-mute">{t.bio}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`badge ${t.status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-700"}`}>
                    {t.status === "active" ? "Đang dạy" : "Đã từ chối"}
                  </span>
                  {t.status === "active" ? (
                    <form action={setTeacherStatus.bind(null, t.id, "pending")}><ConfirmButton message="Tạm khóa giáo viên này?">Tạm khóa</ConfirmButton></form>
                  ) : (
                    <form action={setTeacherStatus.bind(null, t.id, "active")}><button className="btn-ghost px-3 py-1.5">Duyệt lại</button></form>
                  )}
                </div>
              </li>
            ))}
            {!others.length && <li className="py-3 text-mute">Chưa có giáo viên nào.</li>}
          </ul>
        </section>
      </main>
    </>
  );
}
