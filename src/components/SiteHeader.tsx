import Link from "next/link";
import Logo from "./Logo";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/80 bg-white/90 backdrop-blur-md">
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-1 text-[15px] font-medium text-ink/80 lg:flex">
          {[
            ["/#bai-hoc", "Bài học tuần này"],
            ["/#khoa-hoc", "Khóa học"],
            ["/#vinh-danh", "Vinh danh"],
            ["/tin-tuc?loai=blog", "Blog"],
            ["/giao-vien", "Dành cho giáo viên"],
          ].map(([href, label]) => (
            <Link key={href} href={href} className="rounded-full px-3.5 py-2 transition hover:bg-brand-50 hover:text-brand-700">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/dang-nhap" className="btn-ghost hidden sm:inline-flex">Đăng nhập</Link>
          <Link href="/dang-nhap" className="btn sm:hidden">Đăng nhập</Link>
          <Link href="/hoc-vien" className="btn hidden sm:inline-flex">Đăng ký học</Link>
        </div>
      </div>
    </header>
  );
}
