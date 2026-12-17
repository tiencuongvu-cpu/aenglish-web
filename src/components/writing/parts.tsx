import Link from "next/link";
import { StudyBox } from "@/components/StudyBox";
import { BandProof } from "@/components/BandProof";
import { writingProof } from "@/lib/band-proof";
import { highlight } from "@/lib/study-highlight";
import AppHeader from "@/components/AppHeader";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getSessionProfile, isMember } from "@/lib/auth";
import { CRITERIA, CRITERION_LABEL, CRITERION_SHORT, TYPE_LABEL, WTOPIC_LABEL, type Criterion, type Plan, type Sample, type TaskNo, type WritingPrompt } from "@/lib/writing/types";

export const CRIT_STYLE: Record<Criterion, { soft: string; strong: string; text: string }> = {
  ta: { soft: "bg-sky-100", strong: "bg-sky-300", text: "text-sky-700" },
  cc: { soft: "bg-lime-100", strong: "bg-lime-300", text: "text-lime-700" },
  lr: { soft: "bg-tang-100", strong: "bg-tang-400", text: "text-tang-600" },
  gra: { soft: "bg-lilac-100", strong: "bg-lilac-300", text: "text-brand-700" },
};

/** Header for signed-in members (their app menu) or visitors (public menu), plus the footer. */
export async function WritingShell({ children }: { children: React.ReactNode }) {
  const { profile } = await getSessionProfile();
  return (
    <>
      {profile && isMember(profile) ? <AppHeader name={profile.full_name} role={profile.role} /> : <SiteHeader />}
      {children}
      <SiteFooter />
    </>
  );
}

export function WritingTabs({ active, signedIn }: { active: "bank" | "guide" | "progress"; signedIn: boolean }) {
  const tabs: [string, string, typeof active][] = [
    ["/writing", "Question bank", "bank"],
    ["/writing/guide", "How marking works", "guide"],
    ["/writing/progress", signedIn ? "My writing progress" : "Progress (free account)", "progress"],
  ];
  return (
    <nav className="flex flex-wrap gap-2" aria-label="Writing">
      {tabs.map(([href, label, key]) => (
        <Link key={key} href={href} aria-current={active === key ? "page" : undefined} className={`rounded-full border px-4 py-2 text-sm font-bold transition ${active === key ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}>
          {label}
        </Link>
      ))}
    </nav>
  );
}

export function BandPill({ band, size = "md" }: { band: number | null; size?: "sm" | "md" | "lg" }) {
  const tone = band == null ? "bg-paper-2 text-mute" : band >= 8 ? "bg-lime-300" : band >= 7 ? "bg-sky-300" : band >= 6 ? "bg-tang-400" : "bg-rose-100 text-rose-500";
  const cls = size === "lg" ? "h-20 w-20 text-4xl" : size === "sm" ? "h-8 min-w-8 px-1.5 text-sm" : "h-11 min-w-11 px-2 text-lg";
  return <span className={`inline-flex items-center justify-center rounded-2xl font-display font-extrabold ${tone} ${cls}`}>{band == null ? "–" : band.toFixed(band % 1 ? 1 : 0)}</span>;
}

export function PromptTags({ p }: { p: WritingPrompt }) {
  return (
    <span className="flex flex-wrap gap-1.5">
      <span className={`badge ${p.task === 1 ? "bg-sky-100 text-sky-700" : "bg-lilac-100 text-brand-700"}`}>Task {p.task}</span>
      <span className="badge bg-paper-2 text-ink-2">{TYPE_LABEL[p.type]}</span>
      <span className="badge bg-butter-100 text-ink-2">{WTOPIC_LABEL[p.topic]}</span>
    </span>
  );
}

/** Step 1: structure and main ideas. */
export function PlanView({ plan, task }: { plan: Plan; task: TaskNo }) {
  return (
    <div className="space-y-6">
      <div>
        <h4 className="text-sm font-extrabold tracking-wide text-mute uppercase">Think before you write</h4>
        <ol className="mt-2 space-y-2">
          {plan.thinking.map((t, i) => (
            <li key={i} className="flex gap-3 text-[15px] leading-7">
              <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">{i + 1}</span>
              <span>{t}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="rounded-2xl border-2 border-ink bg-tang-100 p-4">
        <p className="text-xs font-extrabold tracking-wide uppercase">{task === 1 ? "Your overview in one sentence" : "Your position in one sentence"}</p>
        <p className="mt-1 text-lg leading-7 font-semibold">{plan.thesis}</p>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {plan.paragraphs.map((x) => (
          <div key={x.role} className="rounded-2xl border border-line bg-white p-4">
            <p className="text-xs font-extrabold tracking-wide text-brand-600 uppercase">{x.role}</p>
            <p className="mt-1 font-bold leading-6">{x.idea}</p>
            <ul className="mt-2 space-y-1.5 text-sm leading-6 text-ink-2">
              {x.develop.map((d, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-mute" aria-hidden="true">{task === 2 ? "→" : "•"}</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div>
        <h4 className="text-sm font-extrabold tracking-wide text-mute uppercase">Useful language for this question</h4>
        <ul className="mt-2 flex flex-wrap gap-2">
          {plan.language.map((l) => (
            <li key={l} className="chip text-sm font-semibold">{l}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const words = (s: string) => (s.match(/[A-Za-z0-9][A-Za-z0-9'’\-%.,]*/g) ?? []).length;

/** Step 2: a Band 9 sample with the examiner-style explanation. */
export function SampleView({ s, n, p }: { s: Sample; n: number; p: WritingPrompt }) {
  const task = p.task;
  const paras = s.text.split(/\n\s*\n/);
  const proof = writingProof({ task, text: s.text, study: s.study, prompt: p.prompt, visuals: p.task === 1 ? p.visuals : undefined, kind: p.type, extra: p.plan.language });
  const labels = Object.fromEntries(CRITERIA.map((c) => [c, { short: CRITERION_SHORT(task)[c], long: CRITERION_LABEL(task)[c] }]));
  return (
    <article className="rounded-2xl border border-line bg-white">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-3">
        <p className="font-display text-lg font-extrabold">
          Sample {n}: <span className="font-semibold text-ink-2">{s.approach}</span>
        </p>
        <span className="flex items-center gap-2 text-sm font-bold text-mute">
          {words(s.text)} words <BandPill band={9} size="sm" />
        </span>
      </header>
      <div className="grid gap-0 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-4 px-5 py-5 font-serif text-[16.5px] leading-8 text-ink">
          {paras.map((p, i) => (
            <p key={i}>{highlight(p, s.study)}</p>
          ))}
        </div>
        <aside className="space-y-3 border-t border-line bg-paper-2 px-5 py-5 lg:border-t-0 lg:border-l">
          <p className="text-xs font-extrabold tracking-wide text-mute uppercase">Why this is Band 9</p>
          {CRITERIA.map((c) => (
            <div key={c} className={`rounded-xl p-3 ${CRIT_STYLE[c].soft}`}>
              <p className={`text-xs font-extrabold ${CRIT_STYLE[c].text}`}>
                {CRITERION_SHORT(task)[c]} · {CRITERION_LABEL(task)[c]}
              </p>
              <p className="mt-1 text-sm leading-6">{s.notes[c]}</p>
            </div>
          ))}
        </aside>
      </div>
      <div className="border-t border-line p-4"><BandProof proof={proof} labels={labels} styles={CRIT_STYLE} /></div>
      {s.study && <div className="border-t border-line p-4"><StudyBox study={s.study} text={s.text} /></div>}
    </article>
  );
}
