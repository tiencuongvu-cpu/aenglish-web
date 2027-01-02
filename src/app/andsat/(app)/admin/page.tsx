import Link from "next/link";
import { createDsatClass } from "@/app/andsat/actions";
import NewClassForm from "@/components/andsat/NewClassForm";
import { NeedsUpdate, ResultTable } from "@/components/andsat/bits";
import Desk, { type DeskTab } from "@/components/andsat/Desk";
import { boardData } from "@/lib/andsat/board-data";
import { learnOf, workOf, workTile } from "@/lib/andsat/work";
import { summary } from "@/lib/andsat/summary";
import { skillName } from "@/lib/andsat/engine";
import TodayLessons from "@/components/andsat/TodayLessons";
import { addToTotals, emptyTotals, receivedInMonth, vndVi } from "@/lib/fees";
import { loadFees } from "@/lib/fees-data";
import { askThreads } from "@/lib/andsat/asks";
import { dayStart, daysAgo, dsatClasses, logsOf, lessonsOf, plusDays, today, untaken, lastVi, membersOf, progressOf, resultsOf, week } from "@/lib/andsat/data";
import { toGrade } from "@/lib/andsat/hand-in";
import { getAdsat } from "@/lib/andsat/settings";
import { requireAdsat } from "@/lib/andsat/site";
import { DSAT_COURSES } from "@/lib/class-course";
import { schoolReport } from "@/lib/school-report";

export const metadata = { title: "Quản trị" };
/** 1.500.000 as "1,5 triệu": a tile has room for a few digits only. */
const short = (n: number) => (n >= 1_000_000 ? `${(n / 1_000_000).toLocaleString("vi-VN", { maximumFractionDigits: 1 })} triệu` : vndVi(n));
const Go = (p: string) => `/andsat/admin${p ? `/${p}` : ""}`;

export default async function AdminHome() {
  const { supabase, user, profile } = await requireAdsat("admin");
  const count = (role: string, status: string) => supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", role).eq("status", status).then((r) => r.count ?? 0);
  const msgs = (course: boolean) => { const q = supabase.from("messages").select("id", { count: "exact", head: true }).ilike("body", "[ADSAT]%"); return (course ? q.eq("topic", "course").eq("status", "new") : q.neq("topic", "course").eq("handled", false)).then((r) => r.count ?? 0); };
  // Started together: only what belongs to a class waits for the list of classes, and only the error logs wait for its students.
  const ofClass = dsatClasses(supabase).then(async (classes) => {
    const cids = classes.map((c) => c.id);
    const [[members, errs], ...rest] = await Promise.all([
      membersOf(supabase, cids).then(async (m) => [m, await logsOf(supabase, [...new Set(m.map((x) => x.id))])] as const),
      lessonsOf(supabase, cids, dayStart(today()), dayStart(plusDays(today(), 7))), untaken(supabase, cids), loadFees(supabase, { classIds: cids }), toGrade(supabase, cids),
    ]);
    return { classes, members, errs, rest };
  });
  const [{ classes, members, errs, rest: [lessons, toMark, fee, own] }, { ready, map }, every, waitS, waitT, allS, { data: teachers }, regs, mail, report, words, asks] = await Promise.all([
    ofClass, progressOf(supabase), resultsOf(supabase, null, 1000),
    count("student", "pending"), count("teacher", "pending"), count("student", "active"),
    supabase.from("profiles").select("id, full_name").in("role", ["teacher", "admin"]).eq("status", "active").order("full_name"),
    msgs(true), msgs(false), schoolReport(supabase), getAdsat(), askThreads(supabase),
  ]);
  const grade = own.reduce((a, x) => a + x.n, 0);
  const names = new Map(members.map((m) => [m.id, m.full_name]));
  const others = [...new Set(every.map((r) => r.user_id))].filter((x) => !names.has(x));
  if (others.length) {
    const { data } = await supabase.from("profiles").select("id, full_name").in("id", others).eq("role", "student");
    (data ?? []).forEach((p) => names.set(p.id as string, p.full_name as string));
  }
  // Tests that teachers and the admin try themselves are not students' work.
  const results = every.filter((r) => names.has(r.user_id));
  const inClass = [...new Set(members.map((m) => m.id))];
  const quiet = inClass.filter((x) => (week(map.get(x)?.stats).last ?? "") < daysAgo(5));
  const money = emptyTotals(), owes = new Map<string, number>();
  for (const b of fee.bills) { addToTotals(money, b, fee.payments, today()); const t = addToTotals(emptyTotals(), b, fee.payments, today()); if (b.class_id && t.owed) owes.set(b.class_id, (owes.get(b.class_id) ?? 0) + t.owed); }
  const row = new Map(report.classes.map((c) => [c.id, c]));
  const due = report.classes.reduce((a, c) => a + c.expected, 0), done = report.classes.reduce((a, c) => a + c.handedDue, 0);
  // Everything that waits on the admin, most urgent first.
  const todo = ([
    [regs, "đơn đăng ký học mới", "Gọi và xếp lớp", "dang-ky-hoc"],
    [waitS, "học sinh chờ duyệt", "Duyệt", "people"],
    [waitT, "giáo viên chờ duyệt", "Duyệt", "people"],
    [money.overdueBills, "khoản học phí quá hạn", "Xem", "fees"],
    [mail, "tin nhắn chưa trả lời", "Trả lời", "messages"],
    [toMark.length, "buổi học chưa điểm danh", "Xem lịch", "calendar"],
    [asks.filter((t) => t.open).length, "câu học sinh hỏi chờ trả lời", "Trả lời", "/andsat/teacher/hoi-dap"],
    [grade, "bài tự luận chờ chấm", "Chấm bài", "/andsat/teacher/cham-bai"],
    [classes.filter((c) => !c.confirmed).length, "lớp chờ xác nhận khóa", "Xác nhận", "classes"],
    [quiet.length, "học sinh nghỉ học từ 5 ngày", "Xem báo cáo", "bao-cao"],
    [words.price.S15 && words.price.S16 ? 0 : 1, "việc cài đặt: chưa nhập học phí của khóa", "Nhập giá", "uu-dai"],
  ] as [number, string, string, string][]).filter(([n]) => n > 0);
  const quick: [string, string][] = [[Go("classes#mo-lop"), "Mở lớp mới"], [Go("giao-vien#them"), "Thêm giáo viên"], [Go("fees"), "Ghi học phí"], [Go("noi-dung"), "Đăng thông báo"], ["/andsat/index.html#giao-vien", "Ra đề, in phiếu"], [Go("huong-dan"), "Hướng dẫn"]];
  const th = "py-2 pr-4 font-semibold", td = "py-2.5 pr-4";
  const S = summary(inClass, map, results);
  const months = Array.from({ length: 6 }, (_, i) => { const d = new Date(Date.now() + 7 * 3600_000); return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - 5 + i, 1)).toISOString().slice(0, 7); });
  const got = receivedInMonth(fee.bills, fee.payments, today().slice(0, 7));
  const work = await workOf(supabase, classes, inClass, results);
  const bd = {
    ...boardData({ people: inClass.map((x) => ({ id: x, name: names.get(x) ?? "Học sinh", stats: map.get(x)?.stats, err: errs.get(x)?.err, learn: learnOf(errs.get(x), map.get(x)?.stats.voc), classIds: members.filter((m) => m.id === x).map((m) => m.class_id) })), results, work, classes: classes.map((c) => ({ id: c.id, name: c.name })) }),
    money: {
      months: months.map((m) => ({ m, n: receivedInMonth(fee.bills, fee.payments, m), by: classes.map((c) => ({ name: c.name, n: receivedInMonth(fee.bills.filter((b) => b.class_id === c.id), fee.payments, m) })).filter((x) => x.n > 0) })),
      owes: classes.map((c) => ({ id: c.id, name: c.name, n: owes.get(c.id) ?? 0 })).filter((x) => x.n > 0).sort((a, b) => b.n - a.n), late: money.overdueBills,
    },
  };
  const jobs = todo.reduce((a, x) => a + x[0], 0);
  const tabs: DeskTab[] = [
    { id: "viec", label: "Cần xử lý", value: jobs || "Xong", note: todo.length ? todo[0][1] : "không có việc chờ", alert: jobs > 0, body: (
      <div className="dgr" style={{ "--n": 2 } as React.CSSProperties}>
        <section className="dcd" data-can-xu-ly><h2>{todo.length ? "Làm lần lượt từ trên xuống" : "Không có việc nào đang chờ"}</h2>{todo.length > 0 && <ul className="dls">{todo.map(([n, what, act, to]) => <li key={what}><span><b className="mr-2 inline-flex min-w-8 justify-center rounded-full bg-tang-100 px-2 py-0.5">{n}</b>{what}</span><Link href={to.startsWith("/") ? to : Go(to)} className="btn-soft shrink-0">{act}</Link></li>)}</ul>}<h3 className="mt-4 mb-2 text-sm font-bold text-mute">Làm nhanh</h3><p className="flex flex-wrap gap-2">{quick.map(([h, t]) => (h.includes("index.html") ? <a key={h} href={h} className="btn-soft">{t}</a> : <Link key={h} href={h} className="btn-soft">{t}</Link>))}</p></section>
        <div className="dst2">{classes.length > 0 ? <TodayLessons lessons={lessons} toMark={toMark} names={new Map(classes.map((c) => [c.id, c.name]))} /> : <p className="dcd">Chưa có lớp nào. <a href="#mo-lop" className="font-bold underline">Mở lớp đầu tiên</a>.</p>}{quiet.length > 0 && <section className="dcd"><h2>Nên hỏi thăm</h2><ul className="dls">{quiet.slice(0, 8).map((x) => <li key={x}><Link href={`/andsat/teacher/students/${x}`} className="font-bold underline">{names.get(x)}</Link><span className="text-sm">Học lần cuối: {lastVi(week(map.get(x)?.stats).last).toLowerCase()}</span></li>)}</ul></section>}</div>
      </div>
    ) },
    { id: "lop", label: "Lớp", value: classes.length, note: `${allS} học sinh, ${(teachers ?? []).length} giáo viên`, body: (
      <div className="space-y-3">
        <section className="dcd"><h2>Các lớp</h2><p className="mb-2 text-sm text-mute">Bài giao đã nộp: {due ? `${Math.round((done / due) * 100)}%` : "chưa có hạn"}</p>{classes.length ? <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="text-mute">{["Lớp", "Khóa", "Học sinh", "Học tuần này", "Nộp bài", "Còn nợ học phí"].map((x) => <th key={x} className={th}>{x}</th>)}</tr></thead>
            <tbody className="divide-y divide-line">{classes.map((c) => { const m = members.filter((x) => x.class_id === c.id), r = row.get(c.id); return <tr key={c.id}><td className={td}><Link href={`/andsat/teacher/classes/${c.id}`} className="font-bold underline">{c.name}</Link></td><td className={`${td} whitespace-nowrap`}>{DSAT_COURSES[c.course].replace("ADSAT ", "")}</td><td className={td}>{m.length}</td><td className={td}>{m.filter((x) => week(map.get(x.id)?.stats).n).length}</td><td className={td}>{r?.expected ? `${Math.round((r.handedDue / r.expected) * 100)}%` : "Chưa có hạn"}</td><td className={`${td} whitespace-nowrap`}>{vndVi(owes.get(c.id) ?? 0)}</td></tr>; })}</tbody></table></div> : <p>Chưa có lớp nào.</p>}</section>
        <div className="grid gap-3 xl:grid-cols-2"><section id="mo-lop" className="dcd"><h2>Mở lớp mới</h2><NewClassForm action={createDsatClass} teachers={(teachers ?? []) as { id: string; full_name: string }[]} me={user.id} /></section><section className="dcd"><h2>Bài mới làm</h2>{results.length ? <ResultTable list={results.slice(0, 10)} names={names} /> : <p>Chưa có bài nào.</p>}</section></div>
      </div>
    ) },
    { id: "diem", label: "Điểm", value: S.avg ?? "Chưa thi", note: S.avg ? `trung bình ${S.tested} em` : "chưa em nào thi", view: "score" },
    { id: "luyen-tap", label: "Luyện tập", value: `${S.week} câu`, note: `${S.active}/${inClass.length} em tuần này`, view: "study" },
    { id: "bai-tap", label: "Bài tập", ...workTile(work, true), view: "work" },
    { id: "ky-nang", label: "Kỹ năng", value: S.weakPct === null ? "–" : `${S.weakPct}%`, note: S.weakPct === null ? "hiện khi có bài làm" : `yếu nhất: ${skillName(S.weak)}`, view: "skill" },
    { id: "so-loi", label: "Sổ lỗi", value: S.err, note: `${S.due} câu tới hạn`, view: "err" },
    { id: "thu-tien", label: "Thu tháng này", value: short(got), note: money.owed ? `còn thu ${short(money.owed)}` : "không còn nợ", alert: money.overdueBills > 0, view: "money" },
  ];
  return (
    <>
      {!ready && <NeedsUpdate />}
      <Desk title={`Chào ${profile.full_name}`} sub="Toàn trường ADSAT hôm nay. Bấm một ô để mở báo cáo của mục đó." actions={<Link href={Go("bao-cao")} className="btn-soft">Báo cáo từng lớp</Link>} tabs={tabs} data={bd} />
    </>
  );
}
