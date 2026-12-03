import Link from "next/link";
import Logo from "./Logo";

export default function SiteFooter() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4 lg:col-span-2">
          <Logo light />
          <p className="max-w-sm text-sm leading-6 text-white/70">
            Chương trình tự biên soạn theo khung CEFR, định hướng các kỳ thi Cambridge English và IELTS. Bài học cập nhật từ
            tin tức mỗi tuần.
          </p>
        </div>
        <div className="space-y-2.5 text-sm">
          <p className="font-bold text-sun-400">Khám phá</p>
          <Link href="/tin-tuc?loai=news" className="block text-white/75 hover:text-white">English from the News</Link>
          <Link href="/tin-tuc?loai=blog" className="block text-white/75 hover:text-white">Blog</Link>
          <Link href="/tin-tuc?loai=shoutout" className="block text-white/75 hover:text-white">Vinh danh học viên</Link>
        </div>
        <div className="space-y-2.5 text-sm">
          <p className="font-bold text-sun-400">Tài khoản</p>
          <Link href="/dang-nhap" className="block text-white/75 hover:text-white">Đăng nhập</Link>
          <Link href="/hoc-vien" className="block text-white/75 hover:text-white">Đăng ký học viên</Link>
          <Link href="/giao-vien" className="block text-white/75 hover:text-white">Đăng ký giáo viên</Link>
        </div>
      </div>
      <div className="container-x flex flex-wrap justify-between gap-2 border-t border-white/10 py-5 text-xs text-white/55">
        <span>© {new Date().getFullYear()} An English · anenglish.vn</span>
        <span>Cambridge English và IELTS là nhãn hiệu của các tổ chức sở hữu tương ứng.</span>
      </div>
    </footer>
  );
}
