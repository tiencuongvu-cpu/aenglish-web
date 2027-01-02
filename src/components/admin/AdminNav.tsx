"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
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

const isOn = (href: string, path: string, tab: string | null) => {
  const [base, query] = href.split("?");
  return href === "/admin" ? path === "/admin" : query ? path === base && (tab ?? "students") === new URLSearchParams(query).get("tab") : path.startsWith(base);
};

/**
 * Admin menu. On big screens it fits one screen: the group you are in is open, the others show their name and how
 * much waits there, and "Find a page" goes straight to any page. On phones it is one scrolling row.
 */
export default function AdminNav({ badges }: { badges: Badges }) {
  const path = usePathname();
  const tab = useSearchParams().get("tab");
  const here = GROUPS.find(([, items]) => items.some(([href]) => isOn(href, path, tab)))?.[0] ?? "Today";
  const [open, setOpen] = useState<string[]>([]);
  const [find, setFind] = useState("");
  const row = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const on = row.current?.querySelector("[aria-current]"); // the page you are on stays in sight on a phone
    if (on && row.current) row.current.scrollLeft += on.getBoundingClientRect().left - row.current.getBoundingClientRect().left - 16;
  }, [path, tab]);
  const q = find.trim().toLowerCase();
  const item = ([href, label, icon, badge]: Item) => {
    const active = isOn(href, path, tab);
    const n = badge ? badges[badge] : 0;
    return (
      <li key={href} className="shrink-0">
        <Link href={href} onClick={() => setFind("")} aria-current={active ? "page" : undefined} className="dash-page">
          <span aria-hidden="true">{icon}</span>
          <span className="flex-1">{label}</span>
          {n > 0 && <span className="dash-badge">{n}</span>}
        </Link>
      </li>
    );
  };
  const found = q ? GROUPS.flatMap(([, items]) => items).filter(([, label]) => label.toLowerCase().includes(q)) : [];
  return (
    <nav aria-label="Admin" className="min-w-0 lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:self-start lg:overflow-y-auto">
      <div className="lg:hidden">
        <ul ref={row} className="dash-row">{GROUPS.flatMap(([, items]) => items).map(item)}</ul>
      </div>
      <div className="hidden space-y-1 lg:block" data-side>
        <input type="search" value={find} onChange={(e) => setFind(e.target.value)} placeholder="Find a page" aria-label="Find a page" className="input mb-2 !rounded-lg !px-3 !py-1.5 !text-sm" />
        {q ? (
          <ul className="dash-row">{found.length ? found.map(item) : <li className="px-3 py-2 text-sm text-mute">No page with that name.</li>}</ul>
        ) : (
          GROUPS.map(([group, items]) => {
            const shown = group === here || open.includes(group);
            const n = items.reduce((t, [, , , b]) => t + (b ? badges[b] : 0), 0);
            return (
              <div key={group}>
                <button type="button" aria-expanded={shown} disabled={group === here} onClick={() => setOpen((o) => (o.includes(group) ? o.filter((g) => g !== group) : [...o, group]))} className="flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-left text-xs font-extrabold tracking-wide text-mute uppercase enabled:cursor-pointer enabled:hover:bg-paper-2">
                  <span className="flex-1">{group}</span>
                  {!shown && n > 0 && <span className="dash-badge">{n}</span>}
                  {group !== here && <span aria-hidden="true">{shown ? "▾" : "▸"}</span>}
                </button>
                {shown && <ul className="dash-row">{items.map(item)}</ul>}
              </div>
            );
          })
        )}
        <p className="px-3 pt-3 text-xs leading-5 text-mute">Everything you change here shows on the website straight away. Deleting asks you first.</p>
      </div>
    </nav>
  );
}
