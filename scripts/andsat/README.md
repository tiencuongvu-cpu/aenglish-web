# AnDSAT: how the question bank is made

Site: `public/andsat` (static). Open `/andsat`.

- `rw/t<N>a|e|h.txt`: Reading and Writing of mock test N (module 1, easier module 2, harder module 2), 27 questions each in this order: WIC5 TSP2 CTC1 CID2 COT2 COQ1 INF2 BOU4 FSS3 TRA3 SYN2. A new complete set of three files becomes a new mock test by itself.
- `rw/p*.txt` practice, `rw/x*.txt` extreme (1600 course). `rw/p3.txt` is generated from `c-*.txt` by `compact.js`: edit the `c-` files.
- Block format: `#SKILL D` (D = E, M, H, X), `P` passage (`P1`/`P2` for two texts), `T` + `R a|b` table, `N` notes, `Q` question (only when not the standard one), `+` correct choice, `- wrong || why it is wrong`, `E` explanation, `K` how to think (extreme).
- Build: `node scripts/andsat/compact.js && node scripts/andsat/build-rw.js`.
- Checks: `lint.js`, `check-math.js`, `check-engine.js`; with the site running on port 3000, `check-pages.js` and `check-exam-flow.js` (need Playwright).
- Saved progress uses question ids (`r.<file>.<n>`): add new questions at the end of a file or in a new file, never in the middle.
- All questions are original. No College Board questions, no leaked tests.

## Math

- `public/andsat/js/mathgen.js`: 281 templates over the 19 math skills. A question is template id + seed (`m.<tpl>.<seed>`, `.s` = typed answer), and the answer is computed, never typed in.
- New template: `t(id, skill, 'E|M|H|X', k => ({ q, fig, a, w: [[wrong, why], ...], s: [steps], tip, d: desmos, think, spr, ok }))`. Every wrong choice says why it is wrong; `ok` checks the answer a second way; `k.need(...)` retries with other numbers. `MORE` adds a quick method, Desmos method or way of thinking to older templates.
- Never rename or reuse a template id: saved mistakes and set codes point to it. Adding templates changes which math questions the mock tests and `SET-` codes pick, because they draw from the whole pool.
- `node scripts/andsat/check-math.js` makes 600 questions per template; `check-math.js 0/4` ... `3/4` run a quarter each, side by side.

## Books (`#sach`)

- Text: `public/andsat/data/books/<book>/<NN-slug>.md`; shown by `js/books.js` + `css/books.css`; PDFs in `public/andsat/books`. Books: np grammar, tv vocabulary, rw, math, x (1600), bt workbook, gv teacher.
- First lines: `# Title`, `% part: ...`, `% desc: ...`. Then `##`, `###`, `- `, `1. `, `| table |` (first row = header), `" English example`, `> vn|tip|warn|think|en text`, `@ex id` (worked example), `@qs Title: id id` (exercise, answers after the chapter in the PDF), `@drill Title` + `- prompt => answer || why`, `@words N`, `@recall N` (vocabulary unit N). Marks: `[S:subject] [V:verb] [X:removable] [C:signal]`.
- Questions for the books: Reading and Writing in `rw/g*.txt`, `rw/v*.txt`, `rw/b*.txt`; hand-written math in `mq/*.txt` (every block needs a `V` test). Both go into `data/rw.json` and work in practice and the error notebook. Mock test questions may not be used in a book.
- Teaching text is Vietnamese with the rule repeated in short English (`> en`).
- The two workbooks (`bt` Reading & Writing, `bm` Math) and the teacher's book (`gv`) are generated: never edit their .md files. `build-workbook.js` writes `bt` and `bm` from the bank; `build-teacher-book.js` writes `gv` from `teacher-lessons.js` (weeks match the two courses in `js/content.js`) and gives the class questions that no other book uses. Run one `build-books-pdf.js` at a time (it takes several book ids).
- Build, in this order: `build-rw.js`, `build-workbook.js`, `build-teacher-book.js`, `build-books.js` (index + checks), `build-books-pdf.js [book]`, `build-books.js` again.
