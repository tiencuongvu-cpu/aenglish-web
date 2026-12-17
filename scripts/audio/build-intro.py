"""Render the 60-second home-page intro (src/lib/tv/intro.json) with the site's one natural voice (Kokoro, same voice and
speed as render_voice.py). Writes public/tv/intro-offer.mp3 and public/tv/intro.mp3 and src/lib/tv/intro-timing.json
(when each scene starts, in seconds). Usage: python3 scripts/audio/build-intro.py"""
import json, os, subprocess, sys, tempfile
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

sys.path.insert(0, os.path.dirname(__file__))
MODELS = os.environ.get("KOKORO_MODELS", "/home/claude/tts/models")
VOICE = {"en-GB": ("bf_emma", "en-gb", 0.85), "en-US": ("af_heart", "en-us", 0.9)}  # same as render_voice.py
SR = 24000
GAP = 0.6  # pause between scenes, seconds

d = json.load(open("src/lib/tv/intro.json"))
voice, lang, speed = VOICE[d["voice"]]
k = Kokoro(f"{MODELS}/kokoro-v1.0.onnx", f"{MODELS}/voices-v1.0.bin")
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pronounce import fix_voice  # native reading of IELTS, years, short forms, symbols
fix_voice(k)

def clip(text):
    s, _ = k.create(text, voice=voice, speed=speed, lang=lang)
    idx = np.where(np.abs(s) > 0.01)[0]
    if len(idx):
        s = s[max(idx[0] - 600, 0): idx[-1] + 2400]
    rms = float(np.sqrt(np.mean(s ** 2))) or 1.0
    return (s * min(0.07 / rms, 0.9 / max(float(np.max(np.abs(s))), 1e-6))).astype(np.float32)

cache = {}
def scene_audio(sc):
    if sc["id"] not in cache:
        cache[sc["id"]] = clip(sc["say"])
    return cache[sc["id"]]

timing = {}
for name, end in (("offer", "offer"), ("plain", "plain")):
    scenes = d["scenes"] + [d["endings"][end]]
    parts, starts, t = [np.zeros(int(SR * 0.4), dtype=np.float32)], [], 0.4
    for sc in scenes:
        a = scene_audio(sc)
        starts.append(round(t, 2))
        parts += [a, np.zeros(int(SR * GAP), dtype=np.float32)]
        t += len(a) / SR + GAP
    s = np.concatenate(parts)
    mp3 = f"public/tv/{'intro-offer' if name == 'offer' else 'intro'}.mp3"
    with tempfile.NamedTemporaryFile(suffix=".wav") as w:
        sf.write(w.name, s, SR)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", w.name, "-ac", "1", "-ar", "24000", "-b:a", "48k", mp3], check=True)
    timing[name] = {"starts": starts, "duration": round(len(s) / SR, 2), "src": "/" + mp3.split("public/", 1)[1]}
    print(name, timing[name])
json.dump(timing, open("src/lib/tv/intro-timing.json", "w"), indent=2)
