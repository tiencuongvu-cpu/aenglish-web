import Link from "next/link";
import { contactDsat } from "@/app/andsat/ops";
import AdsatLogo from "@/components/andsat/AdsatLogo";
import VForm from "@/components/andsat/VForm";
import { getAdsat } from "@/lib/andsat/settings";
import { A } from "@/lib/andsat/site";

export const metadata = { title: { absolute: "Liên hệ · ADSAT" }, description: "Hỏi ADSAT về khóa học, lịch học, học phí hoặc cách dùng trang." };

export default async function Contact() {
  const { contact } = await getAdsat();
  return (
    <div lang="vi" className="min-h-screen">
      <header className="container-x flex h-16 items-center justify-between"><AdsatLogo /><a href={A()} className="text-sm font-bold underline">Về trang ADSAT</a></header>
      <main className="container-x grid gap-10 py-8 sm:py-14 lg:grid-cols-[2fr_3fr]">
        <div><h1 className="h1">Liên hệ ADSAT</h1><p className="mt-4 leading-7">Hỏi về khóa học, lịch học, học phí hoặc cách dùng trang. Muốn vào lớp luôn thì điền <Link href="/andsat/dang-ky" className="font-bold text-brand-700 underline">đơn đăng ký học</Link>.</p>{contact.hours && <p className="mt-4 leading-7 whitespace-pre-line">{contact.hours}</p>}</div>
        <VForm action={contactDsat} label="Gửi tin" busyLabel="Đang gửi…" button="btn btn-accent btn-lg" className="card grid gap-4 sm:grid-cols-2">
          <label><span className="label">Họ và tên</span><input name="name" className="input" required maxLength={120} autoComplete="name" /></label>
          <label><span className="label">Email</span><input name="email" type="email" className="input" required maxLength={200} autoComplete="email" /></label>
          <label className="sm:col-span-2"><span className="label">Số di động (nếu muốn được gọi lại)</span><input name="phone" type="tel" className="input" autoComplete="tel" /></label>
          <label className="sm:col-span-2"><span className="label">Nội dung</span><textarea name="body" className="input min-h-36" required maxLength={3000} /></label>
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        </VForm>
      </main>
    </div>
  );
}
