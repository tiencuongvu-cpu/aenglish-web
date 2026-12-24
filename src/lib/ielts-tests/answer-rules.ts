/**
 * How a typed Reading or Listening answer is accepted, following the rules the real test uses:
 * - the word limit counts: an answer with too many words is wrong, even if the right word is in it
 *   ("the river" for ONE WORD ONLY); a hyphenated word is one word; "AND/OR A NUMBER" allows one number;
 * - capital letters do not matter; British and American spellings are both right (colour / color);
 * - a number can be written in figures or in words (15 / fifteen), a time as 7.30 or 7:30,
 *   a date as 12 March, March 12, 12th March or the 12th of March;
 * - anything else must be spelled exactly, singular and plural included.
 * Server and client safe (no Node imports).
 */

/** The marking base: lower case, no accents or extra punctuation; "£15" = "15", "1,500" = "1500". */
export function norm(s: string) {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/(\d):(\d\d)\b/g, "$1.$2")
    .replace(/(\d),(?=\d{3}\b)/g, "$1")
    .replace(/[£$€%]/g, "")
    .replace(/[^a-z0-9.'/ -]/g, " ")
    .replace(/-/g, " ")
    .replace(/\.(?!\d)/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^(the|a|an) /, "");
}

const UNITS: Record<string, number> = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19,
};
const TENS: Record<string, number> = { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
const ORDINALS: Record<string, number> = {
  first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10, eleventh: 11, twelfth: 12,
  thirteenth: 13, fourteenth: 14, fifteenth: 15, sixteenth: 16, seventeenth: 17, eighteenth: 18, nineteenth: 19, twentieth: 20, thirtieth: 30,
};
const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];

/** "twenty five", "one hundred and twenty", "two thousand" -> digits; other words are left alone. */
function numberWords(tokens: string[]): string[] {
  const out: string[] = [];
  let i = 0;
  while (i < tokens.length) {
    let j = i;
    let total = 0;
    let cur = 0;
    let used = false;
    while (j < tokens.length) {
      const w = tokens[j];
      if (w in UNITS) cur += UNITS[w];
      else if (w in TENS) {
        if (cur % 100 !== 0) break; // "six thirty" is two numbers (a time), "thirty six" is one
        cur += TENS[w];
      }
      else if (w === "hundred" && used) cur = (cur || 1) * 100;
      else if (w === "thousand" && used) {
        total += (cur || 1) * 1000;
        cur = 0;
      } else if (w === "and" && used && j + 1 < tokens.length && (tokens[j + 1] in UNITS || tokens[j + 1] in TENS)) {
        // "one hundred and five"
      } else if (w in ORDINALS && (!used || cur % 10 === 0)) {
        cur += ORDINALS[w];
        used = true;
        j++;
        break;
      } else break;
      used = true;
      j++;
    }
    // "a hundred" / "a thousand" at the start were already handled as articles by norm().
    if (used) {
      out.push(String(total + cur));
      i = j;
    } else {
      out.push(tokens[i]);
      i++;
    }
  }
  return out;
}

/** British and American spellings both count: each word is turned into one shared form. */
const SPELL_PAIRS: [string, string][] = [
  ["programme", "program"], ["grey", "gray"], ["tyre", "tire"], ["aluminium", "aluminum"], ["cheque", "check"],
  ["catalogue", "catalog"], ["dialogue", "dialog"], ["analogue", "analog"], ["defence", "defense"], ["licence", "license"],
  ["offence", "offense"], ["pretence", "pretense"], ["plough", "plow"], ["mould", "mold"], ["moustache", "mustache"],
  ["pyjamas", "pajamas"], ["storey", "story"], ["kerb", "curb"], ["jewellery", "jewelry"], ["ageing", "aging"],
  ["judgement", "judgment"], ["enrolment", "enrollment"], ["enrol", "enroll"], ["fulfil", "fulfill"], ["skilful", "skillful"],
  ["wilful", "willful"], ["instalment", "installment"], ["manoeuvre", "maneuver"], ["paediatric", "pediatric"],
  ["encyclopaedia", "encyclopedia"], ["anaemia", "anemia"], ["haemoglobin", "hemoglobin"], ["oesophagus", "esophagus"],
  ["foetus", "fetus"], ["archaeology", "archeology"], ["archaeologist", "archeologist"], ["orthopaedic", "orthopedic"],
  ["oestrogen", "estrogen"], ["sceptical", "skeptical"], ["sceptic", "skeptic"], ["draught", "draft"], ["axe", "ax"],
  ["doughnut", "donut"], ["mum", "mom"], ["practise", "practice"], ["practised", "practiced"], ["practising", "practicing"],
];
const OUR = ["colour", "flavour", "behaviour", "neighbour", "harbour", "labour", "honour", "favour", "humour", "rumour", "vapour", "odour", "armour", "savour", "endeavour", "vigour", "tumour", "parlour", "splendour", "valour", "rigour", "candour", "clamour"];
const TRE = ["centre", "metre", "litre", "theatre", "fibre", "calibre", "sabre", "sombre", "spectre", "lustre", "meagre", "kilometre", "centimetre", "millimetre"];
const LL = ["travel", "cancel", "label", "model", "level", "signal", "fuel", "channel", "tunnel", "counsel", "dial", "total", "marvel", "jewel", "panel", "quarrel", "equal", "pedal", "shovel", "tunnel", "funnel", "kidnap"];
const ISE = [
  "organis", "realis", "recognis", "specialis", "apologis", "emphasis", "criticis", "minimis", "maximis", "prioritis", "summaris",
  "categoris", "utilis", "standardis", "modernis", "industrialis", "urbanis", "globalis", "sterilis", "finalis", "memoris", "visualis",
  "legalis", "publicis", "sympathis", "civilis", "colonis", "harmonis", "stabilis", "mobilis", "optimis", "personalis", "customis",
  "authoris", "characteris", "centralis", "normalis", "neutralis", "fertilis", "hospitalis", "immunis", "revolutionis", "computeris",
  "digitis", "popularis", "energis", "familiaris", "hypothesis", "agonis", "itemis", "symbolis", "capitalis", "commercialis", "fossilis",
  "crystallis", "pasteuris", "vaporis", "polaris", "magnetis", "privatis", "subsidis", "socialis", "tranquillis", "decentralis",
];

function spellWord(w: string): string {
  for (const [uk, us] of SPELL_PAIRS) if (w === uk || w === uk + "s") return us + w.slice(uk.length);
  for (const s of OUR) if (w.startsWith(s)) return s.slice(0, -3) + "or" + w.slice(s.length);
  for (const s of TRE) if (w === s || w === s + "s") return s.slice(0, -2) + "er" + w.slice(s.length);
  for (const s of LL) if (new RegExp(`^${s}l(ed|ing|er|ers|ery)$`).test(w)) return s + w.slice(s.length + 1);
  for (const s of ISE) if (w.startsWith(s)) return s.slice(0, -1) + "z" + w.slice(s.length);
  if (/^(analy|paraly|cataly)s(e|ed|es|ing)$/.test(w)) return w.replace(/s(e|ed|es|ing)$/, "z$1");
  return w;
}

/** The shared form two answers are compared in. */
export function canon(s: string): string {
  let t = spokenTimes(norm(s).replace(/\b(\d+)(st|nd|rd|th)\b/g, "$1"));
  let tokens = numberWords(t.split(" ").filter(Boolean));
  tokens = tokens.map(spellWord);
  t = tokens.join(" ");
  // Dates: "march 12" and "12 of march" -> "12 march".
  const m = MONTHS.join("|");
  t = t.replace(new RegExp(`\\b(${m}) (\\d{1,2})\\b`), "$2 $1").replace(new RegExp(`\\b(\\d{1,2}) of (${m})\\b`), "$1 $2");
  t = t
    .replace(/^(\d{1,2}) ([0-5]\d)( |$)/, "$1.$2$3") // "six thirty" -> 6.30
    .replace(/(\d) ?o ?'? ?clock\b/g, "$1")
    .replace(/(\d) ?(am|pm|a m|p m)$/, "$1")
    .replace(/(\d) (\d{3,})/g, "$1$2"); // phone numbers: "07743 91286" = "0774391286"
  return t.replace(/^(the|a|an) /, "");
}

/** "half past six" -> "6.30", "quarter to seven" -> "6.45", "quarter past 7" -> "7.15". */
function spokenTimes(t: string): string {
  const num = (w: string) => (w in UNITS ? UNITS[w] : /^\d{1,2}$/.test(w) ? Number(w) : NaN);
  return t
    .replace(/\b(half|quarter) past (\w+)\b/g, (all, part, h) => (isNaN(num(h)) ? all : `${num(h)}.${part === "half" ? "30" : "15"}`))
    .replace(/\bquarter to (\w+)\b/g, (all, h) => (isNaN(num(h)) ? all : `${num(h) === 1 ? 12 : num(h) - 1}.45`));
}

/** How many words and numbers an answer has, as the test counts them. A number written in words
 * ("one hundred and twenty"), a spoken time ("half past six", "six thirty"), a phone number in groups
 * and a time with am/pm each count as one number. */
export function countParts(raw: string): { words: number; numbers: number } {
  const t = spokenTimes(raw.toLowerCase().replace(/[–—]/g, "-").replace(/\bo'?\s?clock\b/g, "oclock"));
  const tokens = t.trim().split(/\s+/).filter((x) => /[a-z0-9]/i.test(x));
  const isNum = (w: string) => /^[£$€]?\d[\d,.:/]*(%|st|nd|rd|th|am|pm|a\.m\.|p\.m\.)?$/i.test(w) || w in UNITS || w in TENS || w in ORDINALS || /^(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)-\w+$/.test(w);
  const joins = (w: string) => /^(hundred|thousand|million|oclock|am|pm|a\.m\.?|p\.m\.?)$/.test(w);
  let words = 0;
  let numbers = 0;
  for (let i = 0; i < tokens.length; i++) {
    if (!isNum(tokens[i])) {
      words++;
      continue;
    }
    numbers++;
    while (i + 1 < tokens.length && (isNum(tokens[i + 1]) || joins(tokens[i + 1]) || (tokens[i + 1] === "and" && i + 2 < tokens.length && isNum(tokens[i + 2])))) i++;
  }
  return { words, numbers };
}

const LIMIT_WORDS: Record<string, number> = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4 };

/** True when the answer keeps the instruction's word limit ("NO MORE THAN TWO WORDS AND/OR A NUMBER"). */
export function withinLimit(raw: string, limit?: string): boolean {
  if (!limit) return true;
  const L = limit.toUpperCase();
  const m = L.match(/\b(ONE|TWO|THREE|FOUR) WORDS?\b/);
  const max = m ? LIMIT_WORDS[m[1]] : 99;
  const { words, numbers } = countParts(raw);
  if (/NUMBER/.test(L)) {
    if (!m) return words === 0 && numbers <= 1; // "A NUMBER"
    return words <= max && numbers <= 1;
  }
  return words + numbers <= max;
}

/** Is a typed completion answer right? */
export function gapAnswerOk(raw: string, accepted: string[], limit?: string): boolean {
  const given = raw.trim();
  if (!given || !withinLimit(given, limit)) return false;
  const c = canon(given);
  return !!c && accepted.some((a) => canon(a) === c);
}
