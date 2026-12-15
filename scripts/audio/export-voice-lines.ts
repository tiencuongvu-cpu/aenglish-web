/**
 * Writes every fixed text the site reads aloud (src/lib/voice/lines.ts) to JSON for render_voice.py.
 * Run with `npm run voice` (export + record), or alone: npx jiti scripts/audio/export-voice-lines.ts lines.json
 */
import { writeFileSync } from "node:fs";
import { voiceLines } from "../../src/lib/voice/lines";

const list = voiceLines();
writeFileSync(process.argv[2] ?? "lines.json", JSON.stringify(list));
const by: Record<string, number> = {};
const chars: Record<string, number> = {};
for (const l of list) {
  by[l.kind] = (by[l.kind] ?? 0) + 1;
  chars[l.kind] = (chars[l.kind] ?? 0) + l.text.length;
}
console.log(list.length, "lines", by, "chars", chars);
