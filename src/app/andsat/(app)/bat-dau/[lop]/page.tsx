import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import AdsatHeader from "@/components/andsat/AdsatHeader";
import { getSessionProfile } from "@/lib/auth";
import { classRole } from "@/lib/class-access";
import { type DsatCourse } from "@/lib/class-course";
import { CERT } from "@/lib/andsat/awards";
import { resultsOf, timeVi } from "@/lib/andsat/data";
import { Content, type Stats } from "@/lib/andsat/engine";
import { A, classDsat, requireAdsat } from "@/lib/andsat/site";
import { courseShort, startSteps } from "@/lib/andsat/start";
import { keyIn, slotsOf, slotsVi } from "@/lib/andsat/timetable";
import { courseKit } from "@/lib/andsat/weeks";
import { loadParentState } from "@/lib/parent-details";

export const metadata = { title: "Bắt đầu khóa học" };
const UUID = /^[0-9a-f]{8}-[0-9a-f-]{27}$/i;
type Row = [name: string, text: string, href: string];

/** Waiting in the account of every student of a class: what the course is, how to study it, and how to use the account. Teachers of the class can read it too. */
export default async function StartCourse({ params }: { params: Promise<{ lop: string }> }) {
  const { lop } = await params;
  const kid = (await getSessionProfile()).profile?.role === "student";
  const { supabase, user, profile } = await requireAdsat(kid ? "student" : "teacher");
  if (kid && profile.status !== "active") redirect("/andsat/student");
  if (!UUID.test(lop)) notFound();
  const { data: cls } = await supabase.from("classes").select("*").eq("id", lop).maybeSingle();
  const course = cls ? (classDsat(cls) as DsatCourse | null) : null;
  if (!cls || !course || (!kid && !(await classRole(supabase, lop)))) notFound();
  const none = Promise.resolve({ data: null });
  const [{ data: se }, { data: tasks }, { data: prog }, results, parent, { data: subs }] = await Promise.all([
    supabase.from("class_sessions").select("starts_at, topic").eq("class_id", lop).order("starts_at"),
    supabase.from("assignments").select("id, title, due_at").eq("class_id", lop).eq("ielts_kind", "dsat").order("due_at", { ascending: true, nullsFirst: false }),
    kid ? supabase.from("andsat_progress").select("stats").eq("user_id", user.id).maybeSingle() : none,
    kid ? resultsOf(supabase, [user.id], 120) : [],
    kid ? loadParentState(supabase, user.id) : null,
    kid ? supabase.from("submissions").select("assignment_id").eq("student_id", user.id) : none,
  ]);
  const kit = courseKit(course, false), about = course === "S16" ? Content.COURSE : Content.COURSE15, hard = course === "S16";
  const all = (se ?? []) as { starts_at: string; topic: string | null }[], lessons = all.filter((s) => keyIn(s.topic)), next = all.find((s) => Date.parse(s.starts_at) > Date.now());
  const set = (tasks ?? []) as { id: string; title: string }[], sent = new Set(((subs ?? []) as { assignment_id: string }[]).map((x) => x.assignment_id)), todo = set.find((t) => !sent.has(t.id));
  const steps = startSteps({
    course, parentNeeded: !!parent?.state.required, tested: results.some((r) => r.kind === "diag" || r.total), goal: (prog?.stats as Partial<Stats> | null)?.plan?.goal ?? undefined,
    worked: set.some((t) => sent.has(t.id)), task: todo?.title,
  });
  const left = steps.filter((x) => !x.ok).length, tests = kit.filter((w) => w.work.some((x) => x.step === "t")).map((w) => `${w.work.find((x) => x.step === "t")!.label} (${w.tag.toLowerCase()})`);
  const nums: [string, string][] = [[`${kit.length} tuần`, `mỗi tuần 2 buổi chính`], [`${kit.reduce((a, w) => a + w.work.length, 0)} bài về nhà`, "bộ luyện và bài kiểm tra"], [`${kit.flatMap((w) => w.lessons).flatMap((l) => l.skills).flatMap((s) => s.videos).length} video`, "xem trước hoặc sau buổi học"], [`60 đến ${hard ? 90 : 75} phút`, "tự học mỗi ngày"]];
  const round: [string, string][] = [
    ["Trước buổi học", "Xem trang kỹ năng của buổi đó khoảng 10 phút. Ghi sẵn một chỗ chưa hiểu để hỏi."],
    ["Trong buổi học", "Tự làm trước khi nghe chữa. Với mỗi câu sai, ghi một quy tắc bằng lời của mình."],
    ["Ngay hôm sau", "Đọc các chương sách của buổi học và xem video, lúc bài còn mới."],
    ["Giữa hai buổi", "Làm bộ luyện được giao, mỗi ngày một phần. Đừng dồn vào tối trước hạn nộp."],
    ["Mỗi ngày", "Một bài từ vựng và các câu tới hạn trong sổ lỗi, khoảng 20 phút. Ngày bận nhất vẫn giữ phần này."],
  ];
  const use: Row[] = [
    [lessons.length ? "Lịch học" : "Chương trình từng tuần", lessons.length ? "Mỗi ngày có sẵn việc cần làm và số phút. Bấm Xem cả khóa để thấy từng ngày tới buổi cuối." : "Mỗi tuần có bài học, video, chương sách và bài về nhà, xếp theo thứ tự nên học.", lessons.length ? "/andsat/student#lich" : "/andsat/student#chuong-trinh"],
    ["Bài được giao", "Bài làm xong tự nộp, kèm điểm và lời chữa từng câu. Có thể tắt đồng hồ khi mới học dạng bài.", "/andsat/student#viec"],
    ["Sổ lỗi", "Câu sai tự vào sổ và hẹn bạn làm lại sau 2, 7 và 21 ngày. Ghi lý do sai thì lần sau đỡ lặp lại.", A("so-loi")],
    ["Hỏi thầy cô", "Dưới lời chữa của mỗi câu có nút Hỏi thầy cô. Câu trả lời hiện ở trang của bạn.", A("kho")],
    ["Bộ sách và video", "Đọc trên web hoặc tải PDF. Mục lục bên cạnh đưa thẳng tới phần cần đọc.", A("sach")],
    ["Phòng thi thử", "Hai module thích ứng như thi thật. Làm một mạch, đúng giờ, ở chỗ yên tĩnh.", A("thi-thu")],
  ];
  const keep: [string, string][] = [
    ["Luôn đăng nhập khi học.", "Mọi bài làm được lưu vào tài khoản, đổi máy vẫn học tiếp được."],
    ["Tự làm rồi mới mở lời chữa.", "Xem đáp án trước thì sổ lỗi và báo cáo không còn đúng với sức của bạn."],
    ["Mỗi người một tài khoản.", "Người khác làm chung thì bài luyện được gợi ý sẽ lệch."],
    ["Vào lớp sớm.", "Nút vào lớp online mở trước giờ học 15 phút."],
    ["Nghỉ một buổi thì học bù trong tuần.", "Trang buổi học giữ bài giảng và tài liệu."],
    ["Muốn nhận chứng nhận:", `nộp ít nhất ${CERT.handed}% bài được giao, đi học ít nhất ${CERT.came}% số buổi và thi trọn ${CERT.mocks} mock test.`],
  ];
  return (
    <>
      <AdsatHeader name={profile.full_name} role={profile.role} />
      <main className="container-x space-y-12 py-8 sm:py-10">
        <div>
          <Link href={kid ? "/andsat/student" : `/andsat/teacher/classes/${lop}`} className="text-sm font-bold text-brand-700 hover:underline">{kid ? "Trang của tôi" : "Trang lớp"}</Link>
          <h1 className="h1 mt-2">Bắt đầu {courseShort(course)}</h1>
          <p className="mt-2 text-mute">Lớp {cls.name}{lessons.length ? `. ${slotsVi(slotsOf(lessons.map((s) => s.starts_at)))}` : ""}{next ? `. Buổi tới: ${timeVi(next.starts_at)}` : ""}</p>
          {!kid && <p className="mt-4 rounded-2xl bg-butter-100 p-4">Mỗi học sinh của lớp có sẵn trang này trong tài khoản. Các bước đầu tiên tự đánh dấu theo bài của từng em.</p>}
          <p className="mt-5 max-w-3xl text-lg">{about.intro}</p>
        </div>

        <section className="card-pop">
          <h2 className="h2 text-2xl">{left || !kid ? `${steps.length} bước đầu tiên` : "Bạn đã xong các bước đầu tiên"}</h2>
          <ol className="mt-3 divide-y divide-line">{steps.map((x, i) => (
            <li key={x.t} className="flex flex-wrap items-center justify-between gap-3 py-4">
              <div className="flex min-w-0 flex-1 basis-64 gap-3"><span aria-hidden="true" className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold ${x.ok ? "bg-brand-600 text-white" : "bg-paper-2"}`}>{x.ok ? "✓" : i + 1}</span><div><b>{x.t}</b>{x.ok && <span className="ml-2 text-sm font-bold text-brand-700">Đã xong</span>}<p className="text-sm text-mute">{x.d}</p></div></div>
              {kid && !x.ok && <a href={x.href} className={steps.findIndex((s) => !s.ok) === i ? "btn btn-accent" : "btn-soft"}>{x.b}</a>}
            </li>))}</ol>
        </section>

        <section>
          <h2 className="h2 text-2xl">Chương trình</h2>
          <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">{nums.map(([n, t]) => <li key={t} className="card"><p className="text-2xl font-bold">{n}</p><p className="text-sm text-mute">{t}</p></li>)}</ul>
          <p className="mt-4 max-w-3xl">Các đề trong khóa: {tests.join(", ")}.</p>
          <ol className="card mt-4 divide-y divide-line">{kit.map((w) => <li key={w.tag} className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[16rem_1fr]"><a href={w.open} className="font-bold text-brand-700 underline">{w.title}</a><span>{w.goal}</span></li>)}</ol>
          <p className="mt-4 font-bold">Nên có trước khi vào khóa</p>
          <ul className="mt-1 list-disc space-y-1 pl-5">{about.gate.map((g) => <li key={g}>{g}</li>)}</ul>
        </section>

        <section>
          <h2 className="h2 text-2xl">Cách học</h2>
          <div className="mt-4 grid items-start gap-4 lg:grid-cols-2">
            <div className="card"><h3 className="text-lg font-bold">Từ buổi này tới buổi sau</h3><dl className="mt-2 divide-y divide-line">{round.map(([a, b]) => <div key={a} className="py-3"><dt className="font-bold">{a}</dt><dd className="text-mute">{b}</dd></div>)}</dl></div>
            <div className="card"><h3 className="text-lg font-bold">{hard ? "Bốn bước cho mỗi câu khó" : "Bốn việc lặp lại mỗi tuần"}</h3><dl className="mt-2 divide-y divide-line">{about.method.map(([a, b]) => <div key={a} className="py-3"><dt className="font-bold">{a}</dt><dd className="text-mute">{b}</dd></div>)}</dl></div>
          </div>
        </section>

        <section>
          <h2 className="h2 text-2xl">Dùng tài khoản cho hiệu quả</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{use.map(([n, t, h]) => <li key={n} className="card">{kid ? <a href={h} className="text-lg font-bold text-brand-700 underline">{n}</a> : <b className="text-lg">{n}</b>}<p className="mt-1 text-mute">{t}</p></li>)}</ul>
          <p className="mt-4">Học trên điện thoại: {all.length > 0 && <><a href={`/andsat/lich.ics?lop=${lop}`} className="font-bold text-brand-700 underline">thêm buổi học vào lịch điện thoại</a> và </>}<Link href="/andsat/cai-app" className="font-bold text-brand-700 underline">cài app ADSAT</Link>.</p>
        </section>

        <section>
          <h2 className="h2 text-2xl">Nhớ giúp thầy cô</h2>
          <ul className="card mt-4 divide-y divide-line">{keep.map(([a, b]) => <li key={a} className="py-3"><b>{a}</b> {b}</li>)}</ul>
        </section>
      </main>
    </>
  );
}
