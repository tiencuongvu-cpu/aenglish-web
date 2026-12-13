import LibraryView from "@/components/LibraryView";

// The unfiltered lesson library, built once as ready-made HTML and refreshed when posts change (the
// "posts" cache tag) or after 10 minutes. Visitors see it at /library (rewrite in next.config.ts).
export const revalidate = 600;
export const metadata = { title: "Lesson library", alternates: { canonical: "/library" } };

export default function LessonIndex() {
  return <LibraryView sp={{}} />;
}
