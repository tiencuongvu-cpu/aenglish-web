/**
 * Natural voice files: every pre-recorded text lives at /voice/<key>.mp3, where the key is a hash of the
 * text (spaces tidied, markdown marks removed) and the accent. scripts/audio/render_voice.py computes the
 * same key in Python, so keep the two in step.
 */
/**
 * The site's ONE voice (Vu's rule, 17 Dec 2026): the voice and speed of the Aenglish TV 60-second intro.
 * Kokoro "bf_emma" (British English) recorded at speed 0.85 with scripts/audio/pronounce.py, played back
 * at normal speed (1.0). Every new recording uses it (render_voice.py, build-intro.py); every player
 * defaults to it (Speak.tsx). Only a button the learner picks as "Slow" plays it slower.
 */
export const SITE_VOICE = { accent: "en-GB", kokoroVoice: "bf_emma", kokoroSpeed: 0.85, playback: 1 } as const;

/**
 * Vietnamese text is never read with the English voice (Vu, 17 Dec 2026): there is no natural Vietnamese
 * voice on the site yet, so a line with Vietnamese letters is skipped (not recorded, not played).
 */
export const isVietnamese = (text: string) => /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(text);

export function voiceText(text: string) {
  return text.replace(/[*_#>`]/g, "").replace(/\s+/g, " ").trim();
}

/** cyrb53, a small fast string hash (public domain). */
function cyrb53(str: string, seed = 0) {
  let h1 = 0xdeadbeef ^ seed,
    h2 = 0x41c6ce57 ^ seed;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}

export function voiceKey(text: string, accent: "en-GB" | "en-US" = "en-GB") {
  return cyrb53(`${accent}|${voiceText(text)}`).toString(36);
}
