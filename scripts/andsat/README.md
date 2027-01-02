# ADSAT: how the question bank is made

Site: `public/andsat` (static). Open `/andsat`.

- `rw/t<N>a|e|h.txt`: Reading and Writing of mock test N (module 1, easier module 2, harder module 2), 27 questions each in this order: WIC5 TSP2 CTC1 CID2 COT2 COQ1 INF2 BOU4 FSS3 TRA3 SYN2. A new complete set of three files becomes a new mock test by itself. Difficulty is set by `hardMock` in `engine.js`: tests 1-8 and every odd one from 13 are at real-test level; 9-12 and every even one from 14 are harder than the real test (math mix and label follow it). Before merging a new test: `check-overlap.py t15a t15e t15h` finds topics the bank already has, solve every question with the key hidden, and compare literary quotations with a published text.
- `rw/p*.txt` practice, `rw/x*.txt` extreme (1600 course). `rw/p3.txt` is generated from `c-*.txt` by `compact.js`: edit the `c-` files.
- Block format: `#SKILL D` (D = E, M, H, X), `P` passage (`P1`/`P2` for two texts), `T` + `R a|b` table (add `G bar` or `G line` to draw it as a graph with its numbers; `G bar read` or `G line read` leaves the numbers off so the student reads the axis: use values that are multiples of half a gridline step), `\n` inside `P` for a line of verse, `N` notes, `Q` question (only when not the standard one), `+` correct choice, `- wrong || why it is wrong`, `E` explanation, `K` how to think (extreme).
- Build: `node scripts/andsat/compact.js && node scripts/andsat/build-rw.js`.
- Checks: `lint.js`, `check-math.js`, `check-engine.js`; with the site running on port 3000, `check-pages.js` and `check-exam-flow.js` (need Playwright).
- Saved progress uses question ids (`r.<file>.<n>`): add new questions at the end of a file or in a new file, never in the middle.
- Passages are 25 to 150 words, like the real test (notes count for synthesis). Most conventions and transitions questions run 30 to 45, vocabulary and evidence 40 to 60, reading 60 to 90. The added sentences must not give the answer away or make a second choice right.
- Hard and Extreme are meant to be harder than the real test (Vu, 31 Dec 2026): sentences with several layers, wrong choices that fit part of the text, and a `K` line on how to think. Extreme passages run 50 to 60 words for conventions and transitions and 80 to 140 for reading, about twice the usual length on the test. Added text must never repeat the wording of the correct answer.
- To edit a live question, change only its passage, notes, explanation or the wording of a wrong choice. Never change its skill, difficulty, correct answer or order of choices: the build shuffles by the text of the correct answer, and saved answers point to a position. `node scripts/andsat/check-stable.js` compares with main and fails if any of these moved.
- `p17.txt` to `p27.txt` (8 Hard) and `x14.txt` to `x24.txt` (12 Extreme) hold one skill a file, in the order WIC TSP CTC CID COT COQ INF BOU FSS TRA SYN. With `x3` to `x13` they make the three fixed hard sets on every Reading and Writing skill page (`build-mathpath.js`) and the long modules R4 and R5 (`build-long.js`): never reorder them.
- Reading and Writing must keep more Hard and Extreme practice questions than Math, counting a math template as one question (Vu, 2 Jan 2027).
- An explanation must not point to a choice by its place ("the last one"): the build shuffles the choices. Quote its words.
- `c-hard.txt` holds whole rewritten blocks for `p3` (`#<question number> SKILL D`); they win over the other `c-` files.
- `c-ctx.txt` holds the extra sentences for `p3` (question number | before | after).
- All questions are original. No College Board questions, no leaked tests.

## Bank releases (codes and tests keep their questions)

- `bank.json` lists what each release holds. A `SET-` code draws only from the release it was made in (`-V2` at the end; none = release 1), and math tests draw from release 1.
- Math of every mock test is a fixed list in `MOCKM` (`js/engine.js`). After adding a new test's three files and running `build-rw.js`, run `node scripts/andsat/mock-math.js`: it picks from the newest release templates that did not appear in the eight nearest tests, least used first, never touches a test that is already listed, and adds fingerprints to `mock-hash.json`. `check-engine.js` fails if a live mock test, math test 1-20 or sample code changes. Never edit or delete a line of `MOCKM` or `mock-hash.json` for a test that is live. The easier Module 2 counts half, since each student sees only one of the two. Tests 1 to 56 were chosen again once (`--renew`, 2 January 2027, before the first class); `check-resume.js` proves that saved and unfinished tests still open.
- After adding practice questions or templates: `node scripts/andsat/freeze.js && node scripts/andsat/build-rw.js`. The build fails until that is done, and fails if older questions were removed. After a merge conflict in `bank.json` or `const BANK` in `js/engine.js`, take main's version of both and run it again.
- Never change the skill or difficulty of a question that is live: it moves the question in old codes.

## Math

- `public/andsat/js/mathgen.js`: 582 templates over the 19 math skills. A question is template id + seed (`m.<tpl>.<seed>`, `.s` = typed answer), and the answer is computed, never typed in.
- New template: `t(id, skill, 'E|M|H|X', k => ({ q, fig, a, w: [[wrong, why], ...], s: [steps], tip, d: desmos, think, spr, ok }))`. Every wrong choice says why it is wrong; `ok` checks the answer a second way; `k.need(...)` retries with other numbers. `MORE` adds a quick method, Desmos method or way of thinking to older templates.
- Never rename or reuse a template id: saved mistakes and set codes point to it. New templates go at the very end of the list. `MathGen.retired` lists templates that new sets (release `RET` in `engine.js` and later) and new mock tests no longer use; old codes and results still need them, so never delete one.
- `node scripts/andsat/check-math.js` makes 600 questions per template; `check-math.js 0/4` ... `3/4` run a quarter each, side by side.

- Hard sets and worked solutions: `mq/h1.txt` … `h4.txt` hold 4 Hard and 4 Extreme hand-written questions for each skill (`G =expr` in a block draws a figure with `MathGen.figs`); `solved.txt` holds 2 long worked solutions for each skill. `build-mathpath.js` (after `build-rw.js`) checks them and writes `public/andsat/js/mathpath.js`: `MathPath.SK[skill] = { solved, sets }`. `mq/u1.txt` … `u3.txt` hold 4 questions a skill that are harder than the real test (third set, "Bộ vượt đề thật"); `MathPath.LONG` = two 30-question, 50-minute modules made from them. The fourth set ("Bộ vượt đề thật 2", `TOP2`) and long modules 3 and 4 (`LONG2`, live as M6 and M7) come from the Extreme templates added in release 5. Never change the questions of a set that is live, and keep the order in the `h` files.

## Books (`#sach`)
- Every `@drill` item must carry its reason: `- prompt => answer || why`. rw/18 (literature) and rw/19 (graphs) use the questions in `rw/y3.txt`; real literary quotes there are public domain.

- Text: `private/andsat/books/<book>/<NN-slug>.md`; shown by `js/books.js` + `css/books.css`; PDFs in `private/andsat/pdf`. Books: np grammar, tv vocabulary, rw, math, x (1600), bt workbook, gv teacher.
- First lines: `# Title`, `% part: ...`, `% desc: ...`. Then `##`, `###`, `- `, `1. `, `| table |` (first row = header), `" English example`, `> vn|tip|warn|think|en text`, `@ex id` (worked example), `@qs Title: id id` (exercise, answers after the chapter in the PDF), `@drill Title` + `- prompt => answer || why`, `@words N`, `@recall N` (vocabulary unit N). Marks: `[S:subject] [V:verb] [X:removable] [C:signal]`.
- Questions for the books: Reading and Writing in `rw/g*.txt`, `rw/v*.txt`, `rw/b*.txt`; hand-written math in `mq/*.txt` (every block needs a `V` test). Both go into `private/andsat/rw.json` and work in practice and the error notebook. Mock test questions may not be used in a book.
- Teaching text is Vietnamese with the rule repeated in short English (`> en`).
- The two workbooks (`bt` Reading & Writing, `bm` Math) and the teacher's book (`gv`) are generated: never edit their .md files. `build-workbook.js` writes `bt` and `bm` from the bank; `build-teacher-book.js` writes `gv` from `teacher-lessons.js` (weeks match the two courses in `js/content.js`) and gives the class questions that no other book uses. Run one `build-books-pdf.js` at a time (it takes several book ids).
- Build everything with one command: `scripts/andsat/build-all-books.sh` (add `pdf` for the PDFs too, about 4 minutes). Its steps: `build-rw.js`, `build-words.js` (word cards from `vocab-deep/d*.txt`), `build-vocab-book.js`, `deepen.js`, `build-workbook.js`, `build-teacher-book.js`, `en-lines.js`, `figures.js`, `build-books.js` (index + checks).
- `deep/*.txt` holds longer text that `deepen.js` puts into chapters; it also adds the closing block "Vượt đề thật". Edit the source in `deep/`, not the inserted block. `en-lines.txt` = Vietnamese meaning of every `> en` line. `figures.js` = the figures. `teacher-key.txt` = answers, words to say and levels for the 40 lessons in `gv`.
- `rw/y1.txt` (long passages) and `rw/y2.txt` (4 a skill) are harder than the real test on purpose and are used only by the books. Difficulty is the author's judgement.
- Long timed modules (Reading and Writing 1–3, Math 1–5; class tasks `long:<key>`): `build-long.js` writes `public/andsat/js/long.js` from the books' "vượt sức" chapters and `mathpath.js`. A module never changes once live; add new ones at the end of its list. If a book chapter changes its questions, the script stops: keep the old ids in the list by hand.

## Full explanations

Every Reading & Writing question should get one (`explain/*.txt`, done so far: mock test 1). The bank keeps the short `E` and `||` reasons, shown without internet and while the full one loads; the page fetches `private/andsat/ex/<set>.json` when a question is corrected. Never edit `ex/` by hand.

    @t1a.12 1a2b3c          set and number, then a stamp written by the tool
    S ...                   2 to 4 steps: where to look, the words quoted from the text, what they mean, the answer
    A ...                   one line for each wrong choice, by the letter the site shows
    B ...
    D ...
    M ...                   what to remember for the next question of this type

Rules: Vietnamese with the English terms mixed in. Quote the exact words that decide the question. For a wrong choice say what it means or claims, which words of the text rule it out, and why it tempts people when it is the runner-up. Never write only "not mentioned" or "wrong tense". No sentence used twice. Say "the text does not say" only after checking that it does not.

1. `node scripts/andsat/explain.js show t3a` prints a set with its letters and key.
2. Write `explain/t3.txt`, then `node scripts/andsat/explain.js stamp t3`, `node scripts/andsat/build-rw.js`, `node scripts/andsat/explain.js check`.
3. Read every line that `check` prints: a quote that is not in the question is either a mistake or a deliberate rewording.

If a passage or choice is edited later, `build-rw.js` stops and names the explanation to reread and stamp again. `c-why.txt` holds longer short-reasons for the generated file `rw/p3.txt`.

## The weeks of the two courses
The free foundation stage (`COURSE10`, page `#nen-tang`, ticks `n0`…) has the same shape; `lm` is the level of its Math sets.

Week data is in `public/andsat/js/content.js` (`COURSE15`, `COURSE`; the comment above them explains each field), drawn by `js/program.js` as five days with ticks. Ticks are kept in `E.D.wk` (`a0` = week 1 of Basic, `a0.r` = its Reading and Writing set); finished sets, the end-of-week check (12 questions, 80% to pass) and mock tests tick themselves. A class task "one week" (`assignDsat`) uses the same skills, review sets and levels. After any change run `node scripts/andsat/check-program.js`, and keep the homework lines in `teacher-lessons.js` in step.
