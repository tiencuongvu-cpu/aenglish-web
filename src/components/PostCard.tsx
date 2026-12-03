import Link from "next/link";
import { KIND_LABEL, postDate, type Post } from "@/lib/posts";

export default function PostCard({ post, large = false }: { post: Post; large?: boolean }) {
  return (
    <Link
      href={`/tin-tuc/${post.slug}`}
      className={`group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-100/60 ${
        large ? "lg:p-8" : ""
      }`}
    >
      <div className="flex items-center gap-2 text-xs font-semibold">
        <span className="text-coral-600">{KIND_LABEL[post.kind]}</span>
        {post.level && <span className="badge bg-brand-50 text-brand-700">{post.level}</span>}
      </div>
      <h3 className={`mt-3 font-bold tracking-tight text-ink group-hover:text-brand-700 ${large ? "text-2xl lg:text-3xl" : "text-lg"}`}>
        {post.title}
      </h3>
      {post.excerpt && <p className={`mt-3 text-mute ${large ? "text-base leading-7" : "text-sm leading-6"}`}>{post.excerpt}</p>}
      <p className="mt-auto pt-5 text-xs text-mute">{postDate(post)}</p>
    </Link>
  );
}
