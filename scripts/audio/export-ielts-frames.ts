/** Lists the IELTS listening recordings that play like the real test (announcer, reading time, checking time),
 *  for scripts/audio/frame_ielts.py: npx jiti scripts/audio/export-ielts-frames.ts course.json book.json
 *  course.json: the 36 Academic IELTS course units (public/course-audio).
 *  book.json: the four complete parts in the Academic Listening book (public/academic-listening). */
import { writeFileSync } from "node:fs";
import { COURSE_UNITS } from "../../src/lib/course/units/index";

const course = COURSE_UNITS.filter((u) => u.level.startsWith("I") && u.listening?.script?.length).map((u) => {
  const part = Number(/Part (\d)/.exec(u.listening.title)?.[1]);
  const intro = u.listening.context.split(/(?<=[.?])\s+/).find((s) => s.startsWith("You will hear"));
  if (!part || !intro) throw new Error(`${u.code}: no part number or "You will hear" sentence`);
  return { code: u.code.toLowerCase(), part, intro, first: 1, last: 10, speakers: u.listening.speakers };
});

// Speakers as in the book's recording scripts, so the announcer is never one of their voices.
// Book recordings use the real question numbers (Part 2 starts at 11 and so on), as the book's pages do.
const book = [
  { code: "rec-12-1", part: 1, first: 1, last: 10, intro: "You will hear a conversation between a letting agent and a student who wants to rent a flat.", speakers: { Agent: "male", Student: "female" } },
  { code: "rec-13-1", part: 2, first: 11, last: 16, intro: "You will hear a festival organiser talking about the Riverside Arts Festival on local radio.", speakers: { Organiser: "male, American" } },
  { code: "rec-14-1", part: 3, first: 21, last: 26, intro: "You will hear two students, Lena and Omar, planning a presentation on food waste.", speakers: { Lena: "female, British", Omar: "male, British" } },
  { code: "rec-15-1", part: 4, first: 31, last: 40, intro: "You will hear part of a lecture on green roofs in cities.", speakers: { Lecturer: "male, British, second" } },
];

writeFileSync(process.argv[2] ?? "frames-course.json", JSON.stringify(course, null, 1));
writeFileSync(process.argv[3] ?? "frames-book.json", JSON.stringify(book, null, 1));
console.log(`${course.length} course units, ${book.length} book recordings.`);
