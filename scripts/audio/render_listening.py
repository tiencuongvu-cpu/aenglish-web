"""Render IELTS listening scripts to MP3 with Kokoro voices.
Usage: python3 render_listening.py listening.json OUT_DIR
Each part -> OUT_DIR/<test>/partN.mp3 and partN.json (start time of each script line, in seconds).
"""
import hashlib, json, os, re, subprocess, sys
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

MODELS = os.environ.get("KOKORO_MODELS", "/home/claude/tts/models")
CACHE = os.environ.get("KOKORO_CACHE", "/tmp/kokoro-cache")
NARRATOR = {"voice": "bm_george", "accent": "UK"}
# Pace as in the real test, the same table the courses use (scripts/audio/render_course.py, researched 17 Dec 2026):
# timed official samples run at about 150 words a minute overall in a conversation and 135-140 in a talk or lecture.
# Speaking pace: conversations (Parts 1 and 3) 158, one speaker (Parts 2 and 4) and the narrator 150.
# Every voice is measured once and given the speed that brings it to that pace, so all speakers sound alike in tempo.
CONVERSATION_WPM, MONOLOGUE_WPM = 158, 150
os.makedirs(CACHE, exist_ok=True)
k = Kokoro(f"{MODELS}/kokoro-v1.0.onnx", f"{MODELS}/voices-v1.0.bin")
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pronounce import fix_voice  # native reading of IELTS, years, short forms, symbols
fix_voice(k)
SR = 24000

# Words a minute of each voice at speed 1.0, measured on 40 real script lines with the same trimming as line_audio
# (17 Dec 2026). The short fixed paragraph below overstated every voice by 10-20%, so Parts 3 and 4 came out
# at 125-145 words a minute instead of the real-test pace.
VOICE_WPM = {"af_bella": 189, "af_heart": 196, "am_michael": 178, "am_puck": 208, "bf_emma": 209, "bf_isabella": 207, "bm_fable": 205, "bm_george": 179}

_base = {}
def base_wpm(voice, accent):
    """Words a minute of a voice at speed 1.0: the measured table, or a fixed paragraph corrected by the same 14%."""
    if voice in VOICE_WPM:
        return VOICE_WPM[voice]
    if voice not in _base:
        txt = ("Last summer I spent two weeks working at a small hotel near the sea. The days were long, but the "
               "people I met there taught me more than any class. I would like to go back one day and stay a little longer.")
        s, _ = k.create(txt, voice=voice, speed=1.0, lang="en-gb" if accent == "UK" else "en-us")
        idx = np.where(np.abs(s) > 0.01)[0]
        _base[voice] = 0.86 * len(txt.split()) / (((idx[-1] - idx[0]) / SR) / 60)
    return _base[voice]

def speed_for(voice, accent, target):
    return round(max(0.7, min(1.2, target / base_wpm(voice, accent))), 3)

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
        target = CONVERSATION_WPM if len(voices) > 1 else MONOLOGUE_WPM
        def build(adj):
            """One pass over the script. adj = speed factor per speaker, from the pace check below."""
            words = speech = 0.0
            per = {}
            chunks, starts, t = [silence(0.6)], [], 0.6
            prev = None
            for line in part["script"]:
                sp = NARRATOR if line["who"] == "Narrator" else voices[line["who"]]
                gap = 0.0
                if prev is not None:
                    gap = 0.9 if (prev == "Narrator" or line["who"] == "Narrator") else (0.35 if prev != line["who"] else 0.6)
                chunks.append(silence(gap)); t += gap
                pace = MONOLOGUE_WPM if line["who"] == "Narrator" else target
                speed = speed_for(sp["voice"], sp["accent"], pace)
                if line["who"] in adj:
                    speed = round(max(0.7, min(1.3, speed * adj[line["who"]])), 3)
                a = line_audio(line["text"], sp["voice"], sp["accent"], speed)
                if line["who"] != "Narrator":
                    n, d = len(line["text"].split()), len(a) / SR
                    words += n; speech += d
                    w0, d0 = per.get(line["who"], (0, 0.0)); per[line["who"]] = (w0 + n, d0 + d)
                starts.append(round(t, 2))
                chunks.append(a); t += len(a) / SR
                # Reading and checking time as in the real test: 30 seconds to read the questions
                # (45 seconds before a block of eight or more questions, such as Part 4), and half a minute to check at the end of Parts 1-3.
                if line["who"] == "Narrator" and "time to look at questions" in line["text"]:
                    rng = re.search(r"questions (\d+) to (\d+)", line["text"])
                    pause = 45 if rng and int(rng.group(2)) - int(rng.group(1)) >= 7 else 30
                    chunks.append(silence(pause)); t += pause
                if line["who"] == "Narrator" and "half a minute to check" in line["text"]:
                    chunks.append(silence(30)); t += 30
                prev = line["who"]
            return chunks, starts, words, speech, per

        # Kokoro is not linear in speed: a voice can come out slow or fast, and a small change of speed
        # changes the pace about twice as much. So measure each speaker's real pace and, while it is more
        # than 6% off the target, nudge that speaker by the square root of the error (at most 3 passes).
        # Keep the pass whose worst speaker is closest to the target, since a nudge can overshoot.
        def worst(per):
            return max((abs(w / (d / 60) - target) / target for w, d in per.values() if d), default=0.0)
        adj = {}
        res = build(adj)
        best = (worst(res[4]), res)
        for _ in range(5):
            off = {}
            for who, (w, d) in res[4].items():
                real = w / (d / 60) if d else target
                if abs(real - target) / target > 0.06:
                    off[who] = (target / real) ** 0.5
            if not off:
                break
            for who, f in off.items():
                adj[who] = adj.get(who, 1.0) * f
            res = build(adj)
            if worst(res[4]) < best[0]:
                best = (worst(res[4]), res)
        chunks, starts, words, speech, per = best[1]
        chunks.append(silence(1.0))
        audio = np.concatenate(chunks)
        wav = f"/tmp/{test['id']}-part{pi}.wav"
        sf.write(wav, audio, SR)
        mp3 = f"{out_dir}/{test['id']}/part{pi}.mp3"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-af", "loudnorm=I=-18:TP=-1.5:LRA=11", "-ac", "1", "-ar", "24000", "-b:a", "48k", mp3], check=True)
        json.dump({"duration": round(len(audio) / SR, 1), "starts": starts}, open(f"{out_dir}/{test['id']}/part{pi}.json", "w"))
        peak = float(np.max(np.abs(audio)))
        print(f"{test['id']} part {pi}: {len(audio)/SR/60:.1f} min, {words / (speech / 60):.0f} wpm (target {target}), peak {peak:.2f}, {os.path.getsize(mp3)//1024} KB", flush=True)
