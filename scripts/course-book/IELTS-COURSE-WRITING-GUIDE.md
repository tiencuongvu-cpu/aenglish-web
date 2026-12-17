# How to write a unit of the Aenglish Academic IELTS courses (Band 5–7, Band 7–8, Band 8+)

These three courses use exactly the same data shape as Core English (`CourseUnit` and `CourseCheck` in
`src/lib/course/types.ts`), so first read `scripts/course-book/UNIT-WRITING-GUIDE.md`. Every hard rule there
applies here too (original content only, British English, exact quotes in `study`, gap answers word for word,
speaker names, no placeholders, do not edit other files). This guide only adds what is different.

The plan for every unit is in `src/lib/course/framework-ielts.ts`. Level codes: **I5** = Band 5–7,
**I7** = Band 7–8, **I8** = Band 8+. Files: `src/lib/course/units/i5-01.ts` exporting `export const I5_01: CourseUnit`,
code `"I5-01"`, level `"I5"`, no 1. Reviews and the test: `i5-r1.ts` (`I5_R1`, code `"I5-R1"`, after unit 6),
`i5-r2.ts` (`I5_R2`, `"I5-R2"`, units 7–12), `i5-test.ts` (`I5_TEST`, code `"I5-T"`, kind `"test"`).

Models of shape and care at this level: `src/lib/course/units/c1-03.ts` (for I5 and I7) and
`src/lib/course/units/c2-04.ts` (for I8); reviews and tests: `c1-r1.ts`, `c1-test.ts`.

## Who it is for
Vietnamese students and young professionals in Hà Nội preparing for the Academic IELTS test, many aiming at
university abroad. Adult, academic and practical. Real exam focus in every part: each part trains the question
type or task named in the unit's `ielts` line, and the teaching explains HOW to answer it (strategy notes go in
the reading/listening instructions, the grammar notice, the speaking `card.explain` and writing `trap`).
Content must be original: invented studies, people, cities' data ("practice data"), no real exam questions.

## Sizes (the checker warns outside these)
| Course | Reading | Listening script | Long turn model (band label) | Writing models |
|---|---|---|---|---|
| I5 Band 5–7 | 680–850 words, 6–7 paras (A–G) | 450–600 | 220–280, `"around Band 7"` | Task 1 170–190 words, Task 2 260–290 words, Band 7 |
| I7 Band 7–8 | 820–1,000 words, 7–8 paras | 520–680 | 260–330, `"around Band 8"` | Task 1 170–200, Task 2 280–320, Band 8 |
| I8 Band 8+ | 960–1,150 words, 8–9 paras | 600–780 | 300–370, `"Band 9"` | Task 1 180–200, Task 2 290–330, Band 9 |

## Part by part
1. **goals** 5–6 "can" statements tied to the IELTS skills of the unit. **warmup** intro + 3 questions.
2. **reading**: one Academic IELTS passage (title, one-line lead, lettered paragraphs as plain strings) with
   13 questions in total, in 2–3 sets. The FIRST set is the question type named first in the unit's `ielts`
   line (e.g. TFNG, headings, matching information, summary completion). Write the strategy for that type in
   the first set's `instruction` (one or two sentences, e.g. "NOT GIVEN means the passage does not say. Do not
   use your own knowledge."). Completion answers come word for word from the passage, with the word limit in the
   instruction ("NO MORE THAN TWO WORDS"). Distractors must be fair and real: in I7 and I8 use paraphrase,
   near-synonyms and "almost right" options as the real test does.
3. **vocab**: 14 items (I5) or 16 items (I7, I8). Topic words and collocations at the course level (I5: B2
   words that lift Lexical Resource to 7; I7: C1 less common items and collocations; I8: precise C2 items,
   idiomatic but natural). Meaning in simple English; example sentences of your own. Practice: 2 exercises
   (8 gaps, plus one choice set of 5 on collocation or word form).
4. **grammar**: the point in the framework, taught FOR IELTS (how it helps Task 1, Task 2 or Speaking).
   Rules table 4–5 rows, traps 3 (typical errors of Vietnamese candidates at this band), practice 3–4
   exercises, 16–20 items, including one error-correction (`open`) set taken from candidate-style sentences.
5. **listening**: the IELTS Listening part named in the framework (Part 1 conversation with a form/notes, Part 2
   monologue, Part 3 academic discussion with 2–3 speakers, Part 4 lecture). 10 questions in IELTS style for that
   part (e.g. form completion "ONE WORD AND/OR A NUMBER", map labelling written as choice items with letters,
   matching as choice items). Completion answers word for word from the script. Put realistic distractors in the
   script (a number corrected, a plan changed, "not the first one but…"). Speakers: give gender and accent for
   voice casting (British, American, Australian; at most 3 speakers).
6. **pron**: the framework point, aimed at the Pronunciation criterion. 2–3 explain lines, 6–8 drill lines,
   practice 5–6 items.
7. **speaking**: Part 1 (4 questions), Part 2 card (cue, 3–4 points, and `explain` = how to plan the minute),
   `notes` (5 short notes for the model), `model` (the long turn, natural spoken English with the band label in
   the table above; for I8 it must sound like a fluent, precise speaker, not an essay), Part 3 (4 questions),
   phrases (8 frames at the course level). If the unit's focus is Part 1 or Part 3, still give all three parts.
8. **writing**: ALWAYS two tasks. The FIRST task is the one named in the framework's `ielts` line (full plan,
   trap, model). The SECOND is the other task (Task 1 if the first is Task 2, or Task 2 if the first is Task 1),
   on the unit's theme, with a shorter plan (3 rows) and a model. Use a different Task 1 type or Task 2 question
   type from the first task's when it makes sense. Task 1: invented data in a `table` (labelled "practice data"
   in the prompt), an overview in the model, every figure in the model matching the table exactly. For a map or a
   process Task 1, describe it fully in the prompt and in the table (rows of stages or features) so it prints.
   Labels: `"Writing Task 1 · Line graph"`, `"Writing Task 2 · Opinion"` etc. `task: 1` for Task 1, `2` for Task 2.
   Model answers must really be at the band in the table above: for I8, natural, precise, fully developed, with
   no padding and no memorised phrases ("In this day and age" is banned at every level).
9. **study**: grammar 3–4 rows with EXACT quotes, vocab 6–8, phrases 8, sentences 3 (exact quotes).
   **review**: 1–2 exercises, 8–10 items, mixing the unit's grammar and vocabulary.
   **vn / vnTip**: I5 may have one `vn` note and a `vnTip`; I7 and I8 only a `vnTip`. Correct Vietnamese with
   full diacritics, about real mistakes Vietnamese candidates make at that band.

## Reviews and the end-of-course test (`CourseCheck`)
- R1 covers units 1–6, R2 units 7–12: `reading` = a passage at the course level (about 80% of a unit passage)
  with 10–12 questions mixing the types taught; `exercises` = 3–4 sets (24–30 items) of grammar and vocabulary
  from those units; `speaking` = Part 1 questions, a Part 2 cue with its points as one line each, and 3 Part 3
  questions (8–10 lines in total); `writing` = one Task 2 prompt at the course level with a model at the course
  band. `title` "Review 1: Units 1–6" / "Review 2: Units 7–12", `covers` "Units 1–6" / "Units 7–12".
- The test (`kind: "test"`, code `"I5-T"`, title "End-of-course test", covers "Units 1–12"): a full-length passage
  (unit size) with 13 questions of three types, 4 sets (30–36 items) of grammar and vocabulary, a full Speaking
  test (Part 1 four questions, a Part 2 cue, Part 3 four questions), and a Task 2 with a model at the course band.
  `intro` says how long to spend (e.g. "Reading 20 minutes, language 25 minutes, Writing 40 minutes").

## Check before you finish
`cd /home/claude/aenglish-web && node scripts/course-book/build-index.mjs && npx jiti scripts/course-book/check-course.ts I5-0`
(use your own prefix). Fix every ERROR and every WARN you can. Then re-read every answer key against the text
yourself. `npx tsc --noEmit -p .` must show no errors in your files.
