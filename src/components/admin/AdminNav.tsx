"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS: [string, string, string, keyof Badges | null][] = [
  ["/admin", "Overview", "🏠", null],
  ["/admin/posts", "Posts & lessons", "📰", "posts"],
  ["/admin/calendar", "Calendar", "🗓️", null],
  ["/admin/stats", "Lesson views", "📊", null],
  ["/admin/ielts", "IELTS questions", "🎓", null],
  ["/admin/site", "Site text", "✏️", null],
  ["/admin/people", "People", "👥", "people"],
  ["/admin/progress", "Student progress", "📈", null],
  ["/admin/classes", "Classes", "🏫", null],
  ["/admin/teachers", "Teachers", "🧑‍🏫", null],
  ["/admin/report", "Class report", "📋", null],
  ["/admin/fees", "Fees", "💵", null],
  ["/admin/calibration", "AI marking check", "🎯", null],
  ["/admin/game", "Pig Talk", "🐷", null],
  ["/admin/registrations", "Registrations", "📝", "registrations"],
  ["/admin/messages", "Messages", "✉️", "messages"],
  ["/admin/email", "Weekly email", "📬", null],
  ["/admin/backups", "Backups", "🛟", null],
  ["/admin/cleanup", "Clean up", "🧹", null],
];
type Badges = { posts: number; messages: number; people: number; registrations: number };

/** Admin menu: a column on big screens, a scrolling row on phones. */
export default function AdminNav({ badges }: { badges: Badges }) {
  const path = usePathname();
  return (
    <nav aria-label="Admin" className="lg:sticky lg:top-24 lg:self-start">
      <p className="eyebrow mb-3 hidden lg:block">Admin</p>
      <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
        {ITEMS.map(([href, label, icon, badge]) => {
          const active = href === "/admin" ? path === "/admin" : path.startsWith(href);
          const n = badge ? badges[badge] : 0;
          return (
            <li key={href} className="shrink-0">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-2.5 rounded-2xl border-2 px-3.5 py-2.5 text-sm font-bold whitespace-nowrap transition ${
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
      <div className="mt-6 hidden rounded-2xl bg-paper-2 p-4 text-xs leading-5 text-mute lg:block">
        Everything you change here shows on the website straight away. Deleting asks you first.
      </div>
    </nav>
  );
}
