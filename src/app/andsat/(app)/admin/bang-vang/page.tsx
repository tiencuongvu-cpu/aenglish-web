import Link from "next/link";
import { addStar, removeStar } from "@/app/andsat/life-ops";
import Act from "@/components/andsat/Act";
import VForm from "@/components/andsat/VForm";
import { getAdsat } from "@/lib/andsat/settings";
import { requireAdsat } from "@/lib/andsat/site";

export const metadata = { title: "Bảng vàng" };

export default async function StarsAdmin() {
  await requireAdsat("admin");
  const { list } = (await getAdsat()).stars;
  return (
    <>
      <div><h1 className="h1">Bảng vàng</h1><p className="mt-2 max-w-2xl">Khen công khai một học sinh. Ai mở trang ADSAT cũng đọc được, nên chỉ ghi tên gọi và hỏi gia đình trước. <Link href="/andsat/bang-vang" className="font-bold text-brand-700 underline">Xem trang</Link></p></div>
      <VForm action={addStar} label="Đưa lên bảng vàng" className="card grid gap-4 sm:grid-cols-2">
        <label><span className="label">Tên gọi</span><input name="name" className="input" required maxLength={60} placeholder="Ví dụ: Minh Anh, lớp 11" /></label>
        <label><span className="label">Thành tích</span><input name="what" className="input" required maxLength={120} placeholder="Ví dụ: Tăng 180 điểm trong 6 tuần" /></label>
        <label className="sm:col-span-2"><span className="label">Lời khen của thầy cô</span><textarea name="note" className="input min-h-24" maxLength={300} /></label>
        <label className="flex min-h-11 items-center gap-3 sm:col-span-2"><input type="checkbox" name="agree" className="h-5 w-5" /><span>Gia đình đã đồng ý cho hiện tên và thành tích.</span></label>
      </VForm>
      {list.length > 0 && <ul className="card divide-y divide-line">{list.map((s) => <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 py-3"><div><b>{s.name}</b><p className="text-sm">{s.what}</p></div><Act action={removeStar.bind(null, s.id)} label="Gỡ xuống" ask="Gỡ khỏi bảng vàng?" yes="Gỡ" /></li>)}</ul>}
    </>
  );
}
