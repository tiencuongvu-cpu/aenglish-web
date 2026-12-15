/**
 * One dictionary line under a headword, in the style of a learner's dictionary:
 *   noun [C]   UK 🔊 /ˈrekɔːd/   US 🔊 /ˈrekɚd/   bản ghi, hồ sơ
 * Works in server and client components (SayButton is the only interactive part, hidden in print).
 */
import { SayButton } from "@/components/Speak";
import { posLabel, type DictEntry } from "@/lib/dictionary/pos";

export function PosTag({ pos, className = "" }: { pos?: string; className?: string }) {
  const p = posLabel(pos);
  if (!p) return null;
  return (
    <span className={`dict-pos ${className || "font-bold text-brand-700 italic"}`} data-pos={pos}>
      {p[0]}
      {p[1] && <span className="dict-gram ml-1 font-normal not-italic text-mute">[{p[1]}]</span>}
    </span>
  );
}

export function PronPair({ word, uk, us, small = true }: { word: string; uk?: string; us?: string; small?: boolean }) {
  if (!uk && !us) return null;
  const one = (acc: "UK" | "US", ipa?: string) =>
    ipa ? (
      <span className="dict-acc inline-flex items-center gap-1 whitespace-nowrap">
        <span className="text-[0.72em] font-extrabold tracking-wide text-mute">{acc}</span>
        <SayButton text={word} accent={acc === "UK" ? "en-GB" : "en-US"} small={small} />
        <span className="dict-ipa font-normal text-ink" lang="en-fonipa">/{ipa}/</span>
      </span>
    ) : null;
  return (
    <span className="dict-pron inline-flex flex-wrap items-center gap-x-3 gap-y-1" data-ipa-uk={uk} data-ipa-us={us}>
      {one("UK", uk)}
      {one("US", us)}
    </span>
  );
}

/** Part of speech, both pronunciations and (optionally) the Vietnamese meaning, on one wrapping line. */
export default function DictLine({ word, entry, vi = true, className = "" }: { word: string; entry: DictEntry; vi?: boolean; className?: string }) {
  if (!entry.pos && !entry.uk && !entry.us && !(vi && entry.vi)) return null;
  return (
    <span className={`dict-line flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.92em] font-normal ${className}`} data-dict>
      <PosTag pos={entry.pos} />
      <PronPair word={word} uk={entry.uk} us={entry.us} />
      {vi && entry.vi && (
        <span className="dict-vi text-ink/80" lang="vi">
          <span className="mr-1 text-[0.72em] font-extrabold tracking-wide text-mute">VN</span>
          {entry.vi}
        </span>
      )}
    </span>
  );
}
