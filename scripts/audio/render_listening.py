"""Render IELTS listening scripts to MP3 with Kokoro voices.
Usage: python3 render_listening.py listening.json OUT_DIR
Each part -> OUT_DIR/<test>/partN.mp3 and partN.json (start time of each script line, in seconds).
"""
import hashlib, json, os, subprocess, sys
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

MODELS = os.environ.get("KOKORO_MODELS", "/home/claude/tts/models")
CACHE = os.environ.get("KOKORO_CACHE", "/tmp/kokoro-cache")
NARRATOR = {"voice": "bm_george", "accent": "UK"}
# Each voice reads at its own pace; these bring every speaker to about 165-180 words a minute,
# the pace of IELTS recordings (measured on Listening Test 1).
SPEED = {"bm_george": 0.9, "bf_emma": 0.8, "am_michael": 0.9, "bm_fable": 0.78, "bf_isabella": 0.86, "am_puck": 0.8, "af_bella": 0.9, "af_heart": 0.9}
os.makedirs(CACHE, exist_ok=True)
k = Kokoro(f"{MODELS}/kokoro-v1.0.onnx", f"{MODELS}/voices-v1.0.bin")
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pronounce import fix_voice  # native reading of IELTS, years, short forms, symbols
fix_voice(k)
SR = 24000
READ_TIME, READ_PART4, CHECK_TIME = 30, 45, 30  # seconds, as in the real test

def line_audio(text, voice, accent, speed):
    h = hashlib.sha1(f"{voice}|{speed}|{text}|native-1".encode()).hexdigest()[:16]  # native-1: pronounce.py fix
    p = f"{CACHE}/{h}.npy"
    if os.path.exists(p):
        return np.load(p)
    s, sr = k.create(text, voice=voice, speed=speed, lang="en-gb" if accent == "UK" else "en-us")
    assert sr == SR
    # Trim leading/trailing near-silence so our own pauses control the rhythm.
    idx = np.where(np.abs(s) > 0.01)[0]
    if len(idx):
        s = s[max(idx[0] - 600, 0): idx[-1] + 1200]
    # Same loudness for every speaker, and never above 0.9 so nothing clips.
    rms = float(np.sqrt(np.mean(s ** 2))) or 1.0
    s = s * min(0.07 / rms, 0.9 / max(float(np.max(np.abs(s))), 1e-6))
    np.save(p, s.astype(np.float32))
    return s

def silence(sec):
    return np.zeros(int(SR * sec), dtype=np.float32)

data = json.load(open(sys.argv[1]))
out_dir = sys.argv[2]
for test in data:
    os.makedirs(f"{out_dir}/{test['id']}", exist_ok=True)
    for pi, part in enumerate(test["parts"], 1):
        voices = {s["name"]: s for s in part["speakers"]}
        chunks, starts, t = [silence(0.6)], [], 0.6
        prev = None
        for line in part["script"]:
            sp = NARRATOR if line["who"] == "Narrator" else voices[line["who"]]
            gap = 0.0
            if prev is not None:
                gap = 0.9 if (prev == "Narrator" or line["who"] == "Narrator") else (0.35 if prev != line["who"] else 0.6)
            chunks.append(silence(gap)); t += gap
            a = line_audio(line["text"], sp["voice"], sp["accent"], SPEED.get(sp["voice"], 0.88))
            starts.append(round(t, 2))
            chunks.append(a); t += len(a) / SR
            # Silences as in the real test: about 30 seconds to read the questions (45 seconds before
            # Part 4, which has ten questions in one go) and half a minute to check at the end of each part.
            if line["who"] == "Narrator":
                pause = 0
                if "time to look at questions" in line["text"]:
                    pause = READ_PART4 if (pi == 4 and not starts[:-1]) else READ_TIME
                elif "half a minute to check" in line["text"]:
                    pause = CHECK_TIME
                if pause:
                    chunks.append(silence(pause)); t += pause
            prev = line["who"]
        chunks.append(silence(1.0))
        audio = np.concatenate(chunks)
        wav = f"/tmp/{test['id']}-part{pi}.wav"
        sf.write(wav, audio, SR)
        mp3 = f"{out_dir}/{test['id']}/part{pi}.mp3"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-af", "loudnorm=I=-18:TP=-1.5:LRA=11", "-ac", "1", "-ar", "24000", "-b:a", "48k", mp3], check=True)
        json.dump({"duration": round(len(audio) / SR, 1), "starts": starts}, open(f"{out_dir}/{test['id']}/part{pi}.json", "w"))
        peak = float(np.max(np.abs(audio)))
        print(f"{test['id']} part {pi}: {len(audio)/SR/60:.1f} min, peak {peak:.2f}, {os.path.getsize(mp3)//1024} KB", flush=True)
