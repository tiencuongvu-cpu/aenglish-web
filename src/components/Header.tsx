import Link from "next/link";
import { signOut } from "@/app/login/actions";

export default function Header({ name, role }: { name: string; role: "teacher" | "student" }) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href={role === "teacher" ? "/teacher" : "/student"} className="text-lg font-bold text-blue-700">
          An English
        </Link>
        <div className="flex items-center gap-3 text-sm">
          <span className="text-slate-600">
            {name || "Tài khoản"} · {role === "teacher" ? "Giáo viên" : "Học viên"}
          </span>
          <form action={signOut}>
            <button className="btn-ghost">Đăng xuất</button>
          </form>
        </div>
      </div>
    </header>
  );
}
