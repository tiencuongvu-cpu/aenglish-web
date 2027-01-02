"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

type Badge = "waiting" | "messages" | "regs";
type Item = [href: string, label: string, badge?: Badge];
const GROUPS: [string, Item[]][] = [
  ["Hôm nay", [["/andsat/admin", "Tổng quan"], ["/andsat/admin/calendar", "Lịch dạy"], ["/andsat/admin/dang-ky-hoc", "Đăng ký học", "regs"], ["/andsat/admin/messages", "Tin nhắn", "messages"]]],
  ["Con người", [["/andsat/admin/people", "Chờ duyệt", "waiting"], ["/andsat/admin/danh-sach", "Danh sách"], ["/andsat/admin/giao-vien", "Giáo viên"], ["/andsat/admin/students", "Tiến độ học sinh"]]],
  ["Lớp và học phí", [["/andsat/admin/classes", "Lớp ADSAT"], ["/andsat/admin/bao-cao", "Báo cáo lớp"], ["/andsat/admin/fees", "Thu, chi"], ["/andsat/admin/uu-dai", "Học phí và ưu đãi"]]],
  ["Học liệu", [["/andsat/admin/bank", "Ngân hàng câu hỏi"], ["/andsat/admin/thong-ke", "Thống kê học liệu"], ["/andsat/index.html#giao-vien", "Ra đề và in phiếu"], ["/andsat/index.html#sach", "Tủ sách"], ["/andsat/index.html#khoa-hoc", "Hai khóa học"], ["/andsat/index.html#de-chinh-thuc", "Đề chính thức"]]],
  ["Trang web", [["/andsat/admin/noi-dung", "Chữ trên trang"], ["/andsat/admin/bang-vang", "Bảng vàng"], ["/andsat/admin/email", "Email tự động"]]],
  ["Hệ thống", [["/andsat/admin/sao-luu", "Sao lưu"], ["/andsat/admin/don-dep", "Dọn dẹp"], ["/andsat/admin/huong-dan", "Hướng dẫn"]]],
];

export default function AdsatAdminNav({ n }: { n: Record<Badge, number> }) {
  const path = usePathname();
  const row = useRef<HTMLUListElement>(null);
  // On a phone the menu is one long row: bring the current page into view.
  useEffect(() => {
    const ul = row.current, on = ul?.querySelector<HTMLElement>("[aria-current]");
    if (ul && on) ul.scrollLeft = on.getBoundingClientRect().left - ul.getBoundingClientRect().left + ul.scrollLeft - 16;
  }, [path]);
  return (
    <nav aria-label="Quản trị ADSAT" lang="vi" className="lg:sticky lg:top-16 lg:max-h-[calc(100dvh-4.1rem)] lg:self-start lg:overflow-y-auto lg:py-4 lg:pr-1 [scrollbar-width:thin]">
      <ul ref={row} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:block lg:space-y-5 lg:overflow-visible lg:px-0">
        {GROUPS.map(([group, items]) => (
          <li key={group} className="shrink-0">
            <p className="mb-2 hidden text-sm font-bold text-mute lg:block">{group}</p>
            <ul className="flex gap-2 lg:flex-col lg:gap-1" aria-label={group}>
              {items.map(([href, label, b]) => {
                const on = href === "/andsat/admin" ? path === href : path.startsWith(href);
                const cls = `flex items-center gap-2 rounded-2xl border-2 px-3.5 py-1.5 text-sm font-bold whitespace-nowrap transition ${on ? "border-ink bg-ink text-paper" : "border-transparent hover:border-ink hover:bg-white"}`;
                const inner = <><span className="flex-1">{label}</span>{b && n[b] > 0 && <span className={`rounded-full px-2 py-0.5 text-xs ${on ? "bg-tang-500 text-white" : "bg-tang-100 text-ink"}`}>{n[b]}</span>}</>;
                return <li key={href} className="shrink-0">{href.includes("index.html") ? <a href={href} className={cls}>{inner}</a> : <Link href={href} className={cls} aria-current={on ? "page" : undefined}>{inner}</Link>}</li>;
              })}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  );
}
