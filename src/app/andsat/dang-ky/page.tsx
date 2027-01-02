import { registerDsat } from "@/app/andsat/ops";
import AdsatLogo from "@/components/andsat/AdsatLogo";
import VForm from "@/components/andsat/VForm";
import { getAdsat, priceOf } from "@/lib/andsat/settings";
import { A } from "@/lib/andsat/site";
import type { DsatCourse } from "@/lib/class-course";
import { vndVi } from "@/lib/fees";

export const metadata = { title: { absolute: "Đăng ký học · ADSAT" }, description: "Đăng ký khóa Digital SAT: ADSAT Basic 1450 hoặc ADSAT Intensive 1600." };

export default async function Register({ searchParams }: { searchParams: Promise<{ khoa?: string }> }) {
  const words = await getAdsat(), pick = (await searchParams).khoa === "1600" ? "S16" : "S15", deal = priceOf(words, pick);
  return (
    <div lang="vi" className="min-h-screen">
      <header className="container-x flex h-16 items-center justify-between"><AdsatLogo /><a href={A()} className="text-sm font-bold underline">Về trang ADSAT</a></header>
      <main className="container-x grid gap-10 py-8 sm:py-14 lg:grid-cols-[2fr_3fr]">
        <div>
          <h1 className="h1">Đăng ký học ADSAT</h1>
          <p className="mt-4 leading-7">Điền vài dòng. {words.contact.reply}</p>
          {deal && deal.pct > 0 && <p className="mt-4 rounded-2xl bg-butter-300 p-4 leading-7"><b>{deal.offer ? `${deal.offer}: giảm` : "Đang giảm"} {deal.pct}% học phí</b>{deal.until && <>, đăng ký tới hết {deal.until.split("-").reverse().map(Number).join("/")}</>}.</p>}
          <p className="mt-4 leading-7">Chưa biết mình ở mức nào thì làm <a href={A("chan-doan")} className="font-bold text-brand-700 underline">bài chẩn đoán</a> trước để biết kỹ năng nào yếu (cần tài khoản miễn phí đã duyệt). Đã thi SAT hoặc làm đề trên Bluebook thì ghi điểm vào đơn.</p>
        </div>
        <VForm action={registerDsat} label="Gửi đăng ký" busyLabel="Đang gửi…" button="btn btn-accent btn-lg" className="card grid gap-4 sm:grid-cols-2">
          <fieldset className="grid gap-3 sm:col-span-2 sm:grid-cols-2"><legend className="label">Khóa</legend>{[["S15", "ADSAT Basic 1450", "12 tuần, đủ 30 kỹ năng"], ["S16", "ADSAT Intensive 1600", "8 tuần, câu khó và cực khó"]].map(([v, t, d]) => <label key={v} className="flex cursor-pointer gap-3 rounded-2xl border-2 border-line p-4 has-[:checked]:border-ink has-[:checked]:bg-butter-100"><input type="radio" name="course" value={v} defaultChecked={v === pick} className="mt-1 h-5 w-5 shrink-0 accent-[#121117]" /><span><b>{t}</b><span className="block text-sm text-ink-2">{d}</span>{(() => { const p = priceOf(words, v as DsatCourse); return p && <span className="mt-1 block text-sm font-bold">{p.pct > 0 && <s className="mr-1.5 font-normal text-mute">{vndVi(p.list)}</s>}{vndVi(p.now)}</span>; })()}</span></label>)}</fieldset>
          <label><span className="label">Họ tên người liên hệ</span><input name="name" className="input" required maxLength={120} autoComplete="name" /></label>
          <label><span className="label">Họ tên người học (nếu khác)</span><input name="learner" className="input" maxLength={120} /></label>
          <label><span className="label">Số di động</span><input name="phone" type="tel" className="input" required autoComplete="tel" /></label>
          <label><span className="label">Email</span><input name="email" type="email" className="input" required autoComplete="email" /></label>
          <label><span className="label">Điểm SAT hiện tại (nếu có)</span><input name="score" className="input" maxLength={80} /></label>
          <label><span className="label">Dự định thi tháng nào</span><input name="exam" className="input" maxLength={80} /></label>
          <label className="sm:col-span-2"><span className="label">Giờ học được trong tuần</span><input name="times" className="input" maxLength={300} placeholder="Ví dụ: tối thứ ba, sáng chủ nhật" /></label>
          <label className="sm:col-span-2"><span className="label">Muốn nói thêm</span><textarea name="note" className="input min-h-24" maxLength={1500} /></label>
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        </VForm>
      </main>
    </div>
  );
}
