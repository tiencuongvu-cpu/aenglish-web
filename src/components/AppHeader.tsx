import Link from "next/link";
import LevelStrip from "./LevelStrip";
import Logo from "./Logo";
import { signOut } from "@/app/auth/actions";
import type { Role } from "@/lib/auth";

const ROLE_LABEL: Record<Role, string> = { admin: "Quản trị", teacher: "Giáo viên", student: "Học viên" };

export default function AppHeader({ name, role }: { name: string; role: Role }) {
  const links: [string, string][] =
    role === "student"
      ? [["/student", "Trang của tôi"], ["/tin-tuc", "Bài học tin tức"]]
      : role === "admin"
        ? [["/quan-tri", "Quản trị"], ["/teacher", "Lớp của tôi"], ["/teacher/bai-viet", "Bài viết"]]
        : [["/teacher", "Lớp của tôi"], ["/teacher/bai-viet", "Bài viết"]];
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Logo href={links[0][0]} />
          <nav className="hidden items-center gap-6 text-sm font-medium text-mute md:flex">
            {links.map(([href, label]) => (
              <Link key={href} href={href} className="hover:text-brand-700">{label}</Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-semibold leading-tight">{name || "Tài khoản"}</p>
            <p className="text-xs text-mute">{ROLE_LABEL[role]}</p>
          </div>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-sm font-bold text-sun-400">
            {(name || "?").trim().split(/\s+/).pop()?.[0]?.toUpperCase()}
          </span>
          <form action={signOut}>
            <button className="btn-ghost px-3 py-1.5">Đăng xuất</button>
          </form>
        </div>
      </div>
      <nav className="container-x flex gap-5 overflow-x-auto pb-2 text-sm font-medium text-mute md:hidden">
        {links.map(([href, label]) => (
          <Link key={href} href={href} className="whitespace-nowrap hover:text-ink">{label}</Link>
        ))}
      </nav>
      <LevelStrip />
    </header>
  );
}
