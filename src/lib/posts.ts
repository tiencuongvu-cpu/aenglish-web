import { fmtDay } from "./format";

export type Post = {
  id: string;
  kind: "news" | "blog" | "shoutout";
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  level: string | null;
  published: boolean;
  published_at: string | null;
  created_at: string;
  /** Study tips: "skill:…", "course:…", "type:…" (migration 028). Empty for other posts. */
  tags?: string[] | null;
};

/** An's hello letter (a blog post written in the admin area), linked from the home and About pages. */
export const HELLO_SLUG = "hello-from-an-vu";

export const KIND_LABEL: Record<Post["kind"], string> = {
  news: "News Lessons",
  blog: "Study Tips",
  shoutout: "Hall of Fame",
};

export function postDate(p: Pick<Post, "published_at" | "created_at">) {
  return fmtDay(p.published_at ?? p.created_at);
}

export function readingMinutes(body: string) {
  return Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 180));
}

export function slugify(s: string) {
  return (
    s
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/đ/gi, "d")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 70) || "post"
  );
}
