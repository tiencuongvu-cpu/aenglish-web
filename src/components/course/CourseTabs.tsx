import Link from "next/link";
import { coreBookHref } from "@/lib/book/web";

/** Core English has two places: the course to learn online, and the books to read online or download. */
export default function CourseTabs({ active, level }: { active: "learn" | "books"; level?: string }) {
  const lv = level?.toLowerCase();
  const ielts = !!lv && (lv.startsWith("i") || lv.startsWith("g")); // IELTS and Grade 10: codes mean nothing to students
  const tabs: [typeof active, string, string][] = [
    ["learn", lv ? `/course/${lv}` : "/course", lv ? (ielts ? "Learn online" : `Learn ${level} online`) : "Learn online"],
    ["books", lv ? coreBookHref(lv) : "/books#core", lv ? (ielts ? "Course book" : `${level} book`) : "Books"],
  ];
  return (
    <nav aria-label="Course sections" className="flex flex-wrap gap-2">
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
