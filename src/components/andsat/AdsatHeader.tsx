import Link from "next/link";
import { signOut } from "@/app/auth/actions";
import type { Role } from "@/lib/auth";
import { initials } from "@/lib/format";
import AdsatLogo from "./AdsatLogo";

const ROLE_VI: Record<Role, string> = { admin: "Quản trị", teacher: "Giáo viên", student: "Học sinh" };
const LEARN: [string, string][] = [["/andsat/index.html#hoc", "Bài học"], ["/andsat/index.html#luyen", "Luyện tập"], ["/andsat/index.html#thi-thu", "Thi thử"], ["/andsat/index.html#khoa-hoc", "Khóa học"]];
const LINKS: Record<Role, [string, string][]> = {
  admin: [["/andsat/admin", "Quản trị"], ["/andsat/teacher", "Lớp tôi dạy"], ...LEARN],
  teacher: [["/andsat/teacher", "Lớp của tôi"], ...LEARN, ["/andsat/index.html#giao-vien", "Ra đề và in phiếu"]],
  student: [["/andsat/student", "Trang của tôi"], ["/andsat/index.html#viec", "Bài được giao"], ["/andsat/index.html#so-loi", "Sổ lỗi"], ...LEARN],
};

/** A route that sets the site cookie and redirects, so it needs a normal page load. */
const SWITCH = "/site/aenglish";

/** Header of every signed-in ADSAT page, and of the shared pages while someone works in ADSAT. */
export default function AdsatHeader({ name, role }: { name: string; role: Role }) {
  const item = "rounded-full px-3 py-1.5 transition hover:bg-ink hover:text-paper";
  const link = ([href, label]: [string, string], cls: string) => (href.includes("index.html") ? <a key={href} href={href} className={cls}>{label}</a> : <Link key={href} href={href} className={cls}>{label}</Link>);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur" lang="vi" data-adsat-header>
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <AdsatLogo />
          <nav className="hidden items-center gap-0.5 text-sm font-bold lg:flex" aria-label="ADSAT">{LINKS[role].map((l) => link(l, item))}</nav>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          {role !== "student" && <a href={SWITCH} className="hidden text-sm font-bold whitespace-nowrap text-mute underline sm:inline" title="Mở khu tiếng Anh Aenglish">Sang Aenglish</a>}
          <Link href="/account" className="flex items-center gap-2" aria-label={`Tài khoản: ${name}`}>
            <span className="hidden text-right xl:block"><span className="block text-sm leading-tight font-bold">{name}</span><span className="block text-xs font-semibold text-mute">{ROLE_VI[role]}</span></span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-butter-300 text-sm font-extrabold" aria-hidden="true">{initials(name)}</span>
          </Link>
          <form action={signOut}><button className="btn-soft whitespace-nowrap">Đăng xuất</button></form>
        </div>
      </div>
      <nav className="container-x flex gap-2 overflow-x-auto pb-2.5 text-sm font-bold lg:hidden" aria-label="ADSAT">
        {LINKS[role].map((l) => link(l, "rounded-full border border-line bg-white px-3 py-1.5 whitespace-nowrap"))}
      </nav>
    </header>
  );
}
