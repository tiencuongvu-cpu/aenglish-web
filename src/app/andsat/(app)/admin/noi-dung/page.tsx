import { saveWords } from "@/app/andsat/admin-ops";
import VForm from "@/components/andsat/VForm";
import { getAdsat } from "@/lib/andsat/settings";
import { A, requireAdsat } from "@/lib/andsat/site";

export const metadata = { title: "Chữ trên trang" };

export default async function Words() {
  await requireAdsat("admin");
  const s = await getAdsat();
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4"><div className="max-w-2xl"><h1 className="h1">Chữ trên trang</h1><p className="mt-2">Sửa chữ ở đây, không cần sửa mã. Ô nào để trống thì trang dùng chữ có sẵn.</p></div><a href={A()} className="btn-ghost">Xem trang chủ</a></div>
      <VForm action={saveWords} label="Lưu tất cả" reset={false} className="space-y-6">
        <fieldset className="card grid gap-4 sm:grid-cols-2"><legend className="sr-only">Thông báo</legend><h2 className="font-display text-xl font-bold sm:col-span-2">Dòng thông báo trên đầu trang</h2>
          <label className="sm:col-span-2"><span className="label">Nội dung</span><input name="news_text" className="input" maxLength={200} defaultValue={s.news.text} placeholder="Ví dụ: Lớp Basic 1400 khai giảng ngày 12/1" /></label>
          <label><span className="label">Bấm vào thì mở trang</span><input name="news_link" className="input" maxLength={300} defaultValue={s.news.link} placeholder="#khoa-1400" /></label>
          <label><span className="label">Hiện tới hết ngày</span><input name="news_until" type="date" className="input" defaultValue={s.news.until} /></label></fieldset>
        <fieldset className="card grid gap-4"><legend className="sr-only">Trang chủ</legend><h2 className="font-display text-xl font-bold">Trang chủ</h2>
          <label><span className="label">Tiêu đề lớn</span><input name="home_title" className="input" maxLength={120} defaultValue={s.home.title} /></label>
          <label><span className="label">Câu giới thiệu</span><textarea name="home_lead" className="input min-h-24" maxLength={400} defaultValue={s.home.lead} /></label></fieldset>
        <fieldset className="card grid gap-4"><legend className="sr-only">Liên hệ và học phí</legend><h2 className="font-display text-xl font-bold">Liên hệ, đăng ký và đóng học phí</h2>
          <label><span className="label">Câu hẹn trả lời ở trang Đăng ký học</span><input name="reply" className="input" maxLength={300} defaultValue={s.contact.reply} /></label>
          <label><span className="label">Giờ làm việc, hiện ở trang Liên hệ</span><textarea name="hours" className="input min-h-20" maxLength={200} defaultValue={s.contact.hours} placeholder="Ví dụ: Thứ hai tới thứ bảy, 9 giờ tới 20 giờ" /></label>
          <label><span className="label">Cách đóng học phí, hiện cạnh khoản thu của học sinh và phụ huynh</span><textarea name="pay" className="input min-h-28" maxLength={600} defaultValue={s.pay.how} /></label></fieldset>
      </VForm>
    </>
  );
}
