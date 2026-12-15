import Link from "next/link";

/** The four places of the IELTS area. Learning (Learn, Practise, Tests) and reading (Books) are separate pages. */
const TABS = [
  ["learn", "/ielts", "Learn"],
  ["practice", "/ielts/practice", "Practise"],
  ["tests", "/tests", "Full tests"],
  ["books", "/books#ielts", "Books"],
] as const;

export type IeltsTab = (typeof TABS)[number][0];

export default function IeltsTabs({ active, dark = false }: { active: IeltsTab; dark?: boolean }) {
  return (
    <nav aria-label="IELTS sections" className="flex flex-wrap gap-2">
      {TABS.map(([key, href, label]) => (
        <Link
          key={key}
          href={href}
          aria-current={key === active ? "page" : undefined}
          className={`rounded-full border-2 px-4 py-1.5 text-sm font-extrabold ${
            key === active ? (dark ? "border-white bg-white text-ink" : "border-ink bg-ink text-white") : dark ? "border-white/60 text-white hover:border-white" : "border-line bg-white hover:border-ink"
          }`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
