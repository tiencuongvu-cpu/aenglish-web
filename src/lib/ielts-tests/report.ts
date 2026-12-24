/**
 * The Aenglish Predicted Score Report: CEFR level, the weakest areas and the next steps for each skill.
 * Rule-based and shared by the report API and page. A prediction from our mock test, never an official IELTS result.
 */
import { TYPE_LABEL } from "./marking";

export type ReportSkill = "listening" | "reading" | "writing" | "speaking";

export type CriterionRow = { key: string; label: string; band: number };
export type SkillDetail = {
  band: number;
  /** Listening and Reading: raw score out of 40. */
  score?: { right: number; total: number };
  byType?: Record<string, { right: number; total: number }>;
  /** Writing and Speaking: the four criteria (Writing: Task 2, which counts double, with Task 1 beside it). */
  criteria?: CriterionRow[];
  task1?: CriterionRow[];
  /** One sentence the examiner wrote about the main thing to improve, from the saved feedback. */
  examinerNote?: string;
  href?: string;
};

export type ReportData = Partial<Record<ReportSkill, SkillDetail>> & { name?: string | null };

/** Approximate CEFR level for an IELTS band (from the publicly shared alignment). */
export function cefrFor(band: number) {
  if (band >= 8.5) return "C2";
  if (band >= 7) return "C1";
  if (band >= 5.5) return "B2";
  if (band >= 4) return "B1";
  if (band >= 3) return "A2";
  return "A1";
}

export const W_LABEL: Record<string, string> = { ta: "Task Response / Achievement", cc: "Coherence and Cohesion", lr: "Lexical Resource", gra: "Grammatical Range and Accuracy" };
export const S_LABEL: Record<string, string> = { fc: "Fluency and Coherence", lr: "Lexical Resource", gra: "Grammatical Range and Accuracy", pr: "Pronunciation" };

/** Book chapter for each question type. */
const READING_CH: Record<string, number> = { tfng: 7, ynng: 8, headings: 9, match: 10, mcq: 12, multi: 12, gap: 13, table: 13, flow: 13, diagram: 14, short: 14 };
const LISTENING_CH: Record<string, number> = { gap: 7, table: 7, mcq: 8, multi: 8, match: 9, map: 10, diagram: 10, flow: 11, short: 11 };

export type Step = { text: string; href?: string; link?: string };

function weakestType(byType: Record<string, { right: number; total: number }> | undefined) {
  if (!byType) return null;
  const rows = Object.entries(byType).filter(([, v]) => v.total >= 2);
  if (!rows.length) return null;
  rows.sort((a, b) => a[1].right / a[1].total - b[1].right / b[1].total);
  const [k, v] = rows[0];
  return v.right / v.total < 0.85 ? { key: k, ...v } : null;
}

function strongestType(byType: Record<string, { right: number; total: number }> | undefined) {
  if (!byType) return null;
  const rows = Object.entries(byType).filter(([, v]) => v.total >= 2);
  if (!rows.length) return null;
  rows.sort((a, b) => b[1].right / b[1].total - a[1].right / a[1].total);
  const [k, v] = rows[0];
  return v.right / v.total >= 0.6 ? { key: k, ...v } : null;
}

const lowest = (rows?: CriterionRow[]) => (rows?.length ? [...rows].sort((a, b) => a.band - b.band)[0] : null);
const highest = (rows?: CriterionRow[]) => (rows?.length ? [...rows].sort((a, b) => b.band - a.band)[0] : null);

/** What the student does well, in one line. */
export function strengthOf(skill: ReportSkill, d: SkillDetail): string {
  if (skill === "listening" || skill === "reading") {
    const s = strongestType(d.byType);
    return s ? `Your best question type was ${TYPE_LABEL[s.key] ?? s.key} (${s.right} of ${s.total} right).` : "Build a base first: every question type is still below 60% right.";
  }
  const h = highest(d.criteria);
  return h ? `Your strongest criterion was ${h.label} (Band ${h.band}).` : "Finish this section to see your strengths.";
}

/** Two or three next steps, the first aimed at the weakest area. */
export function stepsFor(skill: ReportSkill, d: SkillDetail): Step[] {
  const b = d.band;
  const out: Step[] = [];
  if (skill === "reading" || skill === "listening") {
    const w = weakestType(d.byType);
    const ch = w ? (skill === "reading" ? READING_CH : LISTENING_CH)[w.key] : undefined;
    if (w) out.push({ text: `Your weakest question type was ${TYPE_LABEL[w.key] ?? w.key} (${w.right} of ${w.total} right). Study the method for it, then do one set of that type each day this week.`, href: ch ? `/books/${skill}/${ch}` : undefined, link: ch ? `Book chapter ${ch}` : undefined });
    if (skill === "reading") {
      out.push(
        b < 5.5
          ? { text: "Read one short academic article a day and underline the topic sentence of every paragraph. This builds the speed you need for 40 questions in 60 minutes." }
          : b < 7
            ? { text: "Before you answer, find the exact sentence in the passage. Most lost marks at this level come from answering from memory or from a similar word, not from the meaning.", href: "/books/reading/4", link: "Paraphrase chapter" }
            : { text: "At Band 7 and above, marks are lost on precise meaning: qualifiers like 'some', 'usually' and 'only'. Check every True and every Not Given against these words.", href: "/books/reading/5", link: "Precise reading chapter" },
      );
    } else {
      out.push(
        b < 5.5
          ? { text: "Listen to a slow English podcast for 15 minutes a day and write down numbers, names and dates you hear. Spelling of names and numbers is where many easy marks go." }
          : b < 7
            ? { text: "Read the questions before each part starts and predict the kind of word you need (a number, a noun, a plural). Then listen for paraphrases, not the exact words.", href: "/books/listening/3", link: "Predicting chapter" }
            : { text: "Part 4 decides Band 8 and above. Practise a full Part 4 every two days and check every answer's spelling and plural against the script.", href: "/books/listening/15", link: "Part 4 chapter" },
      );
    }
    out.push({ text: "Take another full test under real timing in a week and compare your score.", href: `/tests#${skill}`, link: `${skill === "reading" ? "Reading" : "Listening"} tests` });
    return out;
  }
  const rows = d.criteria;
  const low = lowest(rows);
  if (d.examinerNote) out.push({ text: d.examinerNote, href: d.href, link: "Your feedback" });
  if (skill === "writing") {
    if (low?.key === "ta") out.push({ text: b < 6 ? "Answer every part of the question and give each main idea a clear reason and an example. Plan for five minutes before you write." : "Make your position clear in the introduction and keep it the same to the end. Develop each main idea further with a specific example." });
    else if (low?.key === "cc") out.push({ text: "Give each paragraph one main idea and a clear topic sentence. Use fewer, more natural linking words, and use 'this', 'these' and 'such' to refer back." });
    else if (low?.key === "lr") out.push({ text: "Learn topic words in collocations (for example 'tackle unemployment', 'a sharp rise') and check the spelling of every word you are not sure of.", href: "/books/vocabulary", link: "Vocabulary book" });
    else if (low?.key === "gra") out.push({ text: "Use a mix of complex sentences (relative clauses, conditionals, passives), and check subject-verb agreement, articles and tenses before you finish.", href: "/books/grammar", link: "Grammar book" });
    if (d.task1 && d.task1.length) {
      const t1 = d.task1.reduce((a, r) => a + r.band, 0) / d.task1.length;
      if (t1 + 0.5 < b) out.push({ text: "Task 1 was lower than Task 2. Always write an overview of the main trends in the first paragraph and compare the key figures." });
    }
    out.push({ text: "Write one timed Task 2 essay every week and read the 'Compare with Band 9' steps in your feedback before the next one.", href: "/writing", link: "Writing practice" });
    return out.slice(0, 3);
  }
  if (low?.key === "fc") out.push({ text: "Give longer answers in Part 1 (two or three sentences) and keep talking for the full two minutes in Part 2. Use 'well', 'actually' and 'the thing is' instead of long pauses." });
  else if (low?.key === "lr") out.push({ text: "Learn topic words and a few natural idioms, and paraphrase the examiner's question instead of repeating its words.", href: "/books/vocabulary", link: "Vocabulary book" });
  else if (low?.key === "gra") out.push({ text: "Use more complex structures when you speak (because, although, if, relative clauses) and correct past tense and plural slips." });
  else if (low?.key === "pr") out.push({ text: "Record yourself and compare with a model: work on word stress and keeping the ends of words (-s, -ed) clear." });
  out.push({ text: "Do a Speaking mock every week and listen to your recording with the feedback open.", href: "/speaking", link: "Speaking practice" });
  return out.slice(0, 3);
}
