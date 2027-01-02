# How to write Grade 10 Entrance English (level G9)

The course prepares Grade 9 students for the Hà Nội Grade 10 entrance exam in English: 40 multiple-choice
questions (A–D) in 60 minutes, 0.25 points each, in 12 parts, in the order of the full 2026 paper
(test code 021; see `EXAM_PARTS` in `src/lib/course/framework-exam10.ts`). The 12 units follow the 12 topics and
grammar points of Tiếng Anh 9 Global Success, the Grade 9 book most Hà Nội schools use, in the same order;
each unit also revises one Grade 6–8 point that the paper tests. Never copy or closely follow the book's texts
or tasks: only its topics and grammar list. Read that file, then `src/lib/course/types.ts`, then the Core sample
`src/lib/course/units/b1-05.ts` (shape and care) before you write.

## Hard rules
- Every word ORIGINAL. Never copy or closely paraphrase a published exam paper, textbook (Global Success,
  Friends Plus, i-Learn Smart World …), website, song or article. Invent people, places, schools and data.
- People have English names (Emma, Jack, Olivia, Noah, Mia, Leo, Grace, Daniel, Chloe, Sam, Ms Harper, Mr Collins …).
  Places are invented or international (Millbrook, Riverside High School, Westfield, Lake Arden, Kyoto,
  Edinburgh, the Andes …). No Vietnamese names or places. The owner asked for this across the courses.
- No Cambridge, IELTS or publisher names. British English spelling. Respectful content for 14–15 year olds:
  no politics, religion, romance, alcohol or violence.
- The unit's title, theme, grammar, vocabulary, skills, pronunciation point and exam focus come from its row
  in `EXAM10_FRAMEWORK` (the `ielts` field holds the exam focus). The title must match exactly.
- File and export: `src/lib/course/units/g9-05.ts` → `export const G9_05: CourseUnit = { ... };` with
  `import type { CourseUnit } from "../types";`. Starter = `g9-00.ts` / `G9_00`, `no: 0`, code "G9-00".
  Reviews `g9-r1.ts` (`G9_R1`, code "G9-R1"), `g9-r2.ts` (`G9_R2`, "G9-R2"); end-of-course test `g9-test.ts`
  (`G9_TEST`, code "G9-T"); mock exams `g9-m1.ts` … `g9-m20.ts` (`G9_M1`, code "G9-M1"). Those use
  `import type { CourseCheck } from "../types";`. `level: "G9"`. `reading.words: 0`.
- `topic` (units only), one of: environment, nature, health, science, education, work, society, culture,
  food, places, language.
- Edit ONLY your own files. Not index.ts, types.ts, framework files or anything else.
- No placeholder text, no "TODO", no "…" standing in for content.

## Exam-format questions (unit exam practice, reviews' exam section, the test and the mocks)
- Type `choice`, always 4 options, written WITHOUT letters ("A." is added by the site). `answer` is the
  0-based index. Every item has `why`: one or two short English sentences that teach the point
  (e.g. "'Despite' is followed by a noun or -ing form; 'although' needs a clause.").
- Number questions straight through each `review` array (units) or `exercises` array (reviews, test,
  mocks), starting at 1. A passage gap shows its question number: `(9) ______` (six underscores).
- Underlined letters (pronunciation questions) use `^^ ^^` in EVERY option: `"h^^ea^^d"`, `"br^^ea^^k"`.
  The item's `q` is `""` for pronunciation and stress items (the instruction says what to do).
- Word stress options are plain words: `["record", "protect", "happen", "danger"]`, `q: ""`.
- Gap items whose gap is in the `passage` have `q: ""`. Items asking about a passage (reading questions)
  have a real `q`.
- Sentence completion: `q` holds the sentence with one gap `______`, e.g. "She has lived here ______ 2019."
- Communicative response: `q` holds the exchange: `Mia: "Would you like me to carry that bag?" – Leo: "______"`.
- Signs: `q` holds the sign in capitals or the short notice in quotes: `NOTICE: "Phones must be switched off in the exam room."` Options are explanations.
- Sentences from cues: `q` = the cues with slashes: `"If / I / be / you, / I / join / the / school band."`
- Closest meaning: `q` = the given sentence; options are sentences.
- Sentence order (paper Q16): `passage.paras` = the opening sentence then the three sentences labelled
  "a. …", "b. …", "c. …"; the item `q` is "Choose the best order of the sentences a–c." and options are
  like "b – a – c".
- Paragraph completion (paper Q15): `passage.paras` holds the text with one `______` (no number), often
  the first or last sentence; item `q: ""`; options are four full sentences.
- Distractors must be plausible and test a real point (form, meaning, collocation, register); exactly one
  answer is right. Spread the right answer evenly over A–D; never four in a row on the same letter.
- Level: Grade 9 programme, A2+ to B1, like the 2026 Hà Nội paper (a little harder than 2025: meaning in
  context, collocations, words like automation, obsolete, collaborate, demanding, pursue, sustainable,
  heritage, community, volunteer, deadline, prioritise).

## A unit (G9-00 to G9-12): the same nine parts as Core English
1. `goals` (5–6 "can" statements) and `warmup` (intro + 3 questions).
2. `reading`: 270–320 words, 4–5 paras (the length of the exam text), one-line lead. Tasks: one `choice`
   set of 4 exam-style reading questions (4 options, main idea / detail / reference "The word 'it' in
   paragraph 2 refers to" / word in context / which is TRUE) + `tfng` with TRUE/FALSE only (4 items) +
   `gaps` (4, answers copied word for word from the text).
3. `vocab`: 12–14 items `[word, pos, simple English meaning, example sentence NOT from the reading]`; every
   word appears in the reading or listening; `vn` short Vietnamese note; `practice`: 1–2 exercises (6–8 items),
   one of them collocations or word forms.
4. `grammar`: title, `notice` (find examples in the reading), `rules` 4–5 rows, optional `signals`, `vn`,
   `trap` 3 rows (typical Vietnamese-learner errors), `practice` 3–4 exercises, 16–20 items, mixing choice
   (4 options), gaps and `open` sentence rewriting ("Rewrite the sentence so it means the same…").
5. `listening`: 230–300 words, 2–3 speakers (English names, descriptions with gender and accent, e.g.
   `"Emma": "female, British, Year 10 student"`), natural spoken English. Tasks: choice 3 (3 options) +
   gaps 5 (word for word from the script). The exam has no listening; listening builds topic vocabulary.
6. `pron`: title, 2–3 explain lines, drill 6–8 lines, `vn`, practice: 2 exercises: one exam-style
   pronunciation or stress set (4–5 items, 4 options, ^^ ^^ markup for sounds), one more (choice or gaps).
7. `speaking` (IeltsSpeaking shape, used as "Speaking practice"): `part1` 4 short questions about the
   topic; `card` {cue: "Talk for one minute about …", points: 3, explain: 1 line}; `notes` 5 note-form
   lines matching the model; `model` {text 90–130 words as a good Grade 9 student would say it,
   band: "Grade 9 model (B1)"}; `part3` 3 follow-up questions; `phrases` 6 useful frames.
8. `writing`: 2 tasks, `task: 2`, each with label, prompt, target "100–130 words", plan (3–4 rows
   {role, idea, develop[]}), model 100–130 words, optional trap. Task A: an email or message. Task B: a
   paragraph (opinion, advice, description or story) on the unit topic.
9. `study` (Language to remember: grammar 3–4 rows with EXACT quotes from the reading/listening/models,
   vocab 5–6, phrases 6–8, sentences 3 exact quotes), `vnTip` (one practical exam tip in Vietnamese with
   full diacritics).

Then `review` = "Exam practice", numbered 1 … N straight through, 14–16 questions, all exam-format,
built from the unit's exam focus (the `ielts` field) and its grammar and vocabulary:
- exercise 1: `choice` 8–10 items (no passage) covering the focus types, e.g. 2 pronunciation or stress,
  4–5 sentence completion, 1 response, 1–2 closest meaning or cues;
- exercise 2: one passage set in the unit's focus: a cloze (6 gaps), an announcement (4 gaps), a passage
  completion text (4 gaps, clause or phrase options), or a reading text with 4–6 questions in the paper's
  types, or signs (2) + paragraph completion/order.
Titles like "Exam practice A: Pronunciation and sentence completion" and "Exam practice B: Cloze passage".
Instructions are the exact `rubric` texts from `EXAM_PARTS`.

Starter unit G9-00 "How the exam works": same nine parts; its reading explains the paper in student-friendly
English (an article from a teacher: 40 questions, 60 minutes, 12 parts in the 2026 order, tips to manage time and the answer
sheet), and its exam practice is a mini-paper with one question of every type, in the paper's order (13–15 questions).

Vietnamese notes (`vn`, `vnTip`): short, correct Vietnamese with full diacritics, on mistakes Vietnamese
Grade 9 students really make and exam strategy. 2–3 `vn` notes per unit + `vnTip`. They print only.

## Reviews (G9-R1 after Unit 6, G9-R2 after Unit 12): `CourseCheck`, kind "review"
- `covers` "Units 1–6" / "Units 7–12"; `title` "Review 1: Units 1–6"; `intro` 2–3 sentences.
- `reading` 280–320 words with tasks: choice 4 (4 options, exam style) + tfng 4 (TRUE/FALSE) + gaps 4.
- `exercises`: numbered straight through: 3 language exercises (grammar and vocabulary of the units:
  choice 4 options with `why`, gaps, open rewrites), then "Exam section" choice sets in exam format
  (titles start with "Exam section"): 20 questions covering all 12 parts of the paper, in the paper's order.
- `speaking`: 4–5 lines (questions, and one "Talk for one minute about …" cue).
- `writing`: { prompt, target: "100–130 words", model (100–130 words) }. `vnTip`.

## End-of-course test (G9-T) and mock exams (G9-M1 … G9-M20): `CourseCheck`
- kind "test" (G9-T, title "End-of-course test", covers "Units 1–12") or "mock" (title "Mock exam 1", covers
  "The whole paper"), `minutes: 60`, no `reading`, `speaking: []`,
  `writing: { prompt: "", target: "", model: "" }`, `vnTip` (one exam-day tip in Vietnamese).
- `intro`: "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60
  minutes. …" (one or two more sentences on the paper's topics).
- `exercises` = exactly 12 `choice` exercises in the order of `EXAM_PARTS`, with these counts:
  6, 2, 2, 4, 1, 1, 6, 8, 2, 2, 2, 4 = 40. Title: "Questions 1–6: Reading comprehension" (single question:
  "Question 15: Paragraph completion"). Instruction = that part's `rubric`, word for word.
- Q1–6 reading (`passage` 230–290 words, 4 paras, title). The six questions follow the 2026 paper:
  a word OPPOSITE in meaning ("The word 'X' in paragraph 1 is OPPOSITE in meaning to ______."), a reference
  word ("The word 'they' in paragraph 2 refers to ______."), a word CLOSEST in meaning, "Which of the
  following is TRUE according to the passage?", a reason or detail ("Why …?" / "According to the passage, …"),
  and the main idea ("What is the passage mainly about?"), in that order or close to it.
- Q7–8 signs (q holds the sign), Q9–10 closest meaning (comparison, reported speech, conditionals, the
  passive, wish, linking words), Q11–14 announcement (`passage` with (11) ______ … (14) ______: prepositions,
  collocations, articles, phrasal verbs), Q15 paragraph completion, Q16 sentence order (a–c),
  Q17–22 cloze (`passage` 150–200 words with (17) ______ … (22) ______: word order in a noun phrase, verb
  patterns, collocations, prepositions after nouns, linking words such as if/unless/although, word forms),
  Q23–30: 7 sentence completion (Grade 9 grammar: question word + to-infinitive, double comparatives,
  modals and first conditional with an imperative, past habits, wish, present perfect, -ing subject, verb
  patterns, reported speech, relative pronouns, suggest/recommend, although/despite/so … that; plus
  vocabulary and collocations such as pursue a dream) + 1 communicative response (anywhere in 23–30),
  Q31–32 cues, Q33–34 pronunciation (^^ ^^, include silent letters), Q35–36 stress, Q37–40 passage
  completion (`passage` 170–220 words with (37) ______ … (40) ______; options are clauses or verb phrases,
  not whole sentences; only one fits each gap by meaning, grammar and linking, e.g. after "However,").
- Each paper uses its own set of topics (like the 2026 paper: energy at school, automation and future jobs,
  time management, a Green Week notice, traditions). Never repeat a text or a question across papers.
- Every `why` says why the key is right and why the tempting wrong options fail (about 15–40 words). Never
  refer to an option by its letter or its place.
- Mocks 17–20 are a little harder than the real paper (inversion, mixed conditionals, reduced clauses).
- Answer key spread: about 10 of each letter A–D (8–12), never four in a row the same.

## Check before you finish
1. Re-read every answer and `why` yourself. Make sure exactly one option is right and the others are wrong.
2. `cd /home/claude/aenglish-web && node --experimental-strip-types scripts/course-book/check-g9.mjs g9-05`
   (your file prefix). Fix every ERROR and the WARNs you can.
3. `node --experimental-strip-types -e "import('./src/lib/course/units/g9-05.ts').then(m=>console.log(Object.keys(m)))"`
   must load without a syntax error.

## Where the course lives on the site (24 Dec 2026)
- Exam format, sources and the 12 parts (rebuilt 25 Dec 2026 from the 2026 paper, test code 021): `src/lib/course/framework-exam10.ts` (header comment and `EXAM_PARTS`).
- Catalogue, schedule (16 weeks, mocks 1–6 in weeks 8, 10, 12, 14, 15, 16; 7–20 are extra practice, `EXAM10_MOCKS`), price: `src/lib/course/catalogue.ts`
  (series `exam10`, slug `grade-10-entrance`). Course page `/courses/grade-10-entrance`; units `/course/g9`.
- Book PDFs (`?book=homework`, `?book=teacher` on `/course-print/g9`, server with BOOK_PRINT=1, then
  `scripts/course-book/render.py`); file names in `src/lib/course/book-files.ts`.
- Unit audio: `scripts/audio/render_course.py` (G9 pace 142 words a minute, voices by `pronounce.py`).
- Checks: `check-g9.mjs`, `check-course.ts` (G9 limits; the test and mocks must have 40 questions and no
  writing), `check-workbook.ts`.
- Certificate: 12 units online and 60% (6 points) in the end-of-course test; the page says it is not an
  official exam result. Level check: the English level check suggests this course at A2 and B1.
