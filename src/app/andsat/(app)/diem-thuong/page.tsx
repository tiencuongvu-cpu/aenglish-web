import Link from "next/link";
import { redirect } from "next/navigation";
import { showOnBoard, usePoints as spend } from "@/app/andsat/life-ops";
import Act from "@/components/andsat/Act";
import AdsatHeader from "@/components/andsat/AdsatHeader";
import Badges from "@/components/andsat/Badges";
import { badges, streaks } from "@/lib/andsat/awards";
import { dayVi, resultsOf, today } from "@/lib/andsat/data";
import type { Stats } from "@/lib/andsat/engine";
import { A, requireAdsat } from "@/lib/andsat/site";
import { owed, vndVi } from "@/lib/fees";
import { loadFees } from "@/lib/fees-data";
import { loadPoints } from "@/lib/points-data";

export const metadata = { title: "Điểm thưởng và huy hiệu" };
const RULES: [key: string, name: string, how: string][] = [
  ["study_day", "Ngày học", "5 điểm cho mỗi ngày có làm bài trên ADSAT"],
  ["homework", "Bài thầy cô giao", "15 điểm mỗi bài đã nộp, thêm 10 điểm nếu nộp đúng hạn"],
  ["award", "Thầy cô tặng", "Tới 100 điểm một lần, khi em tiến bộ, cố gắng hoặc giúp bạn"],
];

export default async function Rewards() {
  const { supabase, user, profile } = await requireAdsat("student");
  if (profile.status !== "active") redirect("/andsat/student");
  const [{ data: prog }, results, points, fees, { data: gifts }, { data: me }] = await Promise.all([
    supabase.from("andsat_progress").select("stats").eq("user_id", user.id).maybeSingle(),
    resultsOf(supabase, [user.id], 400),
    loadPoints(supabase),
    loadFees(supabase, { studentId: user.id }),
    supabase.from("points_ledger").select("id, points, kind, reason, created_at").eq("student_id", user.id).eq("kind", "award").order("created_at", { ascending: false }).limit(10),
    supabase.from("profiles").select("points_board").eq("id", user.id).maybeSingle(),
  ]);
  const st = (prog?.stats ?? {}) as Partial<Stats>, run = streaks(st.days, today()), on = (me as { points_board?: boolean } | null)?.points_board !== false;
  // Points can only be used on a bill nobody has paid anything on yet, once per bill.
  const bills = fees.bills.filter((b) => owed(b, fees.payments) > 0 && !fees.payments.some((p) => p.fee_id === b.id) && !b.points_discount);
  return (
    <>
      <AdsatHeader name={profile.full_name} role="student" />
      <main className="container-x space-y-10 py-8 sm:py-10">
        <div><Link href="/andsat/student" className="text-sm font-bold text-brand-700 hover:underline">Trang của tôi</Link><h1 className="h1 mt-2">Điểm thưởng và huy hiệu</h1></div>
        {points ? (
          <section className="card-pop">
            <p className="font-display text-4xl font-bold">{points.balance} điểm</p>
            <p className="mt-2 max-w-2xl">{points.max > 0 ? `100 điểm giảm 1% học phí, nhiều nhất ${points.max}%. ${points.percent ? `Bây giờ bạn được giảm ${points.percent}%.` : `Còn ${points.next} điểm nữa là giảm được 1%.`}` : "Hiện trang chưa đổi điểm sang học phí."}</p>
            {points.percent > 0 && bills.map((b) => <p key={b.id} className="mt-4 flex flex-wrap items-center gap-3">Học phí {b.period}, còn {vndVi(owed(b, fees.payments))} <Act action={spend.bind(null, b.id)} label={`Dùng ${points.percent * 100} điểm, giảm ${points.percent}%`} ask="Điểm đã dùng thì không lấy lại được." yes="Dùng điểm" tell /></p>)}
            <dl className="mt-6 divide-y divide-line border-t border-line">{RULES.map(([k, n, how]) => { const r = points.rows.find((x) => x.rule === k); return <div key={k} className="grid gap-1 py-3 sm:grid-cols-[200px_1fr_110px]"><dt className="font-bold">{n}</dt><dd className="text-sm">{how}</dd><dd className="font-bold sm:text-right">{r?.points ?? 0} điểm</dd></div>; })}</dl>
            {points.spent > 0 && <p className="text-sm text-mute">Đã dùng {points.spent} điểm.</p>}
          </section>
        ) : <p className="card">Chưa đọc được điểm thưởng. Hãy tải lại trang.</p>}
        {(gifts ?? []).length > 0 && <section><h2 className="h2 text-2xl">Thầy cô tặng</h2><ul className="card mt-4 divide-y divide-line">{(gifts ?? []).map((g) => <li key={g.id} className="flex justify-between gap-4 py-3"><span>{g.reason}<span className="block text-sm text-mute">{dayVi(g.created_at)}</span></span><b className="whitespace-nowrap">{g.points} điểm</b></li>)}</ul></section>}
        <section><h2 className="h2 text-2xl">Huy hiệu</h2><p className="mt-1">{run.now > 1 ? `Bạn đang học ${run.now} ngày liền. ` : ""}<a href={A("luyen")} className="font-bold text-brand-700 underline">Luyện tiếp hôm nay</a></p><Badges list={badges(st, results, today())} /></section>
        <section className="card flex flex-wrap items-center justify-between gap-3"><p>Bảng chăm học của lớp {on ? "đang hiện" : "không hiện"} tên bạn.</p><Act action={showOnBoard.bind(null, !on)} label={on ? "Ẩn tên tôi" : "Hiện tên tôi"} /></section>
      </main>
    </>
  );
}
