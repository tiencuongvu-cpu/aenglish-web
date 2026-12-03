import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">An English</p>
      <h1 className="mt-2 text-4xl font-bold leading-tight">
        Học tiếng Anh theo chuẩn CEFR, cập nhật từ tin tức mỗi tuần
      </h1>
      <p className="mt-4 text-lg text-slate-600">
        Lớp học, bài tập, tài liệu và tiến độ của bạn ở cùng một nơi. Chương trình tự biên soạn, bám theo
        khung CEFR, định hướng các kỳ thi Cambridge English và IELTS.
      </p>
      <div className="mt-8">
        <Link href="/login" className="btn">
          Đăng nhập
        </Link>
      </div>
    </main>
  );
}
