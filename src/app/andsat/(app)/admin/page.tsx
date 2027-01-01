import Link from "next/link";
import { createDsatClass } from "@/app/andsat/actions";
import NewClassForm from "@/components/andsat/NewClassForm";
import { NeedsUpdate, ResultTable } from "@/components/andsat/bits";
import TodayLessons from "@/components/andsat/TodayLessons";
import { addToTotals, emptyTotals, receivedInMonth, vndVi } from "@/lib/fees";
import { loadFees } from "@/lib/fees-data";
import { dayStart, daysAgo, dsatClasses, lessonsOf, plusDays, today, untaken, lastVi, membersOf, progressOf, resultsOf, week } from "@/lib/andsat/data";
import { toGrade } from "@/lib/andsat/hand-in";
import { getAdsat } from "@/lib/andsat/settings";
import { requireAdsat } from "@/lib/andsat/site";
import { DSAT_COURSES } from "@/lib/class-course";
import { schoolReport } from "@/lib/school-report";

export const metadata = { title: "Quản trị" };
const Go = (p: string) => `/andsat/admin${p ? `/${p}` : ""}`;

export default async function AdminHome() {
  const { supabase, user, profile } = await requireAdsat("admin");
  const count = (role: string, status: string) => supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", role).eq("status", status).then((r) => r.count ?? 0);
  const msgs = (course: boolean) => { const q = supabase.from("messages").select("id", { count: "exact", head: true }).ilike("body", "[ADSAT]%"); return (course ? q.eq("topic", "course").eq("status", "new") : q.neq("topic", "course").eq("handled", false)).then((r) => r.count ?? 0); };
  const [classes, { ready, map }, results, waitS, waitT, allS, { data: teachers }, regs, mail, report, words] = await Promise.all([
    dsatClasses(supabase), progressOf(supabase), resultsOf(supabase, null, 200),
    count("student", "pending"), count("teacher", "pending"), count("student", "active"),
    supabase.from("profiles").select("id, full_name").in("role", ["teacher", "admin"]).eq("status", "active").order("full_name"),
    msgs(true), msgs(false), schoolReport(supabase), getAdsat(),
  ]);
  const cids = classes.map((c) => c.id);
  const [members, lessons, toMark, fee] = await Promise.all([membersOf(supabase, cids), lessonsOf(supabase, cids, dayStart(today()), dayStart(plusDays(today(), 7))), untaken(supabase, cids), loadFees(supabase, { classIds: cids })]);
  const grade = (await toGrade(supabase, cids)).reduce((a, x) => a + x.n, 0);
  const names = new Map(members.map((m) => [m.id, m.full_name]));
  const others = [...new Set(results.map((r) => r.user_id))].filter((x) => !names.has(x));
  if (others.length) {
    const { data } = await supabase.from("profiles").select("id, full_name").in("id", others);
    (data ?? []).forEach((p) => names.set(p.id as string, p.full_name as string));
  }
  const inClass = [...new Set(members.map((m) => m.id))];
  const quiet = inClass.filter((x) => (week(map.get(x)?.stats).last ?? "") < daysAgo(5));
  const money = emptyTotals(), owes = new Map<string, number>();
  for (const b of fee.bills) { addToTotals(money, b, fee.payments, today()); const t = addToTotals(emptyTotals(), b, fee.payments, today()); if (b.class_id && t.owed) owes.set(b.class_id, (owes.get(b.class_id) ?? 0) + t.owed); }
  const row = new Map(report.classes.map((c) => [c.id, c]));
  const due = report.classes.reduce((a, c) => a + c.expected, 0), done = report.classes.reduce((a, c) => a + c.handedDue, 0);
  const active = inClass.filter((x) => week(map.get(x)?.stats).n > 0).length;
  const weekN = [...map.values()].reduce((a, v) => a + week(v.stats).n, 0);
  // Everything that waits on the admin, most urgent first.
  const todo = ([
    [regs, "đơn đăng ký học mới", "Gọi và xếp lớp", "dang-ky-hoc"],
    [waitS, "học sinh chờ duyệt", "Duyệt", "people"],
    [waitT, "giáo viên chờ duyệt", "Duyệt", "people"],
    [money.overdueBills, "khoản học phí quá hạn", "Xem", "fees"],
    [mail, "tin nhắn chưa trả lời", "Trả lời", "messages"],
    [toMark.length, "buổi học chưa điểm danh", "Xem lịch", "calendar"],
    [grade, "bài tự luận chờ chấm", "Chấm bài", "/andsat/teacher/cham-bai"],
    [classes.filter((c) => !c.confirmed).length, "lớp chờ xác nhận khóa", "Xác nhận", "classes"],
    [quiet.length, "học sinh nghỉ học từ 5 ngày", "Xem báo cáo", "bao-cao"],
    [words.price.S15 && words.price.S16 ? 0 : 1, "việc cài đặt: chưa nhập học phí của khóa", "Nhập giá", "uu-dai"],
  ] as [number, string, string, string][]).filter(([n]) => n > 0);
  const tiles: [string, string | number, string][] = [
    ["Học sinh", allS, "danh-sach"], ["Trong lớp, học tuần này", `${active}/${inClass.length}`, "students"],
    ["Câu làm tuần này", weekN.toLocaleString("vi-VN"), "thong-ke"], ["Nộp bài đúng yêu cầu", due ? `${Math.round((done / due) * 100)}%` : "Chưa có hạn", "bao-cao"],
    ["Giáo viên", (teachers ?? []).length, "giao-vien"], ["Lớp", classes.length, "classes"],
    ["Thu tháng này", vndVi(receivedInMonth(fee.bills, fee.payments, today().slice(0, 7))), "fees"], ["Còn phải thu", vndVi(money.owed), "fees"],
  ];
  const quick: [string, string][] = [[Go("classes#mo-lop"), "Mở lớp mới"], [Go("giao-vien#them"), "Thêm giáo viên"], [Go("fees"), "Ghi học phí"], [Go("noi-dung"), "Đăng thông báo"], ["/andsat/index.html#giao-vien", "Ra đề, in phiếu"], [Go("huong-dan"), "Hướng dẫn"]];
  const th = "py-2 pr-4 font-semibold", td = "py-2.5 pr-4";
  return (
    <>
      <div><h1 className="h1">Chào {profile.full_name.split(" ").at(-1)}</h1><p className="mt-2">Toàn trường ADSAT hôm nay.</p></div>
      {!ready && <NeedsUpdate />}
      <section className="card-pop" data-can-xu-ly>
        <h2 className="font-display text-2xl font-bold">{todo.length ? "Cần xử lý" : "Không có việc nào đang chờ"}</h2>
        {todo.length > 0 && <ul className="mt-3 divide-y divide-line">{todo.map(([n, what, act, to]) => <li key={what} className="flex flex-wrap items-center justify-between gap-3 py-2.5"><span><b className="mr-2 inline-flex min-w-8 justify-center rounded-full bg-tang-100 px-2 py-0.5">{n}</b>{what}</span><Link href={to.startsWith("/") ? to : Go(to)} className="btn-soft">{act}</Link></li>)}</ul>}
      </section>
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {tiles.map(([l, v, h]) => <Link key={l} href={Go(h)} className="card p-4 hover:border-ink"><dt className="text-sm text-mute">{l}</dt><dd className="mt-1 font-display text-xl font-bold sm:text-2xl">{v}</dd></Link>)}
      </dl>
      {classes.length > 0 && <TodayLessons lessons={lessons} toMark={toMark} names={new Map(classes.map((c) => [c.id, c.name]))} />}
      <section>
        <h2 className="h2 text-2xl">Các lớp</h2>
        {classes.length ? (
          <div className="card mt-4 overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="text-mute">{["Lớp", "Khóa", "Học sinh", "Học tuần này", "Nộp bài", "Còn nợ học phí"].map((x) => <th key={x} className={th}>{x}</th>)}</tr></thead>
            <tbody className="divide-y divide-line">{classes.map((c) => { const m = members.filter((x) => x.class_id === c.id), r = row.get(c.id); return <tr key={c.id}><td className={td}><Link href={`/andsat/teacher/classes/${c.id}`} className="font-bold underline">{c.name}</Link></td><td className={`${td} whitespace-nowrap`}>{DSAT_COURSES[c.course].replace("ADSAT ", "")}</td><td className={td}>{m.length}</td><td className={td}>{m.filter((x) => week(map.get(x.id)?.stats).n).length}</td><td className={td}>{r?.expected ? `${Math.round((r.handedDue / r.expected) * 100)}%` : "Chưa có hạn"}</td><td className={`${td} whitespace-nowrap`}>{vndVi(owes.get(c.id) ?? 0)}</td></tr>; })}</tbody></table></div>
        ) : <p className="mt-3">Chưa có lớp nào. Mở lớp đầu tiên ở cuối trang này.</p>}
      </section>
      <section><h2 className="h2 text-2xl">Làm nhanh</h2><p className="mt-4 flex flex-wrap gap-2">{quick.map(([h, t]) => (h.includes("index.html") ? <a key={h} href={h} className="btn-soft">{t}</a> : <Link key={h} href={h} className="btn-soft">{t}</Link>))}</p></section>
      {quiet.length > 0 && <section><h2 className="h2 text-2xl">Nên hỏi thăm</h2><ul className="card mt-4 divide-y divide-line">{quiet.slice(0, 8).map((x) => <li key={x} className="flex flex-wrap items-center justify-between gap-3 py-2.5"><Link href={`/andsat/teacher/students/${x}`} className="font-bold underline">{names.get(x)}</Link><span className="text-sm">Học lần cuối: {lastVi(week(map.get(x)?.stats).last).toLowerCase()}</span></li>)}</ul></section>}
      {results.length > 0 && <section><h2 className="h2 text-2xl">Bài mới làm</h2><div className="card mt-4"><ResultTable list={results.slice(0, 10)} names={names} /></div></section>}
      <section id="mo-lop"><h2 className="h2 text-2xl">Mở lớp mới</h2><div className="card mt-4 max-w-2xl"><NewClassForm action={createDsatClass} teachers={(teachers ?? []) as { id: string; full_name: string }[]} me={user.id} /></div></section>
    </>
  );
}
