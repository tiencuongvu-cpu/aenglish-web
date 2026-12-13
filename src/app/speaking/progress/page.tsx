import { membersGate } from "@/components/MembersOnly";
import Link from "next/link";
import BandTrend from "@/components/BandTrend";
import { SCRIT_STYLE, SpeakBand, SpeakingTabs } from "@/components/speaking/parts";
import { WritingShell } from "@/components/writing/parts";
import { getSessionProfile, isMember } from "@/lib/auth";
import { fmtDate } from "@/lib/format";
import { setTitle } from "@/lib/speaking";
import { BAND9_HABITS } from "@/lib/speaking/rubric";
import { MODE_LABEL, SPEAK_CRITERIA, SPEAK_LABEL, SPEAK_SHORT, type SpeakAttempt, type SpeakCriterion } from "@/lib/speaking/types";
import { loadCustomIelts } from "@/lib/ielts-custom";

export const metadata = { title: "My IELTS Speaking progress", robots: { index: false } };
type Row = Pick<SpeakAttempt, "id" | "mode" | "set_id" | "overall" | "fc" | "lr" | "gra" | "pr" | "engine" | "created_at">;
const avg = (xs: number[]) => (xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : null);

export default async function SpeakingProgress() {
  const gate = await membersGate("Speaking");
  if (gate) return gate;
  await loadCustomIelts();
  const session = await getSessionProfile();
  const supabase = session.supabase;
  // Students waiting for approval are treated like visitors.
  const user = isMember(session.profile) ? session.user : null;
  if (!user) {
    return (
      <WritingShell>
        <main className="container-x space-y-6 py-10">
          <SpeakingTabs active="progress" signedIn={false} />
          <section className="card-pop text-center">
            <h1 className="h1">Track your speaking bands</h1>
            <p className="mx-auto mt-3 max-w-xl text-ink-2">Members get an estimated band for Fluency, Vocabulary, Grammar and Pronunciation after every practice, and a record of their progress. It&apos;s free.</p>
            <div className="mt-5 flex justify-center gap-3">
              <Link href="/join" className="btn btn-accent">Create a free account</Link>
              <Link href="/login" className="btn-ghost">Sign in</Link>
            </div>
          </section>
        </main>
      </WritingShell>
    );
  }
  const { data } = await supabase.from("speaking_attempts").select("id, mode, set_id, overall, fc, lr, gra, pr, engine, created_at").eq("user_id", user.id).order("created_at", { ascending: true });
  const rows = (data ?? []) as Row[];
  const last5 = rows.slice(-5);
  const critAvg = Object.fromEntries(SPEAK_CRITERIA.map((c) => [c, avg(last5.map((r) => Number(r[c] ?? 0)))])) as Record<SpeakCriterion, number | null>;
  const ranked = SPEAK_CRITERIA.filter((c) => critAvg[c] != null).sort((a, b) => (critAvg[a] ?? 0) - (critAvg[b] ?? 0));
  const weakest = ranked[0];
  const strongest = ranked[ranked.length - 1];

  return (
    <WritingShell>
      <main className="bg-paper-2/60">
        <div className="container-x space-y-6 py-8 sm:py-10">
          <SpeakingTabs active="progress" signedIn />
          <section className="card-pop grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="eyebrow">My IELTS Speaking</p>
              <h1 className="h1 mt-2">{rows.length ? `${rows.length} practice${rows.length > 1 ? "s" : ""} marked` : "No practice yet"}</h1>
              <p className="mt-2 text-ink-2">{rows.length ? `Average of your last ${last5.length}: Band ${avg(last5.map((r) => Number(r.overall)))?.toFixed(1)}.` : "Start with a Part 1 topic or the mock test of the day."}</p>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {SPEAK_CRITERIA.map((c) => (
                  <div key={c} className={`rounded-2xl p-3 ${SCRIT_STYLE[c].soft}`}>
                    <p className={`text-xs font-extrabold ${SCRIT_STYLE[c].text}`}>{SPEAK_SHORT[c]}</p>
                    <p className="font-display text-2xl font-extrabold">{critAvg[c]?.toFixed(1) ?? "–"}</p>
                    <p className="text-xs leading-4 font-semibold text-ink-2">{SPEAK_LABEL[c]}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-bold">Overall band, oldest to newest</p>
              <BandTrend values={rows.map((r) => Number(r.overall ?? 0))} />
            </div>
          </section>

          {weakest && strongest && weakest !== strongest && (
            <section className="grid gap-4 md:grid-cols-2">
              <div className="card">
                <h2 className="h2">Your strongest area</h2>
                <p className="mt-1 text-ink-2"><b>{SPEAK_LABEL[strongest]}</b> (about {critAvg[strongest]?.toFixed(1)}). Keep it up!</p>
              </div>
              <div className="card">
                <h2 className="h2">Work on this next</h2>
                <p className="mt-1 text-ink-2"><b>{SPEAK_LABEL[weakest]}</b> (about {critAvg[weakest]?.toFixed(1)}). Try these habits:</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6">{BAND9_HABITS[weakest].slice(0, 3).map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            </section>
          )}

          <section className="card">
            <h2 className="h2">All results</h2>
            <ul className="mt-3 divide-y divide-line">
              {[...rows].reverse().map((r) => (
                <li key={r.id}>
                  <Link href={`/speaking/attempts/${r.id}`} className="flex flex-wrap items-center gap-3 py-3 hover:text-brand-600">
                    <SpeakBand band={Number(r.overall)} size="sm" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold">{setTitle(r.set_id)}</span>
                      <span className="block text-xs text-mute">{MODE_LABEL[r.mode]} · {fmtDate(r.created_at)} · FC {r.fc} · LR {r.lr} · GRA {r.gra} · P {r.pr}{r.engine === "estimate" ? " · quick estimate" : ""}</span>
                    </span>
                  </Link>
                </li>
              ))}
              {!rows.length && <li className="py-3 text-mute"><Link href="/speaking/mock" className="font-bold underline">Take the mock test of the day</Link> to get your first band.</li>}
            </ul>
          </section>
        </div>
      </main>
    </WritingShell>
  );
}
