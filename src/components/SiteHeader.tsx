import Link from "next/link";
import Logo from "./Logo";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-white/85 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm font-medium text-mute md:flex">
          <Link href="/#tin-tuc" className="hover:text-ink">English from the News</Link>
          <Link href="/#vinh-danh" className="hover:text-ink">Vinh danh</Link>
          <Link href="/#lop-hoc" className="hover:text-ink">Lớp học</Link>
          <Link href="/tin-tuc" className="hover:text-ink">Bài viết</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/hoc-vien" className="hidden text-sm font-semibold text-brand-600 hover:text-brand-700 sm:inline">Đăng ký học</Link>
          <Link href="/dang-nhap" className="btn">Đăng nhập</Link>
        </div>
      </div>
    </header>
  );
}
