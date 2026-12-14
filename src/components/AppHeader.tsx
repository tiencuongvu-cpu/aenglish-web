import Link from "next/link";
import Logo from "./Logo";
import { signOut } from "@/app/auth/actions";
import type { Role } from "@/lib/auth";
import { initials } from "@/lib/format";

const ROLE_LABEL: Record<Role, string> = { admin: "Admin", teacher: "Teacher", student: "Student" };

export default function AppHeader({ name, role }: { name: string; role: Role }) {
  const links: [string, string][] =
    role === "student"
      ? [["/student", "My dashboard"], ["/student/work", "My work"], ["/library?type=news", "Lessons"], ["/writing", "IELTS Writing"], ["/speaking", "IELTS Speaking"], ["/books", "IELTS books"], ["/downloads", "Downloads"], ["/level-test", "Level check"]]
      : role === "admin"
        ? [["/admin", "Admin"], ["/teacher", "My classes"], ["/admin/posts", "Posts"], ["/writing", "IELTS Writing"], ["/speaking", "IELTS Speaking"], ["/books", "IELTS books"], ["/", "View website"]]
        : [["/teacher", "My classes"], ["/teacher/posts", "Posts"], ["/library", "Library"], ["/writing", "IELTS Writing"], ["/speaking", "IELTS Speaking"], ["/books", "IELTS books"], ["/downloads", "Downloads"]];
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Logo href={links[0][0]} />
          <nav className="hidden items-center gap-1 text-sm font-bold md:flex">
            {links.map(([href, label]) => (
              <Link key={href} href={href} className="rounded-full px-3 py-1.5 transition hover:bg-ink hover:text-paper">{label}</Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/account" className="group flex items-center gap-3 rounded-full" title="My account: name and email for tasks" aria-label={`My account: ${name || "signed in"}`} data-account-link>
            <span className="hidden text-right sm:block">
              <span className="block text-sm leading-tight font-bold group-hover:underline">{name || "My account"}</span>
              <span className="block text-xs font-semibold text-mute">{ROLE_LABEL[role]} · My account</span>
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-lime-300 text-sm font-extrabold transition group-hover:-translate-y-0.5" aria-hidden="true">
              {initials(name)}
            </span>
          </Link>
          <form action={signOut}>
            <button className="btn-soft">Sign out</button>
          </form>
        </div>
      </div>
      <nav className="container-x flex gap-2 overflow-x-auto pb-2.5 text-sm font-bold md:hidden">
        {links.map(([href, label]) => (
          <Link key={href} href={href} className="rounded-full border border-line bg-white px-3 py-1 whitespace-nowrap">{label}</Link>
        ))}
      </nav>
    </header>
  );
}
