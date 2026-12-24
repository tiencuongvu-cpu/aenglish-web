/** Exports the Academic Listening book's exam practice recordings (exam blocks with a script) for the audio tools:
 *    JITI_ALIAS='{"@/":"<repo>/src/"}' npx jiti scripts/audio/export-book-listening.ts scripts.json frames.json
 *  scripts.json → scripts/audio/render_course.py scripts.json OUT_DIR (level IB: the book's pace)
 *  frames.json  → scripts/audio/frame_ielts.py frames.json OUT_DIR OUT_DIR/qa.json (announcer, reading and checking time)
 *  Files: public/academic-listening/exam-<chapter>.mp3, as the book's pages link them. */
import { writeFileSync } from "node:fs";
import { LANG_BOOKS } from "../../src/lib/academic-books/index";
import type { Block, QGroup } from "../../src/lib/academic-books/types";

type Exam = Extract<Block, { k: "exam" }>;

function exams(blocks: Block[]): Exam[] {
  return blocks.flatMap((b) => (b.k === "exam" ? [b] : b.k === "panel" ? exams(b.body) : []));
}

/** The first question after the break: the first group whose first answer is spoken after the pause. */
function midOf(e: Exam): number | undefined {
  const s = e.script!;
  if (s.pause === undefined) return undefined;
  const lineOf = (g: QGroup) => {
    const ev = /\{\{([^}]+)\}\}/.exec(g.answers[0])?.[1];
    const i = ev ? s.lines.findIndex((l) => l.text.includes(ev)) : -1;
    if (i < 0) throw new Error(`${e.id}: can't find the evidence for Question ${g.from} in the script`);
    return i;
  };
  const g = e.groups.find((x) => lineOf(x) >= s.pause!);
  if (!g || g === e.groups[0]) throw new Error(`${e.id}: the break must come between two question groups`);
  // Every group before the break must be answered before it, and every group after it after it.
  for (const x of e.groups) if ((x.from < g.from) !== (lineOf(x) < s.pause)) throw new Error(`${e.id}: Questions ${x.from}–${x.to} are on the wrong side of the break`);
  return g.from;
}

const all = LANG_BOOKS.listening.parts
  .flatMap((p) => p.chapters)
  .flatMap((c) => (c.body ? [...c.body.units.flatMap((u) => exams(u.blocks)), ...exams(c.body.review ?? [])] : []))
  .filter((e) => e.script);

const scripts = all.map((e) => {
  const s = e.script!;
  const only = Object.keys(s.speakers).length === 1 ? Object.keys(s.speakers)[0] : undefined;
  return {
    code: e.audio!.replace(/^.*\/|\.mp3$/g, ""),
    level: "IB",
    speakers: s.speakers,
    script: s.lines.map((l) => {
      const who = l.who ?? only;
      if (!who || !(who in s.speakers)) throw new Error(`${e.id}: unknown speaker ${who}`);
      return { who, text: l.text };
    }),
  };
});

const frames = all.map((e, i) => {
  const s = e.script!;
  return {
    code: scripts[i].code,
    part: s.part,
    intro: s.intro,
    first: e.groups[0].from,
    last: e.groups[e.groups.length - 1].to,
    speakers: s.speakers,
    pause: s.part < 4 ? s.pause : undefined,
    mid: s.part < 4 ? midOf(e) : undefined,
  };
});

writeFileSync(process.argv[2] ?? "book-listening.json", JSON.stringify(scripts, null, 1));
writeFileSync(process.argv[3] ?? "book-listening-frames.json", JSON.stringify(frames, null, 1));
for (const f of frames) console.log(f.code, `Part ${f.part}`, `${f.first}-${f.last}`, f.pause === undefined ? "no break" : `break before line ${f.pause}, Q${f.mid}`);
