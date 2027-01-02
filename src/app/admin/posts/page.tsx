import Form from "next/form";
import Link from "next/link";
import MoreLink from "@/components/MoreLink";
import ConfirmButton from "@/components/ConfirmButton";
import LevelChip from "@/components/LevelChip";
import { requireRole } from "@/lib/auth";
import { KIND_LABEL, postDate, type Post } from "@/lib/posts";
import { createHash } from "node:crypto";
import { allPublishedPosts } from "@/lib/content/cache";
import { fmtVnShort, isLive, isScheduled } from "@/lib/schedule";
import { NEWS_2026 } from "@/lib/content/news-2026";
import { PREVIOUS_VERSIONS } from "@/lib/content/news-2026-previous";
import { deletePost, importNewsArchive, importStudyTips, setPublished } from "../actions";
import { STUDY_TIPS } from "@/lib/content/tips";
import ActionForm from "@/components/ActionForm";

export const metadata = { title: "Posts & lessons" };

type Row = Pick<Post, "id" | "kind" | "title" | "slug" | "level" | "published" | "published_at" | "created_at"> & { profiles: { full_name: string } | null };

const KINDS: [string, string][] = [
  ["", "All types"],
  ["news", "News Lessons"],
  ["blog", "Study tips"],
  ["shoutout", "Hall of Fame notes"],
];
const STATUS: [string, string][] = [
  ["", "Everything"],
  ["live", "On the website"],
  ["scheduled", "Scheduled"],
  ["draft", "Drafts"],
];

/** Drafts come first, then the newest posts; the rest opens with "Show all". */
const FIRST_POSTS = 40;

export default async function AdminPosts({ searchParams }: { searchParams: Promise<{ kind?: string; status?: string; q?: string; all?: string }> }) {
  const { supabase } = await requireRole("admin");
  const { kind = "", status = "", q = "", all = "" } = await searchParams;
  let query = supabase
    .from("posts")
    .select("id, kind, title, slug, level, published, published_at, created_at, profiles(full_name)")
    .order("published", { ascending: true })
    .order("published_at", { ascending: false, nullsFirst: true })
    .order("created_at", { ascending: false })
    .limit(200);
  if (kind) query = query.eq("kind", kind);
  const nowIso = new Date().toISOString();
  if (status === "live") query = query.eq("published", true).lte("published_at", nowIso);
  if (status === "scheduled") query = query.eq("published", true).gt("published_at", nowIso);
  if (status === "draft") query = query.eq("published", false);
  if (q.trim()) query = query.ilike("title", `%${q.trim().replace(/[%,()]/g, " ")}%`);
  // All at once, and without downloading every lesson's full text (about 700 KB) on each visit:
  // which archive lessons exist needs only their slugs; the texts of published ones are in the cache.
  const [{ data }, { data: archiveRows }, published, { data: tipRows }] = await Promise.all([
    query,
    supabase.from("posts").select("slug").in("slug", NEWS_2026.map((l) => l.slug)),
    allPublishedPosts(),
    supabase.from("posts").select("slug").in("slug", STUDY_TIPS.map((t) => t.slug)),
  ]);
  const tipsMissing = STUDY_TIPS.length - (tipRows?.length ?? 0);
  const posts = (data ?? []) as unknown as Row[];
  const archiveSlugs = new Set(((archiveRows ?? []) as { slug: string }[]).map((r) => r.slug));
  const publishedBody = new Map(published.map((p) => [p.slug, p.body]));
  const archiveMissing = NEWS_2026.length - archiveSlugs.size;
  const archiveOutdated = NEWS_2026.filter((l) => {
    const body = publishedBody.get(l.slug);
    return body != null && body !== l.body && PREVIOUS_VERSIONS[l.slug]?.includes(createHash("md5").update(body).digest("hex"));
  }).length;
  const link = (patch: Record<string, string>) => {
    const p = new URLSearchParams({ kind, status, q, ...patch });
    [...p.keys()].forEach((k) => !p.get(k) && p.delete(k));
    return `/admin/posts${p.size ? `?${p}` : ""}`;
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Posts & lessons</p>
          <h1 className="h1 mt-2">Everything on the website</h1>
          <p className="mt-2 max-w-2xl text-mute">News Lessons, study tips and Hall of Fame notes. Click a title to change it. Drafts stay hidden until you publish them.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/posts/generate" className="btn btn-accent">✨ Make a lesson with AI</Link>
          <Link href="/admin/posts/new?kind=news" className="btn">+ News Lesson</Link>
          <Link href="/admin/posts/new?kind=shoutout" className="btn btn-lime">+ Hall of Fame note</Link>
          <Link href="/admin/posts/new?kind=blog" className="btn-ghost">+ Study tip</Link>
        </div>
      </div>

      {tipsMissing > 0 && (
        <ActionForm action={importStudyTips} className="card flex flex-wrap items-center justify-between gap-4 border-sky-300 bg-sky-100">
          <p className="text-ink-2">
            <strong>Study tips:</strong> {tipsMissing} of {STUDY_TIPS.length} ready-made tips are not on the website yet. They cover Listening, Reading, Writing and Speaking, every Academic IELTS question type and the courses. Tips already on the site are not changed.
          </p>
          <button className="btn btn-accent">Add the study tips</button>
        </ActionForm>
      )}

      {(archiveMissing > 0 || archiveOutdated > 0) && (
        <ActionForm action={importNewsArchive} className="card flex flex-wrap items-center justify-between gap-4 border-tang-400 bg-tang-100">
          <p className="text-ink-2">
            <strong>2026 lesson archive:</strong>{" "}
            {archiveMissing > 0 && <>{archiveMissing} of {NEWS_2026.length} lessons are not on the website yet. </>}
            {archiveOutdated > 0 && <>{archiveOutdated} lessons have a newer version (IELTS practice added). Lessons you edited yourself are not changed.</>}
          </p>
          <button className="btn btn-accent">Load and update the 2026 lessons</button>
        </ActionForm>
      )}

      <section className="card space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {KINDS.map(([v, l]) => (
            <Link key={v} href={link({ kind: v })} className={`chip ${kind === v ? "bg-ink text-paper" : "bg-white"}`}>{l}</Link>
          ))}
          <span className="mx-1 h-6 w-px bg-line" />
          {STATUS.map(([v, l]) => (
            <Link key={v} href={link({ status: v })} className={`chip ${status === v ? "bg-ink text-paper" : "bg-white"}`}>{l}</Link>
          ))}
          <Form className="ml-auto flex gap-2" action="/admin/posts">
            {kind && <input type="hidden" name="kind" value={kind} />}
            {status && <input type="hidden" name="status" value={status} />}
            <input name="q" defaultValue={q} placeholder="Search titles…" className="input min-h-10 w-56 py-1.5" aria-label="Search titles" />
            <button className="btn-soft">Search</button>
          </Form>
        </div>

        <p className="text-sm text-mute">{posts.length} {posts.length === 1 ? "post" : "posts"}</p>
        <ul className="divide-y divide-line">
          {posts.slice(0, all ? undefined : FIRST_POSTS).map((p) => (
            <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  {isScheduled(p) && p.published_at ? (
                    <span className="badge border-2 border-sky-700 bg-sky-100 text-ink">Scheduled · {fmtVnShort(p.published_at)}</span>
                  ) : (
                    <span className={`badge ${p.published ? "bg-lime-300 text-ink" : "bg-butter-300 text-ink"}`}>{p.published ? "Live" : "Draft"}</span>
                  )}
                  {p.level && <LevelChip level={p.level} />}
                  <Link prefetch={false} href={`/admin/posts/${p.id}`} className="font-semibold hover:underline">{p.title}</Link>
                </div>
                <p className="mt-1 text-xs text-mute">
                  {KIND_LABEL[p.kind] ?? p.kind} · {p.profiles?.full_name ?? "—"} · {postDate(p)}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link prefetch={false} href={`/admin/posts/${p.id}`} className="btn-soft">Edit</Link>
                <Link href={isLive(p) ? `/library/${p.slug}` : `/library/${p.slug}/preview`} className="btn-soft" target="_blank" prefetch={false}>{isLive(p) ? "View" : "Preview"}</Link>
                {p.published ? (
                  <ActionForm action={setPublished.bind(null, p.id, false)}><button className="btn-soft">Unpublish</button></ActionForm>
                ) : (
                  <ActionForm action={setPublished.bind(null, p.id, true)}><button className="btn min-h-9 px-4">Publish</button></ActionForm>
                )}
                <ActionForm action={deletePost.bind(null, p.id)}><ConfirmButton message={`Delete "${p.title}" for good?`}>Delete</ConfirmButton></ActionForm>
              </div>
            </li>
          ))}
          {!posts.length && <li className="py-6 text-center text-mute">No posts match.</li>}
        </ul>
        {!all && <MoreLink href={link({ all: "1" })} shown={Math.min(FIRST_POSTS, posts.length)} total={posts.length} />}
      </section>
    </>
  );
}
