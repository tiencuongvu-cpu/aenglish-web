/**
 * The Aenglish marking standard for Academic IELTS Writing and Speaking (24 Dec 2026, Vu: "update skill chấm
 * cho AI để sau này cứ thế chấm"). This is the one place where the AI examiners' marking rules live: both
 * markers (src/lib/writing/marker.ts, src/lib/speaking/marker.ts) put these rules into every scoring prompt,
 * so every future marking follows the same standard. Admin > Marking check shows it to the admin.
 *
 * The rules are written in our own words from the public IELTS band descriptors (Academic only) and from
 * our accuracy checks against reference answers at every band. To change the standard: edit the rules here,
 * add a line to STANDARD_CHANGES, bump CALIBRATION_VERSION in src/lib/calibration/run.ts (a new accuracy
 * check then starts by itself after the deploy), and replay the stored marks with
 * `npx jiti scripts/check-ai-marking.ts` before publishing.
 */

export const STANDARD_VERSION = "v13 (31 Dec 2026)";

/** What changed, newest first (shown in Admin > Marking check). */
export const STANDARD_CHANGES = [
  "v13 (31 Dec 2026): the band for a Writing task or a Speaking practice is worked out from the four whole criterion bands the student sees, never from hidden averages (four 8s could show 7.5 before). To keep the accuracy, a criterion average is rounded to the nearest band in Task 2 with two or three examiners, and x.75 or more gives the band above everywhere else.",
  "v12 (25 Dec 2026): Writing Task 2 was marked about half a band low at Band 7–9, so on a criterion an examiner marked 8 or 9 only half the lean is taken off, and a criterion average of x.75 or more gives the band above (Task 1 and weaker essays unchanged); the correction standard is now a hard rule for every model, and teaching notes that miss any part of it are rejected and written again.",
  "v11 (24 Dec 2026): reference answers marked again by our senior examiner, criterion by criterion; the Band 8 answers were rewritten as true Band 8 (they had no real weakness), and the Band 7 Task 1 and Band 6 Speaking answers were adjusted; a criterion that every examiner marks 9 with no language error found keeps Band 9 (the lean is not taken off); Part 3 Band 8–9 needs fully developed answers.",
  "v10 (24 Dec 2026): all marking rules gathered into one standard used by Writing and Speaking; one clear test for each band boundary (9/8, 8/7, 7/6, 6/5, 5/4, 4/3, 3/2); any real attempt gets at least Band 1 and 1–20 written words get Band 1; Speaking examiners standardised like Writing (their usual lean taken off Fluency, Vocabulary and Grammar).",
  "v9 (24 Dec 2026): Band 0 only for no attempt; Writing examiners' usual lean taken off before combining; measured limits on Fluency from speaking speed and pauses.",
  "v5–v8 (17–24 Dec 2026): errors listed and counted before any band; error-rate limits on Grammar and Vocabulary; a third examiner when the first two disagree.",
];

/** How every criterion is decided, in both skills. */
export const GENERAL_PRINCIPLES = [
  "Mark each criterion on its own evidence. Never let one strong or weak criterion pull another: a well-organised answer with weak grammar keeps its high Coherence band and its low Grammar band.",
  "Best fit: find the band whose description fits the answer best overall, then test it against the band just above and the band just below (see BAND BOUNDARIES). Give the higher band only when its positive features are clearly there; give the lower band when the key limiting feature of the lower band describes the answer.",
  "Every band rests on evidence you can quote. If you cannot quote a real weakness for a criterion, do not invent one; if you cannot quote the feature a band needs, do not give that band.",
  "Band 0 is only for no attempt, an answer wholly copied or memorised, or an answer not in English. Any real attempt in English gets at least Band 1 on every criterion.",
  "Correct variants are not errors: British or American spelling, singular 'they', contractions and natural informal phrasing in speech, the use of 'I' in an opinion essay, a conclusion that restates the position in new words.",
  "Mark like a well-standardised senior examiner: neither harsh nor generous, and using the whole scale from 0 to 9. Our accuracy checks show the AI examiners most often mark one band too high in the Band 3–6 range, so test the band below with special care there.",
];

/** One test for each band boundary. Applies to every criterion of both skills. */
export const BAND_BOUNDARIES = [
  "9 versus 8: Band 9 needs NO real weakness in that criterion, only at most one tiny slip that a reader or listener would hardly notice. Band 8 is right when you can quote any one real weakness: one point or paragraph less developed than the rest, one example that stays general, an occasional mechanical or slightly over-used linker, a word or collocation that is not quite natural or precise, or a few small grammar slips. Do not invent a weakness to justify 8: when the answer is a model answer and you cannot quote a real weakness, that criterion is 9.",
  "8 versus 7: Band 8 needs EVERY main idea extended and supported, wide and precise vocabulary used naturally (only occasional slips), and the great majority of sentences error-free. If some support is general or over-generalised, some word choices are imprecise or forced, linking is sometimes over-used, or errors appear in more than a few sentences, give 7.",
  "7 versus 6: Band 7 needs a clear position or answer kept throughout, main ideas that are extended (not only stated), a clear progression with a range of linking devices, some less common vocabulary used with awareness of style and collocation, and frequent error-free complex sentences. If ideas are relevant but some are only stated, linking is mechanical ('Firstly', 'Moreover'), vocabulary is adequate rather than flexible, or complex sentences often contain errors, give 6.",
  "6 versus 5: Band 6 needs every part of the task addressed with relevant main ideas that are developed (even if unevenly), ideas that progress logically inside paragraphs, vocabulary adequate for the task despite some wrong choices, and a mix of simple and complex sentences where errors rarely make meaning unclear. If development is thin, general or repetitive, linking is limited, inaccurate or over-used, word-choice errors are noticeable, or errors appear in most complex sentences, give 5.",
  "5 versus 4: Band 5 needs a relevant answer whose main ideas are at least partly developed and meaning that is usually clear despite errors. If ideas are mostly listed without support or partly irrelevant, the position is unclear, basic linkers are repeated, vocabulary is basic and repetitive, and errors make some sentences hard to understand, give 4.",
  "4 versus 3: Band 4 needs an answer that deals with the task in a basic way, some organisation that a reader or listener can follow, and enough correct sentences to communicate basic meaning. If the task is not adequately addressed, ideas are very few or unclear, there is almost no organisation, and errors often stop the meaning, give 3. Do not lift a very weak answer to 4 because some words or phrases are correct.",
  "3 versus 2: Band 3 needs some connected, relevant language: short sentences that communicate a little meaning. If there are only isolated words, memorised phrases or fragments with almost no control of language, give 2. Band 1 is for an attempt with no usable relevant language, or 20 written words or fewer.",
];

/** Writing only (Academic Task 1 and Task 2). */
export const WRITING_STANDARD = [
  "Length and the hard rules for each task (above) still apply: 1–20 words = Band 1 on every criterion; an answer under the minimum normally keeps Task Achievement or Task Response at 5 or below unless only a few words are missing, while Lexical Resource and Grammar are judged on the language actually written.",
  "Task 1: with no clear overview Task Achievement is at most 5; Band 8 and 9 need key features well selected and supported with accurate figures from the visual, not every number listed. Task 2: a clear position throughout is needed for Band 7 and above; a memorised or generic paragraph caps Task Response at 6; a jump in reasoning, an over-generalisation ('everyone', 'always') or an example that does not prove the point is a weakness.",
  "Coherence and Cohesion is the criterion most often marked too high. Clear paragraphs alone do not make it Band 6: Band 6 also needs ideas that progress logically inside each paragraph and linking that is mostly accurate. If linking words are basic, repeated or sometimes wrong, or the reader has to work to follow the argument, it is 5 (4 if the progression is often unclear). In the Band 3–6 range it is rarely more than one band above Task Achievement or Task Response.",
  "List and count every real language error before giving Lexical Resource and Grammar. Grammar anchors (the same idea applies to word choice and spelling): errors in most sentences, some hard to understand = 4; errors in most sentences but meaning usually clear = 5; frequent errors but a good number of correct sentences, some complex ones correct = 6; most sentences error-free = 7; the great majority error-free, two or three small slips in a full essay = 8; errors extremely rare = 9.",
  "A good answer may follow a different plan from the reference plan: judge it on the descriptors, not on whether it matches the plan.",
];

/** Speaking only. */
export const SPEAKING_STANDARD = [
  "Fluency and Coherence is easily marked too high when the speaker keeps talking. Band 6 needs answers that are developed and mostly coherent despite some hesitation; if the speaker often stops to search for words, repeats themselves, or links ideas only with 'and', 'so', 'because', Fluency is 5 (4 if answers are short and broken). Fillers and self-corrections in most answers keep Fluency at 5 or below.",
  "Development: an answer that does not answer THIS question, or lists ideas without a reason, example or consequence, limits Fluency and Coherence. Band 8–9 in Part 3 needs answers developed fully and appropriately: a clear answer, then a reason, an example, a comparison or a look at the other side, usually 30–60 seconds; a correct answer that stops after one short idea is not Band 9 Fluency and Coherence. Very short answers (under 15 words in Part 1, under 120 words in Part 2, under 35 words in Part 3) cap Fluency at 5; several of them cap Lexical Resource at 6 as well. A memorised-sounding answer that could fit many questions caps Fluency and Lexical Resource at 6.",
  "Very little language: when the speaker produces only fragments or isolated words (for example a Part 2 talk under 20 words, or almost no complete sentences), every criterion is Band 2–3. Lexical Resource and Grammar cannot be 4 or higher without a reasonable number of complete sentences to judge.",
  "The transcript comes from speech-to-text: it has no punctuation and may drop or change small words (a, the, -s, -ed). Count a grammar error only when you are sure the speaker made it. Natural spoken features (contractions, 'you know', starting with 'Well') are not errors.",
  "Pronunciation: you cannot hear the audio, so estimate it from the recogniser's confidence (0.9 or more = clear; 0.75–0.9 = mostly clear; under 0.7 = often unclear), real words that make no sense in context (the speaker was probably misheard) and the rhythm suggested by speed and pauses. Judge it on that evidence alone, not from the other criteria: clear, confidently recognised speech can be one band above Grammar and Vocabulary. Never give it more than one band above Fluency unless the evidence is strong, and say that it is an estimate.",
  "Error anchors for Grammar (the same idea applies to word choice for Lexical Resource): errors in most sentences, some making meaning hard to follow = 4; frequent errors but meaning usually clear = 5; a mix of correct complex sentences and frequent errors = 6; frequent error-free sentences with a few repeated slips = 7; most sentences error-free = 8.",
  "Typed answers show language only: judge Lexical Resource and Grammar from them, but do not reward Fluency or Pronunciation; if most answers are typed, Fluency is at most 6 and Pronunciation at most 5.",
];

/** How the final band is built from the examiners' marks (done in code; shown to the admin and in guides). */
export const COMBINING_RULES = [
  "Two AI examiners mark each answer separately with the standard above. When they are a whole band or more apart overall, or two bands apart on any criterion, a third examiner marks it too and the middle mark on each criterion is used.",
  "Each AI model's usual lean, measured on our reference answers, is taken off its bands before the marks are combined (as human examiners are standardised). Speaking Pronunciation has no lean taken off, because the examiners do not mark it high. The lean is not taken off a criterion that every examiner marked 9 when no language error was found (in Speaking: when every examiner marked 9), because that answer passes the Band 9 test.",
  "Writing Task 2: on a criterion an examiner marked 8 or 9, only half that model's lean is taken off, because the free models do not over-mark strong essays the way they over-mark weak ones (measured on our reference essays, 25 Dec 2026).",
  "Each criterion then becomes a whole band: Writing Task 2 with two or three examiners goes to the nearest band; Task 1, Speaking and a Task 2 essay with only one examiner go up only from x.75.",
  "Writing: the number of checked language errors per 100 words can lower Lexical Resource and Grammar (never raise them). Speaking: measured speed and long pauses can lower Fluency (never raise it).",
  "Any real attempt keeps at least Band 1 on every criterion; 1–20 written words get Band 1.",
  "The band for a Writing task or a Speaking practice = the four whole criterion bands shown, averaged and rounded down to the half band (6.25 = 6.0, 6.75 = 6.5). IELTS publishes the averaging but not this rounding; rounding down is how IELTS teachers describe it. Writing overall = (Task 1 + 2 × Task 2) ÷ 3 and the overall band = the average of the four skills, both to the nearest half band (.25 and .75 go up). When the examiners still disagree a lot, the teacher is asked to check the mark.",
];

const list = (xs: string[]) => xs.map((r) => `- ${r}`).join("\n");

/** The standard as a prompt section for the AI examiners. */
export function standardPrompt(skill: "writing" | "speaking"): string {
  return `# AENGLISH MARKING STANDARD ${STANDARD_VERSION}
## General principles
${list(GENERAL_PRINCIPLES)}

## Band boundaries (test your first choice against the band above and the band below)
${list(BAND_BOUNDARIES)}

## ${skill === "writing" ? "Writing (Academic Task 1 and Task 2)" : "Speaking"}
${list(skill === "writing" ? WRITING_STANDARD : SPEAKING_STANDARD)}`;
}
