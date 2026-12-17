"""Frame IELTS listening recordings the way the real test plays them.
Usage: python3 frame_ielts.py frames.json AUDIO_DIR [qa.json ...]
frames.json: [{"code": "i5-01", "part": 1-4, "intro": "You will hear ...", "first": 1, "last": 10,
               "speakers": {name: description}}]; the recording is AUDIO_DIR/<code>.mp3.
The announcer is Emma (the Aenglish TV intro voice) unless Emma already plays a speaker in that recording
(the qa.json files from render_course.py say which voices it used).
Each file becomes: the announcer's introduction, time to read the questions (30 seconds, 45 for Part 4),
the recording, "That is the end of Part N. You now have 30 seconds to check your answers.", 30 seconds.
The recording itself is not touched. Run it once per recording: it refuses a file that is already framed.
Export the list first: npx jiti scripts/audio/export-ielts-frames.ts frames.json
"""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from render_course import SR, cast, line_audio, silence, speakable

READ = {1: 30, 2: 30, 3: 30, 4: 45}  # seconds to look at the questions before the recording
CHECK = 30  # seconds to check answers at the end of each part
ANNOUNCER_SPEED = 0.85  # the Aenglish TV intro voice and pace

def announcer(f, qa):
    used = set(qa[f["code"]]["voices"].values()) if f["code"] in qa else {v["voice"] for v in cast(f["speakers"]).values()}
    return "bf_emma" if "bf_emma" not in used else "bf_isabella"

def say(text, voice):
    return line_audio(speakable(text), voice, "en-gb", ANNOUNCER_SPEED)

def main():
    frames = json.load(open(sys.argv[1]))
    qa = {}
    for p in sys.argv[3:]:
        qa.update(json.load(open(p)))
    for f in frames:
        mp3 = os.path.join(sys.argv[2], f["code"] + ".mp3")
        tag = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format_tags=comment", "-of", "default=nw=1:nk=1", mp3],
                             capture_output=True, text=True).stdout.strip()
        if tag == "ielts-framed":
            print("already framed:", mp3)
            continue
        v = announcer(f, qa)
        n = f["part"]
        intro = f"Part {n}. {f['intro']} First, you have some time to look at questions {f['first']} to {f['last']}."
        outro = f"That is the end of Part {n}. You now have 30 seconds to check your answers."
        wav_in = "/tmp/frame-in.wav"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", mp3, "-ac", "1", "-ar", str(SR), wav_in], check=True)
        body, sr = sf.read(wav_in, dtype="float32")
        assert sr == SR
        a_in, a_out = say(intro, v), say(outro, v)
        # Match the announcer's loudness to the speakers' in this recording.
        def level(x):
            x = x[np.abs(x) > 0.01]
            return float(np.sqrt(np.mean(x ** 2))) if len(x) else 1.0
        g = level(body) / level(np.concatenate([a_in, a_out]))
        a_in, a_out = a_in * g, a_out * g
        audio = np.concatenate([silence(0.7), a_in, silence(READ[n]), body, silence(0.8), a_out, silence(CHECK)])
        wav = "/tmp/frame-out.wav"
        sf.write(wav, audio, SR)
        tmp = mp3 + ".tmp.mp3"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-af", "alimiter=limit=0.7:level=false:attack=1:release=50",
                        "-ac", "1", "-ar", "24000", "-b:a", "48k", "-metadata", "comment=ielts-framed", tmp], check=True)
        os.replace(tmp, mp3)
        print(os.path.basename(mp3), f"part {n}", f"{len(audio) / SR / 60:.2f} min", v, flush=True)

if __name__ == "__main__":
    main()
