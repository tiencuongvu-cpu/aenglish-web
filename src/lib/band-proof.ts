/**
 * "Detailed marking" for every Band 9 sample (Writing and Speaking).
 *
 * Each criterion is broken into the small features examiners look for (the sub-criteria of the
 * public band descriptors, in our own words). For every feature we show:
 *   - what Band 9 needs,
 *   - what THIS sample does, with exact quotes from the text as evidence,
 *   - what a Band 7 answer usually does instead (so learners see the gap).
 *
 * Evidence comes from two places: the hand-written "Language to remember" notes (grammar, vocabulary,
 * collocations, idioms; every quote is verified by the bank checkers) and a careful reading of the
 * text itself (paragraphs, linking words, reference words, sentence types, length).
 * Everything here is computed on the server; nothing is stored.
 */
import type { Study } from "./study";

export type ProofRow = {
  /** The small feature, e.g. "Clear overview". */
  name: string;
  /** What Band 9 needs for this feature. */
  need: string;
  /** What this sample does (one or two sentences). */
  verdict: string;
  /** Exact quotes or figures from the sample that prove it. */
  evidence: string[];
  /** What a Band 7 answer typically does instead. */
  lower: string;
};

export type ProofCriterion = { key: string; rows: ProofRow[] };

// ---------------------------------------------------------------------------
// Text helpers
// ---------------------------------------------------------------------------
const clean = (s: string) => s.replace(/[’‘]/g, "'").replace(/[“”]/g, '"');
export const wordList = (s: string) => clean(s).match(/[A-Za-z0-9][A-Za-z0-9'\-%.,]*[A-Za-z0-9%]|[A-Za-z0-9]/g) ?? [];
const wc = (s: string) => wordList(s).length;
const paragraphs = (s: string) => s.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

/** Sentences, keeping decimals ("3.5%") and abbreviations ("e.g.") together. */
export function sentences(s: string): string[] {
  return clean(s)
    .replace(/\b(e\.g|i\.e|etc|approx|vs|Mr|Mrs|Dr)\./gi, (m) => m.replace(/\./g, "§"))
    .split(/(?<=[.!?])["')]?\s+(?=["'(]?[A-Z0-9])/)
    .map((x) => x.replace(/§/g, ".").trim())
    .filter((x) => wc(x) > 0);
}

/** Shortens a quote to at most n words, cutting at a word boundary. */
function cut(s: string, n = 16): string {
  const w = s.trim().split(/\s+/);
  return w.length <= n ? s.trim() : `${w.slice(0, n).join(" ")}…`;
}

const uniq = <T,>(a: T[]) => [...new Set(a)];
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

// Linking words, grouped by job (the job is shown so learners see the RANGE, not just the number).
const LINKERS: [job: string, words: string[]][] = [
  ["contrast", ["however", "but", "yet", "whereas", "while", "although", "even though", "though", "by contrast", "in contrast", "on the other hand", "nevertheless", "nonetheless", "instead", "conversely", "despite", "rather than", "that said", "mind you"]],
  ["addition", ["moreover", "furthermore", "in addition", "additionally", "also", "as well as", "not only", "what is more", "on top of that", "besides"]],
  ["cause & result", ["because", "since", "therefore", "thus", "hence", "consequently", "as a result", "so", "which means", "so that", "in turn", "this means", "due to", "because of"]],
  ["example", ["for example", "for instance", "such as", "in particular", "particularly", "especially"]],
  ["concession", ["admittedly", "of course", "it is true that", "granted", "certainly", "to be fair"]],
  ["condition", ["if", "unless", "as long as", "provided that", "otherwise"]],
  ["time & sequence", ["firstly", "secondly", "after that", "afterwards", "finally", "eventually", "meanwhile", "subsequently", "until", "at the same time", "by the time", "following this", "at first", "later", "then"]],
  ["comparison", ["similarly", "likewise", "by comparison", "compared with", "in the same way"]],
  ["summary & emphasis", ["overall", "in conclusion", "to conclude", "in short", "in summary", "ultimately", "indeed", "in fact", "above all", "in other words", "on balance", "all in all", "in the end"]],
];
const ALL_LINKERS = LINKERS.flatMap(([job, ws]) => ws.map((w) => [job, w] as const)).sort((a, b) => b[1].length - a[1].length);

const SPOKEN_MARKERS = ["well", "honestly", "to be honest", "actually", "i mean", "i'd say", "i suppose", "i guess", "you know", "you see", "mind you", "that said", "anyway", "basically", "funnily enough", "to be fair", "let me think", "the thing is", "if i'm honest", "i have to say", "to tell the truth", "believe it or not", "as far as i know", "now that i think about it", "come to think of it", "oh", "sort of", "kind of", "i reckon", "obviously", "of course", "looking back", "in a way"];

const has = (text: string, w: string) => new RegExp(`(?<![A-Za-z])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![A-Za-z])`, "i").test(text);

function linkersIn(text: string) {
  const t = clean(text);
  const found: { job: string; word: string }[] = [];
  let rest = t;
  for (const [job, w] of ALL_LINKERS) {
    const re = new RegExp(`(?<![A-Za-z'])${w.replace(/ /g, "\\s+")}(?![A-Za-z'])`, "gi");
    if (re.test(rest)) {
      found.push({ job, word: w });
      rest = rest.replace(re, " ");
    }
  }
  return found;
}

function sentenceStartsWithLinker(s: string) {
  const t = clean(s).toLowerCase().replace(/^["'(]/, "");
  return ALL_LINKERS.some(([, w]) => t.startsWith(`${w},`) || t.startsWith(`${w} `)) && !/^(so|then|once|before|after|if|while|although|because|since|until|than|but|yet|also|still|first)\b/.test(t)
    ? true
    : /^(firstly|secondly|thirdly|moreover|furthermore|in addition|additionally|however|therefore|thus|consequently|nevertheless|on the other hand|in conclusion|finally)\b/.test(t);
}

/** Reference words and substitution: "this approach", "these figures", ", which", "the former". */
function referencesIn(text: string): string[] {
  const t = clean(text);
  const out: string[] = [];
  const re = /\b(this|these|those|such|the former|the latter|the same|both|each of these|neither)\b((?:,?\s+[A-Za-z][a-z-]*){1,4})/gi;
  const CUT = new Set(["rather", "than", "and", "or", "of", "in", "on", "at", "to", "for", "with", "by", "from", "that", "which", "who", "as", "into", "because", "but", "so", "when", "if", "while", "the", "a", "an"]);
  const VERB = new Set(["is", "was", "are", "were", "has", "have", "had", "can", "will", "would", "means", "meant", "may", "might", "could", "does", "did", "should", "makes", "made", "shows", "helps", "suggests", "explains", "matters"]);
  for (const m of t.matchAll(re)) {
    const ws = m[2].trim().split(/\s+/);
    const keep: string[] = [];
    for (const w of ws) {
      const bare = w.replace(/[,]/g, "").toLowerCase();
      if (!keep.length && VERB.has(bare)) { keep.push(bare); break; }
      if (CUT.has(bare) || VERB.has(bare)) break;
      keep.push(w);
      if (w.endsWith(",") && keep.length >= 3) break;
    }
    if (keep.length) out.push(`${m[1]} ${keep.join(" ").replace(/,$/, "")}`);
  }
  for (const m of t.matchAll(/,\s(which|where|who|whose)\s+([a-z]+(?:\s+[a-z]+)?)/gi)) out.push(`…, ${m[1]} ${m[2]}`);
  for (const m of t.matchAll(/\b(its|their)\s+([a-z][a-z-]+)\b/gi)) if (!["own", "way", "most", "first"].includes(m[2].toLowerCase())) out.push(`${m[1]} ${m[2]}`);
  for (const m of t.matchAll(/\b(that of|those of|respectively|do so|did so|the figure for|the figure)\b/gi)) out.push(m[1]);
  return uniq(out.map((x) => x.replace(/\s+/g, " ")));
}

const SUBORD = /\b(because|although|though|while|whereas|which|who|whom|whose|when|where|whenever|if|unless|since|until|once|before|after|so that|as long as|even if|even though|that|what|how|whether)\b|,\s*\w+ing\b|\b\w+ed by\b/i;
const isComplex = (s: string) => SUBORD.test(s) || (s.match(/,/g) ?? []).length >= 2 || /;|:/.test(s);

const STOP = new Set("the a an and or but of to in on at for with by from as is are was were be been being it its this that these those there their they them he she his her we our you your i my me not no so than then also very more most much many such which who what when where how can could would should will may might must do does did have has had just about into over under up down out only one two own same other some any all each both few while because if after before during between through again further here why whom whose yet nor too let us get got make made like well really quite".split(" "));

function lexical(text: string) {
  const ws = wordList(text).map((w) => w.toLowerCase().replace(/[^a-z']/g, "")).filter((w) => w.length > 2 && !STOP.has(w) && !w.includes("'"));
  const counts = new Map<string, number>();
  ws.forEach((w) => counts.set(w, (counts.get(w) ?? 0) + 1));
  const top = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  return { total: ws.length, distinct: counts.size, top };
}

const plainOf = (meaning: string) => meaning.split(/[;(]/)[0].replace(/\.$/, "").trim();


// ---------------------------------------------------------------------------
// Grammar and phrasal verbs found in the text itself (conservative patterns only)
// ---------------------------------------------------------------------------
const NOT_PASSIVE = new Set("bored tired interested excited surprised worried pleased married used supposed located based involved obsessed amazed scared stressed relaxed exhausted impressed convinced determined satisfied disappointed annoyed embarrassed shocked fascinated qualified crowded packed hooked attached prepared tempted thrilled terrified confused delighted concerned committed engaged dedicated motivated inspired overwhelmed spoiled spoilt fed".split(" "));
const FINITE = new Set("is are was were has have had makes made takes took gives gave can could will would may might must should helps means meant represented remained became becomes seems seemed provides provided allows allowed shows showed requires required offers offered and".split(" "));
const IRREG = "been|done|made|seen|known|given|taken|shown|taught|written|grown|held|kept|told|paid|sold|spent|brought|bought|found|built|left|lost|met|read|felt|heard|become|gone|got|begun|chosen|driven|eaten|fallen|forgotten|hidden|ridden|risen|spoken|stolen|thrown|worn|won|understood|caught|thought";
const PATTERNS: [label: string, re: RegExp, ok?: (m: RegExpMatchArray) => boolean][] = [
  ["Third conditional (an imagined past)", /\bif\b[^.?!;]*\bhad\b[^.?!;]*\b(would|could|might)(n't)? have\b/i],
  ["Conditional for an imagined situation (if … would)", /(?<!\bas )\bif\b[^.?!;]*?\b(would|'d|could|might)\b/i],
  ["Conditional clause (if / unless / as long as)", /(?<!\b(?:as|even) )\b(if|unless|as long as|provided that)\b[^.?!;]{4,}/i],
  ["Modal + have + past participle (past possibility or regret)", new RegExp(`\\b(should|could|might|must|would)(n't)? have (${IRREG}|[a-z]+ed)\\b`, "i")],
  ["'I wish' / 'if only' for a wish or regret", /\b(I wish|if only)\b/i],
  ["Cleft sentence for emphasis (What … is …)", /(^|[.!?]\s+|,\s+)what [^.?!,]{3,40}\b(is|was)\b/i],
  ["'The more …, the more …' comparison", /\bthe (more|less|better|worse|bigger|faster|longer|harder|earlier|sooner|older|younger|higher|lower|greater)\b[^.?!]*,\s*the (more|less|better|worse|bigger|faster|longer|harder|earlier|sooner|older|younger|higher|lower|greater)\b/i],
  ["'Not only … but (also)' for emphasis", /\bnot only\b[^.?!]*\bbut\b/i],
  ["Past perfect (an earlier past)", new RegExp(`\\bhad (already |never |just |long |recently |)(${IRREG}|[a-z]+ed)\\b`, "i")],
  ["Present perfect (past to now)", new RegExp(`\\b(have|has|'ve)( never| always| already| just| recently| also| only| actually| finally| even| really)? (${IRREG}|[a-z]+ed)\\b`, "i"), (m) => !/\bhave (to|got to)\b/i.test(m[0])],
  ["Passive voice", new RegExp(`\\b(is|are|was|were|been|being|be|gets|got)( [a-z]+ly)? (${IRREG}|[a-z]+ed)\\b`, "i"), (m) => { const w = m[0].split(" ").pop()!.toLowerCase(); return !NOT_PASSIVE.has(w) && !/^(been|gone|become)$/.test(w); }],
  ["Non-defining relative clause (extra information)", /,\s(which|who|whose|where)\s[a-z]/i],
  ["Defining relative clause", /\b(?!(?:after|from|with|during|into|onto|upon|about|of|in|by|for|to|on|at|know|knew|knowing|wonder|wondering|ask|asked|asking|decide|deciding|choose|choosing|see|tell|telling)\b)[a-z]{3,} (who|which|whose) (?!(?:one|ones|is|was)\b\?)[a-z']+\b/i],
  ["Past perfect with 'd (had)", new RegExp(`\\b(I|we|he|she|they|you)'d (never |already |just |)(${IRREG.replace("|read", "")})\\b`, "i")],
  ["'used to' for a past habit or state", /(?<!\b(?:is|are|was|were|be|been|being|get|got|getting) )\bused to (?!it\b|the\b|a\b|this\b|that\b)[a-z]+/i],
  ["'would' for a repeated past habit", /\b(I|we|he|she|they)'?d (always |usually |often |sometimes )?(go|spend|sit|walk|play|watch|take|come|wake|get|make|ride|cycle|cook|read|listen|visit|stay|run)\b[^.?!]*\b(every|each|when|whenever|on|after)\b/i],
  ["Comparative structure", /\b(more|less|fewer) [a-z]+ than\b|\b[a-z]{3,}er than\b|\bas [a-z]+ as\b/i, (m) => !/\b(other|rather|whether|never|neither|either|over|under|after|later)\s+than\b/i.test(m[0])],
  ["Participle clause", /^(Having [a-z]+[^,.]{0,50},|(?!During|Nothing|Something|Everything|Anything|Morning|Evening|Being|According)[A-Z][a-z]+ing\b[^,.]{3,50},)\s(I|we|he|she|they|it|you|the|a|an|this|these|many|most|some|people|my|our|their|his|her|its|there)\b/, (m) => { const seg = m[1].slice(0, -1).split(/\s+/); return seg.length <= 8 && !seg.slice(1).some((w) => FINITE.has(w.toLowerCase())); }],
  ["Participle clause adding a result or detail (…, reaching …)", /,\s(reaching|making|leaving|allowing|giving|causing|creating|meaning|resulting in|bringing|leading to|accounting for|forcing|helping|turning|overtaking|falling|rising|peaking|ending)\s[^.,;]{3,}/i, (m) => !/\s(is|are|was|were)\s/.test(m[0])],
  ["Noun clause (how / why / what / whether …)", /\b(realise|realize|realised|realized|think|believe|know|knew|feel|felt|remember|wonder|found|noticed|understand|understood|see|saw|explain|explains|shows|show|depends on|matters)( that)? (how|why|what|whether)\b(?! to\b)/i],
  ["Concession or contrast clause", /\b(although|even though|despite|in spite of|whereas)\b/i],
  ["'The first / only thing I … is …' for emphasis", /\bthe (first|only|main|best|last|one) thing (I|we|you|people|they)\b[^.?!]*\b(is|was)\b/i],
  ["That-clause after a thinking or reporting verb", /\b(think|thought|believe|suggests?|showed?|shows|means|found|realised|realized|feel|felt|said|says|hope|admit|guess|suppose|reckon|seems?|argue|argues|claim|claims|agree|accept) that\b/i],
  ["Time clause (whenever / as soon as / by the time …)", /\b(whenever|as soon as|by the time|(?<!at )the moment|every time|until|once) (I|we|you|he|she|they|it|the|my|people)\b/i],
  ["'One of the' + superlative", /\bone of the (most|least|best|worst|biggest|largest|smallest|oldest|greatest|[a-z]+est)\b/i, (m) => !/\b(rest|interest|west|forest|test|guest|chest|request|contest|protest)$/i.test(m[0])],
  ["Superlative", /\bthe (most|least|best|worst|[a-z]{3,}est)\b/i, (m) => !/\b(rest|interest|west|forest|test|guest|chest|request|contest|protest|honest)$/i.test(m[0])],
  ["Preposition + -ing form", /\b(of|about|at|for|in|without|before|after|by|from|instead of|on)\s(?!(?:morning|evening|nothing|something|everything|anything|building|buildings|during|thing|things|king|ceiling|clothing|spring|string|meeting|meetings|wedding|weddings|housing|ring|wing|sibling|siblings|offspring|pudding|painting|paintings|recording|recordings|setting|feeling|feelings|beginning|ending|training|learning|spending|funding|earnings|savings|shopping|parking|planning|teaching|reading|writing|cooking|swimming|cycling|camping|sightseeing|marketing|engineering|banking|accounting|nursing|farming|fishing|lighting|heating|warming|clothing|washing|dining|living|sleeping|waiting|boarding|filling)\b)([a-z]{3,}ing)\b(?!\s(?:machines?|rooms?|pools?|lists?|areas?|bags?|stations?|lines?|costs?|habits?|hours|tables?|space|spaces|facilities|centres?|plants?|water|power)\b)/i],
  ["Verb + -ing form (enjoy / avoid / keep …ing)", /\b(enjoy|enjoys|enjoyed|love|loves|loved|hate|avoid|avoids|mind|keep|keeps|kept|stop|stopped|started|start|finish|finished|miss|prefer|imagine|consider|can't stand|couldn't stand|remember|practise|practice|suggest|recommend)\s([a-z]{3,}ing)\b/i],
  ["Future plans (I'd like to / I'm hoping to / going to)", /\b(I'd like to|I would like to|I'm hoping to|I hope to|I'm going to|we're going to|I plan to|I'm planning to|I'd love to|I'm thinking of)\s[a-z]+/i],
  ["Modal verb for possibility or advice", /\b(might|may|could|should|ought to)\s(?!have\b)[a-z]+/i],
  ["Frequency words for habits (usually / tend to …)", /\b(usually|normally|often|sometimes|rarely|hardly ever|tend to|tends to)\b/i],
];

/** Grammar structures found in the text, each with the clause that shows it. */
export function detectGrammar(text: string): [label: string, quote: string][] {
  const out: [string, string][] = [];
  const seen = new Set<string>();
  const group = (l: string) => (l.startsWith("Conditional") || l.startsWith("Third conditional") ? "cond" : l);
  for (const sent of sentences(text)) {
    for (const [label, re, ok] of PATTERNS) {
      if (seen.has(group(label))) continue;
      const m = sent.match(re);
      if (!m || (ok && !ok(m))) continue;
      seen.add(group(label));
      const words = sent.split(/\s+/);
      const before = sent.slice(0, m.index ?? 0).split(/\s+/).filter(Boolean).length;
      const start = words.length > 20 ? Math.max(0, before - 4) : 0;
      const piece = words.slice(start, start + 18).join(" ");
      out.push([label, `${start > 0 ? "…" : ""}${piece}${start + 18 < words.length ? "…" : ""}`]);
      break;
    }
  }
  return out;
}

const PV_VERBS = "get|got|getting|take|took|taking|taken|put|putting|come|came|coming|go|went|going|gone|look|looked|looking|turn|turned|turning|set|setting|pick|picked|picking|give|gave|giving|bring|brought|carry|carried|figure|figured|end|ended|keep|kept|catch|caught|run|ran|cut|settle|settled|wind|chill|hang|hung|show|showed|fit|work|worked|sort|sorted|try|tried|slow|calm|grow|grew|growing|grown|stay|stayed|fill|filled|break|broke|check|checked|find|found|point|pointed|stand|stood|sit|sat|wake|woke|cheer|cheered|hold|held|make|made|pass|passed|pay|paid|pull|pulled|move|moved|switch|switched|throw|threw|warm|clean|catch|fall|fell|drop|dropped|head|headed|open|opened|back|backed|build|built|call|called|count|counted|eat|ate|fill|join|joined|let|live|lived|log|mess|messed|miss|missed|pop|popped|reach|reached|shut|sign|signed|speak|spoke|stick|stuck|take|tidy|top|use|used|walk|walked|wear|wore|write|wrote";
const PV_PARTS = "up|out|off|back|down|over|away";

const ADVERBS = "incredibly|really|pretty|quite|fairly|absolutely|completely|totally|deeply|highly|extremely|hugely|surprisingly|particularly|remarkably|genuinely|ridiculously|seriously|perfectly|entirely|truly|utterly|bitterly|painfully|strikingly|considerably|significantly|dramatically|steadily|sharply|slightly|broadly|roughly|largely|widely|heavily|closely|strongly|fully|vastly|noticeably|relatively|increasingly|readily|easily|badly|properly|constantly|gradually|rapidly";
/** Adverb + adjective / verb partnerships ("incredibly relieved", "rose sharply"). */
export function adverbPartners(text: string): string[] {
  const out: string[] = [];
  for (const m of clean(text).matchAll(new RegExp(`\\b(${ADVERBS})\\s([a-z]{3,})\\b`, "gi"))) if (!STOP.has(m[2].toLowerCase()) && !/^(than|that|the|and|but|well)$/i.test(m[2])) out.push(`${m[1]} ${m[2]}`.toLowerCase());
  for (const m of clean(text).matchAll(new RegExp(`\\b([a-z]{3,}(?:ed|s))\\s(${ADVERBS})\\b`, "gi"))) if (!STOP.has(m[1].toLowerCase()) && !/^(was|is|has|does|its|this|thus|always|perhaps)$/i.test(m[1])) out.push(`${m[1]} ${m[2]}`.toLowerCase());
  return uniq(out).filter((x) => !/^(really|pretty|quite) (much|good|nice|bad|big|lot|well|hard)$/.test(x));
}

/** Phrasal verbs in the text (natural spoken and written English). */
export function phrasalVerbs(text: string): string[] {
  const re = new RegExp(`\\b(${PV_VERBS})\\s+(?:(?:it|them|me|him|her|us|things|myself|yourself)\\s+)?(${PV_PARTS})\\b`, "gi");
  const extra = [...clean(text).matchAll(/\b(get|got|getting|go|went|going) (through|around)\b/gi)].map((m) => m[0].toLowerCase());
  return uniq([...[...clean(text).matchAll(re)].map((m) => m[0].toLowerCase()), ...extra]).filter((p) => !/^(go|went|going|gone) (back|out|over|around|round|away|along|across|through|down|up|off)$/.test(p) || /^(went|go) (off|through)$/.test(p));
}

// ---------------------------------------------------------------------------
// Shared rows (Writing and Speaking)
// ---------------------------------------------------------------------------
const inText = (text: string, term: string) => term.split("…").every((part) => !part.trim() || has(text, part.trim()));

function vocabRow(study: Study | undefined, text: string, spoken: boolean, extra: string[]): ProofRow {
  const v = (study?.vocab ?? []).filter(([t]) => inText(text, t)).slice(0, 6);
  const shown = new Set(v.map(([t]) => t.toLowerCase()));
  const topic = v.length < 3 ? extra.filter((t) => !t.includes(" ") && inText(text, t) && !shown.has(t.toLowerCase())).slice(0, 3 - v.length) : [];
  const pv = spoken && v.length + topic.length < 3 ? phrasalVerbs(text).slice(0, 4) : [];
  const evidence = [...v.map(([t, m]) => `“${t}” (plain idea: ${plainOf(m)})`), ...topic.map((t) => `“${t}” (topic word)`), ...(pv.length ? [`Phrasal verbs, which sound natural in speech: ${pv.map((x) => `“${x}”`).join(", ")}`] : [])];
  return {
    name: "Less common, precise vocabulary",
    need: "Band 9 uses less common words with full control: each word is exactly right for the meaning and the context, never forced.",
    verdict: v.length
      ? `Where a weaker ${spoken ? "speaker" : "writer"} would use the plain idea (in brackets), this ${spoken ? "answer" : "sample"} chooses the precise word.`
      : evidence.length
        ? `Words chosen for exact meaning, not general ones like “good”, “nice” or “a lot of”:`
        : spoken
          ? `Examiners judge vocabulary across the whole test, not one reply. In this short answer the words are everyday ones, but each is exact and natural, which is exactly what a fluent speaker does; the less common items for this topic are in the other answers and in “Language to remember”.`
          : `The vocabulary is precise and natural for the topic; there are no vague, general words where a specific one is needed.`,
    evidence,
    lower: spoken
      ? "Band 7 uses some less common words, but some choices are slightly off or repeated, and the speaker often falls back on safe, general words (good, interesting, a lot of)."
      : "Band 7 has some less common words, but with occasional slips in choice or form, and safe general words (important, big, a lot of) appear more often.",
  };
}

function collocationRow(study: Study | undefined, text: string, spoken: boolean, extra: string[]): ProofRow {
  const id = (study?.idioms ?? []).filter(([t]) => inText(text, t)).slice(0, 3);
  const idSet = new Set(id.map(([t]) => t.toLowerCase()));
  const vocabSet = new Set((study?.vocab ?? []).map(([t]) => t.toLowerCase()));
  const p: string[] = (study?.phrases ?? []).filter((x) => inText(text, x) && !idSet.has(x.toLowerCase())).slice(0, 6);
  const seen = new Set([...p, ...idSet].map((x) => x.toLowerCase()));
  const more = p.length < 4 ? extra.filter((t) => t.includes(" ") && inText(text, t) && !seen.has(t.toLowerCase()) && !vocabSet.has(t.toLowerCase())).slice(0, 4 - p.length) : [];
  const all = [...p, ...more];
  const pv = !spoken ? [] : phrasalVerbs(text).filter((x) => !all.some((a) => a.toLowerCase().includes(x))).slice(0, 3);
  const adv = all.length + id.length + pv.length < 3 ? adverbPartners(text).filter((x) => !all.some((a) => a.toLowerCase().includes(x))).slice(0, 3) : [];
  const n = all.length + id.length;
  return {
    name: spoken ? "Collocation and idiomatic language" : "Collocation and natural word partnerships",
    need: spoken
      ? "Band 9 uses natural word partnerships and idiomatic expressions the way a fluent speaker does: accurately, in the right situation, not memorised."
      : "Band 9 combines words the way expert writers do (the right verb with the right noun, the right preposition), in a consistent academic register.",
    verdict:
      n === 0
        ? `Every word partnership is natural and accurate (the right verbs, adjectives and prepositions together), in a ${spoken ? "relaxed, conversational" : "consistent academic"} register.`
        : `${plural(all.length, "collocation")}${id.length ? ` and ${plural(id.length, "idiomatic expression")}` : ""}, ${n === 1 ? "used in a context where it fits" : "each used in a context where it fits"} exactly.${!spoken && !id.length ? " No slang or idioms that would break the formal tone." : ""}`,
    evidence: [...all.map((x) => `“${x}”`), ...id.map(([t, m]) => `“${t}” (idiom: ${plainOf(m)})`), ...(pv.length ? [`Natural phrasal verbs: ${pv.map((x) => `“${x}”`).join(", ")}`] : []), ...(adv.length ? [`Adverb partnerships that make the meaning precise: ${adv.map((x) => `“${x}”`).join(", ")}`] : [])],
    lower: spoken
      ? "Band 7 knows idioms but may use one slightly wrongly or in an odd situation; collocations are mostly right with a few unnatural combinations (do a mistake, very delicious)."
      : "Band 7 shows awareness of collocation but some partnerships are unnatural (make research, raise awareness about), or the tone slips into informal words.",
  };
}

function rangeRow(text: string, topicWords: string[], spoken: boolean): ProofRow {
  const lx = lexical(text);
  const ratio = lx.total ? Math.round((lx.distinct / lx.total) * 100) : 0;
  const isTopic = (w: string) => topicWords.some((t) => t.startsWith(w.slice(0, 5)));
  const repeated = lx.top.filter(([, n]) => n >= (spoken ? 3 : 4)).slice(0, 3);
  return {
    name: "Range without repetition",
    need: "Band 9 never runs out of words: ideas are re-expressed with synonyms, word families and paraphrase, so the same content word is rarely repeated.",
    verdict: `${lx.distinct} different content words out of ${lx.total} (${ratio}% are different).${repeated.length ? ` The few repeated words (${repeated.map(([w, n]) => `${w} ×${n}`).join(", ")}) are ${repeated.every(([w]) => isTopic(w)) ? `key words of the ${spoken ? "question" : "task"}` : "the subject being discussed"}, where repetition is clearer than a forced synonym.` : " No content word is over-used."}`,
    evidence: [],
    lower: spoken
      ? "Band 7 paraphrases well but leans on a smaller set of words, so the same adjectives and verbs come back again and again."
      : "Band 7 has enough range for flexibility, but the same verbs and nouns are repeated, and the introduction often copies words from the question.",
  };
}

function grammarRangeRow(study: Study | undefined, text: string, spoken: boolean): ProofRow {
  const lower = (x: string) => clean(x).toLowerCase();
  const g = (study?.grammar ?? []).filter(([, ex]) => ex.split("…").every((part) => !part.trim() || lower(text).includes(lower(part.trim())))).slice(0, 4);
  const used = g.map(([, ex]) => lower(ex.split("…")[0]).slice(0, 25));
  const found = detectGrammar(text).filter(([, q]) => !used.some((u) => lower(q).includes(u))).slice(0, Math.max(2, 6 - g.length));
  const items = [...g.map(([form, ex]) => `${form}: “${cut(ex, 18)}”`), ...found.map(([form, q]) => `${form}: “${q}”`)];
  return {
    name: "Wide range of structures",
    need: "Band 9 uses a wide range of structures naturally and flexibly, choosing each one because it fits the meaning, not to show off.",
    verdict: items.length ? `${plural(items.length, "different structure")} in this ${spoken ? "answer" : "sample"}, each doing a clear job:` : "Simple and complex structures are mixed naturally to suit the meaning.",
    evidence: items,
    lower: spoken
      ? "Band 7 uses a range of complex structures with some flexibility, but tends to repeat the same few patterns (because…, if…, I think that…)."
      : "Band 7 uses a variety of complex structures, but the range is narrower and the same patterns repeat (Moreover, it is… / This is because…).",
  };
}

function complexRow(text: string, spoken: boolean): ProofRow {
  const ss = sentences(text);
  const cx = ss.filter(isComplex);
  const lens = ss.map(wc);
  const shortest = ss[lens.indexOf(Math.min(...lens))] ?? "";
  const longest = ss[lens.indexOf(Math.max(...lens))] ?? "";
  return {
    name: "Mix of sentence types",
    need: "Band 9 mixes short, punchy sentences with long, multi-clause ones, and keeps full control in both.",
    verdict: `${cx.length} of ${ss.length} ${ss.length === 1 ? "sentence is" : `sentences ${cx.length === 1 ? "is" : "are"}`} complex (with a subordinate or relative clause, or several linked clauses). Sentence length runs from ${Math.min(...lens)} to ${Math.max(...lens)} words.${spoken && cx.length / ss.length < 0.5 ? " In speech, short sentences are natural and fluent: Band 9 is about control and choosing the right structure, not about making every sentence long." : ""}`,
    evidence: ss.length > 1 ? [`Shortest: “${cut(shortest, 14)}”`, `Longest: “${cut(longest, 22)}”`] : [],
    lower: spoken
      ? "Band 7 produces complex sentences but they are more often broken off, restarted or simplified when the idea gets difficult."
      : "Band 7 writes many complex sentences, but the longest ones are where the errors appear (missing verbs, comma splices, wrong agreement).",
  };
}

function accuracyRow(text: string, spoken: boolean): ProofRow {
  const ss = sentences(text);
  const punct = { comma: (text.match(/,/g) ?? []).length, semi: (text.match(/;/g) ?? []).length, colon: (text.match(/:/g) ?? []).length, dash: (text.match(/ – | — |--/g) ?? []).length };
  const special = ss.filter((s) => /;|:| – | — /.test(s)).slice(0, 2);
  return {
    name: spoken ? "Accuracy" : "Accuracy and punctuation",
    need: spoken
      ? "Band 9 is accurate throughout, including articles, plurals, tense and agreement; any slip is the kind native speakers make too."
      : "Band 9 is accurate throughout: articles, plurals, agreement, tense and punctuation are all right, with only extremely rare minor slips.",
    verdict: spoken
      ? `All ${plural(ss.length, "sentence")} are error-free: articles, plurals, tenses and agreement are all correct, even in the long sentences.`
      : `All ${plural(ss.length, "sentence")} are error-free. Punctuation is used to shape meaning: ${punct.comma} commas${punct.semi ? `, ${plural(punct.semi, "semicolon")}` : ""}${punct.colon ? `, ${plural(punct.colon, "colon")}` : ""}${punct.dash ? `, ${plural(punct.dash, "dash", "dashes")}` : ""}, and no comma splices.`,
    evidence: spoken ? [] : special.map((s) => `“${cut(s, 20)}”`),
    lower: spoken
      ? "Band 7 frequently produces error-free sentences, but small mistakes keep appearing (missing a/the, plural -s, past tense, he/she)."
      : "Band 7 has frequent error-free sentences, but a few errors remain (articles, plural -s, agreement, a comma joining two full sentences).",
  };
}

// ---------------------------------------------------------------------------
// Writing
// ---------------------------------------------------------------------------
export type WritingProofInput = {
  task: 1 | 2;
  text: string;
  study?: Study;
  /** Words from the question (to tell key topic words from repetition). */
  prompt: string;
  /** The Task 1 visuals, for the accuracy check. */
  visuals?: unknown[];
  /** Useful language for this question (the plan), shown when it appears in the sample. */
  extra?: string[];
  /** Task 1 kind: process and map reports have no figures. */
  kind?: string;
};

const ROLE = (i: number, n: number, task: 1 | 2) => (i === 0 ? "Introduction" : task === 1 && i === 1 ? "Overview" : i === n - 1 && task === 2 ? "Conclusion" : `Body ${task === 1 ? i - 1 : i}`);

function writingTask(inp: WritingProofInput): ProofRow[] {
  const ps = paragraphs(inp.text);
  const words = wc(inp.text);
  if (inp.task === 2) {
    const intro = sentences(ps[0] ?? "");
    const bodies = ps.slice(1, -1);
    const concl = sentences(ps[ps.length - 1] ?? "");
    const support = bodies.map((b) => linkersIn(b).filter((l) => ["cause & result", "example", "condition"].includes(l.job)).map((l) => l.word));
    const exampleSentence = bodies.flatMap(sentences).find((s) => /for example|for instance|such as|imagine|consider|take|a\s+\w+\s+who/i.test(s));
    return [
      {
        name: "Answers every part of the question",
        need: "Band 9 deals with every part of the question in depth: every instruction word (discuss, agree, causes, solutions…) gets a full answer.",
        verdict: `${plural(bodies.length, "body paragraph")}, and each topic sentence answers the question directly, so nothing in the question is left out.`,
        evidence: bodies.map((b, i) => `Body ${i + 1}: “${cut(sentences(b)[0] ?? "", 18)}”`),
        lower: "Band 7 covers the main parts, but one part (often the second question, or your own opinion in a 'discuss both views' essay) is thinner than the rest.",
      },
      {
        name: "Clear position throughout",
        need: "Band 9 states a clear position early, keeps it in every paragraph and confirms it at the end, so the reader never has to guess.",
        verdict: "The position is given at the end of the introduction and confirmed, in new words, at the start of the conclusion.",
        evidence: [`Introduction: “${cut(intro[intro.length - 1] ?? "", 22)}”`, `Conclusion: “${cut(concl[0] ?? "", 22)}”`],
        lower: "Band 7 has a clear position, but it may be stated only at the end, or softened in the middle of the essay so it seems to change.",
      },
      {
        name: "Ideas extended and supported",
        need: "Band 9 takes each main idea to its full depth: point → explanation (why/how) → specific example or consequence → link back.",
        verdict: `Each body paragraph explains and proves its idea instead of listing points. Words that signal reasons, examples and results: ${support.map((s, i) => `Body ${i + 1}: ${uniq(s).slice(0, 4).map((w) => `“${w}”`).join(", ") || "none needed, because each sentence explains the one before"}`).join("; ")}.`,
        evidence: exampleSentence ? [`Specific support: “${cut(exampleSentence, 24)}”`] : [],
        lower: "Band 7 extends its ideas, but the support is sometimes general ('this can be seen in many countries') instead of a specific, believable case.",
      },
      {
        name: "Length and relevance",
        need: "At least 250 words, all relevant: no memorised sentences, nothing off-topic.",
        verdict: `${words} words, every sentence serving the position. There is no template sentence that could fit any essay.`,
        evidence: [],
        lower: "Band 7 is relevant overall, but some sentences drift into general background or memorised phrases that do not add to the answer.",
      },
    ];
  }
  // Task 1
  const OVERVIEW = /^(overall|in general|in summary|generally|broadly|in short)\b|\boverall\b|it is (immediately |very )?(clear|evident|apparent|noticeable)|most (noticeable|striking|significant|obvious|important)|clearest|stands out|main (trend|feature|change)|key (trend|feature)/i;
  const overview = ps.slice(0, 3).flatMap(sentences).find((s) => OVERVIEW.test(s)) ?? sentences(ps[1] ?? "")[0];
  const comparisons = ps.slice(1).flatMap(sentences).filter((s) => /\bthan\b|whereas|while|by contrast|in contrast|compared|twice|half|the (highest|lowest|largest|smallest|most|least)|-est\b|\bsimilar|equal|same/i.test(s));
  const figs = classifyFigures(inp.text, inp.visuals ?? []);
  const noData = inp.kind === "process" || inp.kind === "map";
  return [
    {
      name: "Clear overview",
      need: "Band 9 gives a clear overview of the two or three most important features (main trends, biggest differences or stages) without numbers.",
      verdict: overview ? "The overview sums up the big picture in one or two sentences, so the reader knows the main message before any detail." : "The big picture is summarised before the details.",
      evidence: overview ? [`“${cut(overview, 26)}”`] : [],
      lower: "Band 7 has an overview, but it may list features without saying which matters most, or appear only at the end.",
    },
    {
      name: noData ? "Every stage or change covered" : "Key features selected and compared",
      need: noData
        ? "Band 9 covers every stage (process) or every main change (maps) in a logical order, with nothing left out."
        : "Band 9 selects the key features and compares them, instead of reporting every number one by one.",
      verdict: noData
        ? `The report moves through the ${inp.kind === "process" ? "stages in order from start to end" : "changes area by area, saying what was added, removed and what stayed"}.`
        : `${plural(comparisons.length, "sentence")} compare figures with each other (than, whereas, the highest…), so the data is interpreted, not listed.`,
      evidence: noData ? ps.slice(2).map((p, i) => `Body ${i + 1}: “${cut(sentences(p)[0] ?? "", 16)}”`) : comparisons.slice(0, 3).map((s) => `“${cut(s, 22)}”`),
      lower: noData
        ? "Band 7 covers the main stages or changes but may skip a minor stage or lose the order, or describe locations vaguely."
        : "Band 7 highlights key features but some could be compared more clearly; parts of the report read like a list of numbers.",
    },
    {
      name: noData ? "Accurate detail" : "Accurate data",
      need: "Band 9 supports every key feature with accurate, relevant detail: no misread figures, units or time periods, and no opinions or causes.",
      verdict: noData
        ? "Every stage or feature mentioned is in the diagram, described with precise location or sequence language, and nothing is invented."
        : `${plural(figs.total, "figure")} quoted: ${figs.direct} read straight from the visual${figs.derived ? `, ${figs.derived} worked out from it (differences, totals, ratios)` : ""}${figs.approx ? `, ${figs.approx} rounded with words like “about”, “over” or “almost”` : ""}. ${figs.unknown.length ? "" : "Every one matches the data. "}Units and time periods are always stated, and no opinions or reasons are added.`,
      evidence: [],
      lower: "Band 7 covers the task, but a figure may be slightly inaccurate, or a detail is included that is not in the visual.",
    },
    {
      name: "Length and focus",
      need: "At least 150 words, written as a report in paragraphs, with no conclusion that adds personal views.",
      verdict: `${words} words in ${plural(ps.length, "paragraph")}. The report describes only what the visual shows.`,
      evidence: [],
      lower: "Band 7 is focused, but may add a short personal comment or a reason that the visual does not show.",
    },
  ];
}

function writingCC(inp: WritingProofInput): ProofRow[] {
  const ps = paragraphs(inp.text);
  const ss = sentences(inp.text);
  const links = linkersIn(inp.text);
  const jobs = uniq(links.map((l) => l.job));
  const starts = ss.filter(sentenceStartsWithLinker).length;
  const refs = referencesIn(inp.text).slice(0, 7);
  return [
    {
      name: "Paragraphing",
      need: "Band 9 uses paragraphs skilfully: each one has a single, clear job and a topic sentence the rest of the paragraph develops.",
      verdict: `${plural(ps.length, "paragraph")}, each with one clear role and a balanced length.`,
      evidence: ps.map((p, i) => `${ROLE(i, ps.length, inp.task)} (${wc(p)} words): “${cut(sentences(p)[0] ?? "", 9)}”`),
      lower: "Band 7 has one central topic per paragraph, but a paragraph may contain two ideas, or the introduction and conclusion are thin.",
    },
    {
      name: "Logical progression",
      need: "Band 9 is effortless to follow: each sentence grows out of the one before, so the reader never has to work out the connection.",
      verdict: inp.task === 2 ? "Ideas move in a clear order (claim → explanation → example → result) inside every paragraph, and the paragraphs move from one reason to the next." : "Information is grouped logically (by trend, category or stage), and the details follow the order set up in the overview.",
      evidence: [],
      lower: "Band 7 progresses clearly overall, but sometimes jumps between points, so the reader has to fill a gap in the logic.",
    },
    {
      name: "Linking that does not show",
      need: "Band 9 uses a wide range of linking words so naturally that they are almost invisible; they are placed inside sentences as often as at the start.",
      verdict: `${plural(links.length, "different linking word")} doing ${plural(jobs.length, "different job")} (${jobs.join(", ")}). ${starts / ss.length <= 0.4 ? `Only ${starts} of ${ss.length} sentences ${starts === 1 ? "begins" : "begin"} with a linking word, so the text never sounds like a list.` : `${starts} of ${ss.length} sentences begin with a linking word, and each one is different and marks a real turn in the argument, so none feels mechanical.`}`,
      evidence: LINKERS.map(([job]) => [job, links.filter((l) => l.job === job).map((l) => l.word)] as const).filter(([, w]) => w.length).map(([job, w]) => `${job}: ${w.slice(0, 5).join(", ")}`),
      lower: "Band 7 uses a range of linkers but over-uses some ('Moreover', 'Furthermore', 'In addition' at the start of sentence after sentence) – this is called mechanical cohesion.",
    },
    {
      name: "Referencing and substitution",
      need: "Band 9 links sentences with reference words (this, these, which, the former) and substitution, instead of repeating the same nouns.",
      verdict: refs.length ? `${refs.length === 1 ? "This reference word points" : `These ${refs.length} reference links point`} back to earlier ideas, so nouns are not repeated and the ideas are tied together.` : "Pronouns and synonyms carry ideas from one sentence to the next without repetition.",
      evidence: refs.map((r) => `“${r}”`),
      lower: "Band 7 uses referencing, but not always clearly ('this' with no clear noun before it) and sometimes repeats the full noun phrase instead.",
    },
  ];
}

export function writingProof(inp: WritingProofInput): ProofCriterion[] {
  const topicWords = wordList(inp.prompt).map((w) => w.toLowerCase()).filter((w) => w.length > 3 && !STOP.has(w));
  return [
    { key: "ta", rows: writingTask(inp) },
    { key: "cc", rows: writingCC(inp) },
    { key: "lr", rows: [vocabRow(inp.study, inp.text, false, inp.extra ?? []), collocationRow(inp.study, inp.text, false, inp.extra ?? []), rangeRow(inp.text, topicWords, false), { name: "Spelling and word formation", need: "Band 9 has accurate spelling and word forms (economic/economical, benefit/beneficial), with only extremely rare slips.", verdict: "Spelling and word forms are correct throughout, including longer, less common words.", evidence: [], lower: "Band 7 has a few spelling or word-form errors that do not reduce clarity." }] },
    { key: "gra", rows: [grammarRangeRow(inp.study, inp.text, false), complexRow(inp.text, false), accuracyRow(inp.text, false)] },
  ];
}

// ---------------------------------------------------------------------------
// Speaking
// ---------------------------------------------------------------------------
export type SpeakingProofInput = {
  part: 1 | 2 | 3;
  question: string;
  text: string;
  study?: Study;
  /** Topic language for the set, shown when it appears in the answer. */
  extra?: string[];
};

/** Natural exam pace: about 150 words a minute. */
const secondsFor = (words: number) => Math.round((words / 150) * 60);
const time = (s: number) => (s >= 60 ? `${Math.floor(s / 60)} min ${s % 60 ? `${s % 60} s` : ""}`.trim() : `${s} seconds`);

function speakingFC(inp: SpeakingProofInput): ProofRow[] {
  const ss = sentences(inp.text);
  const words = wc(inp.text);
  const markers = SPOKEN_MARKERS.filter((m) => has(inp.text, m));
  const links = linkersIn(inp.text);
  const support = uniq(links.filter((l) => ["cause & result", "example", "condition", "contrast"].includes(l.job)).map((l) => l.word));
  const target = inp.part === 1 ? "two to four sentences, about 15–30 seconds" : inp.part === 2 ? "one and a half to two minutes" : "about 40–60 seconds, with reasons and an example";
  return [
    {
      name: inp.part === 2 ? "Speaks at length" : "Answers directly, then extends",
      need: inp.part === 2 ? "Band 9 keeps talking for the full time without effort, covering every point on the card." : "Band 9 answers the question in the first sentence, then extends it naturally with a reason, detail or example.",
      verdict: `${words} words, about ${time(secondsFor(words))} at natural exam speed (target: ${target}). ${inp.part === 2 ? "The talk never stalls or runs out of ideas." : "The first sentence gives the answer straight away."}`,
      evidence: [`Opening: “${cut(ss[0] ?? "", 18)}”`],
      lower: inp.part === 2 ? "Band 7 speaks at length but slows down or repeats itself in the second minute, or stops early." : "Band 7 extends answers, but may start with a filler sentence before the answer or stop after one reason.",
    },
    {
      name: "Coherent development",
      need: "Band 9 develops ideas fully and appropriately: every sentence connects to the one before, so the answer has a clear shape.",
      verdict: `${plural(ss.length, "sentence")} that build one idea step by step. ${support.length ? `Ideas are joined with ${support.slice(0, 6).map((w) => `“${w}”`).join(", ")}, so the listener always knows how each point connects.` : "Each sentence picks up an idea from the one before, so no linking words are needed."}`,
      evidence: [],
      lower: "Band 7 is coherent overall but may jump between ideas or give a list of reasons without developing any of them.",
    },
    {
      name: "Natural discourse markers",
      need: "Band 9 uses spoken discourse markers (well, actually, to be honest, I mean) the way fluent speakers do: to organise ideas and buy time naturally, never as fillers.",
      verdict: markers.length ? `${markers.length === 1 ? "One spoken marker, used" : `${markers.length} spoken markers, each used`} exactly where a fluent speaker would use it.` : "The answer flows without any need for fillers; ideas are joined by meaning and natural linking.",
      evidence: markers.slice(0, 5).map((m) => `“${m}”`),
      lower: "Band 7 uses discourse markers, but some are repeated (like, you know, um) or used as fillers while searching for words.",
    },
    {
      name: "No hesitation for language",
      need: "Band 9 only pauses to think about ideas, never to search for words or grammar; there is no self-correction for language.",
      verdict: "In the model audio there are no pauses to search for a word and no restarts: every pause falls at the end of a thought group.",
      evidence: [],
      lower: "Band 7 has some hesitation, repetition or self-correction because of language, especially in complex sentences.",
    },
  ];
}

function speakingPron(inp: SpeakingProofInput): ProofRow[] {
  const groups = clean(inp.text).split(/(?<=[,;:.!?–—])\s+/).filter(Boolean);
  const stress = uniq([...(inp.study?.vocab ?? []).map(([t]) => t), ...(inp.study?.phrases ?? [])].filter((t) => t.split("…").every((p) => !p.trim() || has(inp.text, p.trim())))).slice(0, 5);
  const contractions = uniq((clean(inp.text).match(/\b[A-Za-z]+'(s|re|ve|d|ll|m|t)\b/g) ?? []).map((c) => (c.startsWith("I'") ? c : c.toLowerCase())));
  return [
    {
      name: "Chunking (thought groups)",
      need: "Band 9 speaks in natural thought groups, pausing only where the meaning allows, so the listener follows easily.",
      verdict: `About ${plural(groups.length, "thought group")}. Pause briefly at each slash below, not in the middle of a group. Listen to the model and copy it:`,
      evidence: [groups.slice(0, 4).map((g) => g.replace(/[,;:]$/, "")).join(" / ")],
      lower: "Band 7 is easy to understand, but chunking is less consistent: pauses sometimes break a group (the / important / thing).",
    },
    {
      name: "Word and sentence stress",
      need: "Band 9 stresses the words that carry the meaning, so the key ideas stand out clearly.",
      verdict: "Put the strongest stress on the key words and phrases below; the small words (a, the, of, to) stay light and quick.",
      evidence: stress.map((s) => `“${s}”`),
      lower: "Band 7 uses stress well most of the time, but may stress every word equally in long sentences, which makes the main point harder to hear.",
    },
    {
      name: "Connected speech",
      need: "Band 9 links words smoothly the way fluent speakers do: contractions, linking and weak forms.",
      verdict: contractions.length ? `${plural(contractions.length, "contraction")} keep the speech natural and quick. Say them as one word.` : "Words are linked smoothly; weak forms keep the rhythm natural.",
      evidence: contractions.slice(0, 6).map((c) => `“${c}”`),
      lower: "Band 7 is clear, but some words are separated one by one and full forms (I am, it is) are used everywhere, which sounds slower and less natural.",
    },
    {
      name: "Intonation and clarity",
      need: "Band 9 uses intonation to show meaning (rising for lists that continue, falling for finished points), and an accent never makes the meaning unclear.",
      verdict: "Notice in the model audio how the voice falls at the end of each finished idea and rises in the middle of lists. Your pronunciation mark comes from how you speak, so shadow the audio, then record yourself.",
      evidence: [],
      lower: "Band 7 is understood throughout, but intonation is flatter and a few sounds (final consonants, -ed, -s) may be dropped.",
    },
  ];
}

export function speakingProof(inp: SpeakingProofInput): ProofCriterion[] {
  const topicWords = wordList(inp.question).map((w) => w.toLowerCase()).filter((w) => w.length > 3 && !STOP.has(w));
  return [
    { key: "fc", rows: speakingFC(inp) },
    { key: "lr", rows: [vocabRow(inp.study, inp.text, true, inp.extra ?? []), collocationRow(inp.study, inp.text, true, inp.extra ?? []), rangeRow(inp.text, topicWords, true)] },
    { key: "gra", rows: [grammarRangeRow(inp.study, inp.text, true), complexRow(inp.text, true), accuracyRow(inp.text, true)] },
    { key: "pr", rows: speakingPron(inp) },
  ];
}


const APPROX = /(about|around|almost|nearly|over|under|more than|less than|fewer than|below|above|roughly|approximately|close to|exceeded|never|just)\s*[$£€]?$/i;

/** Numbers in a Task 1 visual: labels (years, sizes), and groups of data values that can be compared. */
export function visualData(visuals: unknown[]): { labels: number[]; groups: number[][] } {
  const labels: number[] = [];
  const groups: number[][] = [];
  const nums = (s: string) => (s.match(/\d+(?:\.\d+)?/g) ?? []).map(Number);
  for (const v of visuals as { kind: string; [k: string]: unknown }[]) {
    const strings: string[] = [];
    if (v.kind === "line" || v.kind === "bar") {
      const series = v.series as { values: number[] }[];
      series.forEach((x) => groups.push(x.values));
      strings.push(...(series as unknown as { name: string }[]).map((x) => x.name));
      const len = Math.max(...series.map((x) => x.values.length));
      for (let k = 0; k < len; k++) groups.push(series.map((x) => x.values[k]).filter((n) => typeof n === "number"));
      strings.push(...((v.x ?? v.categories) as string[]), String(v.title ?? ""), String(v.unit ?? ""));
    } else if (v.kind === "pie") {
      const pies = v.pies as { label: string; slices: { name: string; value: number }[] }[];
      pies.forEach((pie) => { groups.push(pie.slices.map((x) => x.value)); strings.push(pie.label); });
      const names = [...new Set(pies.flatMap((p) => p.slices.map((x) => x.name)))];
      names.forEach((n) => groups.push(pies.map((p) => p.slices.find((x) => x.name === n)?.value).filter((x): x is number => typeof x === "number")));
      strings.push(String(v.title ?? ""));
    } else if (v.kind === "table") {
      const rows = v.rows as (string | number)[][];
      const cell = (c: string | number) => (typeof c === "number" ? [c] : nums(String(c)));
      rows.forEach((r) => groups.push(r.flatMap(cell)));
      const cols = (v.columns as string[]).length;
      for (let k = 0; k < cols; k++) groups.push(rows.flatMap((r) => cell(r[k] ?? "")));
      strings.push(...(v.columns as string[]), String(v.title ?? ""), String(v.note ?? ""));
    } else strings.push(JSON.stringify(v));
    strings.forEach((x) => labels.push(...nums(x)));
  }
  return { labels, groups };
}

/** Sorts the numbers in a Task 1 report: read straight from the visual, worked out from it, or rounded. */
export function classifyFigures(text: string, visuals: unknown[]) {
  const r2 = (n: number) => Math.round(n * 100) / 100;
  const { labels, groups } = visualData(visuals);
  const set = new Set([...labels, ...groups.flat()].map(r2));
  const scales = [1, 1000, 1 / 1000, 1e6, 1 / 1e6, 1e9, 1 / 1e9];
  const direct = (v: number) => scales.some((k) => set.has(r2(v * k)));
  const derived = (v: number) =>
    scales.some((k) => {
      const x = v * k;
      return groups.some((g) => {
        if (Math.abs(g.reduce((a, b) => a + b, 0) - x) < 0.051) return true;
        // shares of a whole: "100 - x" and the total of three slices
        if (g.some((a) => Math.abs(100 - a - x) < 0.051)) return true;
        for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) for (let k = j + 1; k < g.length; k++) if (Math.abs(g[i] + g[j] + g[k] - x) < 0.051) return true;
        for (const a of g) for (const b of g) {
          if (a === b) continue;
          if (Math.abs(Math.abs(a - b) - x) < 0.051 || Math.abs(a + b - x) < 0.051) return true;
          if (b && Math.abs(((a - b) / b) * 100 - x) < 1.01) return true;
        }
        return false;
      });
    });
  const out = { total: 0, direct: 0, derived: 0, approx: 0, unknown: [] as string[] };
  const t = clean(text);
  for (const m of t.matchAll(/\d+(?:[.,]\d+)*/g)) {
    const v = Number(m[0].replace(/,/g, ""));
    if (Number.isNaN(v)) continue;
    out.total++;
    const before = t.slice(Math.max(0, (m.index ?? 0) - 25), m.index ?? 0).trim();
    if (direct(v)) out.direct++;
    else if (derived(v)) out.derived++;
    else if (APPROX.test(before)) out.approx++;
    else out.unknown.push(`${m[0]} …${t.slice(Math.max(0, (m.index ?? 0) - 50), (m.index ?? 0) + 30).replace(/\s+/g, " ")}…`);
  }
  return out;
}
