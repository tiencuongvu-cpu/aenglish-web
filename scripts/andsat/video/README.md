# ADSAT video lessons

An interactive video: a board that follows a recorded voice and stops to ask. One text file per lesson in `src/`, listed in `src/order.txt`.
Player: `public/andsat/js/videos.js` + `css/videos.css`. GENERATED: `js/videos-data.js`, `data/video/*.json`, `audio/video/*.mp3`.

## Teaching pattern (Vu, 31 Dec 2026: "cứ mix thoải mái")
1. Teach in Vietnamese and mix English freely inside the sentence, like a teacher of Vietnamese students: "Đề hỏi number of solutions thì dùng discriminant, tức là delta."
2. Words the student meets on the test stay English (side, slope, clue, claim, trap); give the Vietnamese meaning only the first time.
3. What the test shows stays in English; never translate it before the student has tried.
4. Every rule (`R`) is said in English and shown in both languages.
5. Every SAT question gets a spoken correction that names the trap behind the wrong choices.
6. Spoken, warm, short sentences (nhé, nha, thôi). No repeated definitions ("median là median").

7. Examples, questions and answer choices are always in English, quick checks too; every explanation is given in Vietnamese and in English (Vu, 2 Jan 2027). `parse.js` refuses a script that breaks this.

## Three steps per skill
| File | `@lv` | Step | For | Practice after it |
| --- | --- | --- | --- | --- |
| `<skill>-0` | 1000 | Nền: from the beginning, an easy and a medium question | foundation stage, start of Basic 1450 | easy and medium |
| `<skill>-1` | 1400 | Khó: the method on hard questions | Basic 1450 | medium and hard |
| `<skill>-2` | 1600 | Cực khó: patterns that cost points above 1500 | Intensive 1600 | hard and extreme |

## Script format
`@id @sk @sec R|M @lv 1000|1400|1600 @t title @d one line`. Then, in the order things happen:
- `## Title` new board; `##+ Title` new board that keeps the passage or figure.
- `V` Vietnamese line; `E english || nghĩa` English line. `[[shown|spoken]]` when the voice needs other words (all maths).
- Left side: `P` passage, `T caption` + rows `a | b`, `G x=a..b y=c..d [plain]` + items `fn|ln|poly|circ|arc|pt|tx id colour [dash|bold|fill] | data` (`!id` = visible from the start).
- Right side: `Q` question, `M` maths, `N` note, `L` list line, `H` small heading, `R rule || quy tắc` (also spoken in English), `C` yellow card (also spoken).
- `{a:words}` or `N[a]` gives an id. `> hl a b y|g|r|b|u|x|off`, `> show a`, `> hide a`, `> ch A C x|g|y|off` (choices).
- `? question` + `+ right || Việt || English`, `- wrong || Việt || English`, then an empty line: a quick check.
- `?sat n E|M|H|X` + `P|P1|P2|T|R|N|Q`, `+ choice`, `- choice || Việt || English`, `X Việt || English` (one in Reading and Writing, one per step in Math; a step that is only a formula needs no translation), `K` how to think, `D` calculator, then an empty line. Its id `v.<lesson>.<n>` is kept in students' error logs: never renumber or reuse it.

## Voice
`seg.js` marks each word Vietnamese or English (`` `may` `` forces English; add an English word that looks like a Vietnamese syllable to `EN`). SAT is read letter by letter; letters in maths have their Vietnamese names. `voice.py` then speaks each Vietnamese sentence in one breath with a place holder ("tát") for every English term, cuts the place holders out and puts the term in, spoken with an American accent. Two speech recognisers check every sentence; it is recorded again when words are missing. Speed: `PACE`, syllables a second.
Vu's rules: natural speed, real Vietnamese, American English, abbreviations as abbreviations, smooth.

## Build
`node build.js --check` reads every script. `PY=… TTS=… ASR=… CACHE=… JOBS=3 THREADS=1 node build.js` records only what changed (about 100 minutes for 38 lessons, 3.5 GB of memory a job): Supertonic 3 (MIT code, voices from the sherpa-onnx `tts-models` release `sherpa-onnx-supertonic-3-tts-int8-2026-05-11`; recognisers `sherpa-onnx-zipformer-vi-int8-2025-04-20` and `sherpa-onnx-whisper-turbo` from `asr-models`). Lines printed at the end need a human ear. Raise `VER` to record everything again.
With the site on a server that supports Range requests: `URL=http://localhost:3999/ node check-pages.js` (not while recording). It opens every board at three sizes and runs every event of every lesson live; `BOARDS=1` skips the last real play-through.
All questions are original. No College Board questions, no leaked tests.
