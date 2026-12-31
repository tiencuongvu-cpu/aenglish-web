import Link from "next/link";
import { COURSES } from "@/lib/course/catalogue";
import { capital, numberWord, SERIES } from "@/lib/course/series";

/** "What you can learn with us now", under An's hello letter. Reads the one list of courses, so the letter never falls behind. */
export default function CoursesNow() {
  return (
    <section className="card mt-10 bg-white" data-courses-now>
      <p className="eyebrow">What you can learn with us now</p>
      <h2 className="mt-2 font-display text-2xl font-bold">{capital(numberWord(COURSES.length))} courses with a teacher</h2>
      <ul className="mt-4 space-y-3">
        {SERIES.map((s) => (
          <li key={s.id} className="flex gap-3">
            <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lime-300 text-sm font-extrabold" aria-hidden="true">✓</span>
            <span>
              <Link href={`/courses#${s.anchor}`} className="font-bold text-brand-600 underline">{s.name}</Link> {s.lead}
            </span>
          </li>
        ))}
      </ul>
      <Link href="/courses" className="btn btn-accent mt-5">See the courses</Link>
    </section>
  );
}
