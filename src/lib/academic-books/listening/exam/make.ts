/** Listening book exam practice: one complete part of the test, played like the real test, with the question paper
 *  in the test's layout and the script in the chapter's answer key. Audio: public/academic-listening/exam-<chapter>.mp3,
 *  made by scripts/audio/export-book-listening.ts, render_course.py and frame_ielts.py. */
import type { Block, QGroup } from "../../types";

const RANGE: Record<1 | 2 | 3 | 4, [number, number]> = { 1: [1, 10], 2: [11, 20], 3: [21, 30], 4: [31, 40] };
const KIND = { 1: "a conversation in an everyday social context", 2: "a talk in an everyday social context", 3: "a conversation in an educational context", 4: "a lecture on an academic subject" };

export function listenExam(o: {
  chapter: number;
  part: 1 | 2 | 3 | 4;
  title: string;
  /** The test's own opening sentence: "You will hear …". */
  intro: string;
  /** Why this part practises the chapter's question type, and the method to use (one short paragraph). */
  lead: string;
  speakers: Record<string, string>;
  /** Parts 1 to 3: the index (from 0) of the first line after the break in the middle of the recording. */
  pause?: number;
  lines: { who?: string; text: string }[];
  groups: QGroup[];
}): Block[] {
  const [from, to] = RANGE[o.part];
  if (o.groups[0].from !== from || o.groups[o.groups.length - 1].to !== to) throw new Error(`Exam ${o.chapter}: Part ${o.part} is Questions ${from}–${to}`);
  return [
    {
      k: "panel",
      tone: "exam",
      title: "Exam practice",
      sub: `A complete Part ${o.part}: Questions ${from}–${to}, played once`,
      body: [
        { k: "p", text: o.lead },
        { k: "p", text: `Play the recording once only, as in the test: it gives you time to read the questions first${o.part < 4 ? ", stops halfway so that you can read the rest" : ""}, and ends with 30 seconds to check your answers. The script is in the answer key; read it only after you have marked your answers.` },
        {
          k: "exam",
          id: `Exam ${o.chapter}`,
          title: o.title,
          source: `Part ${o.part}: ${KIND[o.part]}. ${o.intro}`,
          time: `Part ${o.part} · Questions ${from}–${to}`,
          audio: `/academic-listening/exam-${o.chapter}.mp3`,
          groups: o.groups,
          script: { id: `Script ${o.chapter}.E`, part: o.part, intro: o.intro, speakers: o.speakers, pause: o.pause, lines: o.lines },
        },
      ],
    },
  ];
}
