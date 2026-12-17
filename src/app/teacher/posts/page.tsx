import Link from "next/link";
import AppHeader from "@/components/AppHeader";
import ConfirmButton from "@/components/ConfirmButton";
import PostEditor from "@/components/PostEditor";
import { requireRole } from "@/lib/auth";
import { KIND_LABEL, postDate } from "@/lib/posts";
import { fmtVnShort, isScheduled } from "@/lib/schedule";
import { deleteDraft } from "../post-actions";
import ActionForm from "@/components/ActionForm";

export const metadata = { title: "My posts" };

export default async function TeacherPosts({ searchParams }: { searchParams: Promise<{ kind?: string }> }) {
  const { kind } = await searchParams;
  const { supabase, user, profile } = await requireRole("teacher");
  const { data: posts } = await supabase
    .from("posts")
    .select("id, kind, title, slug, published, published_at, created_at")
    .eq("author_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="container-x space-y-8 py-8 sm:py-10">
        <div>
          <p className="eyebrow">Website posts</p>
          <h1 className="h1 mt-2">My posts</h1>
          <p className="mt-2 max-w-2xl text-mute">
            Celebrate a student in the Hall of Fame, or write a News Lesson or a study tip.{" "}
            {profile.role === "admin" ? "As the admin, you can publish straight away." : "The admin reviews posts before they appear on the website."}
          </p>
        </div>
        <section className="card-pop"><PostEditor isAdmin={profile.role === "admin"} startKind={kind} /></section>
        <section className="card">
          <h2 className="h2 mb-3">Written so far</h2>
          <ul className="divide-y divide-line">
            {(posts ?? []).map((p) => (
              <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <p className="font-semibold">{p.title}</p>
                  <p className="text-xs text-mute">{KIND_LABEL[p.kind as keyof typeof KIND_LABEL] ?? p.kind} · {postDate(p)}</p>
                </div>
                <div className="flex items-center gap-3">
                  {isScheduled(p) && p.published_at ? (
                    <Link href={`/library/${p.slug}/preview`} className="badge bg-sky-100 text-ink">Scheduled · {fmtVnShort(p.published_at)}</Link>
                  ) : p.published ? (
                    <Link href={`/library/${p.slug}`} className="badge bg-lime-300 text-ink">Published · view</Link>
                  ) : (
                    <>
                      <Link href={`/library/${p.slug}/preview`} className="badge bg-white text-ink">Preview</Link>
                      <span className="badge bg-butter-300 text-ink">Waiting for review</span>
                      <ActionForm action={deleteDraft.bind(null, p.id)}><ConfirmButton message="Delete this draft?">Delete</ConfirmButton></ActionForm>
                    </>
                  )}
                </div>
              </li>
            ))}
            {!posts?.length && <li className="py-3 text-mute">No posts yet.</li>}
          </ul>
        </section>
      </main>
    </>
  );
}
