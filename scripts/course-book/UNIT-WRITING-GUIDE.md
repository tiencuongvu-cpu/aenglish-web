# How to write a unit of Aenglish Core English (A1 to C2)

Read this whole guide, then `src/lib/course/types.ts`, `src/lib/course/framework.ts` and the approved sample
`src/lib/course/units/b1-03.ts` before you write. The sample is the standard the owner approved: match its
shape, its care and its tone at your level.

## Hard rules
- Every word is ORIGINAL. Do not copy or closely paraphrase any published course book, exam paper, news
  article, song or website. Invented people, places and data only (real places in Vietnam are fine as settings;
  "practice data" for charts). No Cambridge, IELTS-official or publisher names, logos or claims.
- British English spelling. Plain, natural English that a good teacher would write.
- The unit's `title`, `theme`, grammar, vocabulary area, skills, pronunciation point and IELTS focus come from
  that unit's row in `COURSE_FRAMEWORK`. The title must match exactly.
- Learners are Vietnamese teenagers and adults in Hà Nội. Use Vietnamese settings and names often, plus some
  international ones. Respectful, positive content; no politics, religion, romance, alcohol, violence.
- File: `src/lib/course/units/<level lowercase>-<NN>.ts`, e.g. `b2-04.ts`, exporting
  `export const B2_04: CourseUnit = { ... };` with `import type { CourseUnit } from "../types";`
  `code` is "B2-04", `level` "B2", `no` 4. Leave `reading.words: 0` (the book counts words itself).
- `topic` must be one of: environment, nature, health, science, education, work, society, culture, food,
  places, language.
- Do NOT edit any other file (not index.ts, not types.ts, not framework.ts). The coordinator rebuilds the index.
- Gap syntax in "gaps" exercises: `"She has lived here [[since]] 2010."`, several right answers
  `[[fifty years|50 years]]`. Sentence-completion and note-completion answers must be copied WORD FOR WORD from
  the reading or the listening script.
- Choice answers: vary the position of the right answer (a, b, c). TFNG: use a mix of TRUE, FALSE and NOT
  GIVEN (YES / NO / NOT GIVEN for writer's views at C1+), and make NOT GIVEN items genuinely not given.
- Headings: more headings than paragraphs asked about; the answer is the heading's index (0-based).
- `study.sentences` and the example column of `study.grammar` must be EXACT quotes from the unit's reading,
  listening, model long turn or writing models (the checker tests this).
- Every vocabulary item must appear in the reading or the listening.
- Listening `speakers` keys must be exactly the names used in `script`. Give each speaker a short description
  with gender and accent hint for voice casting, e.g. `"Presenter": "female, British, radio presenter"`.
  Write the script as natural spoken English (contractions, short turns, a few fillers at B1+).
- No placeholder text, no "TODO", no "…" standing in for content.

## Vietnamese notes (`vn` fields and `vnTip`)
Short, practical, written in correct Vietnamese with full diacritics, aimed at mistakes Vietnamese learners
really make (missing final consonants, tense, articles, plural -s, word stress, false friends). They print in the
book only. A1 and A2: use `vn` in vocab, grammar and pron plus `vnTip`. B1: like the sample (2 to 3 notes).
B2: at most one `vn` and `vnTip`. C1 and C2: only `vnTip`.

## Sizes per level (the checker warns outside these)
| Level | Reading (words, paras) | Listening script | Long turn model | Writing |
|---|---|---|---|---|
| A1 | 100–150, 3–5 short paras | 100–180, a simple dialogue | 50–90, "A1 model" | 1–2 tasks, 25–50 words: form, profile, message, postcard |
| A2 | 180–260, 4–5 paras | 160–260 | 90–130, "around Band 4" | 2 tasks, 50–90 words: email, short story, description |
| B1 | 350–450, 5–6 paras | 260–400 | 150–200, "around Band 6" | email/letter 100–150 + an IELTS task short version (see framework) |
| B2 | 600–750, 6–7 paras (A–G) | 400–550 | 230–290, "around Band 7" | Task 1 model 160–190 words AND Task 2 model 260–300 words |
| C1 | 780–950, 7–8 paras | 500–650, academic talk or seminar | 260–320, "around Band 8" | Task 1 170–200 AND Task 2 270–320 |
| C2 | 950–1150, 8–9 paras | 580–750, lecture or debate | 290–360, "Band 9" | Task 1 170–200 AND Task 2 280–330, plus the skill in the framework |

## What each part holds (same nine parts at every level)
1. goals (5–6 "can" statements) and warm-up (intro + 3 questions).
2. reading: title, one-line lead, paras, tasks. A1: choice (3–4) + true/false (use tfng with only TRUE/FALSE,
   4–5) + gaps (4). A2: choice + TF (TFNG from unit 10) + gaps. B1: like the sample. B2+: full IELTS-style
   sets, 12–14 items in total, using the unit's IELTS focus (TFNG or YNNG, headings, sentence/summary
   completion, matching information).
3. vocab: 10 items at A1–A2, 12 at B1, 14 at B2+; each [word, part of speech, simple English meaning, example
   sentence that is NOT the reading sentence]; practice 6 gaps (A1 can use choice).
4. grammar: title, notice task pointing at the reading, rules table (3–5 rows: form, example, use), optional
   signals table, traps (2–3 typical Vietnamese-learner errors: wrong, right, why), practice: 3–4 exercises,
   13–20 items in total, mixing choice, gaps and error correction (open).
5. listening: title, context line, speakers, script, tasks: choice (3) + note/form/sentence completion (5–6).
   B2+: 10 items in IELTS Listening style for the section named in the framework, if any.
6. pron: title, 2–3 short explain lines, drill (6–8 lines to say aloud), practice (choice or gaps, 5–6).
7. speaking: part1 (4 questions), card (cue, 3 points, explain line), notes (5 one-minute notes in note
   form that match the model), model {text, band}, part3 (3 questions; A1–A2: simple follow-up questions),
   phrases (6 useful frames). The model must sound like a real candidate at that level, not a native writer.
8. writing: tasks with label, prompt, optional table (Task 1 data, invented, labelled "practice data" in the
   prompt), target, plan (3–4 rows), model, task (1 for reports with an overview, 2 for everything else),
   optional trap. At B2+ give two tasks: an IELTS Task 1 and an IELTS Task 2 of the type in the framework.
   Task 1 figures in the model must match the table exactly; Task 1 needs an overview.
9. study (Language to remember: grammar 3–4 rows with exact quotes, vocab 5–6, phrases 6–8, sentences 3),
   review (one exercise of 6 gaps mixing the unit's grammar and vocabulary), vnTip.

## Check before you finish
1. Re-read every answer key against the text yourself: every choice, TF/TFNG, heading and gap.
2. `cd /home/claude/aenglish-web && node scripts/course-book/build-index.mjs && npx jiti scripts/course-book/check-course.ts <CODE-PREFIX>`
   Fix every ERROR and every WARN you can (word counts, quotes, vocab not in text).
3. `npx tsc --noEmit -p .` must show no errors in your files.
4. Run `node scripts/course-book/build-index.mjs` again at the end (it is safe for several writers to run it).
