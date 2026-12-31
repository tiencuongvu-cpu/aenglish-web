import { saveNoticeSettings, sendDueNotices, testNotices } from "@/app/andsat/ops";
import Act from "@/components/andsat/Act";
import VForm from "@/components/andsat/VForm";
import { dayVi } from "@/lib/andsat/data";
import { requireAdsat } from "@/lib/andsat/site";
import { collectNotices, getNoticeConfig, type NoticeKind } from "@/lib/notices";

export const metadata = { title: "Email tự động" };
export const dynamic = "force-dynamic";
const KIND: Record<NoticeKind, string> = { homework_late: "Bài quá hạn", fee_soon: "Học phí tới hạn", fee_late: "Học phí quá hạn", report_new: "Báo cáo tháng", class_soon: "Sắp tới giờ học" };
const WHY: [RegExp, string][] = [[/no parent email/, "chưa có email phụ huynh"], [/no parent link/, "chưa tạo link phụ huynh"], [/no email/, "chưa có email"], [/turned them off/, "đã tắt nhận email"], [/parent emails are off/, "đang tắt email cho phụ huynh"], [/not approved/, "chưa duyệt tài khoản"], [/test account/, "tài khoản thử"]];
const KINDS = [["homework", "Bài quá hạn", "Gửi một lần khi bài đã qua hạn mà chưa nộp."], ["fees", "Học phí", "Gửi trước hạn, và thêm một lần nếu quá hạn."], ["classes", "Sắp tới giờ học", "Gửi cho học sinh trước giờ học khoảng 3 tiếng, kèm trang buổi học."], ["reports", "Báo cáo tháng", "Chỉ dùng cho lớp Aenglish. Báo cáo ADSAT luôn mở sẵn ở link phụ huynh."]] as const;

export default async function Emails() {
  const { supabase } = await requireAdsat("admin");
  const cfg = await getNoticeConfig();
  const [{ items, error }, { data: rows }] = await Promise.all([collectNotices({ ...cfg, enabled: true }), supabase.from("notify_log").select("kind, student_id, recipient, status, created_at").order("created_at", { ascending: false }).limit(20)]);
  const mine = items.filter((n) => n.dsat), go = mine.filter((n) => !n.skip), stay = mine.filter((n) => n.skip);
  const log = (rows ?? []) as { kind: NoticeKind; student_id: string; recipient: string; status: string; created_at: string }[];
  const { data: people } = log.length ? await supabase.from("profiles").select("id, full_name").in("id", [...new Set(log.map((l) => l.student_id))]) : { data: [] };
  const names = new Map((people ?? []).map((p) => [p.id as string, p.full_name as string]));
  const who = (r: string) => (r === "parent" ? "phụ huynh" : "học sinh");
  return (
    <>
      <div><h1 className="h1">Email tự động</h1><p className="mt-2 max-w-3xl">Email ngắn nhắc bài, học phí và giờ học. Học sinh nhận tiếng Việt, phụ huynh nhận tiếng Việt kèm tiếng Anh. Mỗi việc chỉ nhắc một lần.</p></div>
      {error && <p className="rounded-2xl bg-butter-100 p-4 font-semibold">Phần này cần bản cập nhật 024 của cơ sở dữ liệu.</p>}
      <VForm action={saveNoticeSettings} label="Lưu" className="card space-y-5" reset={false}>
        <label className="flex items-center gap-3 rounded-2xl border-2 border-ink bg-lime-100 p-4 text-lg font-bold"><input type="checkbox" name="enabled" defaultChecked={cfg.enabled} className="h-5 w-5" />Bật email tự động</label>
        <p className="text-sm">Nút này bật cho cả ADSAT và Aenglish, vì hai trang đang chung một hệ thống gửi email.</p>
        <fieldset className="grid gap-4 sm:grid-cols-2"><legend className="label">Gửi khi nào</legend>{KINDS.map(([k, t, d]) => <label key={k} className="flex items-start gap-3"><input type="checkbox" name={k} defaultChecked={cfg[k]} className="mt-1 h-5 w-5 shrink-0" /><span><b>{t}</b><span className="block text-sm text-mute">{d}</span></span></label>)}</fieldset>
        <label className="flex items-start gap-3"><input type="checkbox" name="parents" defaultChecked={cfg.parents} className="mt-1 h-5 w-5 shrink-0" /><span><b>Gửi cả phụ huynh</b><span className="block text-sm text-mute">Cần có email phụ huynh và link phụ huynh, tạo ở trang của từng em.</span></span></label>
        <label className="block"><span className="label">Nhắc học phí trước hạn</span><select name="feeDaysBefore" defaultValue={String(cfg.feeDaysBefore)} className="input w-32">{[1, 2, 3, 5, 7].map((d) => <option key={d} value={d}>{d} ngày</option>)}</select></label>
      </VForm>
      <div className="flex flex-wrap gap-3"><Act action={testNotices} label="Gửi email mẫu cho tôi" className="btn-ghost" tell />{cfg.enabled && <Act action={sendDueNotices} label="Gửi ngay các email đang chờ" ask="Gửi cho học sinh và phụ huynh ngay bây giờ?" yes="Gửi" className="btn-ghost" tell />}</div>
      <section><h2 className="h2 text-2xl">{cfg.enabled ? "Sắp gửi" : "Sẽ gửi nếu bật"}</h2>
        {go.length ? <ul className="card mt-4 divide-y divide-line">{go.slice(0, 60).map((n) => <li key={`${n.kind}${n.ref}${n.studentId}${n.recipient}`} className="py-2.5"><b>{n.student}</b> ({who(n.recipient)}): {KIND[n.kind]}, {n.about.replace(" today at ", " hôm nay lúc ").replace(" tomorrow at ", " ngày mai lúc ")}</li>)}</ul> : <p className="mt-3">Lúc này không có gì cần nhắc.</p>}
        {stay.length > 0 && <details className="mt-4"><summary className="cursor-pointer font-bold">{stay.length} email không gửi được và lý do</summary><ul className="mt-2 space-y-1 text-sm">{stay.slice(0, 60).map((n) => <li key={`${n.kind}${n.ref}${n.studentId}${n.recipient}`}><b>{n.student}</b> ({who(n.recipient)}): {KIND[n.kind]}, {WHY.find(([r]) => r.test(n.skip!))?.[1] ?? "chưa gửi được"}</li>)}</ul></details>}
      </section>
      {log.length > 0 && <section><h2 className="h2 text-2xl">Đã gửi gần đây</h2><ul className="card mt-4 divide-y divide-line">{log.map((l, i) => <li key={i} className="py-2.5 text-sm">{dayVi(l.created_at)}: <b>{names.get(l.student_id) ?? "Học sinh"}</b> ({who(l.recipient)}), {KIND[l.kind]}{l.status === "sent" ? "" : l.status === "failed" ? ", gửi lỗi" : ", không gửi"}</li>)}</ul></section>}
    </>
  );
}
