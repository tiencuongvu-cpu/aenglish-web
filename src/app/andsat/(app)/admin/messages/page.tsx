import { markMessage } from "@/app/andsat/ops";
import Act from "@/components/andsat/Act";
import { timeVi } from "@/lib/andsat/data";
import { requireAdsat } from "@/lib/andsat/site";
import { showPhone } from "@/lib/parent-details";

export const metadata = { title: "Tin nhắn" };
type M = { id: string; name: string; email: string; phone: string | null; body: string; handled: boolean; created_at: string };

export default async function Messages() {
  const { supabase } = await requireAdsat("admin");
  const { data, error } = await supabase.from("messages").select("id, name, email, phone, body, handled, created_at").neq("topic", "course").ilike("body", "[ADSAT]%").order("handled").order("created_at", { ascending: false }).limit(300);
  const list = (data ?? []) as M[];
  return (
    <>
      <div><h1 className="h1">Tin nhắn</h1><p className="mt-2">Tin gửi từ trang Liên hệ của ADSAT. Đơn đăng ký khóa học nằm ở mục Đăng ký học.</p></div>
      {error && <p className="rounded-2xl bg-butter-100 p-4 font-semibold">Chưa đọc được tin nhắn. Hãy tải lại trang.</p>}
      {list.length ? (
        <ul className="space-y-4">{list.map((m) => (
          <li key={m.id} className={`card ${m.handled ? "bg-paper-2" : "border-ink"}`}>
            <div className="flex flex-wrap items-start justify-between gap-3"><p><b>{m.name}</b> <span className="text-mute">{timeVi(m.created_at)}</span></p><Act action={markMessage.bind(null, m.id, !m.handled)} label={m.handled ? "Chưa xong" : "Đánh dấu đã trả lời"} /></div>
            <p className="mt-2 leading-7 whitespace-pre-wrap">{m.body.replace(/^\[ADSAT\]\s*/, "")}</p>
            <p className="mt-3 flex flex-wrap gap-4 text-sm"><a href={`mailto:${m.email}?subject=${encodeURIComponent("ADSAT trả lời bạn")}`} className="font-bold break-all text-brand-700 underline">Trả lời {m.email}</a>{m.phone && <a href={`tel:${m.phone}`} className="font-bold text-brand-700 underline">{showPhone(m.phone)}</a>}</p>
          </li>))}</ul>
      ) : <p className="card">Chưa có tin nhắn nào.</p>}
    </>
  );
}
