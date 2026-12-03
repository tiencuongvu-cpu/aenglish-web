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
};

export const KIND_LABEL: Record<Post["kind"], string> = {
  news: "English from the News",
  blog: "Blog",
  shoutout: "Vinh danh",
};

export function postDate(p: Pick<Post, "published_at" | "created_at">) {
  return new Intl.DateTimeFormat("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", day: "numeric", month: "long", year: "numeric" }).format(
    new Date(p.published_at ?? p.created_at),
  );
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
      .slice(0, 70) || "bai-viet"
  );
}
