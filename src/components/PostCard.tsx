import Link from "next/link";
import LevelChip from "./LevelChip";
import DoneBadge from "./progress/DoneBadge";
import { KIND_LABEL, postDate, readingMinutes, type Post } from "@/lib/posts";

const NOTES = ["bg-butter-300", "bg-lime-300", "bg-sky-300", "bg-lilac-300"];
const KIND_STYLE: Record<Post["kind"], string> = {
  news: "bg-brand-600 text-white",
  blog: "bg-tang-500 text-ink",
  shoutout: "bg-butter-300 text-ink",
};

export default function PostCard({ post, index = 0 }: { post: Post; index?: number }) {
  if (post.kind === "shoutout") {
    return (
      <Link prefetch={false}
        href={`/library/${post.slug}`}
        className={`relative flex h-full flex-col rounded-md p-6 shadow-[0_14px_24px_-16px_rgba(23,21,43,0.6)] transition hover:rotate-0 ${NOTES[index % NOTES.length]}`}
      >
        <span className="absolute -top-3 left-8 h-6 w-16 bg-white/70 shadow-sm" aria-hidden="true" />
        <span className="font-hand text-lg text-tang-600">★ Hall of Fame</span>
        <h3 className="mt-1 font-hand text-[25px] leading-tight text-ink">{post.title}</h3>
        {post.excerpt && <p className="mt-2 font-hand text-lg leading-snug text-ink/75">{post.excerpt}</p>}
        <p className="mt-auto pt-4 text-xs font-semibold text-ink/60">{postDate(post)}</p>
      </Link>
    );
  }
  return (
    <Link prefetch={false}
      href={`/library/${post.slug}`}
      className="group flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition hover:-translate-y-1 "
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className={`badge ${KIND_STYLE[post.kind]}`}>{KIND_LABEL[post.kind]}</span>
        {post.level && <LevelChip level={post.level} className="border px-2 py-0.5" />}
        {post.kind !== "blog" && <span className="ml-auto"><DoneBadge slug={post.slug} /></span>}
      </div>
      <h3 className="mt-4 font-display text-[22px] leading-snug font-bold tracking-tight text-ink group-hover:text-brand-700">{post.title}</h3>
      {post.excerpt && <p className="mt-2.5 text-sm leading-6 text-mute">{post.excerpt}</p>}
      <p className="mt-auto flex items-center gap-2 pt-5 text-xs font-semibold text-mute">
        {postDate(post)} <span aria-hidden="true">·</span> {readingMinutes(post.body)} min read
        <span className="ml-auto text-ink transition group-hover:translate-x-1" aria-hidden="true">→</span>
      </p>
    </Link>
  );
}
