import Image from "next/image";
import Link from "next/link";
import AdsatLogo from "@/components/andsat/AdsatLogo";
import { InstallCard, InstallHere } from "@/components/andsat/InstallAdsat";
import { ADSAT_APK } from "@/lib/andsat/app";
import { A } from "@/lib/andsat/links";

export const metadata = {
  title: { absolute: "Cài app ADSAT: Android, iPhone, iPad, Mac, Windows" },
  description: "Cài app ADSAT miễn phí để học và luyện Digital SAT trên điện thoại, máy tính bảng và máy tính.",
  alternates: { canonical: "/andsat/cai-app" },
};

function Steps({ items }: { items: React.ReactNode[] }) {
  return (
    <ol className="mt-5 space-y-3">
      {items.map((s, i) => (
        <li key={i} className="flex gap-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-extrabold text-white">{i + 1}</span>
          <span className="pt-0.5">{s}</span>
        </li>
      ))}
    </ol>
  );
}

const FAQ: [string, React.ReactNode][] = [
  ["App và trang web có khác nhau không?", "Không. App mở đúng trang ADSAT, nên tiến độ, sổ lỗi, lớp học và bài được giao giống hệt nhau. Bài mới tự có trong app, bạn không phải cài lại."],
  ["Có phải đăng nhập lại không?", "Đăng nhập một lần trong app. Những lần sau app mở thẳng trang của bạn: học sinh vào trang học, thầy cô vào lớp, quản trị vào trang quản trị."],
  ["Mất mạng có học được không?", "Phần bài học, luyện tập và sổ lỗi vẫn mở được nếu bạn đã mở app khi có mạng. Bài làm lúc mất mạng được gửi lên tài khoản khi có mạng lại. Lớp học trực tuyến, video và trang của thầy cô cần có mạng."],
  ["Khác gì app Aenglish?", "Đây là hai app riêng với hai loại tài khoản riêng. Biểu tượng ADSAT có chữ DSAT màu vàng dưới chữ A."],
  ["Gỡ app thế nào?", "Trên điện thoại, giữ biểu tượng rồi chọn Gỡ hoặc Xóa. Trên Windows, bấm chuột phải vào ADSAT trong menu Start rồi chọn Gỡ cài đặt. Tài khoản và bài làm vẫn còn nguyên."],
];

export default function InstallAdsat() {
  const mb = (ADSAT_APK.bytes / 1_048_576).toLocaleString("vi-VN", { maximumFractionDigits: 1, minimumFractionDigits: 1 });
  const url = <b>aenglish.online/andsat/cai-app</b>;
  return (
    <div lang="vi">
      <header className="container-x flex h-16 items-center justify-between"><AdsatLogo /><a href={A()} className="text-sm font-bold underline">Về trang ADSAT</a></header>
      <main>
        <div className="border-y border-line bg-brand-600 text-white">
          <div className="container-x grid gap-10 py-12 sm:py-16 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h1 className="max-w-2xl text-4xl leading-[1.1] font-extrabold tracking-tight sm:text-5xl">Cài app ADSAT, mở là học ngay</h1>
              <p className="mt-4 max-w-xl text-lg text-white/85">Miễn phí, chạy toàn màn hình trên điện thoại, máy tính bảng và máy tính.</p>
              <InstallHere />
            </div>
            <div className="hidden rounded-3xl bg-white p-5 text-center text-ink md:block">
              <Image src="/andsat/icons/app-qr.svg" alt="Mã QR mở trang cài app ADSAT" width={176} height={176} unoptimized />
              <p className="mt-3 text-sm font-bold">Quét bằng điện thoại</p>
            </div>
          </div>
        </div>
        <div className="container-x grid gap-6 py-10 sm:py-14 lg:grid-cols-2">
          <section id="android" className="card-pop scroll-mt-24">
            <h2 className="h2 text-2xl">Điện thoại và máy tính bảng Android</h2>
            <a href={ADSAT_APK.file} download className="btn btn-accent btn-lg mt-5" data-android-download>Tải app cho Android</a>
            <p className="mt-2 text-sm font-semibold text-mute">Bản {ADSAT_APK.version}, {mb} MB, dùng cho Android 7 trở lên</p>
            <Steps items={[
              <>Bấm <b>Tải app cho Android</b>. Nếu Chrome cảnh báo về loại tệp này, chọn <b>Vẫn tải xuống</b>.</>,
              <>Mở tệp vừa tải. Lần đầu, máy hỏi có cho phép cài từ Chrome không: bấm <b>Cài đặt</b>, bật lên rồi quay lại.</>,
              <>Bấm <b>Cài đặt</b>, rồi <b>Mở</b>.</>,
            ]} />
            <p className="mt-4 text-sm text-mute">Máy cảnh báo như vậy với mọi app tải từ trang web thay vì Google Play. Chỉ cài ADSAT từ aenglish.online.</p>
            <div className="mt-6 border-t border-line pt-5">
              <h3 className="font-extrabold">Không muốn tải tệp?</h3>
              <p className="mt-1">Trong Chrome, bấm <b>⋮</b>, chọn <b>Thêm vào màn hình chính</b>, rồi <b>Cài đặt</b>. App dùng giống hệt.</p>
              <InstallCard on="android" />
            </div>
          </section>
          <section id="iphone" className="card-pop scroll-mt-24">
            <h2 className="h2 text-2xl">iPhone và iPad</h2>
            <p className="mt-2">Không cần tải gì. Safari đưa app ra màn hình chính.</p>
            <Steps items={[
              <>Mở {url} bằng <b>Safari</b>.</>,
              <>Bấm <b>Chia sẻ</b> (ô vuông có mũi tên đi lên). Nếu không thấy, bấm <b>⋯</b> trước.</>,
              <>Kéo xuống, bấm <b>Thêm vào MH chính</b>. Nếu chưa có trong danh sách, bấm <b>Xem thêm</b>.</>,
              <>Nếu thấy <b>Mở dưới dạng ứng dụng web</b> thì để bật. Bấm <b>Thêm</b>.</>,
              <>Mở ADSAT từ màn hình chính và đăng nhập.</>,
            ]} />
          </section>
          <section id="mac" className="card-pop scroll-mt-24">
            <h2 className="h2 text-2xl">Máy Mac</h2>
            <p className="mt-2">Cần macOS Sonoma (14) trở lên. Máy cũ hơn thì dùng Chrome và làm theo phần Windows.</p>
            <InstallCard on="mac" />
            <Steps items={[<>Mở {url} bằng <b>Safari</b>.</>, <>Trên thanh menu, chọn <b>Tệp</b> (File), rồi <b>Thêm vào Dock</b> (Add to Dock).</>, <>Bấm <b>Thêm</b>, rồi mở ADSAT từ Dock.</>]} />
          </section>
          <section id="windows" className="card-pop scroll-mt-24">
            <h2 className="h2 text-2xl">Windows và Chromebook</h2>
            <p className="mt-2">Không cần tải tệp. Trình duyệt cài thẳng, mất vài giây.</p>
            <InstallCard on="windows" />
            <Steps items={[
              <>Mở {url} bằng <b>Edge</b> (có sẵn trên Windows) hoặc <b>Chrome</b>.</>,
              <>Bấm <b>Cài trên máy tính này</b> ở đầu trang.</>,
              <>Trình duyệt hỏi lại: bấm <b>Cài đặt</b>. ADSAT mở trong cửa sổ riêng và có trong menu Start.</>,
            ]} />
            <p className="mt-4 text-sm text-mute">Đã có app Aenglish trên máy vẫn cài được: hai app nằm cạnh nhau.</p>
          </section>
        </div>
        <section className="container-x pb-16" aria-labelledby="hoi">
          <h2 id="hoi" className="h2">Câu hỏi hay gặp</h2>
          <div className="mt-6 divide-y divide-line rounded-2xl border border-line">
            {FAQ.map(([q, a]) => <details key={q} className="p-5"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-2 max-w-3xl">{a}</p></details>)}
          </div>
          <p className="mt-6">Chưa có tài khoản? <Link href="/andsat/join" className="font-bold text-brand-700 underline">Tạo tài khoản học sinh</Link></p>
        </section>
      </main>
    </div>
  );
}
