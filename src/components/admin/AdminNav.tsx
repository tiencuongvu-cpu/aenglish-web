"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

type Badges = { posts: number; messages: number; people: number; registrations: number; research: number; marketing: number };
type Item = [href: string, label: string, icon: string, badge: keyof Badges | null];

/** The admin menu in groups, so the pages are easy to find: today's work, people, classes and money, website content, growth, system. */
const GROUPS: [string, Item[]][] = [
  [
    "Today",
    [
      ["/admin", "Overview", "🏠", null],
      ["/admin/calendar", "School calendar", "🗓️", null],
      ["/admin/registrations", "Registrations", "📝", "registrations"],
      ["/admin/messages", "Messages", "✉️", "messages"],
    ],
  ],
  [
    "People",
    [
      ["/admin/people", "Waiting for approval", "⏳", "people"],
      ["/admin/teachers", "Teachers", "🧑‍🏫", null],
      ["/admin/directory?tab=students", "Students list", "🎒", null],
      ["/admin/directory?tab=parents", "Parents", "👪", null],
    ],
  ],
  [
    "Classes and money",
    [
      ["/admin/classes", "Classes", "🏫", null],
      ["/admin/report", "Class report", "📋", null],
      ["/admin/progress", "Student progress", "📈", null],
      ["/admin/fees", "Fees and revenue", "💵", null],
      ["/admin/prices", "Prices and offers", "🏷️", null],
    ],
  ],
  [
    "Website",
    [
      ["/admin/posts", "Posts & lessons", "📰", "posts"],
      ["/admin/ielts", "IELTS questions", "🎓", null],
      ["/admin/site", "Site text", "✏️", null],
      ["/admin/stats", "Lesson views", "📊", null],
      ["/admin/email", "Weekly email", "📬", null],
      ["/admin/notices", "Email notices", "🔔", null],
      ["/admin/game", "Pig Talk", "🐷", null],
    ],
  ],
  [
    "Growth",
    [
      ["/admin/marketing", "Marketing", "📣", "marketing"],
      ["/admin/research", "Research & Scholarship", "🎓", "research"],
    ],
  ],
  [
    "System",
    [
      ["/admin/calibration", "AI marking check", "🎯", null],
      ["/admin/backups", "Backups", "🛟", null],
      ["/admin/cleanup", "Clean up", "🧹", null],
    ],
  ],
];

/** Admin menu: grouped columns on big screens, one scrolling row on phones. */
export default function AdminNav({ badges }: { badges: Badges }) {
  const path = usePathname();
  const params = useSearchParams();
  return (
    <nav aria-label="Admin" className="lg:sticky lg:top-24 lg:self-start">
      <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:block lg:space-y-5 lg:overflow-visible lg:px-0">
        {GROUPS.map(([group, items], gi) => (
          <li key={group} className="flex shrink-0 items-center gap-2 lg:block">
            {gi > 0 && <span className="h-6 w-px shrink-0 bg-line lg:hidden" aria-hidden="true" />}
            <p className="eyebrow mb-2 hidden lg:block">{group}</p>
            <ul className="flex gap-2 lg:flex-col lg:gap-1" aria-label={group}>
              {items.map(([href, label, icon, badge]) => {
                const [base, query] = href.split("?");
                const active = href === "/admin" ? path === "/admin" : query ? path === base && (params.get("tab") ?? "students") === new URLSearchParams(query).get("tab") : path.startsWith(base);
                const n = badge ? badges[badge] : 0;
                return (
                  <li key={href} className="shrink-0">
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center gap-2.5 rounded-2xl border-2 px-3.5 py-2 text-sm font-bold whitespace-nowrap transition ${
                        active ? "border-ink bg-ink text-paper" : "border-transparent hover:border-ink hover:bg-white"
                      }`}
                    >
                      <span aria-hidden="true">{icon}</span>
                      <span className="flex-1">{label}</span>
                      {n > 0 && <span className={`rounded-full px-2 py-0.5 text-xs ${active ? "bg-tang-500 text-white" : "bg-tang-100 text-ink"}`}>{n}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
      <div className="mt-6 hidden rounded-2xl bg-paper-2 p-4 text-xs leading-5 text-mute lg:block">
        Everything you change here shows on the website straight away. Deleting asks you first.
      </div>
    </nav>
  );
}
