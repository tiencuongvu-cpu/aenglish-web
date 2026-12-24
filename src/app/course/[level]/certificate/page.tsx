/**
 * The course certificate: issued automatically when a student has done all the units online (12, or 14 for C2) and passed
 * the end-of-course test (see lib/course/certificate.ts). Before that, the page shows what is left.
 */
import { unitCountOf } from "@/lib/course/framework";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import { LogoMark } from "@/components/Logo";
import PrintButton from "@/components/PrintButton";
import { getSessionProfile } from "@/lib/auth";
import { certificateNo, courseStandard, courseStatus, courseTitle, PASS_PCT } from "@/lib/course/certificate";
import { coursePath, isExamLevel, isLevel } from "@/lib/course/online";

export const dynamic = "force-dynamic";
export const metadata = { title: "Course certificate", robots: { index: false } };

const longDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" });

export default async function CertificatePage({ params }: { params: Promise<{ level: string }> }) {
  const { level } = await params;
  const lv = level.toUpperCase();
  if (!isLevel(lv)) notFound();
  const { supabase, user, profile } = await getSessionProfile();
  if (!user || !profile) redirect(`/login?next=/course/${level}/certificate`);
  const st = await courseStatus(supabase, profile.id, lv);
  const title = courseTitle(lv);

  return (
    <>
      <div className="print:hidden">
        <AppHeader name={profile.full_name} role={profile.role} />
      </div>
      <main className="container-x py-8 sm:py-10">
        {st.eligible ? (
          <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 print:hidden">
              <p className="font-semibold text-ink-2">Well done! Your certificate is ready. Print it, or choose “Save as PDF” in the print window.</p>
              <PrintButton className="btn btn-accent" />
            </div>
            <section className="mx-auto max-w-3xl rounded-3xl border-4 border-ink bg-white p-8 text-center sm:p-12 print:max-w-none print:border-2" data-certificate>
              <div className="flex items-center justify-center gap-2">
                <LogoMark size={44} />
                <span className="font-display text-2xl font-extrabold">Aenglish</span>
              </div>
              <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-mute">Certificate of completion</p>
              <p className="mt-6 text-ink-2">This certifies that</p>
              <p className="mt-2 font-display text-4xl font-extrabold">{profile.full_name}</p>
              <p className="mt-4 text-ink-2">has completed the course</p>
              <p className="mt-2 font-display text-2xl font-bold">{title}</p>
              <p className="mt-1 text-sm text-mute">{courseStandard(lv)} · {unitCountOf(lv)} units online and the end-of-course test</p>
              <div className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-4 text-left">
                <div className="rounded-2xl bg-paper-2 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-mute">End-of-course test</p>
                  <p className="font-display text-2xl font-bold">{st.test!.pct}%{isExamLevel(lv) ? ` · ${(Math.round(st.test!.pct / 2.5) / 4).toFixed(2)}/10` : ""}</p>
                </div>
                <div className="rounded-2xl bg-paper-2 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-mute">Completed on</p>
                  <p className="font-display text-lg font-bold">{longDate(st.completedOn!)}</p>
                </div>
              </div>
              <p className="mt-8 text-xs text-mute">
                Certificate no. {certificateNo(profile.id, lv)} · aenglish.online. Issued by Aenglish from the student&apos;s online course record.{" "}
                {isExamLevel(lv) ? "This is not an official exam result." : "This is not an IELTS test result."}
              </p>
            </section>
          </>
        ) : (
          <section className="mx-auto max-w-2xl">
            <p className="eyebrow">{title}</p>
            <h1 className="h2 mt-1">Your certificate</h1>
            <p className="mt-2 text-ink-2">
              The certificate is issued automatically when you have finished all {unitCountOf(lv)} units online and scored {PASS_PCT}% or more in the end-of-course test.
            </p>
            <div className="card mt-6 p-5">
              <p className="font-bold">
                Units done: {st.doneUnits} of {st.units.length} · End-of-course test: {st.test ? `${st.test.pct}%` : "not taken yet"}
              </p>
              <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {st.units.map((u) => (
                  <li key={u.code}>
                    <Link href={coursePath(u.code)} className={`badge ${u.done ? "bg-lime-300" : "bg-paper-2"} text-ink`}>
                      {u.done ? "✓ " : ""}
                      {u.code}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={coursePath(`${lv}-T`)} className="btn mt-5">
                {st.test ? "Try the end-of-course test again" : "Take the end-of-course test"}
              </Link>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
