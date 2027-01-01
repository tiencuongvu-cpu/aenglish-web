import Link from "next/link";
import { ResultTable } from "@/components/andsat/bits";
import { RESULT_COLS, type Result } from "@/lib/andsat/data";
import type { createClient } from "@/lib/supabase/server";

const PAGE = 30;
/** Every set and test this student ever finished, newest first. Each line opens the whole paper with its corrections. */
export default async function AllWork({ supabase, studentId, page, base }: { supabase: Awaited<ReturnType<typeof createClient>>; studentId: string; page: string | undefined; base: string }) {
  const p = Math.max(1, Math.floor(Number(page)) || 1);
  const { data, count, error } = await supabase.from("andsat_results").select(RESULT_COLS, { count: "exact" }).eq("user_id", studentId).order("created_at", { ascending: false }).range((p - 1) * PAGE, p * PAGE - 1);
  const list = (data ?? []) as Result[], last = Math.max(1, Math.ceil((count ?? 0) / PAGE));
  if (error && p === 1) return <p className="card">Chưa đọc được các bài đã làm. Hãy tải lại trang.</p>;
  return (
    <section className="space-y-4">
      <p>{count ? `${count} bài, lưu trong tài khoản và trong bản sao lưu mỗi ngày. Bấm tên bài để xem lại từng câu và lời chữa.` : "Chưa có bài nào. Làm xong một bài là bài tự vào đây."}</p>
      {list.length > 0 && <div className="card"><ResultTable list={list} /></div>}
      {last > 1 && <p className="flex items-center gap-3">{p > 1 && <Link className="btn-soft" href={`${base}?trang=${p - 1}`}>Mới hơn</Link>}<span>Trang {p} trên {last}</span>{p < last && <Link className="btn-soft" href={`${base}?trang=${p + 1}`}>Cũ hơn</Link>}</p>}
    </section>
  );
}
