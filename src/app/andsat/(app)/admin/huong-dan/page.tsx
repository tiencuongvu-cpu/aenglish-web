import Link from "next/link";
import { requireAdsat } from "@/lib/andsat/site";

export const metadata = { title: "Hướng dẫn quản trị" };
const WHO: [string, string][] = [
  ["Ai cũng xem được", "Trang chủ, bài học 30 kỹ năng, video, mẹo làm bài, bài chẩn đoán, chương trình hai khóa, đề chính thức của College Board."],
  ["Có tài khoản và đã được duyệt", "Luyện tập, phòng thi thử, toàn bộ sách và PDF, từ vựng, sổ lỗi, tiến độ. Em tự học không cần vào lớp."],
  ["Học sinh trong lớp của khóa", "Bài từng tuần của khóa đó, bài thầy cô giao, buổi học, nhận xét."],
  ["Giáo viên và quản trị", "Sách giáo viên, ra đề, in phiếu, trình chiếu, và mọi lớp mình dạy."],
];
const STEPS: [string, [string, string?, string?][]][] = [
  ["Mở lớp đầu tiên", [["Đặt học phí của hai khóa.", "uu-dai", "Học phí và ưu đãi"], ["Mở lớp, chọn khóa và giáo viên.", "classes", "Lớp ADSAT"], ["Thêm học sinh: xếp từ đơn đăng ký, hoặc tạo tài khoản trong lớp.", "dang-ky-hoc", "Đăng ký học"], ["Trong lớp, mở Lịch để xếp buổi học, rồi Giao bài tuần 1."]]],
  ["Việc mỗi ngày", [["Xem mục Cần xử lý ở trang Tổng quan, làm từ trên xuống.", "", "Tổng quan"], ["Gọi lại người mới đăng ký trong một ngày.", "dang-ky-hoc", "Đăng ký học"], ["Duyệt tài khoản mới: xếp vào lớp, hoặc cho tự học.", "people", "Chờ duyệt"], ["Điểm danh sau mỗi buổi dạy.", "calendar", "Lịch dạy"]]],
  ["Việc mỗi tuần", [["Xem lớp nào nộp bài ít, em nào nghỉ học lâu.", "bao-cao", "Báo cáo lớp"], ["Mở sổ lỗi của từng em, viết một câu nhận xét.", "students", "Tiến độ học sinh"], ["Giao bài tuần mới trong từng lớp.", "classes", "Lớp ADSAT"]]],
  ["Việc mỗi tháng", [["Tạo khoản học phí, ghi các khoản đã nhận, trả giáo viên.", "fees", "Thu, chi"], ["Trong trang của từng em, soạn thư tháng cho phụ huynh, sửa lại rồi gửi.", "danh-sach", "Danh sách"], ["Em nào tiến bộ thì tặng điểm thưởng, hoặc hỏi gia đình rồi đưa lên bảng vàng.", "bang-vang", "Bảng vàng"], ["Xem kỹ năng cả trường đang sai nhiều để chọn bài ôn.", "thong-ke", "Thống kê học liệu"], ["Kiểm tra bản sao lưu.", "sao-luu", "Sao lưu"]]],
];

export default async function Guide() {
  await requireAdsat("admin");
  return (
    <>
      <div><h1 className="h1">Hướng dẫn quản trị</h1><p className="mt-2">Làm theo thứ tự này là trường chạy đều.</p></div>
      <section><h2 className="h2 text-2xl">Ai mở được phần nào</h2><dl className="card mt-4 divide-y divide-line">{WHO.map(([k, v]) => <div key={k} className="grid gap-1 py-3 sm:grid-cols-[240px_1fr]"><dt className="font-bold">{k}</dt><dd>{v}</dd></div>)}</dl></section>
      <div className="grid gap-6 lg:grid-cols-2">{STEPS.map(([t, l]) => <section key={t} className="card"><h2 className="font-display text-xl font-bold">{t}</h2><ol className="mt-3 list-decimal space-y-3 pl-5 leading-7">{l.map(([x, to, name]) => <li key={x}>{x}{name && <> <Link href={`/andsat/admin${to ? `/${to}` : ""}`} className="font-bold text-brand-700 underline">{name}</Link></>}</li>)}</ol></section>)}</div>
    </>
  );
}
