/** Writes every Core English unit's listening script to JSON for the audio renderer:
 *  npx jiti scripts/audio/export-course-listening.ts out.json */
import { writeFileSync } from "node:fs";
import { COURSE_UNITS } from "../../src/lib/course/units/index";

const out = COURSE_UNITS.map((u) => ({
  code: u.code.toLowerCase(),
  level: u.level,
  speakers: u.listening.speakers,
  script: u.listening.script.map(([who, text]) => ({ who, text })),
}));
writeFileSync(
  process.argv[2] ?? "course-listening.json",
  JSON.stringify(out, null, 1),
);
console.log(`Exported ${out.length} units.`);
