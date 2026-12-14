/** Writes every listening script to JSON for the audio renderer: npx jiti scripts/audio/export-listening.ts out.json */
import { writeFileSync } from "node:fs";
import { LISTENING_TESTS } from "../../src/lib/ielts-tests/index";

const out = LISTENING_TESTS.map((t) => ({
  id: t.id,
  parts: t.parts.map((p) => ({ speakers: p.speakers, script: p.script })),
}));
writeFileSync(process.argv[2] ?? "listening.json", JSON.stringify(out, null, 1));
console.log(`Exported ${out.length} tests.`);
