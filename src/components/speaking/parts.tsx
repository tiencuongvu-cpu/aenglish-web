import { StudyBox } from "@/components/StudyBox";
import { BandProof } from "@/components/BandProof";
import { speakingProof } from "@/lib/band-proof";
import type { Study } from "@/lib/study";
import { highlight } from "@/lib/study-highlight";
import Link from "next/link";
import ListenText from "@/components/speaking/ListenText";
import { SPEAK_CRITERIA, SPEAK_LABEL, SPEAK_SHORT, STOPIC_LABEL, type LongTurn, type SpeakCriterion, type SpeakSet } from "@/lib/speaking/types";

export const SCRIT_STYLE: Record<SpeakCriterion, { soft: string; strong: string; text: string }> = {
  fc: { soft: "bg-sky-100", strong: "bg-sky-300", text: "text-sky-700" },
  lr: { soft: "bg-tang-100", strong: "bg-tang-400", text: "text-tang-600" },
  gra: { soft: "bg-lilac-100", strong: "bg-lilac-300", text: "text-brand-700" },
  pr: { soft: "bg-lime-100", strong: "bg-lime-300", text: "text-lime-700" },
};

export function SpeakingTabs({ active, signedIn }: { active: "bank" | "mock" | "guide" | "progress"; signedIn: boolean }) {
  const tabs: [string, string, typeof active][] = [
    ["/speaking", "Question bank", "bank"],
    ["/speaking/mock", "Full mock test", "mock"],
    ["/speaking/guide", "How marking works", "guide"],
    ["/speaking/progress", signedIn ? "My speaking progress" : "Progress (free account)", "progress"],
  ];
  return (
    <nav className="flex flex-wrap gap-2" aria-label="Speaking">
      {tabs.map(([href, label, key]) => (
        <Link key={key} href={href} aria-current={active === key ? "page" : undefined} className={`rounded-full border px-4 py-2 text-sm font-bold transition ${active === key ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}>
          {label}
        </Link>
      ))}
    </nav>
  );
}

export function SetTags({ s }: { s: SpeakSet }) {
  return (
    <span className="flex flex-wrap gap-1.5">
      <span className={`badge ${s.part === 1 ? "bg-sky-100 text-sky-700" : "bg-lilac-100 text-brand-700"}`}>{s.part === 1 ? "Part 1" : "Parts 2 & 3"}</span>
      <span className="badge bg-butter-100 text-ink-2">{STOPIC_LABEL[s.topic]}</span>
    </span>
  );
}

/** One Band 9 long turn: notes, audio with hidden text, and examiner notes per criterion. */
export const SPEAK_LABELS = Object.fromEntries(SPEAK_CRITERIA.map((c) => [c, { short: SPEAK_SHORT[c], long: SPEAK_LABEL[c] }]));

/** Detailed marking for one spoken answer. */
export function SpeakProof({ part, question, text, study, title, summary, extra }: { part: 1 | 2 | 3; question: string; text: string; study?: Study; title?: string; summary?: Record<string, string>; extra?: string[] }) {
  return <BandProof proof={speakingProof({ part, question, text, study, extra })} labels={SPEAK_LABELS} styles={SCRIT_STYLE} title={title} summary={summary} />;
}

export function LongTurnView({ t, n, cue, extra }: { t: LongTurn; n: number; cue: string; extra?: string[] }) {
  return (
    <article className="rounded-2xl border border-line bg-white p-5">
      <p className="text-xs font-extrabold tracking-wide text-mute uppercase">Band 9 answer {n}</p>
      <h4 className="font-display text-xl font-bold">{t.approach}</h4>
      <div className="mt-3 rounded-xl bg-butter-100 p-3">
        <p className="text-xs font-extrabold uppercase">Main ideas: the 1-minute notes</p>
        <ListenText text={t.notes.join(". ")} label="Listen to the notes" startShown className="mt-1">
          <p className="flex flex-wrap gap-1.5">{t.notes.map((x) => <span key={x} className="chip bg-white text-sm">{x}</span>)}</p>
        </ListenText>
      </div>
      <ListenText text={t.text} label="Listen to the answer" className="mt-4">
        <div className="space-y-3 font-serif text-[16px] leading-8">
          {t.text.split(/\n\s*\n/).map((p, i) => <p key={i}>{highlight(p, t.study)}</p>)}
        </div>
      </ListenText>
      <p className="mt-4 text-xs font-extrabold tracking-wide text-mute uppercase">Why this talk scores Band 9</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {SPEAK_CRITERIA.map((c) => (
          <div key={c} className={`rounded-xl p-3 text-sm leading-6 ${SCRIT_STYLE[c].soft}`}>
            <p className={`text-xs font-extrabold ${SCRIT_STYLE[c].text}`}>{SPEAK_SHORT[c]} · {SPEAK_LABEL[c]}</p>
            <p className="mt-0.5">{t.why[c]}</p>
          </div>
        ))}
      </div>
      <div className="mt-4"><SpeakProof part={2} question={cue} text={t.text} study={t.study} extra={extra} /></div>
      <div className="mt-4"><StudyBox study={t.study} text={t.text} /></div>
    </article>
  );
}

export function SpeakBand({ band, size = "md" }: { band: number | null; size?: "sm" | "md" | "lg" }) {
  const tone = band == null ? "bg-paper-2 text-mute" : band >= 8 ? "bg-lime-300" : band >= 7 ? "bg-sky-300" : band >= 6 ? "bg-tang-400" : "bg-rose-100 text-rose-500";
  const cls = size === "lg" ? "h-20 w-20 text-4xl" : size === "sm" ? "h-8 min-w-8 px-1.5 text-sm" : "h-11 min-w-11 px-2 text-lg";
  return <span className={`inline-flex items-center justify-center rounded-2xl font-display font-extrabold ${tone} ${cls}`}>{band == null ? "–" : band.toFixed(band % 1 ? 1 : 0)}</span>;
}
