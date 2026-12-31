"use client";

import { useState } from "react";
import { translateDraft } from "@/app/translate-actions";
import { BI_MAX, looksVietnamese, type Bi } from "@/lib/bilingual";
import { stateLabel, useBusy } from "@/lib/use-action";

/**
 * One text for parents in two boxes, English and Vietnamese. The teacher writes in either box and
 * presses Translate to fill the other, then reads and edits both. `synced` is the pair as last
 * translated or loaded: when only one box has changed since then, the other is out of date.
 */
export type BiState = { text: Bi; synced: Bi };
export const biState = (text: Bi): BiState => ({ text, synced: text });

/** Which language is out of date (its partner was edited after the translation), if any. */
export function staleSide({ text, synced }: BiState): "en" | "vi" | null {
  if (!text.en.trim() || !text.vi.trim()) return null;
  const en = text.en !== synced.en;
  const vi = text.vi !== synced.vi;
  return en === vi ? null : en ? "vi" : "en";
}

const NAME = { en: "English", vi: "Vietnamese" } as const;

export default function BiText({ value, onChange, disabled, placeholder, rows = 10 }: { value: BiState; onChange: (v: BiState) => void; disabled?: boolean; placeholder?: string; rows?: number }) {
  const [msg, setMsg] = useState<{ note?: string; error?: string }>({});
  const [busy, start, done] = useBusy();
  const [target, setTarget] = useState<"en" | "vi">("vi");
  const { text } = value;
  const stale = staleSide(value);
  const locked = disabled || busy;

  const translate = (to: "en" | "vi") => {
    const from = to === "vi" ? "en" : "vi";
    let src = text[from];
    let into = to;
    // Vietnamese typed in the English box (or the other way round): put it where it belongs and translate from there.
    if (!text[to].trim() && src.trim() && looksVietnamese(src) !== (from === "vi")) into = from;
    if (text[into].trim() && into === to && !confirm(`Replace the ${NAME[to]} text with a new translation?`)) return;
    src = src.trim();
    setMsg({});
    setTarget(to);
    start(async () => {
      const r = await translateDraft(src, into);
      if (!r.text) {
        setMsg({ error: r.error });
        return r;
      }
      const next = into === "vi" ? { en: src, vi: r.text } : { en: r.text, vi: src };
      onChange(biState(next));
      setMsg({ note: ["Translated by AI. Read it and change anything that isn't right.", ...(r.notes ?? [])].join(" ") });
    });
  };

  return (
    <div className="space-y-2" data-bi-text>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] gap-3">
        {(["en", "vi"] as const).map((l) => {
          const to = l === "en" ? "vi" : "en";
          return (
            <div key={l} className="flex min-w-0 flex-col gap-2">
              <label className="block">
                <span className="label">{NAME[l]}</span>
                <textarea
                  className="input leading-6"
                  lang={l}
                  name={`body_${l}`}
                  rows={rows}
                  maxLength={BI_MAX}
                  value={text[l]}
                  readOnly={locked}
                  onChange={(e) => onChange({ ...value, text: { ...text, [l]: e.target.value } })}
                  placeholder={l === "en" ? placeholder : "Write here in Vietnamese and translate it into English, or the other way round."}
                />
              </label>
              <button type="button" className="btn-soft self-start" disabled={locked || !text[l].trim()} onClick={() => translate(to)}>
                {stateLabel(busy && target === to, done && target === to, `🌐 Translate into ${NAME[to]}`, "Translating…", "Translated")}
              </button>
            </div>
          );
        })}
      </div>
      {stale && (
        <p className="rounded-lg bg-butter-100 p-2 text-sm font-semibold" data-bi-stale>
          You changed the {NAME[stale === "vi" ? "en" : "vi"]} text, so the {NAME[stale]} may be out of date. Edit it too, or press Translate into {NAME[stale]}.
        </p>
      )}
      {msg.note && <p className="text-xs text-mute" role="status">{msg.note}</p>}
      {msg.error && <p className="text-sm font-semibold text-rose-500" role="alert">{msg.error}</p>}
    </div>
  );
}
