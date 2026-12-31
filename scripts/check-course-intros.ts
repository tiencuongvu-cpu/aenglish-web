/**
 * Every course series must reach every introduction. Run: JITI_ALIAS='{"@":"'$PWD'/src"}' npx jiti scripts/check-course-intros.ts
 * 1. each series in src/lib/course/series.ts has courses, a price and text; 2. the site-text codes name them all;
 * 3. no page types a list or number of courses by hand (that is how Grade 10 Entrance was left out before).
 */
import fs from "node:fs";
import path from "node:path";
import { COURSES, coursesIn, schedule } from "../src/lib/course/catalogue";
import { DEFAULT_PRICING, fillPrices } from "../src/lib/course/pricing";
import { COURSES_DETAIL, COURSES_TAGS, COURSES_TEXT, COURSES_TITLE, SERIES } from "../src/lib/course/series";
import { FAQ } from "../src/lib/content/site";

const bad: string[] = [];
const need = (ok: boolean, msg: string) => { if (!ok) bad.push(msg); };

for (const s of SERIES) {
  need(coursesIn(s.id).length > 0, `${s.name}: no course in COURSES (catalogue.ts)`);
  for (const c of coursesIn(s.id)) need(schedule(c).length > 0, `${c.name}: no timetable yet (schedule() in catalogue.ts)`);
  need(DEFAULT_PRICING[s.id] >= 1000, `${s.name}: no price`);
  need(COURSES_TEXT.includes(s.inText) && COURSES_DETAIL.includes(s.detail) && COURSES_TAGS.includes(s.tag), `${s.name}: missing from the course lists`);
  need(COURSES_TITLE.includes(s.name), `${s.name}: missing from page titles`);
  for (const code of ["{courses}", "{courseTags}", "{courseDetails}", "{coursePrices}", "{courseOffers}"]) need(/[A-Z]/.test(fillPrices(code, DEFAULT_PRICING)) && !fillPrices(code, DEFAULT_PRICING).includes("{"), `${code} is not filled in`);
  need(fillPrices("{coursePrices} {courseOffers}", DEFAULT_PRICING).split(s.name).length >= 3, `${s.name}: missing from the price lines`);
}
for (const f of FAQ) need(!/\{[A-Za-z]+\}/.test(fillPrices(f.a, DEFAULT_PRICING)), `FAQ "${f.q}" still shows a code`);

const HAND = [/\b(nine|ten|eleven|twelve) courses\b/i, /chín khóa|mười khóa/i, /Core English[^`"\n]{0,60}(and|or|,|·) Academic IELTS[^`"\n]{0,60}(and|or|·) Grade 10/];
const ALLOWED = ["src/lib/course/series.ts", "src/lib/tv/intro.json"];
const walk = (d: string): string[] => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
for (const f of [...walk("src/app"), ...walk("src/components"), ...walk("src/lib/content"), ...walk("src/lib/course").filter((x) => !x.includes("/units/"))]) {
  if (!/\.(ts|tsx)$/.test(f) || ALLOWED.includes(f)) continue;
  fs.readFileSync(f, "utf8").split("\n").forEach((line, i) => {
    if (/^\s*(\/\/|\/?\*)/.test(line)) return;
    if (HAND.some((r) => r.test(line))) bad.push(`${f}:${i + 1} lists the courses by hand; use src/lib/course/series.ts`);
  });
}
if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
console.log(`OK: ${SERIES.length} series, ${COURSES.length} courses, in every introduction.`);
