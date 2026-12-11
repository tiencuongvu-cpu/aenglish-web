import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getSessionProfile } from "@/lib/auth";

/** IELTS Writing and Speaking are for signed-in members only (Vu's rule, 2026-12-11). */
export default async function MembersOnly({ skill, children }: { skill: "Writing" | "Speaking"; children: React.ReactNode }) {
  const { user } = await getSessionProfile();
  if (user) return <>{children}</>;
  return (
    <>
      <SiteHeader />
      <main className="container-x py-12 sm:py-16">
        <section className="card-pop mx-auto max-w-2xl p-8 text-center">
          <p className="eyebrow justify-center">IELTS {skill} · members only</p>
          <h1 className="h1 mt-3">Sign in to practise IELTS {skill}</h1>
          <p className="mx-auto mt-3 max-w-lg text-ink-2">
            {skill === "Writing"
              ? "100 Task 1 and Task 2 questions with plans, two Band 9 answers each and strict examiner-style marking."
              : "Part 1, 2 and 3 questions with Band 9 answers to listen to, full mock tests and strict examiner-style marking."}{" "}
            It&apos;s free: create an account or sign in with the details from your teacher.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/login" className="btn btn-accent btn-lg">Sign in</Link>
            <Link href="/join" className="btn-ghost btn-lg">Create a free account</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
