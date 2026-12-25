import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getSessionProfile, isMember } from "@/lib/auth";
import { courseOfLevel, introHref, learnHref } from "@/lib/course/catalogue";
import { TASK1, TASK2 } from "@/lib/writing";
import { canOpenCourse, courseAccess } from "@/lib/course-access";

const WHAT = {
  Writing: { eyebrow: "IELTS Writing", opens: "IELTS Writing opens", title: "Sign in to practise IELTS Writing" },
  Speaking: { eyebrow: "IELTS Speaking", opens: "IELTS Speaking opens", title: "Sign in to practise IELTS Speaking" },
  Downloads: { eyebrow: "Downloads", opens: "Downloads open", title: "Sign in to download the books" },
  Books: { eyebrow: "Books", opens: "The books open", title: "Sign in to read our books" },
  Course: { eyebrow: "Aenglish courses", opens: "Your course opens", title: "Sign in to study your course" },
  Tests: { eyebrow: "IELTS Reading & Listening", opens: "The practice tests open", title: "Sign in to take the IELTS practice tests" },
} as const;

/**
 * IELTS Writing, Speaking and the downloadable books are for signed-in members only (Vu's rule, 2026-12-11).
 * Every page in those areas starts with `const gate = await membersGate("Writing"); if (gate) return gate;`.
 * It must be the page itself that stops: Next.js renders a page even when its layout hides it, so a
 * gate in the layout alone still sent visitors the whole hidden page (up to 400 KB of Band 9 answers).
 * Returns null for members, otherwise the sign-in (or waiting-for-approval) card.
 */
export async function membersGate(skill: keyof typeof WHAT): Promise<React.ReactElement | null> {
  const w = WHAT[skill];
  const { user, profile } = await getSessionProfile();
  if (user && isMember(profile)) return null;
  if (user) {
    // Signed in but still waiting for the teacher's approval.
    return (
      <>
        <SiteHeader />
        <main className="container-x py-12 sm:py-16">
          <section className="card-pop mx-auto max-w-2xl p-8 text-center">
            <p className="eyebrow justify-center">{w.eyebrow} · {skill === "Course" ? "enrolled students" : "free account"}</p>
            <h1 className="h1 mt-3">Your account is waiting for approval</h1>
            <p className="mx-auto mt-3 max-w-lg text-ink-2">
              {profile?.status === "rejected"
                ? `Your sign-up wasn't accepted, so ${skill === "Downloads" ? "downloads aren't" : skill === "Books" ? "the books aren't" : skill === "Course" ? "the courses aren't" : "IELTS practice isn't"} open for this account. Please contact Aenglish if you think this is a mistake.`
                : `Your teacher will review your sign-up soon. ${w.opens} as soon as you're approved. Meanwhile, the free News Lessons are open to everyone.`}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/library" className="btn btn-accent btn-lg">Free News Lessons</Link>
              <Link href={profile?.role === "student" && profile.status === "pending" ? "/student" : "/pending"} className="btn-ghost btn-lg">{profile?.role === "student" && profile.status === "pending" ? "My dashboard" : "My sign-up"}</Link>
            </div>
          </section>
        </main>
        <SiteFooter />
      </>
    );
  }
  return (
    <>
      <SiteHeader />
      <main className="container-x py-12 sm:py-16">
        <section className="card-pop mx-auto max-w-2xl p-8 text-center">
          <p className="eyebrow justify-center">{w.eyebrow} · {skill === "Course" ? "enrolled students" : "free account"}</p>
          <h1 className="h1 mt-3">{w.title}</h1>
          <p className="mx-auto mt-3 max-w-lg text-ink-2">
            {skill === "Writing"
              ? `${TASK1.length + TASK2.length} Task 1 and Task 2 questions with plans, two Band 9 answers each and strict examiner-style marking.`
              : skill === "Speaking"
                ? "Part 1, 2 and 3 questions with Band 9 answers to listen to, full mock tests and strict examiner-style marking."
                : skill === "Tests"
                  ? "Full Academic Reading and Listening tests with natural UK and US voices, instant band scores, an explanation for every answer and a dashboard that tracks your progress."
                  : skill === "Course"
                  ? "The course units, reviews and tests are for students who have joined a course. Read each course's programme, schedule and price on the Courses page, then register; your teacher opens the course once you're accepted."
                  : skill === "Books"
                  ? "Free with an account: the six-book Academic IELTS series aimed at Band 9 (Writing, Speaking, Reading, Listening, Vocabulary, Grammar) plus Core Grammar and Core Vocabulary, to read online or download, with practice and answers. Each course book (Core English A1–C2, the IELTS courses and Grade 10 Entrance English) opens for the students and teachers of a class on that course."
                  : "Academic IELTS Writing & Speaking: a complete PDF book with every question, plan, Band 9 model and examiner's commentary from the practice bank."}{" "}
            {skill === "Course" ? "Already registered? Sign in with the details from your teacher." : "It's free: create an account or sign in with the details from your teacher."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/login" className="btn btn-accent btn-lg">Sign in</Link>
            {skill === "Course" ? (
              <Link href="/courses" className="btn-ghost btn-lg">See the courses</Link>
            ) : (
              <Link href="/join" className="btn-ghost btn-lg">Create a free account</Link>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

/**
 * Course units, reviews and tests open only for the classes on that course (src/lib/course-access.ts):
 * students in such a class, its teachers (lead or assistant) and the admin. The intro pages (/courses,
 * /courses/[slug]) and each course's programme (/course/[level]) stay open to everyone.
 */
export async function courseGate(level?: string): Promise<React.ReactElement | null> {
  const gate = await membersGate("Course");
  if (gate) return gate;
  const access = await courseAccess();
  const lv = (level ?? "").toUpperCase();
  if (access.all) return null;
  if (lv ? canOpenCourse(access, lv) : access.levels.size > 0) return null;
  const open = [...access.levels];
  if (access.role === "teacher") return teacherCourseBlock(lv);
  const mineCourses = open.map((l) => courseOfLevel(l)).filter((c): c is NonNullable<typeof c> => !!c);
  const thisCourse = lv ? courseOfLevel(lv) : undefined;
  const other = mineCourses.length > 0;
  return (
    <>
      <SiteHeader />
      <main className="container-x py-12 sm:py-16">
        <section className="card-pop mx-auto max-w-2xl p-8 text-center">
          <p className="eyebrow justify-center">Aenglish courses · students on a course</p>
          <h1 className="h1 mt-3">{other ? `This unit is part of ${thisCourse?.name ?? "another course"}` : "This course opens when you join its class"}</h1>
          <p className="mx-auto mt-3 max-w-lg text-ink-2">
            {other
              ? `Your class studies ${mineCourses.map((c) => c.name).join(" and ")}, so that course is open for you. To study ${thisCourse?.name ?? "this course"} as well, register for it and your teacher adds you to its class.`
              : "Course units open for students who have registered for a course. Once you're accepted, your teacher adds you to the class for your course (or gives you its class code to enter on your dashboard) and the course opens. You can read every course's programme and schedule now."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {other ? (
              mineCourses.map((c) => (
                <Link key={c.slug} href={learnHref(c)} className="btn btn-accent btn-lg">Go to {c.short}</Link>
              ))
            ) : (
              <Link href="/student#join" className="btn btn-accent btn-lg">Enter a class code</Link>
            )}
            <Link href={thisCourse ? introHref(thisCourse) : "/courses"} className="btn-ghost btn-lg">{thisCourse ? `About ${thisCourse.short}` : "See the courses"}</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

/** A teacher opening a course none of their classes studies (Vu, 18 Dec 2026: each course opens by class). */
export function teacherCourseBlock(level: string): React.ReactElement {
  const c = level ? courseOfLevel(level) : undefined;
  return (
    <>
      <SiteHeader />
      <main className="container-x py-12 sm:py-16">
        <section className="card-pop mx-auto max-w-2xl p-8 text-center" data-course-locked={level || "any"}>
          <p className="eyebrow justify-center">Aenglish courses · teachers</p>
          <h1 className="h1 mt-3">{c ? `${c.name} opens for its class teachers` : "This course opens for its class teachers"}</h1>
          <p className="mx-auto mt-3 max-w-lg text-ink-2">
            Course units, books, lesson plans and assessment forms open for the teachers of a class on that course. When the school adds you to a class on {c ? c.short : "this course"} (as lead teacher or teaching assistant), or you create a class for it, the whole course opens here.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/teacher/resources" className="btn btn-accent btn-lg">My teaching resources</Link>
            <Link href={c ? introHref(c) : "/courses"} className="btn-ghost btn-lg">{c ? `About ${c.short}` : "See the courses"}</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
