/** On a new student's dashboard: the start page of the course, until its steps are done. */
import Link from "next/link";

export default function WelcomeCard({ href, course, done, total }: { href: string; course: string; done: number; total: number }) {
  return (
    <Link href={href} className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border-2 border-ink bg-lime-100 px-4 py-2.5 hover:bg-lime-300" data-welcome-card>
      <span className="text-xl" aria-hidden="true">👋</span>
      <span className="min-w-0 flex-1 basis-56 leading-5">
        <b>Start here: {course}</b>
        <span className="block text-sm text-ink-2">The programme, how to study it and how to use your account. <span lang="vi">Giới thiệu khóa học và cách học.</span></span>
      </span>
      <span className="badge bg-white">{done} of {total} steps done</span>
    </Link>
  );
}
