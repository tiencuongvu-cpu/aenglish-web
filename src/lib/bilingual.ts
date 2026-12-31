/**
 * Texts for parents in English AND Vietnamese (Vu, 31 Dec 2026): the English part first, then the
 * Vietnamese part. Both live in one plain text (one database column, one chat message), split by VI_MARK.
 * Pure helpers, safe in the browser. The AI translation itself is in src/lib/translate.ts.
 */
export type Bi = { en: string; vi: string };
export const VI_MARK = "——— Tiếng Việt ———";
/** The most either language may hold, so both fit in one saved text (8,000 characters). */
export const BI_MAX = 3900;
const MARK = /^[ \t]*[—–-]{2,}[ \t]*Tiếng Việt[ \t]*[—–-]{2,}[ \t]*$/m;
const VI_CHARS = /[ăâđêôơưàáạảãầấậẩẫằắặẳẵèéẹẻẽềếệểễìíịỉĩòóọỏõồốộổỗờớợởỡùúụủũừứựửữỳýỵỷỹ]/;

const tidy = (s: unknown) => String(s ?? "").replace(/\r\n/g, "\n").normalize("NFC").trim();

/** Is this text Vietnamese? Names ("Nguyễn Thị Hà did well") don't count, so capitalised words are left out. */
export function looksVietnamese(s: string) {
  const words = (s.normalize("NFC").match(/\p{L}+/gu) ?? []).filter((w) => w[0] === w[0].toLowerCase());
  return words.length > 0 && words.filter((w) => VI_CHARS.test(w)).length / words.length >= 0.3;
}

export function joinBi({ en, vi }: Bi) {
  const [a, b] = [tidy(en), tidy(vi)];
  return a && b ? `${a}\n\n${VI_MARK}\n\n${b}` : a || b;
}

/** The two parts of a saved text. A text in one language only fills its own side. */
export function splitBi(text: string | null | undefined): Bi {
  const t = tidy(text);
  const m = MARK.exec(t);
  if (m) return { en: t.slice(0, m.index).trim(), vi: t.slice(m.index + m[0].length).trim() };
  return looksVietnamese(t) ? { en: "", vi: t } : { en: t, vi: "" };
}

/** Puts a text typed in the wrong box in the right one (only when the other box is empty). */
export function sortBi(b: Bi): Bi {
  const [en, vi] = [tidy(b.en), tidy(b.vi)];
  if (en && !vi && looksVietnamese(en)) return { en: "", vi: en };
  if (vi && !en && !looksVietnamese(vi)) return { en: vi, vi: "" };
  return { en, vi };
}

/** Numbers of the source that a translation lost ("6.5" = "6,5"; "tháng 12" may become "December"). */
export function missingNumbers(source: string, translated: string) {
  const nums = (s: string) => s.replace(/(\d)[.,\s](?=\d{3}(?!\d))/g, "$1").replace(/(\d),(\d)/g, "$1.$2").match(/\d+(?:\.\d+)?/g) ?? [];
  const have = new Set(nums(translated));
  return [...new Set(nums(source.replace(/tháng\s+\d{1,2}(?!\d)/gi, " ")))].filter((n) => !have.has(n));
}

const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
/** "December 2026" or "2026-12" → "tháng 12/2026"; anything else stays as it is. */
export function viPeriod(p: string) {
  const iso = /^(\d{4})-(\d{2})$/.exec(p.trim());
  if (iso) return `tháng ${Number(iso[2])}/${iso[1]}`;
  const m = /^([a-z]+) (\d{4})$/i.exec(p.trim());
  const i = m ? MONTHS.indexOf(m[1].toLowerCase()) : -1;
  return i >= 0 ? `tháng ${i + 1}/${m![2]}` : p;
}

/** Fee names are typed in Vietnamese: "Tháng 1/2027" reads "January 2027" in English. */
export const enPeriod = (p: string) => p.replace(/(?:học phí\s+)?tháng\s*(\d{1,2})\s*[/-]\s*(\d{4})/i, (_, m, y) => new Date(Date.UTC(+y, +m - 1, 1)).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }));
