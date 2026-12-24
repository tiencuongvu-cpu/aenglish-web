/** Every full mock: its Listening, Reading, Writing and Speaking parts exist, and no part is used by two mocks. */
import { MOCK_TESTS } from "../src/lib/ielts-tests/mock";
import { getTest } from "../src/lib/ielts-tests";
import { mockSet } from "../src/lib/speaking";
import * as W from "../src/lib/writing";
const ids = new Set<string>(); const used: Record<string,string> = {};
let bad = 0;
const allW: any = (W as any);
const getW = allW.getPrompt ?? allW.getWritingPrompt ?? allW.getTask ?? allW.promptById;
for (const m of MOCK_TESTS) {
  if (ids.has(m.id)) { console.log("dup", m.id); bad++; } ids.add(m.id);
  for (const k of ["listening","reading","writing1","writing2","speaking"] as const) { const v=(m as any)[k]; if (used[v]) { console.log("reused", v, m.id, used[v]); bad++; } used[v]=m.id; }
  if (!getTest("listening", m.listening)) { console.log("no L", m.id); bad++; }
  if (!getTest("reading", m.reading)) { console.log("no R", m.id); bad++; }
  const s = mockSet(m.speaking); if (s.id !== m.speaking) { console.log("speaking fallback", m.id, s.id); bad++; }
  if (getW) { if (!getW(m.writing1)) { console.log("no W1", m.id); bad++; } if (!getW(m.writing2)) { console.log("no W2", m.id); bad++; } }
}
console.log(`Checked ${MOCK_TESTS.length} mock tests.${bad ? "" : " No problems found."}`); if (bad || !getW) process.exit(1);
