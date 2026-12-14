import { redirect } from "next/navigation";
import LessonPage from "@/components/LessonPage";
import { publishedPosts } from "@/lib/content/cache";

// Lesson pages are built once and kept as ready-made HTML (refreshed at most every 10 minutes, and at
// once when the admin publishes or edits a post, through the "posts" cache tag). They no longer
// read the visitor's cookies, so every visitor gets the same fast page and links can prefetch it.
export const revalidate = 600;

export async function generateStaticParams() {
  return (await publishedPosts()).map((p) => ({ slug: p.slug }));
}

async function getPost(slug: string) {
  return (await publishedPosts()).find((p) => p.slug === slug) ?? null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  return {
    title: post?.title ?? "Lesson",
    description: post?.excerpt,
    // og:title/description for shared links (the picture comes from ./opengraph-image.tsx)
    openGraph: { title: post?.title ?? "Lesson", description: post?.excerpt, type: "article", siteName: "Aenglish", locale: "en_GB" },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const post = await getPost(slug);
  // Not published: a draft can still be previewed by its author or the admin (RLS decides there).
  if (!post) redirect(`/library/${encodeURIComponent(slug)}/preview`);
  return <LessonPage post={post} />;
}
