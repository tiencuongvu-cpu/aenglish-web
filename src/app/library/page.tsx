import LibraryView, { type LibrarySearch } from "@/components/LibraryView";

export const metadata = { title: "Lesson library" };

/** Filtered or searched library (any ?type, ?level, ?topic or ?q). Plain /library is served from /lesson-index. */
export default async function LibraryPage({ searchParams }: { searchParams: Promise<LibrarySearch> }) {
  return <LibraryView sp={await searchParams} />;
}
