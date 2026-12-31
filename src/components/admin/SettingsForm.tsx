"use client";

import { useState } from "react";
import { saveSetting } from "@/app/admin/actions";
import AiTextHelper from "@/components/ai/AiTextHelper";
import PromoAiBox from "@/components/admin/PromoAiBox";
import PromoBanner, { type PromoStats } from "@/components/PromoBanner";
import type { Promo } from "@/lib/content/settings";
import { COURSE_TOKEN_HELP, PRICE_TOKEN_HELP, fillLines, fillTokens, usesOffer, type PriceTokens } from "@/lib/course/price-tokens";
import { stateLabel, useFormAction } from "@/lib/use-action";
import { TITLE_MAX, toItem, youtubeId } from "@/lib/tv/videos";
import type { TvVideoItem } from "@/lib/content/settings";

/**
 * One editable section of site text. Plain boxes for single pieces of text, and
 * lists with Add / Remove / Move up / Move down for things like the FAQ.
 */

type Field =
  | { k: string; label: string; type: "text" | "textarea" | "lines" | "checkbox" | "number" | "index1" | "date" | "videos"; help?: string; ai?: boolean }
  | { k: string; label: string; type: "select"; options: [string, string][]; help?: string; ai?: boolean };

/** Text boxes get "✨ Improve with AI": every paragraph box, and the one-line boxes marked ai: true. */
const hasAi = (f: Field) => (f.type === "textarea" ? f.ai !== false : f.type === "text" && f.ai === true);
const SECTION_NAME: Record<string, string> = {
  promo: "Top page advertisement (big banner at the very top of the home page)",
  home: "Home page top",
  word: "Word of the week card",
  faq: "Questions and answers (FAQ) on the home page",
  loop: "How a week works (steps)",
  levels: "Course levels",
  levelTest: "Level check questions",
  contact: "Contact details",
  game: "Pig Talk game settings",
  fees: "Fee notices: how to pay",
  tv: "Aenglish TV on the home page",
};

type Section = { list?: { item: Field[]; addLabel: string; title: (v: Record<string, unknown>, i: number) => string; blank: Record<string, unknown> }; fields?: Field[] };

const COLORS: [string, string][] = [
  ["bg-lime-300", "Lime"],
  ["bg-sky-300", "Sky blue"],
  ["bg-butter-300", "Butter yellow"],
  ["bg-lilac-300", "Lilac"],
  ["bg-tang-400", "Tangerine"],
  ["bg-rose-100", "Rose"],
];

const SECTIONS: Record<string, Section> = {
  home: {
    fields: [
      { k: "announcement", label: "Announcement bar (top of the home page)", type: "text", ai: true, help: "e.g. “Enrolment for the January course is open!” Leave empty to hide it." },
      { k: "chip", label: "Small label above the headline", type: "text", ai: true, help: "{courseTags} shows the short names of all the courses; a new course appears by itself." },
      { k: "headline", label: "Big headline", type: "text", ai: true },
      { k: "highlight", label: "Word to highlight in the headline", type: "text", help: "Must be a word that appears in the headline. Leave empty for no highlight." },
      { k: "subline", label: "Text under the headline", type: "textarea", help: "{courses} shows all the courses in one line; a new course appears by itself." },
      { k: "ticker", label: "Moving news ticker (one message per line)", type: "lines", help: "This week's story, the word of the week and the newest Hall of Fame note are added automatically. {newCourse} shows the newest course." },
    ],
  },
  word: {
    fields: [
      { k: "custom", label: "Show my own word below instead of the automatic one", type: "checkbox", help: "Leave this unticked and the word changes by itself every Monday, from a list of 64 useful IELTS and B1–C1 words. Tick it to show the word you type below." },
      { k: "until", label: "Last day to show my word (optional)", type: "date", help: "After this day (Vietnam time) the automatic word comes back by itself. Leave empty to keep your word until you untick the box." },
      { k: "word", label: "Word", type: "text" },
      { k: "ipa", label: "Pronunciation (IPA)", type: "text", help: "e.g. /ˌɡær.ənˈtiː/" },
      { k: "type", label: "Word type", type: "text", help: "noun, verb, adjective…" },
      { k: "level", label: "Level", type: "text" },
      { k: "meaning", label: "Meaning", type: "text", ai: true },
      { k: "example", label: "Example sentence", type: "textarea" },
      { k: "slug", label: "Lesson it comes from (web address after /library/, optional)", type: "text" },
    ],
  },
  faq: {
    list: {
      item: [
        { k: "q", label: "Question", type: "text", ai: true },
        { k: "a", label: "Answer", type: "textarea", help: "Price words fill in from Admin > Prices: {core}, {ielts} and {exam10} (course prices), {offer} (the offer sentence while it runs), {points} (the points sentence)." },
      ],
      addLabel: "Add a question",
      title: (v, i) => `${i + 1}. ${String(v.q || "New question")}`,
      blank: { q: "", a: "" },
    },
  },
  loop: {
    list: {
      item: [
        { k: "n", label: "Number", type: "text" },
        { k: "t", label: "Step name", type: "text", ai: true },
        { k: "d", label: "What happens", type: "textarea" },
        { k: "c", label: "Colour", type: "select", options: COLORS },
      ],
      addLabel: "Add a step",
      title: (v, i) => `${i + 1}. ${String(v.t || "New step")}`,
      blank: { n: "06", t: "", d: "", c: "bg-lime-300" },
    },
  },
  levels: {
    list: {
      item: [
        { k: "code", label: "Level code", type: "select", options: [["A1", "A1"], ["A2", "A2"], ["B1", "B1"], ["B2", "B2"], ["C1", "C1"], ["C2", "C2"]] },
        { k: "name", label: "Name", type: "text" },
        { k: "tagline", label: "Tagline", type: "text", ai: true },
        { k: "who", label: "Who it is for", type: "textarea" },
        { k: "exams", label: "Exam focus", type: "text" },
        { k: "can", label: "By the end you can… (one per line)", type: "lines" },
        { k: "week", label: "Each week you get… (one per line)", type: "lines" },
      ],
      addLabel: "Add a course",
      title: (v) => `${String(v.code)} · ${String(v.name || "New course")}`,
      blank: { code: "B1", name: "", tagline: "", who: "", exams: "", can: [], week: [] },
    },
  },
  levelTest: {
    list: {
      item: [
        { k: "q", label: "Question (use ___ for the gap)", type: "text" },
        { k: "o", label: "Answers (one per line)", type: "lines" },
        { k: "a", label: "Number of the right answer (1 = first line)", type: "index1" },
      ],
      addLabel: "Add a question",
      title: (v, i) => `${i + 1}. ${String(v.q || "New question")}`,
      blank: { q: "", o: ["", "", "", ""], a: 0 },
    },
  },
  contact: {
    fields: [
      { k: "email", label: "Email address", type: "text" },
      { k: "hours", label: "Opening hours", type: "text" },
      { k: "replyTime", label: "How fast you reply", type: "text" },
    ],
  },
  promo: {
    fields: [
      { k: "enabled", label: "Show the banner on the home page", type: "checkbox", help: "Untick and save to hide it. The words stay here for next time." },
      { k: "until", label: "Last day to show it (optional)", type: "date", help: "The banner hides by itself after this day (Vietnam time). Usually leave it empty: a banner that uses the offer codes ({pct}, {ends}, {coreNow}…) already hides by itself when the offer in Prices and offers ends or is switched off." },
      { k: "badge", label: "Small label above the headline", type: "text", ai: true },
      { k: "title", label: "Headline", type: "text", ai: true, help: "Short and exciting, under 60 characters." },
      { k: "highlight", label: "Words to highlight in the headline", type: "text", ai: false, help: "Copy 1–4 words from the headline exactly. Leave empty for none." },
      { k: "text", label: "Text under the headline", type: "textarea", help: "One or two sentences. Write prices and offer words as codes, e.g. “now {coreNow} (was {core})”, so they change by themselves when you change Prices and offers. The codes are listed above the preview." },
      { k: "points", label: "Ticked points (one per line, up to 4)", type: "lines" },
      { k: "ctaLabel", label: "Main button text", type: "text", ai: true },
      { k: "ctaHref", label: "Main button goes to", type: "text", help: "A page of the site, e.g. /tests, /books, /level-test, /join." },
      { k: "cta2Label", label: "Second button text", type: "text", help: "Leave empty for one button only." },
      { k: "cta2Href", label: "Second button goes to", type: "text" },
      { k: "theme", label: "Colours", type: "select", options: [["blue", "Blue (Aenglish blue)"], ["dark", "Dark"], ["yellow", "Yellow"]] },
      { k: "showCard", label: "Show the example score card on the right (computers and tablets)", type: "checkbox" },
      { k: "showStats", label: "Show how many tests there are", type: "checkbox", help: "Counted from the site, so it updates by itself when new tests are added." },
    ],
  },
  tv: {
    fields: [
      { k: "enabled", label: "Show Aenglish TV on the home page", type: "checkbox", help: "The small floating screen at the top right of the home page. It is never shown on other pages." },
      { k: "autoplay", label: "Start the 60-second intro by itself (sound off until the visitor turns it on)", type: "checkbox" },
      { k: "videos", label: "Your YouTube videos", type: "videos", help: "Each video needs a short title (it floats on the TV screen so visitors can pick it) and a link from youtube.com, youtu.be or YouTube Shorts. Untick “Show” to hide a video without deleting it. Up to 20 are shown, in this order." },
    ],
  },
  fees: {
    fields: [
      { k: "howToPay", label: "How to pay (shown under every fee notice students and parents see)", type: "textarea", help: "e.g. pay in class, or the school's bank name and account holder. Students see it on their dashboard." },
    ],
  },
  game: {
    fields: [
      { k: "enabled", label: "Pig Talk is on", type: "checkbox", help: "Turn off to hide the game everywhere." },
      { k: "launcher", label: "Show the floating “Pig Talk” button on pages", type: "checkbox", help: "The game is still on /play and in the Hall of Fame when this is off." },
      { k: "dailyLimit", label: "Answers per student per day that count for the Hall of Fame", type: "number", help: "Stops anyone farming kilograms. After this, students can keep practising for fun." },
      { k: "pigName", label: "Default name for new pigs", type: "text" },
    ],
  },
};

type V = Record<string, unknown>;

function FieldInput({ f, value, onChange, id, ai }: { f: Field; value: unknown; onChange: (v: unknown) => void; id: string; ai?: { section: string; context: string } }) {
  const help = f.help ? <p className="mt-1 text-xs text-mute">{f.help}</p> : null;
  const helper =
    ai && hasAi(f) ? (
      <AiTextHelper
        compact
        request={(brief, current) => ({ op: "site", section: SECTION_NAME[ai.section] ?? ai.section, label: f.label, current, brief, short: f.type === "text", context: ai.context })}
        getCurrent={() => String(value ?? "")}
        onUse={(t) => onChange(t)}
        draftLabel="✨ Suggest with AI"
        improveLabel="✨ Improve with AI"
        briefPlaceholder="What do you want? (optional, e.g. “shorter and friendlier”)"
      />
    ) : null;
  if (f.type === "videos") return <VideoListEditor label={f.label} help={help} value={value} onChange={onChange} />;
  if (f.type === "checkbox")
    return (
      <div>
        <label className="flex items-center gap-2 font-bold">
          <input type="checkbox" className="h-5 w-5 accent-brand-600" checked={!!value} onChange={(e) => onChange(e.target.checked)} /> {f.label}
        </label>
        {help}
      </div>
    );
  return (
    <div>
      <label className="label" htmlFor={id}>{f.label}</label>
      {f.type === "textarea" ? (
        <textarea id={id} className="input h-24 leading-6" value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} />
      ) : f.type === "lines" ? (
        <textarea
          id={id}
          className="input h-28 leading-6"
          value={Array.isArray(value) ? value.join("\n") : ""}
          onChange={(e) => onChange(e.target.value.split("\n"))}
        />
      ) : f.type === "select" ? (
        <select id={id} className="input" value={String(value ?? "")} onChange={(e) => onChange(e.target.value)}>
          {f.options.map(([v, l]) => (
            <option key={v} value={v}>{l}</option>
          ))}
        </select>
      ) : f.type === "number" ? (
        <input id={id} type="number" min={1} max={500} className="input w-32" value={Number(value ?? 0)} onChange={(e) => onChange(Number(e.target.value))} />
      ) : f.type === "date" ? (
        <span className="flex flex-wrap items-center gap-2">
          <input id={id} type="date" className="input w-48" value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} />
          {value ? <button type="button" className="btn-ghost text-sm" onClick={() => onChange("")}>No end date</button> : null}
        </span>
      ) : f.type === "index1" ? (
        <input id={id} type="number" min={1} max={8} className="input w-32" value={Number(value ?? 0) + 1} onChange={(e) => onChange(Math.max(0, Number(e.target.value) - 1))} />
      ) : (
        <input id={id} className="input" value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} />
      )}
      {help}
      {helper && <div className="mt-1">{helper}</div>}
    </div>
  );
}

/** Aenglish TV videos: one row per video with its own short title box, link box, Show tick, order and Remove. */
function VideoListEditor({ label, help, value, onChange }: { label: string; help: React.ReactNode; value: unknown; onChange: (v: unknown) => void }) {
  const rows = (Array.isArray(value) ? value : []).map((v) => toItem(v as string | TvVideoItem));
  const set = (next: TvVideoItem[]) => onChange(next);
  const patch = (i: number, p: Partial<TvVideoItem>) => set(rows.map((r, j) => (j === i ? { ...r, ...p } : r)));
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= rows.length) return;
    const next = [...rows];
    [next[i], next[j]] = [next[j], next[i]];
    set(next);
  };
  return (
    <div>
      <p className="label">{label}</p>
      {help}
      <ol className="mt-3 space-y-3">
        {rows.map((r, i) => {
          const id = r.url ? youtubeId(r.url) : null;
          return (
            <li key={i} className={`rounded-2xl border border-line bg-paper p-3 ${r.show ? "" : "opacity-70"}`}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-extrabold text-paper">{i + 1}</span>
                <label className="flex items-center gap-1.5 text-sm font-bold">
                  <input type="checkbox" className="h-4 w-4 accent-brand-600" checked={r.show} onChange={(e) => patch(i, { show: e.target.checked })} /> Show
                </label>
                <span className="ml-auto flex gap-1">
                  <button type="button" className="rounded-lg px-2 py-1 text-sm hover:bg-white" onClick={() => move(i, -1)} aria-label="Move up" disabled={i === 0}>↑</button>
                  <button type="button" className="rounded-lg px-2 py-1 text-sm hover:bg-white" onClick={() => move(i, 1)} aria-label="Move down" disabled={i === rows.length - 1}>↓</button>
                  <button type="button" className="rounded-lg px-2 py-1 text-sm font-bold text-rose-500 hover:bg-rose-100" onClick={() => confirm("Remove this video?") && set(rows.filter((_, j) => j !== i))}>Remove</button>
                </span>
              </div>
              <div className="mt-2 grid gap-3 sm:grid-cols-[1fr_auto]">
                <div className="grid gap-2">
                  <label className="text-sm font-bold">
                    Short title <span className="font-semibold text-mute">({r.title.length}/{TITLE_MAX})</span>
                    <input className="input mt-1" maxLength={TITLE_MAX} placeholder="e.g. Plan a Task 2 essay" value={r.title} onChange={(e) => patch(i, { title: e.target.value })} />
                  </label>
                  <label className="text-sm font-bold">
                    YouTube link
                    <input className="input mt-1" inputMode="url" placeholder="https://www.youtube.com/watch?v=…" value={r.url} onChange={(e) => patch(i, { url: e.target.value })} />
                  </label>
                  <p className={`text-xs font-semibold ${id ? "text-lime-700" : r.url ? "text-rose-500" : "text-mute"}`}>
                    {id ? "✓ YouTube video found" : r.url ? "✗ This is not a YouTube video link, so it will not be shown." : "Paste the video's link from YouTube."}
                    {id && !r.title.trim() ? " Add a short title so visitors know what it is." : ""}
                  </p>
                </div>
                {id && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`https://i.ytimg.com/vi/${id}/mqdefault.jpg`} alt="" className="h-20 w-36 rounded-lg border border-line object-cover" loading="lazy" />
                )}
              </div>
            </li>
          );
        })}
      </ol>
      <button type="button" className="btn-ghost mt-3" onClick={() => set([...rows, { title: "", url: "", show: true }])}>+ Add a video</button>
    </div>
  );
}

/** Other text in the same part of the site, so the AI knows what it is writing for. */
function contextOf(v: unknown, skip: string) {
  if (!v || typeof v !== "object" || Array.isArray(v)) return "";
  return Object.entries(v as Record<string, unknown>)
    .filter(([k, x]) => k !== skip && typeof x === "string" && x.trim())
    .map(([k, x]) => `${k}: ${String(x).slice(0, 160)}`)
    .join("; ");
}

/** Clean lists before saving: drop empty lines. */
function tidy(v: unknown): unknown {
  if (Array.isArray(v)) return v.every((x) => typeof x === "string") ? v.map((x) => String(x).trim()).filter(Boolean) : v.map(tidy);
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, tidy(x)]));
  return v;
}

export default function SettingsForm({ sectionKey, initial, isDefault, promoStats, promoPrices }: { sectionKey: string; initial: unknown; isDefault: boolean; promoStats?: PromoStats; promoPrices?: PriceTokens }) {
  const section = SECTIONS[sectionKey];
  const [value, setValue] = useState<unknown>(initial);
  const [open, setOpen] = useState<number | null>(null);
  const [state, action, pending, done] = useFormAction(saveSetting.bind(null, sectionKey), undefined);
  if (!section) return null;

  const list = section.list;
  const items = (Array.isArray(value) ? value : []) as V[];
  const setItem = (i: number, patch: V) => setValue(items.map((it, j) => (j === i ? { ...it, ...patch } : it)));
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    setValue(next);
    setOpen(j);
  };

  return (
    <form onSubmit={action} className="space-y-4">
      <input type="hidden" name="value" value={JSON.stringify(tidy(value))} />
      {sectionKey === "promo" && (
        <PromoAiBox
          current={contextOf(value, "")}
          onUse={(d) => setValue({ ...(value as V), ...d, enabled: (value as V).enabled })}
        />
      )}
      {section.fields && (
        <div className="grid gap-4">
          {section.fields.map((f) => (
            <FieldInput key={f.k} id={`${sectionKey}-${f.k}`} f={f} value={(value as V)[f.k]} onChange={(v) => setValue({ ...(value as V), [f.k]: v })} ai={{ section: sectionKey, context: contextOf(value, f.k) }} />
          ))}
        </div>
      )}
      {list && (
        <div className="space-y-2">
          {items.map((it, i) => (
            <div key={i} className="rounded-2xl border border-line bg-paper">
              <div className="flex items-center gap-2 px-3 py-2">
                <button type="button" className="min-w-0 flex-1 truncate text-left font-bold" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
                  {open === i ? "▾" : "▸"} {list.title(it, i)}
                </button>
                <button type="button" className="rounded-lg px-2 py-1 text-sm hover:bg-white" onClick={() => move(i, -1)} aria-label="Move up" disabled={i === 0}>↑</button>
                <button type="button" className="rounded-lg px-2 py-1 text-sm hover:bg-white" onClick={() => move(i, 1)} aria-label="Move down" disabled={i === items.length - 1}>↓</button>
                <button
                  type="button"
                  className="rounded-lg px-2 py-1 text-sm font-bold text-rose-500 hover:bg-rose-100"
                  onClick={() => {
                    if (confirm("Remove this one?")) {
                      setValue(items.filter((_, j) => j !== i));
                      setOpen(null);
                    }
                  }}
                >
                  Remove
                </button>
              </div>
              {open === i && (
                <div className="grid gap-3 border-t border-line bg-white p-4">
                  {list.item.map((f) => (
                    <FieldInput key={f.k} id={`${sectionKey}-${i}-${f.k}`} f={f} value={it[f.k]} onChange={(v) => setItem(i, { [f.k]: v })} ai={{ section: sectionKey, context: contextOf(it, f.k) }} />
                  ))}
                </div>
              )}
            </div>
          ))}
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              setValue([...items, { ...list.blank }]);
              setOpen(items.length);
            }}
          >
            + {list.addLabel}
          </button>
        </div>
      )}
      {sectionKey === "promo" && (
        <div>
          {promoPrices && (
            <div className="mb-3 rounded-2xl border border-line bg-paper p-3 text-sm">
              <p className="font-bold">Price codes: they fill themselves in from Admin › Prices and offers</p>
              <ul className="mt-1 grid gap-x-4 gap-y-0.5 sm:grid-cols-2">
                {[...PRICE_TOKEN_HELP, ...COURSE_TOKEN_HELP].map(([code, what]) => (
                  <li key={code}>
                    <code className="font-bold">{code}</code> {what}: <b>{fillTokens(code, promoPrices)}</b>
                  </li>
                ))}
              </ul>
              {!promoPrices.offerOpen && <p className="mt-2 font-semibold text-rose-600">No offer is running now, so a banner that uses the offer codes is hidden on the website.</p>}
            </div>
          )}
          {(() => {
            const p = value as Promo;
            const t = promoPrices;
            const shown = t ? { ...p, badge: fillTokens(p.badge, t), title: fillTokens(p.title, t), highlight: fillTokens(p.highlight, t), text: fillTokens(p.text, t), points: fillLines(p.points, t) } : p;
            const off = !p.enabled || (t && !t.offerOpen && usesOffer([p.badge, p.title, p.highlight, p.text, ...(p.points ?? [])].join(" ")));
            return (
              <>
                <p className="label">Preview {off ? "(hidden on the website now)" : ""}</p>
                <div className={off ? "opacity-60" : ""}>
                  <PromoBanner promo={shown} stats={promoStats} preview />
                </div>
              </>
            );
          })()}
          <p className="mt-1 text-xs text-mute">The example score card shows on computers and tablets; phones show the words and buttons only.</p>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-3 border-t border-line pt-4">
        <button className="btn" disabled={pending}>{stateLabel(pending, done, "Save this section", "Saving…", "Saved")}</button>
        {state?.ok && <span className="text-sm font-semibold text-lime-700">{state.ok}</span>}
        {state?.error && <span className="text-sm font-semibold text-rose-500">{state.error}</span>}
        {!isDefault && !state && <span className="text-xs text-mute">You have changed this section before.</span>}
      </div>
    </form>
  );
}
