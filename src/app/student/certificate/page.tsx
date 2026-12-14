import Link from "next/link";
import AppHeader from "@/components/AppHeader";
import { LogoMark } from "@/components/Logo";
import PrintButton from "@/components/PrintButton";
import { requireRole } from "@/lib/auth";
import { levelColor } from "@/lib/format";
import { LEVEL_NAME, loadAchievements } from "@/lib/progress/badges";
import "./certificate.css";

export const metadata = { title: "My level certificate", robots: { index: false } };

const longDate = (d: string | Date) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" });

/**
 * A printable An English level certificate for the signed-in student: their name, their level from
 * the latest level check, the date and what they have done on the site. It is a certificate from
 * An English only, not an exam result.
 */
export default async function Certificate() {
  const { supabase, user, profile } = await requireRole("student");
  const { latestLevel, input, badges } = await loadAchievements(supabase, user.id);
  const level = latestLevel?.level?.toUpperCase() ?? null;
  const today = new Date();
  const ref = `AE-${today.toISOString().slice(0, 10).replace(/-/g, "")}-${user.id.replace(/-/g, "").slice(0, 6).toUpperCase()}`;
  const colour = levelColor(level);
  const facts: [string, number][] = (
    [
      ["study days", input.studyDays],
      ["lessons studied", input.lessons],
      ["words saved", input.words],
      ["badges earned", badges.count],
    ] as [string, number][]
  ).filter(([, n]) => n > 0);

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="cert-main container-x space-y-6 py-8 sm:py-10">
        <div className="flex flex-wrap items-center justify-between gap-3" data-print-hide>
          <Link href="/student" className="text-sm font-bold text-brand-600 hover:underline">← My dashboard</Link>
          {level && <PrintButton />}
        </div>

        {!level ? (
          <section className="card-pop mx-auto max-w-2xl p-8 text-center" data-cert-missing>
            <p className="text-5xl" aria-hidden="true">🎯</p>
            <h1 className="h1 mt-3 text-3xl">Your level certificate</h1>
            <p className="mt-3 text-mute">Take the free level check first (18 questions, about 10 minutes). Your certificate shows the level from your latest check, so you can take it again later to show your progress.</p>
            <Link href="/level-test" className="btn btn-lg mt-6">Take the level check</Link>
          </section>
        ) : (
          <>
            <p className="text-sm text-mute" data-print-hide>
              Print it or choose &ldquo;Save as PDF&rdquo; in the print window. For the best result, turn on &ldquo;Background graphics&rdquo;.
            </p>
            <article className="cert-sheet relative mx-auto flex aspect-[297/210] max-w-5xl flex-col overflow-hidden rounded-[28px] border-[3px] border-ink bg-paper p-[5%] shadow-[8px_8px_0_0_#121117]" data-certificate>
              {/* Corner shapes in the house colours */}
              <span className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-tang-500" aria-hidden="true" />
              <span className={`absolute -bottom-14 -left-14 h-32 w-32 rounded-full ${colour.soft}`} aria-hidden="true" />
              <span className="absolute inset-3 rounded-[20px] border-2 border-dashed border-ink/25" aria-hidden="true" />

              <header className="relative flex items-center gap-3">
                <LogoMark size={52} />
                <div>
                  <p className="font-display text-2xl leading-none font-extrabold tracking-tight">An English</p>
                  <p className="text-xs font-bold tracking-[0.14em] text-mute uppercase">aenglish.online</p>
                </div>
              </header>

              <div className="relative flex flex-1 flex-col items-center justify-center text-center">
                <p className="text-xs font-extrabold tracking-[0.22em] text-brand-600 uppercase sm:text-sm">An English level certificate</p>
                <p className="mt-3 text-sm text-mute sm:text-base">Awarded to</p>
                <h1 className="mt-2 font-display text-3xl leading-tight font-bold tracking-tight sm:text-5xl" data-cert-name>{profile.full_name || profile.username}</h1>
                <p className="mt-3 max-w-xl text-sm text-ink-2 sm:text-base">took the An English level check and is working at</p>
                <div className="mt-4 flex items-center gap-4">
                  <span className={`rounded-2xl border-2 border-ink px-5 py-2 font-display text-4xl font-bold text-white sm:text-6xl ${colour.solid}`} data-cert-level>{level}</span>
                  <span className="text-left">
                    <span className="block font-display text-xl font-bold sm:text-2xl">{LEVEL_NAME[level] ?? ""}</span>
                    <span className="block text-xs font-bold text-mute sm:text-sm">CEFR level · {latestLevel!.score}/{latestLevel!.total} in the check on {longDate(latestLevel!.taken_at)}</span>
                  </span>
                </div>
                {facts.length > 0 && (
                  <p className="mt-5 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs font-semibold text-ink-2 sm:text-sm">
                    {facts.map(([label, n]) => (
                      <span key={label}><strong className="font-extrabold">{n}</strong> {label}</span>
                    ))}
                  </p>
                )}
              </div>

              <footer className="relative grid grid-cols-2 items-end gap-6 text-xs sm:text-sm">
                <div>
                  <p className="font-bold" data-cert-date>{longDate(today)}</p>
                  <p className="mt-1 border-t-2 border-ink pt-1 text-mute">Date</p>
                </div>
                <div className="text-right">
                  <p className="font-display text-base font-bold sm:text-lg">An English</p>
                  <p className="mt-1 border-t-2 border-ink pt-1 text-mute">Certificate no. {ref}</p>
                </div>
                <p className="col-span-2 text-center text-[10px] leading-snug text-mute sm:text-xs">
                  Given by An English for learning on aenglish.online. It shows the result of our own level check and is not an exam result or an official qualification.
                </p>
              </footer>
            </article>
          </>
        )}
      </main>
    </>
  );
}
