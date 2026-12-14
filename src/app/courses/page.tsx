import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getSettings } from "@/lib/content/settings";
import { levelColor } from "@/lib/format";

export const metadata = { title: "Courses A1–C2" };

export default async function CoursesPage() {
  const { levels: LEVEL_INFO } = await getSettings();
  return (
    <>
      <SiteHeader />
      <main>
        <header className="border-b border-line bg-white">
          <div className="container-x grid gap-8 py-14 sm:py-20 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow">Courses</p>
              <h1 className="section-title mt-3">Six levels. One clear path.</h1>
              <p className="mt-5 max-w-2xl text-lg text-ink-2">
                Small online classes that follow the CEFR, from A1 (Beginner) to C2 (Proficiency). Each week you get two lessons at your own level, on the kinds of topics IELTS uses, and practise IELTS Academic reading and writing task types.
              </p>
            </div>
            <div className="card-pop bg-lime-100">
              <p className="font-display text-xl font-bold">Not sure which one?</p>
              <p className="mt-1 text-sm text-ink-2">Take our free level check and get a suggestion straight away.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link href="/level-test" className="btn">Check my level</Link>
                <Link href="/trial" className="btn-ghost">Book a free trial</Link>
              </div>
            </div>
          </div>
          <nav className="container-x flex flex-wrap gap-2 pb-8" aria-label="Levels">
            {LEVEL_INFO.map((l) => (
              <a key={l.code} href={`#${l.code.toLowerCase()}`} className="chip hover:bg-paper-2">
                <span className={`h-2.5 w-2.5 rounded-full ${levelColor(l.code).solid}`} />
                {l.code} {l.name}
              </a>
            ))}
          </nav>
        </header>

        <div className="container-x space-y-10 py-16">
          {LEVEL_INFO.map((l, i) => {
            const c = levelColor(l.code);
            return (
              <section key={l.code} id={l.code.toLowerCase()} className="scroll-mt-24 overflow-hidden rounded-3xl border border-line bg-white shadow-[0_2px_4px_rgba(18,17,23,0.04),0_16px_40px_-20px_rgba(18,17,23,0.28)]">
                <div className="grid lg:grid-cols-[280px_1fr]">
                  <div className={`flex flex-col justify-between gap-6 border-b border-line p-8 text-white lg:border-r-2 lg:border-b-0 ${c.solid}`}>
                    <div>
                      <p className="text-sm font-bold opacity-90">Level {i + 1} of {LEVEL_INFO.length}</p>
                      <p className="font-display text-7xl font-bold">{l.code}</p>
                      <p className="font-display text-2xl font-bold">{l.name}</p>
                    </div>
                    <p className="font-hand text-2xl">{l.tagline}</p>
                  </div>
                  <div className="grid gap-8 p-8 md:grid-cols-2">
                    <div>
                      <p className="text-xs font-extrabold tracking-[0.12em] text-mute uppercase">Who it&apos;s for</p>
                      <p className="mt-2 text-lg">{l.who}</p>
                      <p className="mt-6 text-xs font-extrabold tracking-[0.12em] text-mute uppercase">By the end, you can…</p>
                      <ul className="mt-3 space-y-2.5">
                        {l.can.map((x) => (
                          <li key={x} className="flex gap-2.5"><span className={`mt-0.5 font-bold ${c.text}`}>✓</span>{x}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-extrabold tracking-[0.12em] text-mute uppercase">Each week</p>
                      <ul className="mt-3 space-y-2">
                        {l.week.map((x) => (
                          <li key={x} className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold ${c.soft}`}>{x}</li>
                        ))}
                      </ul>
                      <p className="mt-5 text-sm"><span className="font-bold">Exam focus:</span> {l.exams}</p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        <Link href="/join" className="btn">Join a {l.code} class</Link>
                        <Link href={`/trial?level=${l.code}`} className="btn-ghost">Free trial</Link>
                        <Link href={`/course/${l.code.toLowerCase()}`} className="btn-soft">Open the {l.code} course book</Link>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
          <p className="text-center text-xs text-mute">Courses are written by Aenglish to the CEFR. Aenglish is not an official Cambridge or IELTS exam centre.</p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
