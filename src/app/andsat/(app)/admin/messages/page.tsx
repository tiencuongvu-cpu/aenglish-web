import Link from "next/link";
import { markMessage } from "@/app/andsat/ops";
import Act from "@/components/andsat/Act";
import { timeVi } from "@/lib/andsat/data";
import { requireAdsat } from "@/lib/andsat/site";
import { showPhone } from "@/lib/parent-details";

export const metadata = { title: "Đăng ký và tin nhắn" };
type M = { id: string; name: string; email: string; phone: string | null; body: string; handled: boolean; created_at: string };

export default async function Messages({ searchParams }: { searchParams: Promise<{ tim?: string }> }) {
  const { supabase } = await requireAdsat("admin");
  const all = (await searchParams).tim === "tat-ca";
  const { data } = await supabase.from("messages").select("id, name, email, phone, body, handled, created_at").order("handled").order("created_at", { ascending: false }).limit(300);
  const list = (data ?? []) as M[], own = list.filter((m) => m.body.startsWith("[ADSAT]")), shown = all ? list : own;
  const other = list.filter((m) => !m.handled && !m.body.startsWith("[ADSAT]")).length;
  return (
    <>
      <div><h1 className="h1">Đăng ký và tin nhắn</h1><p className="mt-2">Đơn từ trang <Link href="/andsat/dang-ky" className="font-bold underline">Đăng ký học</Link> của ADSAT hiện ở đây.{!all && other > 0 ? <> Hộp thư Aenglish đang có {other} tin chưa xử lý, <Link href="?tim=tat-ca" className="font-bold underline">xem cả hai</Link>.</> : null}{all && <> <Link href="?" className="font-bold underline">Chỉ xem ADSAT</Link></>}</p></div>
      {shown.length ? <ul className="space-y-4">{shown.map((m) => <li key={m.id} className={`card ${m.handled ? "bg-paper-2" : "border-ink"}`}><div className="flex flex-wrap items-start justify-between gap-3"><p><b>{m.name}</b> <span className="text-mute">{timeVi(m.created_at)}</span></p><span className="flex flex-wrap items-center gap-2">{m.phone && <a href={`tel:${m.phone}`} className="btn-soft">Gọi {showPhone(m.phone)}</a>}<a href={`mailto:${m.email}?subject=${encodeURIComponent("ADSAT trả lời bạn")}`} className="btn-soft">Trả lời email</a><Act action={markMessage.bind(null, m.id, !m.handled)} label={m.handled ? "Mở lại" : "Đã xử lý"} /></span></div><p className="mt-3 whitespace-pre-line">{m.body.replace(/^\[ADSAT\] /, "")}</p></li>)}</ul> : <p>Chưa có đơn nào. Gửi link <Link href="/andsat/dang-ky" className="font-bold underline">aenglish.online/andsat/dang-ky</Link> cho phụ huynh quan tâm.</p>}
    </>
  );
}
