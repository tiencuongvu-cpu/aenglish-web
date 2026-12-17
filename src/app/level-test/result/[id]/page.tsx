import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import PlacementResult from "@/components/placement/PlacementResult";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getSessionProfile } from "@/lib/auth";
import { courseIntro, placementById, placementLine } from "@/lib/placement/store";
import { createAdminClient } from "@/lib/supabase/server";

export const metadata = { title: "Level check result", robots: { index: false } };

type P = { params: Promise<{ id: string }> };

/**
 * One saved level check result. Row security decides who may open it: the student, their teachers and admins
 * (policy "level checks: read own, taught or admin"); anyone else gets "not found".
 */
export default async function ResultPage({ params }: P) {
  const { id } = await params;
  const { supabase, profile } = await getSessionProfile();
  if (!profile) redirect("/login");
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const row = await placementById(supabase, id);
  if (!row) notFound();
  const own = row.student_id === profile.id;
  let name = own ? profile.full_name : "";
  if (!own) {
    const { data } = await createAdminClient().from("profiles").select("full_name").eq("id", row.student_id).maybeSingle<{ full_name: string | null }>();
    name = data?.full_name ?? "";
  }
  const back = own ? { href: "/student", label: "My dashboard" } : profile.role === "admin" ? { href: `/admin/people/${row.student_id}`, label: "Back to the student" } : { href: `/teacher/students/${row.student_id}`, label: "Back to the student" };
  return (
    <>
      <div className="print:hidden">
        <SiteHeader />
      </div>
      <main className="bg-paper-2/60 print:bg-white">
        <div className="container-x max-w-4xl py-10 sm:py-14 print:max-w-none print:p-0">
          {row.result ? (
            <PlacementResult
              result={row.result}
              course={courseIntro(row.result.course)}
              name={name ?? ""}
              actions={
                <>
                  <Link href={back.href} className="btn-ghost">{back.label}</Link>
                  {own && <Link href={row.kind === "ielts" ? "/level-test/ielts" : "/level-test/english"} className="btn-ghost">Take it again</Link>}
                </>
              }
            />
          ) : (
            <section className="card p-6">
              <h1 className="font-display text-2xl font-extrabold">{placementLine(row)}</h1>
              <p className="mt-2 text-ink-2">
                Score {row.score} of {row.total}. This was the quick level guess, which has no full report. The <Link href="/level-test/english" className="font-bold underline">English level check</Link> gives a report on each skill and a course.
              </p>
              <Link href={back.href} className="btn mt-4">{back.label}</Link>
            </section>
          )}
        </div>
      </main>
      <div className="print:hidden">
        <SiteFooter />
      </div>
    </>
  );
}
