import Link from "next/link";
import { KIND_LABEL, postDate, type Post } from "@/lib/posts";

const NOTES = [
  "bg-[#fff1a6] -rotate-[1.2deg]",
  "bg-[#d9f7ea] rotate-[1deg]",
  "bg-[#ffe1ec] -rotate-[0.8deg]",
  "bg-[#dde8ff] rotate-[1.4deg]",
];

export default function PostCard({ post, large = false, index = 0 }: { post: Post; large?: boolean; index?: number }) {
  if (post.kind === "shoutout") {
    return (
      <Link
        href={`/tin-tuc/${post.slug}`}
        className={`relative flex h-full flex-col rounded-md p-6 shadow-[0_12px_24px_-14px_rgba(18,26,51,0.5)] transition hover:rotate-0 ${NOTES[index % NOTES.length]}`}
      >
        <span className="absolute -top-3 left-8 h-6 w-16 rotate-[5deg] bg-white/70 shadow-sm" aria-hidden="true" />
        <span className="font-hand text-lg text-coral-600">★ Vinh danh</span>
        <h3 className="mt-1 font-hand text-[24px] leading-tight text-ink">{post.title}</h3>
        {post.excerpt && <p className="mt-2 font-hand text-lg leading-snug text-ink/75">{post.excerpt}</p>}
        <p className="mt-auto pt-4 text-xs text-ink/60">{postDate(post)}</p>
      </Link>
    );
  }
  return (
    <Link
      href={`/tin-tuc/${post.slug}`}
      className={`group flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-[0_20px_40px_-24px_rgba(18,26,51,0.35)] ${
        large ? "lg:p-8" : ""
      }`}
    >
      <div className="flex items-center gap-2 text-xs font-semibold">
        <span className="text-coral-600">{KIND_LABEL[post.kind]}</span>
        {post.level && <span className="badge bg-brand-50 text-brand-700">{post.level}</span>}
      </div>
      <h3 className={`mt-3 tracking-tight text-ink group-hover:text-brand-700 ${large ? "font-display text-2xl font-semibold lg:text-[32px] lg:leading-tight" : "font-display text-lg font-semibold leading-snug"}`}>
        {post.title}
      </h3>
      {post.excerpt && <p className={`mt-3 text-mute ${large ? "text-base leading-7" : "text-sm leading-6"}`}>{post.excerpt}</p>}
      <p className="mt-auto pt-5 text-xs text-mute">{postDate(post)}</p>
    </Link>
  );
}
