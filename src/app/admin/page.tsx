import Link from "next/link";
import AppHeader from "@/components/AppHeader";
import ConfirmButton from "@/components/ConfirmButton";
import { requireRole } from "@/lib/auth";
import { initials } from "@/lib/format";
import { KIND_LABEL, postDate } from "@/lib/posts";
import { deletePost, setPublished, setTeacherStatus } from "./actions";

export const metadata = { title: "Admin" };

type Person = { id: string; full_name: string; bio: string | null; status: string; created_at: string };

export default async function AdminPage() {
  const { supabase, profile } = await requireRole("admin");
  const [{ data: teachers }, { count: studentCount }, { count: classCount }, { data: posts }] = await Promise.all([
    supabase.from("profiles").select("id, full_name, bio, status, created_at").eq("role", "teacher").order("created_at", { ascending: false }),
    supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "student"),
    supabase.from("classes").select("id", { count: "exact", head: true }),
    supabase.from("posts").select("id, kind, title, slug, published, published_at, created_at, profiles(full_name)").order("created_at", { ascending: false }),
  ]);
  const list = (teachers ?? []) as Person[];
  const pending = list.filter((t) => t.status === "pending");
  const others = list.filter((t) => t.status !== "pending");
  const drafts = (posts ?? []).filter((p) => !p.published);
  const live = (posts ?? []).filter((p) => p.published);

  const stats: [string, number, string][] = [
    ["Teachers waiting", pending.length, pending.length ? "bg-tang-100" : "bg-white"],
    ["Active teachers", others.filter((t) => t.status === "active").length, "bg-lilac-100"],
    ["Students", studentCount ?? 0, "bg-lime-100"],
    ["Classes", classCount ?? 0, "bg-sky-100"],
    ["Posts to review", drafts.length, drafts.length ? "bg-butter-300" : "bg-white"],
  ];

  const PostRow = ({ p }: { p: (typeof live)[number] }) => (
    <li className="flex flex-wrap items-center justify-between gap-3 py-3">
      <div className="min-w-0">
        <p className="font-semibold">{p.title}</p>
        <p className="text-xs text-mute">
          {KIND_LABEL[p.kind as keyof typeof KIND_LABEL] ?? p.kind} · {(p.profiles as unknown as { full_name: string } | null)?.full_name ?? "—"} · {postDate(p)}
        </p>
      </div>
      <div className="flex items-center gap-2">
        {p.published ? (
          <>
            <Link href={`/library/${p.slug}`} className="btn-soft">View</Link>
            <form action={setPublished.bind(null, p.id, false)}><button className="btn-soft">Unpublish</button></form>
          </>
        ) : (
          <>
            <Link href={`/library/${p.slug}`} className="btn-soft">Preview</Link>
            <form action={setPublished.bind(null, p.id, true)}><button className="btn min-h-9 px-4">Publish</button></form>
          </>
        )}
        <form action={deletePost.bind(null, p.id)}><ConfirmButton message="Delete this post for good?">Delete</ConfirmButton></form>
      </div>
    </li>
  );

  return (
    <>
      <AppHeader name={profile.full_name} role="admin" />
      <main className="container-x space-y-8 py-8 sm:py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">An English admin</p>
            <h1 className="h1 mt-2">School overview</h1>
          </div>
          <Link href="/teacher/posts" className="btn">+ Write a new post</Link>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {stats.map(([label, n, bg]) => (
            <div key={label} className={`rounded-3xl border-2 border-ink p-5 ${bg}`}>
              <p className="text-xs font-bold text-mute">{label}</p>
              <p className="mt-1 font-display text-4xl font-semibold">{n}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <section className="card-pop space-y-4">
            <h2 className="h2 text-2xl">Teacher applications</h2>
            {pending.length === 0 && <p className="text-mute">No applications waiting.</p>}
            <div className="space-y-3">
              {pending.map((t) => (
                <div key={t.id} className="rounded-2xl border-2 border-ink bg-paper p-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-lilac-300 text-sm font-extrabold">{initials(t.full_name)}</span>
                    <div>
                      <p className="font-bold">{t.full_name || "(no name)"}</p>
                      <p className="text-xs text-mute">Applied {postDate({ published_at: null, created_at: t.created_at })}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-6 whitespace-pre-wrap">{t.bio || "No introduction."}</p>
                  <div className="mt-4 flex gap-2">
                    <form action={setTeacherStatus.bind(null, t.id, "active")}><button className="btn btn-lime min-h-9 px-4">Approve</button></form>
                    <form action={setTeacherStatus.bind(null, t.id, "rejected")}><button className="btn-soft">Decline</button></form>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="card space-y-3">
            <h2 className="h2 text-2xl">Posts to review</h2>
            <ul className="divide-y divide-line">
              {drafts.map((p) => <PostRow key={p.id} p={p} />)}
              {!drafts.length && <li className="py-3 text-mute">Nothing to review.</li>}
            </ul>
          </section>
        </div>

        <section className="card space-y-3">
          <h2 className="h2 text-2xl">Published on the website</h2>
          <ul className="divide-y divide-line">
            {live.map((p) => <PostRow key={p.id} p={p} />)}
            {!live.length && <li className="py-3 text-mute">No posts yet.</li>}
          </ul>
        </section>

        <section className="card space-y-3">
          <h2 className="h2 text-2xl">Teaching team</h2>
          <ul className="divide-y divide-line">
            {others.map((t) => (
              <li key={t.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="font-semibold">{t.full_name}</p>
                  <p className="line-clamp-1 text-xs text-mute">{t.bio}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`badge ${t.status === "active" ? "bg-lime-300 text-ink" : "bg-rose-100 text-rose-500"}`}>{t.status === "active" ? "Teaching" : "Declined"}</span>
                  {t.status === "active" ? (
                    <form action={setTeacherStatus.bind(null, t.id, "pending")}><ConfirmButton message="Pause this teacher's account?">Pause</ConfirmButton></form>
                  ) : (
                    <form action={setTeacherStatus.bind(null, t.id, "active")}><button className="btn-soft">Approve</button></form>
                  )}
                </div>
              </li>
            ))}
            {!others.length && <li className="py-3 text-mute">No teachers yet.</li>}
          </ul>
        </section>
      </main>
    </>
  );
}
