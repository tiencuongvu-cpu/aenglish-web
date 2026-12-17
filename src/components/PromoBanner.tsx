import Link from "next/link";
import type { Promo } from "@/lib/content/settings";

/**
 * The big advertisement at the very top of the home page. The words come from
 * Admin > Site text > Top page advertisement; the admin form shows the same component as a preview.
 * No "use client": it renders on the server for the home page and in the browser for the preview.
 */

export type PromoStats = { reading: number; listening: number; mock: number };

const THEMES = {
  blue: { wrap: "bg-brand-600 text-white", soft: "text-white/85", chip: "border-white/25 bg-white/10", tick: "bg-tang-400 text-ink", mark: "bg-tang-400 text-ink", cta: "btn btn-accent btn-lg", cta2: "btn btn-white btn-lg", stat: "border-white/20", glowA: "bg-tang-400/30", glowB: "bg-lime-300/25" },
  dark: { wrap: "bg-ink text-white", soft: "text-white/80", chip: "border-white/20 bg-white/10", tick: "bg-lime-300 text-ink", mark: "bg-tang-400 text-ink", cta: "btn btn-accent btn-lg", cta2: "btn btn-white btn-lg", stat: "border-white/20", glowA: "bg-brand-500/40", glowB: "bg-tang-400/20" },
  yellow: { wrap: "bg-tang-400 text-ink", soft: "text-ink-2", chip: "border-ink/15 bg-white/60", tick: "bg-ink text-white", mark: "bg-white text-ink", cta: "btn btn-lg", cta2: "btn btn-white btn-lg", stat: "border-ink/15", glowA: "bg-white/50", glowB: "bg-lime-300/50" },
} as const;

/** Only links inside the site, or https links. Anything else falls back to the tests page. */
const safeHref = (h: string, d: string) => {
  const t = (h ?? "").trim();
  return /^\/(?!\/)/.test(t) || /^https:\/\/[^\s]+$/.test(t) ? t : d;
};

function Marked({ text, word, cls }: { text: string; word: string; cls: string }) {
  const i = word.trim() ? text.toLowerCase().indexOf(word.trim().toLowerCase()) : -1;
  if (i < 0) return <>{text}</>;
  const n = word.trim().length;
  return (
    <>
      {text.slice(0, i)}
      <span className={`box-decoration-clone rounded-xl px-2 ${cls}`}>{text.slice(i, i + n)}</span>
      {text.slice(i + n)}
    </>
  );
}

/** A picture of a marked test, so visitors see what they get. */
function ScoreCard() {
  const parts: [string, number, number][] = [
    ["Passage 1", 12, 13],
    ["Passage 2", 11, 13],
    ["Passage 3", 10, 14],
  ];
  return (
    <div className="relative mx-auto w-full max-w-sm" role="img" aria-label="Example of a marked Reading test: band 7.5, 33 out of 40, with an explanation for each answer">
      <div aria-hidden="true" className="absolute -top-4 -left-3 z-10 -rotate-6 rounded-full border-2 border-ink bg-tang-400 px-3.5 py-1 text-sm font-extrabold text-ink shadow-[3px_3px_0_0_var(--color-ink)]">
        Instant score ⚡
      </div>
      <div aria-hidden="true" className="rotate-[1.5deg] rounded-3xl border-2 border-ink bg-white p-5 text-ink shadow-[8px_8px_0_0_var(--color-ink)] transition duration-300 hover:rotate-0 sm:p-6">
        <div className="flex items-center justify-between gap-3 text-xs font-bold text-mute">
          <span>Reading Test · Academic</span>
          <span className="rounded-full bg-lime-100 px-2 py-0.5 text-lime-700">✓ Marked</span>
        </div>
        <div className="mt-3 flex items-end gap-4">
          <div>
            <p className="text-xs font-extrabold tracking-[0.12em] text-mute uppercase">Your band</p>
            <p className="font-display text-7xl leading-none font-extrabold tracking-tight">7.5</p>
          </div>
          <div className="mb-1 flex-1">
            <p className="text-right text-sm font-bold">33 / 40 correct</p>
            <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-paper-2">
              <div className="h-full rounded-full bg-brand-600" style={{ width: "82.5%" }} />
            </div>
          </div>
        </div>
        <ul className="mt-4 space-y-2">
          {parts.map(([t, a, b]) => (
            <li key={t} className="grid grid-cols-[5.5rem_1fr_2.75rem] items-center gap-2 text-sm">
              <span className="font-semibold text-ink-2">{t}</span>
              <span className="h-2 overflow-hidden rounded-full bg-paper-2">
                <span className="block h-full rounded-full bg-lime-500" style={{ width: `${Math.round((a / b) * 100)}%` }} />
              </span>
              <span className="text-right font-bold">{a}/{b}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 rounded-2xl border border-lime-300 bg-lime-100 p-3.5 text-sm">
          <p className="font-extrabold">Q27 · TRUE <span className="text-lime-700">✓</span></p>
          <p className="mt-1 leading-snug text-ink-2">
            Paragraph C: “…students who slept well <mark className="rounded bg-tang-400 px-1 text-ink">remembered far more</mark> of the lesson…”
          </p>
        </div>
      </div>
      <p aria-hidden="true" className="mt-4 text-center text-xs font-semibold opacity-70">Example of a marked test</p>
    </div>
  );
}

export default function PromoBanner({ promo, stats, preview = false }: { promo: Promo; stats?: PromoStats; preview?: boolean }) {
  const t = THEMES[promo.theme] ?? THEMES.blue;
  const points = (promo.points ?? []).map((p) => p.trim()).filter(Boolean).slice(0, 4);
  // Mock tests show no number (Vu, 17 Dec 2026): new ones keep being added.
  const statRows: [string, string][] = stats
    ? ([
        [stats.reading, stats.reading === 1 ? "Reading test" : "Reading tests"],
        [stats.listening, stats.listening === 1 ? "Listening test" : "Listening tests"],
        [stats.mock, "Full mock tests"],
      ] as [number, string][])
        .filter(([n]) => n > 0)
        .map(([n, l]) => [l === "Full mock tests" ? "Many" : String(n), l])
    : [];
  const Cta = preview ? "span" : Link;

  return (
    <section aria-label={promo.title || "Advertisement"} className={`relative isolate overflow-hidden ${t.wrap} ${preview ? "rounded-2xl" : "border-b-2 border-ink"}`}>
      {/* soft shapes and a dot grid behind the text */}
      <div aria-hidden="true" className={`pointer-events-none absolute -top-32 -right-24 -z-10 h-96 w-96 rounded-full blur-3xl ${t.glowA}`} />
      <div aria-hidden="true" className={`pointer-events-none absolute -bottom-40 -left-24 -z-10 h-96 w-96 rounded-full blur-3xl ${t.glowB}`} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12]"
        style={{ backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)", backgroundSize: "22px 22px" }}
      />

      <div className={`relative grid items-center gap-10 py-10 sm:py-14 lg:py-16 ${promo.showCard ? "md:grid-cols-[1.3fr_1fr]" : ""} ${preview ? "px-5 sm:px-8" : "container-x"}`}>
        <div>
          {promo.badge.trim() && (
            <p className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-tang-400 px-3.5 py-1 text-xs font-extrabold tracking-[0.1em] text-ink uppercase shadow-[3px_3px_0_0_var(--color-ink)]">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-500 opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose-500" />
              </span>
              {promo.badge}
            </p>
          )}
          <h2 className="mt-5 font-display text-[38px] leading-[1.04] font-extrabold tracking-[-0.03em] text-balance sm:text-6xl">
            <Marked text={promo.title} word={promo.highlight} cls={t.mark} />
          </h2>
          {promo.text.trim() && <p className={`mt-5 max-w-xl text-lg leading-relaxed sm:text-xl ${t.soft}`}>{promo.text}</p>}
          {points.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {points.map((p) => (
                <li key={p} className={`inline-flex items-center gap-2 rounded-full border py-1.5 pr-4 pl-1.5 text-sm font-bold ${t.chip}`}>
                  <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${t.tick}`} aria-hidden="true">✓</span>
                  {p}
                </li>
              ))}
            </ul>
          )}
          {(promo.ctaLabel.trim() || promo.cta2Label.trim()) && (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {promo.ctaLabel.trim() && (
                <Cta href={safeHref(promo.ctaHref, "/tests")} className={`${t.cta} shadow-[4px_4px_0_0_var(--color-ink)]`}>
                  {promo.ctaLabel} <span aria-hidden="true">→</span>
                </Cta>
              )}
              {promo.cta2Label.trim() && (
                <Cta href={safeHref(promo.cta2Href, "/join")} className={t.cta2}>
                  {promo.cta2Label}
                </Cta>
              )}
            </div>
          )}
          {promo.showStats && statRows.length > 0 && (
            <dl className={`mt-8 grid max-w-md grid-cols-3 border-t pt-5 ${t.stat}`}>
              {statRows.map(([n, l]) => (
                <div key={l} className="flex flex-col-reverse">
                  <dt className={`text-xs font-bold sm:text-sm ${t.soft}`}>{l}</dt>
                  <dd className="font-display text-3xl font-extrabold sm:text-4xl">{n}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        {promo.showCard && (
          <div className="hidden px-3 md:block">
            <ScoreCard />
          </div>
        )}
      </div>
    </section>
  );
}
