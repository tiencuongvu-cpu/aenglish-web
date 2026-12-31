import Link from "next/link";
import { A } from "@/lib/andsat/site";
import AuthShell from "@/components/andsat/AuthShell";

export const metadata = { title: { absolute: "Không tìm thấy trang · ADSAT" } };

export default function NotFound() {
  return (
    <AuthShell title="Không tìm thấy trang này" lead="Link có thể đã cũ, đã bị thu hồi, hoặc tài khoản của bạn không được mở trang này.">
      <div className="flex flex-wrap gap-3"><a href={A()} className="btn">Về trang ADSAT</a><Link href="/andsat/login" className="btn-ghost">Mở trang của tôi</Link></div>
    </AuthShell>
  );
}
