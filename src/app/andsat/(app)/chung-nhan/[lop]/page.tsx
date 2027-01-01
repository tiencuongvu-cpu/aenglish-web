import Link from "next/link";
import { notFound } from "next/navigation";
import AdsatHeader from "@/components/andsat/AdsatHeader";
import { LogoMark } from "@/components/Logo";
import PrintButton from "@/components/PrintButton";
import { certSteps } from "@/lib/andsat/awards";
import { resultsOf } from "@/lib/andsat/data";
import { A, classDsat } from "@/lib/andsat/site";
import { studentOr } from "@/lib/andsat/who";
import { DSAT_COURSES } from "@/lib/class-course";
import "@/app/student/certificate/certificate.css";

export const metadata = { title: "Chứng nhận hoàn thành khóa học" };
const UUID = /^[0-9a-f-]{36}$/i;

/** Issued by itself once the class work, attendance and mock tests are there; until then it says what is left. */
export default async function Certificate({ params, searchParams }: { params: Promise<{ lop: string }>; searchParams: Promise<{ em?: string }> }) {
  const { lop } = await params;
  const { supabase, profile, sid, name, back } = await studentOr((await searchParams).em);
  if (!UUID.test(lop)) notFound();
  const [{ data: cls }, { data: member }, results, { data: tasks }, { data: subs }, { data: sessions }, { data: att }] = await Promise.all([
    supabase.from("classes").select("*").eq("id", lop).maybeSingle(),
    supabase.from("class_members").select("student_id").eq("class_id", lop).eq("student_id", sid).maybeSingle(),
    resultsOf(supabase, [sid], 400),
    supabase.from("assignments").select("id").eq("class_id", lop).eq("ielts_kind", "dsat"),
    supabase.from("submissions").select("assignment_id, submitted_at").eq("student_id", sid),
    supabase.from("class_sessions").select("id").eq("class_id", lop).limit(400),
    supabase.from("attendance").select("session_id, status").eq("student_id", sid),
  ]);
  const course = cls ? classDsat(cls) : null;
  if (!cls || !course || !member) notFound();
  const set = new Set((tasks ?? []).map((t) => t.id as string)), ses = new Set((sessions ?? []).map((s) => s.id as string));
  const marks = (att ?? []).filter((a) => ses.has(a.session_id as string)), mocks = results.filter((r) => r.total), best = Math.max(0, ...mocks.map((r) => r.total!));
  const handed = (subs ?? []).filter((s) => set.has(s.assignment_id as string));
  const steps = certSteps({ set: set.size, handed: handed.length, lessons: marks.length, came: marks.filter((m) => m.status === "present" || m.status === "late").length, mocks: mocks.length });
  const ready = steps.every((s) => s.ok), own = profile.role === "student";
  const last = [...handed.map((s) => s.submitted_at as string), ...mocks.map((r) => r.created_at)].sort().at(-1) ?? new Date().toISOString();
  const date = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Ho_Chi_Minh", day: "numeric", month: "long", year: "numeric" }).format(new Date(last));
  return (
    <>
      <AdsatHeader name={profile.full_name} role={profile.role} />
      <main className="cert-main container-x space-y-6 py-8 sm:py-10">
        <div className="flex flex-wrap items-center justify-between gap-3" data-print-hide><Link href={back} className="text-sm font-bold text-brand-700 hover:underline">{own ? "Trang của tôi" : name}</Link>{ready && <PrintButton>In hoặc lưu PDF</PrintButton>}</div>
        {ready ? (
          <article lang="en" className="cert-sheet mx-auto flex max-w-5xl flex-col rounded-3xl border-4 border-ink bg-white p-8 text-center sm:aspect-[297/210] sm:p-12">
            <div className="flex items-center justify-center gap-2"><LogoMark size={44} /><span className="font-display text-3xl font-extrabold tracking-tight">DSAT</span></div>
            <div className="my-auto py-8">
              <p className="text-lg">Certificate of completion <span lang="vi">(Chứng nhận hoàn thành khóa học)</span></p>
              <h1 className="mt-4 font-display text-4xl leading-tight font-bold sm:text-6xl">{name}</h1>
              <p className="mt-5 text-lg">has completed the Digital SAT course</p>
              <p className="mt-2 font-display text-3xl font-bold">{DSAT_COURSES[course]}</p>
              <p className="mx-auto mt-5 max-w-xl">{handed.length} class tasks handed in and {mocks.length} full practice tests taken. Best ADSAT practice score: {best} out of 1600.</p>
            </div>
            <div className="flex flex-wrap justify-between gap-4 border-t-2 border-ink pt-4 text-left text-sm"><p><b>{date}</b><br />Class {cls.name}</p><p className="sm:text-right">No. AD-{lop.slice(0, 4).toUpperCase()}-{sid.replace(/-/g, "").slice(0, 6).toUpperCase()}<br />aenglish.online/andsat</p></div>
            <p className="mt-4 text-xs text-mute">Given by ADSAT for its own course. Practice scores are estimates, not an official SAT result. ADSAT is not affiliated with College Board.</p>
          </article>
        ) : (
          <section className="mx-auto max-w-2xl">
            <h1 className="h1">Chứng nhận {DSAT_COURSES[course]}</h1>
            <p className="mt-3">Chứng nhận tự cấp khi {own ? "bạn" : "em"} làm đủ ba việc dưới đây.</p>
            <ul className="card mt-6 divide-y divide-line">{steps.map((s) => <li key={s.text} className="flex items-start justify-between gap-4 py-3"><div><b>{s.text}</b><p className="text-sm text-mute">{s.now}</p></div><span className={`badge whitespace-nowrap ${s.ok ? "bg-lime-300" : "bg-paper-2"}`}>{s.ok ? "Xong" : "Chưa đủ"}</span></li>)}</ul>
            {own && <p className="mt-6"><a href={A("viec")} className="btn">Mở bài được giao</a></p>}
          </section>
        )}
      </main>
    </>
  );
}
