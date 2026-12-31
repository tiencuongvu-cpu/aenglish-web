import { checkBackup, makeBackup } from "@/app/andsat/ops";
import Act from "@/components/andsat/Act";
import { timeVi } from "@/lib/andsat/data";
import { requireAdsat } from "@/lib/andsat/site";
import { listBackups } from "@/lib/ops/backup";

export const metadata = { title: "Sao lưu" };
export const dynamic = "force-dynamic";
type Run = { id: string; started_at: string; status: string; trigger: string; restore_check: { ok: boolean; checked_at: string } | null; error: string | null };
const size = (n: number) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

export default async function Backups() {
  const { supabase } = await requireAdsat("admin");
  const [res, disk] = await Promise.all([supabase.from("backup_runs").select("id, started_at, status, trigger, restore_check, error").order("started_at", { ascending: false }).limit(14), listBackups()]);
  const runs = (res.data ?? []) as Run[], last = runs.find((r) => r.status === "done"), check = runs.find((r) => r.restore_check)?.restore_check;
  return (
    <>
      <div><h1 className="h1">Sao lưu</h1><p className="mt-2 max-w-3xl">Mỗi ngày máy chủ tự chép toàn bộ dữ liệu ADSAT và Aenglish vào một tệp riêng, giữ 30 ngày gần nhất. Chủ nhật máy thử khôi phục bản mới nhất. Nếu có lỗi, bạn nhận email.</p></div>
      <section className="card">
        <p><b>Bản gần nhất:</b> {last ? timeVi(last.started_at) : "chưa có"}. <b>Thử khôi phục:</b> {check ? (check.ok ? `được, ${timeVi(check.checked_at)}` : "có lỗi, hãy tạo bản mới") : "chưa chạy"}.</p>
        <div className="mt-4 flex flex-wrap gap-3"><Act action={makeBackup} label="Sao lưu ngay" className="btn" tell /><Act action={checkBackup} label="Thử khôi phục" className="btn-ghost" tell /></div>
        <p className="mt-4 text-sm text-mute">Mỗi tuần nên tải bản mới nhất về Google Drive riêng của bạn. Tệp có dữ liệu của mọi học sinh, đừng gửi cho ai.</p>
      </section>
      <section><h2 className="h2 text-2xl">Các bản đã lưu</h2>
        {disk.files.length ? <ul className="card mt-4 divide-y divide-line">{disk.files.map((f) => <li key={f.name} className="flex flex-wrap items-center justify-between gap-3 py-2.5"><span><b>{timeVi(new Date(f.mtime).toISOString())}</b> <span className="text-mute">{size(f.size)}</span></span><a className="btn-soft" href={`/admin/backups/file/${f.name}`} download>Tải về</a></li>)}</ul> : <p className="mt-3">Chưa có bản nào. Bản đầu tiên chạy vài phút sau khi trang khởi động.</p>}
      </section>
      {runs.some((r) => r.status === "failed") && <section><h2 className="h2 text-2xl">Lần chạy bị lỗi</h2><ul className="card mt-4 space-y-2">{runs.filter((r) => r.status === "failed").map((r) => <li key={r.id}><b>{timeVi(r.started_at)}</b> <span lang="en" className="text-sm text-mute">{r.error?.slice(0, 200)}</span></li>)}</ul></section>}
    </>
  );
}
