"""Render the site's read-aloud texts to MP3 with Kokoro (free, open voice model).
Usage: python3 render_voice.py lines.json public/voice [kind[:accent] ...]
lines.json comes from scripts/audio/export-voice-lines.ts (src/lib/voice/lines.ts). Files already made are
skipped, so it can be run again after content grows. Optional filters record only some kinds first
(e.g. story-sentence:en-GB). Writes public/voice/index.json, the list of keys the browser can play.
This is the site's one voice: use it for every new recording so the whole site sounds the same.
"""
import json, os, subprocess, sys, tempfile
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

MODELS = os.environ.get("KOKORO_MODELS", "/home/claude/tts/models")
# UK English: Emma (the best-rated British voice); US English: Heart. Speeds give about 160-170 words a minute.
VOICE = {"en-GB": ("bf_emma", "en-gb", 0.85), "en-US": ("af_heart", "en-us", 0.9)}
SR = 24000

lines = json.load(open(sys.argv[1]))
out = sys.argv[2]
only = sys.argv[3:]
def wanted(l):
    return not only or any(f == l["kind"] or f == f"{l['kind']}:{l['accent']}" for f in only)
os.makedirs(out, exist_ok=True)
k = Kokoro(f"{MODELS}/kokoro-v1.0.onnx", f"{MODELS}/voices-v1.0.bin")
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pronounce import fix_voice  # native reading of IELTS, years, short forms, symbols
fix_voice(k)
done = 0
for i, l in enumerate(lines):
    mp3 = f"{out}/{l['key']}.mp3"
    if os.path.exists(mp3) or not wanted(l):
        continue
    voice, lang, speed = VOICE[l["accent"]]
    s, sr = k.create(l["text"], voice=voice, speed=speed, lang=lang)
    idx = np.where(np.abs(s) > 0.01)[0]
    if len(idx):
        s = s[max(idx[0] - 600, 0): idx[-1] + 2400]
    rms = float(np.sqrt(np.mean(s ** 2))) or 1.0
    s = s * min(0.07 / rms, 0.9 / max(float(np.max(np.abs(s))), 1e-6))
    s = np.concatenate([np.zeros(int(SR * 0.08), dtype=np.float32), s.astype(np.float32)])
    with tempfile.NamedTemporaryFile(suffix=".wav") as w:
        sf.write(w.name, s, SR)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", w.name, "-ac", "1", "-ar", "24000", "-b:a", "40k", mp3], check=True)
    done += 1
    if done % 50 == 0:
        print(f"{i + 1}/{len(lines)}", flush=True)
# Merge with the existing list, so a run over only some lines never drops the rest.
idx = f"{out}/index.json"
old = set(json.load(open(idx))) if os.path.exists(idx) else set()
have = {f[:-4] for f in os.listdir(out) if f.endswith(".mp3")}
keys = sorted((old | {l["key"] for l in lines}) & have)
json.dump(keys, open(idx, "w"), separators=(",", ":"))
print("done", len(keys), "files")
