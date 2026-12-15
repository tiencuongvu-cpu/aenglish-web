import Link from "next/link";

/** Core English has two places: the course to learn online, and the books to read online or download. */
export default function CourseTabs({ active, level }: { active: "learn" | "books"; level?: string }) {
  const lv = level?.toLowerCase();
  const tabs: [typeof active, string, string][] = [
    ["learn", lv ? `/course/${lv}` : "/course", lv ? `Learn ${level} online` : "Learn online"],
    ["books", lv ? `/books/core-${lv}` : "/books#core", lv ? `${level} book` : "Books"],
  ];
  return (
    <nav aria-label="Core English sections" className="flex flex-wrap gap-2">
      {tabs.map(([key, href, label]) => (
        <Link
          key={key}
          href={href}
          aria-current={key === active ? "page" : undefined}
          className={`rounded-full border-2 px-4 py-1.5 text-sm font-extrabold ${key === active ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
