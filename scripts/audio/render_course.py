"""Render the Core English unit listenings to MP3 with Kokoro voices.
Usage: python3 render_course.py course-listening.json OUT_DIR [code ...]
Writes OUT_DIR/<code>.mp3 and prints a quality line per unit; writes OUT_DIR/qa.json.
Export the scripts first: npx jiti scripts/audio/export-course-listening.ts course-listening.json
"""
import hashlib, json, os, re, subprocess, sys
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from kokoro_onnx.tokenizer import Tokenizer
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pronounce import fix_text, fix_tokenizer, fix_voice  # the site-wide native pronunciation (IELTS, years, ranges, symbols…)

MODELS = os.environ.get("KOKORO_MODELS", "/home/claude/tts/models")
CACHE = os.environ.get("KOKORO_CACHE", "/tmp/kokoro-course-cache")
os.makedirs(CACHE, exist_ok=True)
k = fix_voice(Kokoro(f"{MODELS}/kokoro-v1.0.onnx", f"{MODELS}/voices-v1.0.bin"))
tk = fix_tokenizer(Tokenizer())
SR = 24000

# Kokoro cannot read Vietnamese letters, so names are respelled for the voice only (the page keeps the real spelling).
SAY = {
    "Nguyễn": "Nuh-win", "Hà Nội": "Hah Noy", "Đà Nẵng": "Dah Nang", "Hồ Chí Minh": "Ho Chee Minh",
    "Biên": "Bee-en", "Bình": "Bin", "Bảo": "Bao", "Bắc": "Back", "Bằng": "Bung", "Châu": "Chow", "Chí": "Chee",
    "Cầu": "Cow", "Lâm": "Lum", "Vân": "Vun", "Yến": "Yen", "Dũng": "Zoong", "Giấy": "Zay", "Hiếu": "Hew",
    "Hoàn": "Hoo-an", "Huế": "Hway", "Hà": "Hah", "Hòa": "Hoo-ah", "Hùng": "Hoong", "Hưng": "Hung",
    "Hương": "Hoo-ung", "Hải": "Hi", "Hằng": "Hung", "Hồ": "Ho", "Khánh": "Kahn", "Khôi": "Koy",
    "Kiếm": "Kee-em", "Liên": "Lee-en", "Lê": "Leh", "Lạt": "Lat", "Nghệ": "Nay", "Ngân": "Nun", "Ngô": "Noh",
    "Ngọc": "Nop", "Nhơn": "Nyun", "Nẵng": "Nang", "Nội": "Noy", "Phòng": "Fong", "Phú": "Foo",
    "Phương": "Foo-ung", "Phạm": "Fam", "Quyên": "Kwee-en", "Quân": "Kwun", "Quốc": "Kwok", "Quỳnh": "Kwin",
    "Sơn": "Sun", "Thái": "Tie", "Thùy": "Twee", "Thảo": "Tao", "Trần": "Chun", "Tuấn": "Twan", "Tây": "Tay",
    "Tùng": "Toong", "Văn": "Van", "bánh": "bun", "bầu": "bao", "Café": "Cafe", "café": "cafe", "cuốn": "koo-un",
    "mì": "mee", "phở": "fuh", "trù": "choo", "tuồng": "too-ong", "Đà": "Dah", "Đình": "Dinh", "Đạt": "Dat",
    "Định": "Dinh", "Đức": "Dook", "đàn": "dan", "đồng": "dong",
}
# Names and words in the Academic IELTS course recordings.
SAY.update({"Dương": "Zoo-ung", "Hạnh": "Hun", "Mộc": "Mop", "Phát": "Fat", "Sùng": "Soong", "Thủy": "Twee",
            "Tâm": "Tum", "Tết": "Tet", "dó": "zaw", "Hồng": "Hong"})
# "Hway" is read as a letter H; spell Huế the way it sounds.
SAY["Huế"] = "Hoo-ay"
# Names in the Academic Listening book's exam practice.
SAY.update({"Medellín": "Medeh-yeen", "Gómez": "Gomez"})
SAY_KEYS = sorted(SAY, key=len, reverse=True)

def speakable(text):
    text = fix_text(text)  # before the dashes below turn ranges like A1–C2 into commas
    for key in SAY_KEYS:
        text = text.replace(key, SAY[key])
    text = text.replace("…", "...").replace("—", ", ").replace("–", ", ")
    bad = [c for c in text if ord(c) > 127 and c not in "‘’“”"]
    assert not bad, f"unreadable characters {bad} in: {text}"
    return text

# Voices by accent and gender, best-sounding first (Kokoro's own quality grades).
POOL = {
    ("US", "F"): ["af_heart", "af_bella", "af_nicole", "af_sarah"],
    ("US", "M"): ["am_michael", "am_puck", "am_fenrir"],
    ("UK", "F"): ["bf_emma", "bf_isabella"],
    ("UK", "M"): ["bm_george", "bm_fable", "bm_lewis"],
}
UK_WORDS = ("british", "scottish", "welsh", "australian", "irish", "nigerian", "indian", "italian", "english teacher")
# Speaking pace for each level, in words a minute while speaking (pauses between lines not counted).
# Kokoro starts to drag its vowels below about 0.7, so the slowest levels stop a little above that and get longer pauses.
FLOOR = {"A1": 0.66, "A2": 0.7}
# Researched 17 Dec 2026 (Vu: "like the real test" for IELTS, "like the Cambridge courses" for A1 to C2).
# Cambridge: A1 "very slow, clearly articulated, long pauses"; A2 Key "slow but not unnaturally so"; B1 Preliminary
# and up "a natural pace". Timed official British Council IELTS samples: Part 1 conversation about 150 words a minute
# overall, Part 4 lecture about 135 to 140. Overall pace with our pauses is about 5% below the speaking pace here:
#   A1 ~105, A2 ~120, B1 ~140, B2 ~150, C1 ~155, C2 ~158 overall;
#   IELTS courses and the Academic Listening book: conversations ~150, talks and lectures (one speaker) ~140 overall.
# Voice stays bf_emma (the Aenglish TV intro voice) wherever one voice reads; dialogues keep one voice per speaker.
TARGET_WPM = {"A1": 120, "A2": 132, "B1": 150, "B2": 158, "C1": 162, "C2": 166,
              "I5": 158, "I7": 158, "I8": 158, "IB": 158,
              # Grade 10 Entrance (Vu, 24 Dec 2026): Grade 9 students moving from A2 to B1, between the A2 and B1 pace.
              "G9": 142}
IELTS = ("I5", "I7", "I8", "IB")
MONOLOGUE_WPM = 150  # IELTS talks and lectures: one speaker, a little slower, as in Parts 2 and 4 of the real test

def cast(speakers):
    used, out = set(), {}
    for name, desc in speakers.items():
        d = f" {desc.lower()} {name.lower()} "
        female = re.search(r"\b(female|woman|girl|mother|mum|mrs|ms)\b", d) is not None
        g = "F" if female else "M"
        acc = "UK" if any(w in d for w in UK_WORDS) else "US"
        pool = [v for v in POOL[(acc, g)] if v not in used] or [v for v in POOL[("US" if acc == "UK" else "UK", g)] if v not in used]
        v = pool[0]
        used.add(v)
        out[name] = {"voice": v, "lang": "en-gb" if v.startswith("b") else "en-us"}
    return out

_base = {}
def base_wpm(voice, lang):
    """Words a minute of a voice at speed 1.0, measured once on a fixed paragraph."""
    if voice not in _base:
        txt = ("Last summer I spent two weeks working at a small hotel near the sea. The days were long, but the "
               "people I met there taught me more than any class. I would like to go back one day and stay a little longer.")
        s, _ = k.create(txt, voice=voice, speed=1.0, lang=lang)
        _base[voice] = len(txt.split()) / (trimmed_len(s) / SR / 60)
    return _base[voice]

def trim(s):
    idx = np.where(np.abs(s) > 0.01)[0]
    return s[max(idx[0] - 600, 0): idx[-1] + 1200] if len(idx) else s

def trimmed_len(s):
    return len(trim(s))

def line_audio(text, voice, lang, speed):
    h = hashlib.sha1(f"pron1|{voice}|{speed:.3f}|{text}".encode()).hexdigest()[:16]
    p = f"{CACHE}/{h}.npy"
    if os.path.exists(p):
        return np.load(p)
    s, sr = k.create(text, voice=voice, speed=speed, lang=lang)
    assert sr == SR
    s = trim(s)
    rms = float(np.sqrt(np.mean(s ** 2))) or 1.0
    s = (s * min(0.07 / rms, 0.9 / max(float(np.max(np.abs(s))), 1e-6))).astype(np.float32)
    np.save(p, s)
    return s

def silence(sec):
    return np.zeros(int(SR * sec), dtype=np.float32)

def main():
    data = json.load(open(sys.argv[1]))
    out_dir = sys.argv[2]
    only = set(sys.argv[3:])
    os.makedirs(out_dir, exist_ok=True)
    qa_path = f"{out_dir}/qa.json"
    qa = json.load(open(qa_path)) if os.path.exists(qa_path) else {}
    for u in data:
        if only and u["code"] not in only:
            continue
        voices = cast(u["speakers"])
        target = TARGET_WPM[u["level"]]
        if u["level"] in IELTS and len(u["speakers"]) == 1:
            target = MONOLOGUE_WPM
        slow = 1.0 if u["level"] not in ("A1", "A2") else 1.25  # longer pauses for beginners
        factor = 1.0
        for attempt in range(3):
            chunks, t, prev, words, issues, speech = [silence(0.7)], 0.7, None, 0, [], 0.0
            marks = []  # start and end of each line, in seconds
            for line in u["script"]:
                sp = voices[line["who"]]
                say = speakable(line["text"])
                ph = tk.phonemize(say, sp["lang"])
                if "lˌɛtə" in ph or "lˌɛɾɚ" in ph:
                    issues.append(f"spelled out: {line['text'][:60]}")
                speed = max(FLOOR.get(u["level"], 0.72), min(1.2, factor * target / base_wpm(sp["voice"], sp["lang"])))
                gap = 0.0 if prev is None else (0.45 if prev != line["who"] else 0.7) * slow
                chunks.append(silence(gap)); t += gap
                a = line_audio(say, sp["voice"], sp["lang"], round(speed, 3))
                n = len(line["text"].split())
                dur = len(a) / SR
                # Kokoro rushes some short questions; read those again a little slower.
                if n >= 4 and n / (dur / 60) > target * 1.6:
                    a = line_audio(say, sp["voice"], sp["lang"], round(max(0.6, speed * target * 1.35 / (n / (dur / 60))), 3))
                    dur = len(a) / SR
                if n >= 4:
                    r = n / (dur / 60)
                    if r > target * 1.7 or r < target * 0.5:
                        issues.append(f"odd pace {r:.0f} wpm: {line['text'][:60]}")
                quiet = np.abs(a) < 0.004
                run = longest = 0
                for q in quiet[::240]:  # 10 ms steps
                    run = run + 1 if q else 0
                    longest = max(longest, run)
                if longest > 120:  # more than 1.2 s of silence inside one line
                    issues.append(f"long gap {longest/100:.1f}s: {line['text'][:60]}")
                if float(np.max(np.abs(a))) > 0.99:
                    issues.append(f"clipping: {line['text'][:60]}")
                marks.append([round(t, 3), round(t + dur, 3)])
                chunks.append(a); t += dur; words += n; speech += dur
                prev = line["who"]
            wpm = words / (speech / 60)
            if abs(wpm - target) / target <= 0.05 or (wpm > target and factor * target / base_wpm(sp["voice"], sp["lang"]) <= FLOOR.get(u["level"], 0.72)):
                break
            factor *= target / wpm
        chunks.append(silence(1.0))
        audio = np.concatenate(chunks)
        wav = f"/tmp/course-{u['code']}.wav"
        sf.write(wav, audio, SR)
        mp3 = f"{out_dir}/{u['code']}.mp3"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-af", "loudnorm=I=-18:TP=-1.5:LRA=11,alimiter=limit=0.7:level=false:attack=1:release=50",
                        "-ac", "1", "-ar", "24000", "-b:a", "48k", mp3], check=True)
        os.remove(wav)
        q = {"minutes": round(len(audio) / SR / 60, 2), "wpm": round(wpm), "target": target,
             "kb": os.path.getsize(mp3) // 1024, "voices": {n: v["voice"] for n, v in voices.items()}, "issues": issues,
             "lines": marks}
        qa[u["code"]] = q
        json.dump(qa, open(qa_path, "w"), indent=1, ensure_ascii=False)
        print(u["code"], q["minutes"], "min", q["wpm"], "wpm (target", target, ")", q["kb"], "KB", q["voices"], issues or "", flush=True)


if __name__ == "__main__":
    main()
