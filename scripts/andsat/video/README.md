# ADSAT video lessons

An interactive video: a board that follows a recorded voice and stops to ask. One text file per lesson in `src/`, listed in `src/order.txt`.
Player: `public/andsat/js/videos.js` + `css/videos.css`. GENERATED: `js/videos-data.js`, `data/video/*.json`, `audio/video/*.mp3`.

## Teaching pattern (Vietnamese + English)
1. What the test shows stays in English; never translate it before the student has tried.
2. Thinking (why, where to look first, why the trap tempts, Vietnamese habits) is in Vietnamese.
3. Terms: English first, Vietnamese in brackets the first time, then English only.
4. Every rule (`R`) is said in English and shown in both languages.
5. Every SAT question gets a spoken correction that names the trap behind the wrong choices.
6. About a quarter of the words are English in the 1500 course, more in Intensive 1600.

## Script format
`@id @sk @sec R|M @lv 1500|1600 @t title @d one line`. Then, in the order things happen:
- `## Title` new board; `##+ Title` new board that keeps the passage or figure.
- `V` Vietnamese line; `E english || nghĩa` English line. `[[shown|spoken]]` when the voice needs other words (all maths).
- Left side: `P` passage, `T caption` + rows `a | b`, `G x=a..b y=c..d [plain]` + items `fn|ln|poly|circ|arc|pt|tx id colour [dash|bold|fill] | data` (`!id` = visible from the start).
- Right side: `Q` question, `M` maths, `N` note, `L` list line, `H` small heading, `R rule || quy tắc` (also spoken in English), `C` yellow card (also spoken).
- `{a:words}` or `N[a]` gives an id. `> hl a b y|g|r|b|u|x|off`, `> show a`, `> hide a`, `> ch A C x|g|y|off` (choices).
- `? question` + `+ right || why`, `- wrong || why`, then an empty line: a quick check.
- `?sat n E|M|H|X` + `P|P1|P2|T|R|N|Q`, `+ choice`, `- choice || why`, `X` explanation, `K` how to think, `D` calculator, then an empty line. Its id `v.<lesson>.<n>` is kept in students' error logs: never renumber or reuse it.

## Build
`node build.js --check` reads every script. `PY=… TTS=… ASR=… node build.js` records only what changed: Supertonic 3 (MIT code, voices from the sherpa-onnx `tts-models` release `sherpa-onnx-supertonic-3-tts-int8-2026-05-11`), then two speech recognisers (`sherpa-onnx-zipformer-vi-int8-2025-04-20`, `sherpa-onnx-whisper-turbo` from `asr-models`) listen to each line; lines printed at the end need a human ear.
With the site on a server that supports Range requests: `URL=http://localhost:3999/ node check-pages.js`.
All questions are original. No College Board questions, no leaked tests.
