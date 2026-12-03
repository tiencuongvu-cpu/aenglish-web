import Link from "next/link";
import Logo from "./Logo";

export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="container-x grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3 lg:col-span-2">
          <Logo />
          <p className="max-w-sm text-sm leading-6 text-mute">
            Chương trình tự biên soạn, bám theo khung CEFR, định hướng các kỳ thi Cambridge English và IELTS.
            Bài học cập nhật từ tin tức mỗi tuần.
          </p>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-semibold">Khám phá</p>
          <Link href="/tin-tuc?loai=news" className="block text-mute hover:text-ink">English from the News</Link>
          <Link href="/tin-tuc?loai=blog" className="block text-mute hover:text-ink">Blog</Link>
          <Link href="/tin-tuc?loai=shoutout" className="block text-mute hover:text-ink">Vinh danh học viên</Link>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-semibold">Tài khoản</p>
          <Link href="/dang-nhap" className="block text-mute hover:text-ink">Đăng nhập</Link>
          <Link href="/hoc-vien" className="block text-mute hover:text-ink">Đăng ký học viên</Link>
          <Link href="/giao-vien" className="block text-mute hover:text-ink">Đăng ký giáo viên</Link>
        </div>
      </div>
      <div className="container-x border-t border-line py-5 text-xs text-mute">
        © {new Date().getFullYear()} An English · anenglish.vn
      </div>
    </footer>
  );
}
