# AnDSAT: how the question bank is made

Site: `public/andsat` (static). Open `/andsat`.

- `rw/t<N>a|e|h.txt`: Reading and Writing of mock test N (module 1, easier module 2, harder module 2), 27 questions each in this order: WIC5 TSP2 CTC1 CID2 COT2 COQ1 INF2 BOU4 FSS3 TRA3 SYN2. A new complete set of three files becomes a new mock test by itself.
- `rw/p*.txt` practice, `rw/x*.txt` extreme (1600 course). `rw/p3.txt` is generated from `c-*.txt` by `compact.js`: edit the `c-` files.
- Block format: `#SKILL D` (D = E, M, H, X), `P` passage (`P1`/`P2` for two texts), `T` + `R a|b` table (add `G bar` or `G line` to draw it as a graph), `\n` inside `P` for a line of verse, `N` notes, `Q` question (only when not the standard one), `+` correct choice, `- wrong || why it is wrong`, `E` explanation, `K` how to think (extreme).
- Build: `node scripts/andsat/compact.js && node scripts/andsat/build-rw.js`.
- Checks: `lint.js`, `check-math.js`, `check-engine.js`; with the site running on port 3000, `check-pages.js` and `check-exam-flow.js` (need Playwright).
- Saved progress uses question ids (`r.<file>.<n>`): add new questions at the end of a file or in a new file, never in the middle.
- All questions are original. No College Board questions, no leaked tests.
