/**
 * One unit of the teacher's guide (lib/course/teacher): overview, before class, each class with its
 * stages, timing, steps and answer keys, then homework, what to watch for and marking. Used on the
 * teacher's guide page and in the teacher's book PDF, so both say the same thing.
 */
import type { Session, StageForm } from "@/lib/course/assessment";
import type { UnitGuide } from "@/lib/course/teacher";
import { SessionExtras, SessionFormView, StageFormView } from "./AssessmentForm";

export default function TeacherGuide({ g, print = false, sessions = [], unitForm }: { g: UnitGuide; print?: boolean; sessions?: Session[]; unitForm?: StageForm }) {
  return (
    <div className={print ? "tg tg-print" : "tg grid gap-8"} data-teacher-guide={g.code}>
      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-line bg-white p-5">
          <p className="eyebrow">Unit at a glance</p>
          <dl className="mt-3 grid gap-2 text-[15px]">
            {g.overview.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-2">
                <dt className="font-bold">{k}</dt>
                <dd className="text-ink-2">{v}</dd>
              </div>
            ))}
            <div className="grid grid-cols-[8.5rem_1fr] gap-2">
              <dt className="font-bold">Weeks</dt>
              <dd className="text-ink-2">{g.weeks.join(" and ")}</dd>
            </div>
          </dl>
        </div>
        <div className="rounded-2xl border border-line bg-lime-100/60 p-5">
          <p className="eyebrow">By the end, students can</p>
          <ul className="mt-3 grid gap-1 text-[15px]">
            {g.goals.map((x) => (
              <li key={x}>✓ {x}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-sky-100/60 p-5">
        <h3 className="font-display text-xl font-bold">Before the first class</h3>
        <ul className="mt-2 grid gap-1 text-[15px]">
          {g.before.map((x) => (
            <li key={x}>• {x}</li>
          ))}
        </ul>
      </section>

      {g.classes.map((c, ci) => {
        const ses = sessions[ci];
        return (
        <section key={c.title} id={ses?.id.toLowerCase()} className="tg-class scroll-mt-24 rounded-2xl border-2 border-ink bg-white p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-2xl font-bold">{c.title.replace(/^./, (x) => x.toUpperCase())}</h3>
            <span className="chip bg-paper-2">{ses ? `Week ${ses.week}, ${ses.dayName} · ` : ""}{c.minutes} minutes</span>
          </div>
          {ses ? (
            <div className="mt-4">
              <SessionExtras s={ses} />
            </div>
          ) : (
            <p className="mt-2 text-[15px]">
              <b>Aims:</b> {c.aims.join("; ")}.
            </p>
          )}
          <ol className="mt-4 grid gap-3">
            {c.stages.map((s, i) => (
              <li key={s.name} className="tg-stage grid gap-2 rounded-xl bg-paper-2 p-4 sm:grid-cols-[7rem_1fr]">
                <div>
                  <p className="font-bold">
                    {i + 1}. {s.name}
                  </p>
                  <p className="text-sm text-mute">{s.minutes} min</p>
                </div>
                <div className="min-w-0">
                  <ul className="grid gap-1 text-[15px]">
                    {s.steps.map((x, k) => (
                      <li key={k}>{x}</li>
                    ))}
                  </ul>
                  {s.keys && s.keys.length > 0 && (
                    <div className="mt-2 rounded-lg border border-line bg-white p-3 text-sm">
                      <p className="font-bold">Answer key</p>
                      {s.keys.map((k) => (
                        <p key={k.title} className="mt-1">
                          <span className="font-semibold">{k.title}:</span> {k.answers.join(" · ")}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-4 grid gap-3 text-[15px] sm:grid-cols-2">
            <p className="rounded-xl bg-butter-100 p-3"><b>Help weaker students:</b> {c.support}</p>
            <p className="rounded-xl bg-lilac-100 p-3"><b>Stretch stronger students:</b> {c.stretch}</p>
          </div>
          {ses?.form && (
            <details className="mt-4 rounded-xl bg-paper-2 p-4">
              <summary className="cursor-pointer font-bold">Session form: score each student from 1 to 4</summary>
              <div className="mt-3">
                <SessionFormView f={ses.form} />
              </div>
            </details>
          )}
        </section>
        );
      })}

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-line bg-white p-5">
          <h3 className="font-display text-xl font-bold">Homework to set</h3>
          <ul className="mt-2 grid gap-2 text-[15px]">
            {g.homework.map((h) => (
              <li key={h.day}>
                <b>{h.day}</b> ({h.minutes} min): {h.tasks.join("; ")}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-mute">{g.extra}</p>
        </div>
        <div className="grid content-start gap-4">
          {g.watch.length > 0 && (
            <div className="rounded-2xl border border-line bg-white p-5">
              <h3 className="font-display text-xl font-bold">Watch for</h3>
              <ul className="mt-2 grid gap-2 text-[15px]">
                {g.watch.map((w) => (
                  <li key={w.wrong}>
                    <span className="text-rose-500">✗ {w.wrong}</span> → <span className="text-lime-700">✓ {w.right}</span>
                    <span className="block text-sm text-mute">{w.why}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {g.vn.length > 0 && (
            <div className="rounded-2xl border border-line bg-white p-5" lang="vi">
              <h3 className="font-display text-xl font-bold">Ghi chú cho học viên Việt Nam</h3>
              <ul className="mt-2 grid gap-1 text-[15px]">
                {g.vn.map((x) => (
                  <li key={x}>• {x}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="rounded-2xl border border-line bg-white p-5">
            <h3 className="font-display text-xl font-bold">Marking</h3>
            <ul className="mt-2 grid gap-1 text-[15px]">
              {g.marking.map((x) => (
                <li key={x}>• {x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {unitForm && (
        <section id="unit-form" className="scroll-mt-24 rounded-2xl border-2 border-ink bg-white p-5">
          <h3 className="font-display text-2xl font-bold">End-of-unit form</h3>
          <p className="mt-1 text-[15px] text-ink-2">Fill it in after the last class of the unit, with the scores the site shows. It goes to the student and parents.</p>
          <div className="mt-4">
            <StageFormView f={unitForm} />
          </div>
        </section>
      )}
    </div>
  );
}
