import { savePrices } from "@/app/andsat/admin-ops";
import VForm from "@/components/andsat/VForm";
import { getAdsat, priceOf } from "@/lib/andsat/settings";
import { requireAdsat } from "@/lib/andsat/site";
import { DSAT_COURSES, type DsatCourse } from "@/lib/class-course";
import { vndVi } from "@/lib/fees";

export const metadata = { title: "Học phí và ưu đãi" };

export default async function Prices() {
  await requireAdsat("admin");
  const s = await getAdsat(), vn = (n: number) => (n ? n.toLocaleString("vi-VN") : "");
  return (
    <>
      <div><h1 className="h1">Học phí và ưu đãi</h1><p className="mt-2 max-w-2xl">Giá này hiện ở trang giới thiệu hai khóa, trang Đăng ký học, và điền sẵn khi xếp lớp. Để trống thì trang chỉ ghi là ADSAT sẽ báo học phí. Khoản thu đã tạo không đổi theo giá mới.</p></div>
      <ul className="grid gap-4 sm:grid-cols-2">{(Object.keys(DSAT_COURSES) as DsatCourse[]).map((c) => { const p = priceOf(s, c); return <li key={c} className="card"><p className="font-bold">{DSAT_COURSES[c]}</p><p className="mt-2 font-display text-3xl font-bold">{p ? vndVi(p.now) : "Chưa đặt"}</p>{p && p.pct > 0 && <p className="text-sm"><s className="text-mute">{vndVi(p.list)}</s> giảm {p.pct}%{p.offer ? `, ${p.offer}` : ""}{p.until ? `, tới hết ${p.until.split("-").reverse().join("/")}` : ""}</p>}</li>; })}</ul>
      <VForm action={savePrices} label="Lưu giá" reset={false} className="card grid gap-4 sm:grid-cols-2">
        <label><span className="label">Basic 1450, cả khóa</span><input name="S15" className="input" inputMode="numeric" defaultValue={vn(s.price.S15)} placeholder="Ví dụ 6.000.000" /></label>
        <label><span className="label">Intensive 1600, cả khóa</span><input name="S16" className="input" inputMode="numeric" defaultValue={vn(s.price.S16)} placeholder="Ví dụ 8.000.000" /></label>
        <label><span className="label">Giảm bao nhiêu phần trăm</span><input name="pct" type="number" min={0} max={90} className="input" defaultValue={s.price.pct} /></label>
        <label><span className="label">Hết ưu đãi vào ngày</span><input name="until" type="date" className="input" defaultValue={s.price.until} /></label>
        <label className="sm:col-span-2"><span className="label">Tên ưu đãi</span><input name="offer" className="input" maxLength={80} defaultValue={s.price.offer} placeholder="Ví dụ: Ưu đãi đăng ký sớm" /></label>
      </VForm>
    </>
  );
}
