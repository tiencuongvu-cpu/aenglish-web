"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

type Item = [href: string, label: string, badge?: "waiting" | "messages"];
const GROUPS: [string, Item[]][] = [
  ["Hôm nay", [["/andsat/admin", "Tổng quan"], ["/andsat/admin/calendar", "Lịch dạy"], ["/andsat/admin/messages", "Đăng ký, tin nhắn", "messages"]]],
  ["Con người", [["/andsat/admin/people", "Học sinh, giáo viên", "waiting"], ["/andsat/admin/students", "Tiến độ học sinh"]]],
  ["Lớp và học phí", [["/andsat/admin/classes", "Lớp ADSAT"], ["/andsat/admin/fees", "Học phí, doanh thu"]]],
  ["Học liệu", [["/andsat/admin/bank", "Ngân hàng câu hỏi"], ["/andsat/index.html#khoa-hoc", "Hai khóa học"], ["/andsat/index.html#giao-vien", "Ra đề và in phiếu"], ["/andsat/index.html#de-chinh-thuc", "Đề chính thức"]]],
  ["Hệ thống", [["/andsat/admin/email", "Email tự động"], ["/andsat/admin/sao-luu", "Sao lưu"]]],
];

export default function AdsatAdminNav({ waiting, messages }: { waiting: number; messages: number }) {
  const path = usePathname();
  const n = { waiting, messages };
  const row = useRef<HTMLUListElement>(null);
  // On a phone the menu is one long row: bring the current page into view.
  useEffect(() => {
    const ul = row.current, on = ul?.querySelector<HTMLElement>("[aria-current]");
    if (ul && on) ul.scrollLeft = on.getBoundingClientRect().left - ul.getBoundingClientRect().left + ul.scrollLeft - 16;
  }, [path]);
  return (
    <nav aria-label="Quản trị ADSAT" lang="vi" className="lg:sticky lg:top-24 lg:self-start">
      <ul ref={row} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:block lg:space-y-5 lg:overflow-visible lg:px-0">
        {GROUPS.map(([group, items]) => (
          <li key={group} className="shrink-0">
            <p className="mb-2 hidden text-sm font-bold text-mute lg:block">{group}</p>
            <ul className="flex gap-2 lg:flex-col lg:gap-1" aria-label={group}>
              {items.map(([href, label, b]) => {
                const on = href === "/andsat/admin" ? path === href : path.startsWith(href);
                const cls = `flex items-center gap-2 rounded-2xl border-2 px-3.5 py-2 text-sm font-bold whitespace-nowrap transition ${on ? "border-ink bg-ink text-paper" : "border-transparent hover:border-ink hover:bg-white"}`;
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
