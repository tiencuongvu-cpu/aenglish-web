"""Record video lessons: parsed lines -> one mp3 per lesson + line times.
Usage: python voice.py lines.json out_dir times_dir   (env: TTS = Supertonic 3 folder, ASR = folder with the two checkers, CACHE)
Each line is recorded, listened to by a speech recogniser and recorded again when words are missing."""
import sys, os, json, hashlib, re, subprocess, difflib, unicodedata
import numpy as np, soundfile as sf, sherpa_onnx as s
TTS, ASR, CACHE = os.environ['TTS'].rstrip('/') + '/', os.environ['ASR'].rstrip('/') + '/', os.environ.get('CACHE', '/tmp/andsat-voice')
VOICE, THREADS = int(os.environ.get('VOICE', '2')), int(os.environ.get('THREADS', '1')); os.makedirs(CACHE, exist_ok=True)
tts = s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=s.OfflineTtsSupertonicModelConfig(duration_predictor=TTS + 'duration_predictor.int8.onnx', text_encoder=TTS + 'text_encoder.int8.onnx', vector_estimator=TTS + 'vector_estimator.int8.onnx', vocoder=TTS + 'vocoder.int8.onnx', tts_json=TTS + 'tts.json', unicode_indexer=TTS + 'unicode_indexer.bin', voice_style=TTS + 'voice.bin'), num_threads=THREADS)))
z, w = ASR + 'sherpa-onnx-zipformer-vi-int8-2025-04-20/', ASR + 'sherpa-onnx-whisper-turbo/turbo-'
R = {}
def ears(kind):
    if kind not in R:
        R[kind] = s.OfflineRecognizer.from_transducer(z + 'encoder-epoch-12-avg-8.int8.onnx', z + 'decoder-epoch-12-avg-8.onnx', z + 'joiner-epoch-12-avg-8.int8.onnx', z + 'tokens.txt', num_threads=THREADS) if kind == 'v' else s.OfflineRecognizer.from_whisper(w + 'encoder.int8.onnx', w + 'decoder.int8.onnx', w + 'tokens.txt', language=kind[0:2], num_threads=THREADS)
    return R[kind]
def hear(kind, x, r):
    n = int(len(x) * 16000 / r); y = np.interp(np.arange(n) * r / 16000, np.arange(len(x)), x).astype('float32'); q = ears(kind); st = q.create_stream(); st.accept_waveform(16000, y); q.decode_stream(st); return st.result.text
norm = lambda t: re.sub(r'[^\w ]', ' ', unicodedata.normalize('NFC', t).lower()).split()
def score(a, b):
    a, b = ' '.join(norm(a)), ' '.join(norm(b)); return difflib.SequenceMatcher(None, a, b, autojunk=False).ratio()
def trim(x, r):
    e = np.abs(x); i = np.where(e > 0.008)[0]; return x if not len(i) else x[max(0, i[0] - int(.04 * r)):min(len(x), i[-1] + int(.09 * r))]
def line(kind, text):
    key = hashlib.sha1(f'{VOICE}|{kind}|{text}|2'.encode()).hexdigest()[:20]; f = f'{CACHE}/{key}.wav'; j = f'{CACHE}/{key}.json'
    if os.path.exists(j): x, r = sf.read(f, dtype='float32'); return x, r, json.load(open(j))
    best = None
    for steps, speed in ((10, 1.0), (14, .97), (12, 1.03), (18, .94)):
        g = s.GenerationConfig(); g.sid = VOICE; g.num_steps = steps; g.speed = speed * (1.0 if kind == 'v' else .95); g.extra = {'lang': 'vi' if kind == 'v' else 'en'}
        o = tts.generate(text, g); x = trim(np.array(o.samples, dtype='float32'), o.sample_rate); h = hear('v' if kind == 'v' else 'en', x, o.sample_rate); c = score(text, h)
        if best is None or c > best[0]: best = (c, x, o.sample_rate, h)
        if c >= .9: break
    if best[0] < .86 and kind == 'v':  # English terms inside a Vietnamese line: ask the second listener
        h = hear('vi', best[1], best[2]); c = score(text, h)
        if c > best[0]: best = (c, best[1], best[2], h)
    sf.write(f, best[1], best[2]); info = {'score': round(best[0], 3), 'text': text, 'heard': best[3]}; json.dump(info, open(j, 'w'), ensure_ascii=False); return best[1], best[2], info
data = json.load(open(sys.argv[1])); out, tdir = sys.argv[2], sys.argv[3]
for L in data:
    parts, t, times, low = [], 0.4, [], []; rate = 44100; parts.append(np.zeros(int(.4 * rate), 'float32'))
    for ln in L['lines']:
        x, r, info = line(ln['k'], ln['s']); assert r == rate
        a = t; t += len(x) / rate; times.append([round(a, 2), round(t, 2)]); parts.append(x); gap = ln['gap']; parts.append(np.zeros(int(gap * rate), 'float32')); t += int(gap * rate) / rate
        if info['score'] < .86: low.append(info)
    y = np.concatenate(parts); tmp = f"{CACHE}/{L['id']}-{os.getpid()}.wav"; sf.write(tmp, y, rate)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp, '-af', 'loudnorm=I=-17:TP=-1.5:LRA=9', '-ac', '1', '-ar', '24000', '-b:a', '48k', f"{out}/{L['id']}.mp3"], check=True); os.remove(tmp)
    json.dump({'times': times, 'dur': round(len(y) / rate, 2), 'low': low}, open(f"{tdir}/{L['id']}.json", 'w'), ensure_ascii=False); print(L['id'], round(t), 's', len(low), 'to check', flush=True)
