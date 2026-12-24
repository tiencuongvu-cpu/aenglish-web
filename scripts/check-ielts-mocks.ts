/** Every full mock: its Listening, Reading, Writing and Speaking parts exist, and no part is used by two mocks. */
import { MOCK_TESTS } from "../src/lib/ielts-tests/mock";
import { getTest } from "../src/lib/ielts-tests";
import { mockSet } from "../src/lib/speaking";
import { getPrompt } from "../src/lib/writing";

const PARTS = ["listening", "reading", "writing1", "writing2", "speaking"] as const;
const ids = new Set<string>();
const used: Record<string, string> = {};
const problems: string[] = [];
for (const m of MOCK_TESTS) {
  if (ids.has(m.id)) problems.push(`${m.id}: id used twice`);
  ids.add(m.id);
  for (const k of PARTS) {
    const v = m[k];
    if (used[v]) problems.push(`${m.id}: ${v} is also in ${used[v]}`);
    used[v] = m.id;
  }
  if (!getTest("listening", m.listening)) problems.push(`${m.id}: no ${m.listening}`);
  if (!getTest("reading", m.reading)) problems.push(`${m.id}: no ${m.reading}`);
  if (!getPrompt(m.writing1)) problems.push(`${m.id}: no Writing prompt ${m.writing1}`);
  if (!getPrompt(m.writing2)) problems.push(`${m.id}: no Writing prompt ${m.writing2}`);
  if (mockSet(m.speaking).id !== m.speaking) problems.push(`${m.id}: no Speaking set ${m.speaking}`);
}
problems.forEach((p) => console.log(p));
console.log(`Checked ${MOCK_TESTS.length} mock tests.${problems.length ? ` ${problems.length} problems.` : " No problems found."}`);
if (problems.length) process.exit(1);
