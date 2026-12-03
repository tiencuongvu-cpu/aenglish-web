import Link from "next/link";
import LevelStrip from "./LevelStrip";
import Logo from "./Logo";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur">
      <div className="hidden bg-navy text-xs text-white/80 sm:block">
        <div className="container-x flex h-9 items-center justify-between">
          <p>Lớp tiếng Anh theo khung CEFR · A2 đến C1 · Luyện thi IELTS</p>
          <div className="flex gap-5">
            <Link href="/giao-vien" className="hover:text-white">Dạy cùng An English</Link>
            <Link href="/tin-tuc?loai=shoutout" className="hover:text-white">Vinh danh học viên</Link>
          </div>
        </div>
      </div>
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-8 text-[15px] font-semibold text-ink lg:flex">
          <Link href="/#tin-tuc" className="hover:text-brand-600">English from the News</Link>
          <Link href="/#khoa-hoc" className="hover:text-brand-600">Khóa học</Link>
          <Link href="/#vinh-danh" className="hover:text-brand-600">Vinh danh</Link>
          <Link href="/tin-tuc?loai=blog" className="hover:text-brand-600">Blog</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/hoc-vien" className="btn-ghost hidden sm:inline-flex">Đăng ký học</Link>
          <Link href="/dang-nhap" className="btn">Đăng nhập</Link>
        </div>
      </div>
      <LevelStrip />
    </header>
  );
}
