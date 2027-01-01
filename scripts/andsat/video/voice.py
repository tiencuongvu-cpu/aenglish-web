"""Record video lessons: parsed lines -> one mp3 per lesson + line times.
Usage: python voice.py lines.json out_dir times_dir   (env: TTS = Supertonic 3 folder, ASR = folder with the two checkers, CACHE)
Each line is recorded, listened to by a speech recogniser and recorded again when words are missing."""
import sys, os, json, itertools, hashlib, re, subprocess, difflib, unicodedata
import numpy as np, soundfile as sf, sherpa_onnx as s
TTS, ASR, CACHE = os.environ['TTS'].rstrip('/') + '/', os.environ['ASR'].rstrip('/') + '/', os.environ.get('CACHE', '/tmp/andsat-voice')
VOICE, THREADS = int(os.environ.get('VOICE', '0')), int(os.environ.get('THREADS', '1')); os.makedirs(CACHE, exist_ok=True)
tts = s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=s.OfflineTtsSupertonicModelConfig(duration_predictor=TTS + 'duration_predictor.int8.onnx', text_encoder=TTS + 'text_encoder.int8.onnx', vector_estimator=TTS + 'vector_estimator.int8.onnx', vocoder=TTS + 'vocoder.int8.onnx', tts_json=TTS + 'tts.json', unicode_indexer=TTS + 'unicode_indexer.bin', voice_style=TTS + 'voice.bin'), num_threads=THREADS)))
z, w = ASR + 'sherpa-onnx-zipformer-vi-int8-2025-04-20/', ASR + 'sherpa-onnx-whisper-turbo/turbo-'
R = {}
def ears(kind):
    if kind not in R:
        R[kind] = s.OfflineRecognizer.from_transducer(z + 'encoder-epoch-12-avg-8.int8.onnx', z + 'decoder-epoch-12-avg-8.onnx', z + 'joiner-epoch-12-avg-8.int8.onnx', z + 'tokens.txt', num_threads=THREADS) if kind == 'v' else s.OfflineRecognizer.from_whisper(w + 'encoder.int8.onnx', w + 'decoder.int8.onnx', w + 'tokens.txt', language=kind[0:2], num_threads=THREADS)
    return R[kind]
def hear(kind, x, r):
    n = int(len(x) * 16000 / r); y = np.interp(np.arange(n) * r / 16000, np.arange(len(x)), x).astype('float32'); q = ears(kind); st = q.create_stream(); st.accept_waveform(16000, y); q.decode_stream(st); return st.result.text
DG = 'không một hai ba bốn năm sáu bảy tám chín'.split()
def vnum(n):
    if n < 10: return DG[n]
    if n < 100: return ('mười' if n < 20 else DG[n // 10] + ' mươi') + ('' if n % 10 == 0 else ' ' + DG[n % 10])
    if n < 1000: return DG[n // 100] + ' trăm' + ('' if n % 100 == 0 else (' lẻ ' if n % 100 < 10 else ' ') + vnum(n % 100))
    return str(n)
EDG = 'zero one two three four five six seven eight nine ten eleven twelve'.split()
SPELL = {'ích': 'x', 'ca': 'k', 'bê': 'b', 'xê': 'c', 'đê': 'd', 'pê': 'p', 'mốt': 'một', 'tư': 'bốn', 'lăm': 'năm', 'linh': 'lẻ', 'vuông': 'vuông'}
def norm(t, en=False):  # digits and letter names are compared as words, however the listener writes them
    t = unicodedata.normalize('NFC', t).lower(); t = re.sub(r'(?<!\w)-(?=[\dx])', ' âm ', t).replace('%', ' phần trăm ').replace('+', ' cộng ').replace('=', ' bằng ').replace('²', ' bình phương ')
    t = re.sub(r'(\d)([a-z])', r'\1 \2', t); t = re.sub(r'\d+', lambda m: ' ' + ((EDG[int(m[0])] if int(m[0]) < 13 else m[0]) if en else vnum(int(m[0]))) + ' ', t)
    return [SPELL.get(w, w) for w in re.sub(r'[^\w ]', ' ', t).split()]
ELET = dict(zip('ay bee see dee ee eff gee aitch eye jay kay ell em en oh pee cue are ess tee you vee ex why zee'.split(), 'abcdefghijklmnopqrstuvxyz'))
def score(a, b, en=False):
    a = re.sub(r'\bess ay tee\b', 'sat', a); a = ' '.join(ELET.get(w, w) if en and w not in ('are', 'you', 'why', 'see', 'en', 'em') else w for w in a.split(' '))
    a, b = ' '.join(norm(a, en)), ' '.join(norm(b, en)); return difflib.SequenceMatcher(None, a, b, autojunk=False).ratio()
def trim(x, r):
    e = np.abs(x); i = np.where(e > 0.008)[0]; return x if not len(i) else x[max(0, i[0] - int(.04 * r)):min(len(x), i[-1] + int(.09 * r))]
def syl(lang, t):
    if lang == 'vi': return max(1, len(norm(t)))
    return sum(max(1, len(re.findall(r'[aeiouy]+', re.sub(r'(?<=[^aeiou])e$', '', w)))) for w in norm(t)) or 1
def squeeze(x, r, keep=.17):  # long silences inside a run become short ones
    h = int(.01 * r); n = len(x) // h; q = np.abs(x[:n * h]).reshape(n, h).max(1) < .012; out, i = [], 0
    while i < n:
        j = i
        while j < n and q[j] == q[i]: j += 1
        seg = x[i * h:j * h]; k = int(keep * r)
        if q[i] and len(seg) > k: seg = np.concatenate([seg[:k // 2], seg[-(k - k // 2):]])
        out.append(seg); i = j
    return np.concatenate(out + [x[n * h:]])
def tempo(x, r, f):
    if abs(f - 1) < .03: return x
    p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ar', str(r), '-ac', '1', '-i', '-', '-af', f'atempo={f:.3f}', '-f', 'f32le', '-'], input=x.astype('float32').tobytes(), capture_output=True, check=True); return np.frombuffer(p.stdout, dtype='float32')
PACE = {'vi': 4.6, 'en': 4.7}  # syllables a second while speaking: a teacher talking naturally
def raw(lang, text, steps, speed):
    g = s.GenerationConfig(); g.sid = VOICE; g.num_steps = steps; g.speed = speed; g.extra = {'lang': lang}; o = tts.generate(text, g); assert o.sample_rate == 44100; return np.array(o.samples, dtype='float32')
SR, H = 44100, 220  # H: 5 ms
def level(x):
    k = np.abs(x) > .01; return np.clip(x * min(4, .085 / np.sqrt((x[k] ** 2).mean())), -.98, .98) if k.any() else x
def paced(lang, text, x, lo=.95, hi=1.35):
    want = syl(lang, text) / PACE[lang] + .08 + .13 * len(re.findall(r'[,.:;?!](?= )', text)); return tempo(x, SR, min(hi, max(lo, len(x) / SR / want)))
def curve(x):
    n = len(x) // H; return np.sqrt((x[:n * H].reshape(n, H) ** 2).mean(1) + 1e-12)
def groups(x):  # stretches of sound between silences
    e = curve(x); k = np.convolve(e, np.ones(3) / 3, 'same') > .1 * np.percentile(e, 92); g, i = [], 0
    while i < len(k):
        j = i
        while j < len(k) and k[j] == k[i]: j += 1
        if k[i]:
            if g and i - g[-1][1] < 4: g[-1][1] = j
            else: g.append([i, j])
        i = j
    return [q for q in g if q[1] - q[0] >= 6], e
fade = lambda x, n=350: np.concatenate([x[:n] * np.linspace(0, 1, n), x[n:-n], x[-n:] * np.linspace(1, 0, n)]).astype('float32') if len(x) > 2 * n else x
EN = {}
def english(text, last):  # an English term: inside a phrase it is cut out of "Tap ... top", so it does not sound like a sentence of its own
    if (text, last) in EN: return EN[text, last]
    f = f'{CACHE}/en-' + hashlib.sha1(f'{VOICE}|{text}|{last}|{PACE}|2'.encode()).hexdigest()[:20] + '.wav'
    if os.path.exists(f): EN[text, last] = sf.read(f, dtype='float32')[0]; return EN[text, last]
    t, best = text.strip(' ,.:;?!'), None; tries = [(c, st, sp) for c in (() if last or text[0].lower() == 'h' else (1,)) for st, sp in ((12, 1.1), (16, 1.0))] + [(0, 12, 1.15), (0, 16, 1.0), (0, 20, 1.1)]
    for carrier, steps, speed in tries:
        x = raw('en', f'Tap {t} top.' if carrier else t + ('?' if text.rstrip().endswith('?') else '.' if last else ','), steps, speed)
        if carrier:
            g, _ = groups(x)
            if len(g) < 3: continue
            x = x[g[0][1] * H:g[-1][0] * H]
        x = trim(x, SR)
        if len(x) < .11 * syl('en', t) * SR: continue
        x = level(paced('en', t, squeeze(x, SR, .1), 1, 1.3)); c = score(t, hear('en', x, SR), True) - (0 if carrier or last else .04)
        if best is None or c > best[0]: best = (c, x)
        if c >= .93: break
    sf.write(f, best[1], SR); EN[text, last] = best[1]; return best[1]
MARK = 'tát'  # a syllable with a silence on both sides holds the place of each English term, so the Vietnamese sentence is spoken in one breath
def mixed(runs, steps, speed):
    if runs[0]['l'] == 'en':  # an English opening needs no place holder
        y = mixed(runs[1:], steps, speed) if len(runs) > 2 else level(paced('vi', runs[1]['s'], squeeze(trim(raw('vi', runs[1]['s'], steps, speed), SR), SR)))
        return None if y is None else np.concatenate([fade(english(runs[0]['s'], runs[0]['s'][-1] in ',.:;?!'), 200), np.zeros(int((.13 if runs[0]['s'][-1] in ',:;' else .02) * SR), 'float32'), y])
    text = ' '.join(q['s'] if q['l'] == 'vi' else MARK + (re.search(r'[,.:;?!]*$', q['s'])[0]) for q in runs); x = raw('vi', text, steps, speed); f = min(1.25, max(1, len(squeeze(trim(x, SR), SR)) / SR / (syl('vi', text) / PACE['vi'] + .1))); x = level(tempo(x, SR, f))
    n = int(len(x) * 16000 / SR); y = np.interp(np.arange(n) * SR / 16000, np.arange(len(x)), x).astype('float32'); q = ears('v'); st = q.create_stream(); st.accept_waveform(16000, y); q.decode_stream(st)
    W = norm(text); hw = []
    for tok, tm in zip(st.result.tokens, st.result.timestamps):
        if tok.startswith(' ') or not hw: hw.append([tok.strip().lower(), tm])
        else: hw[-1][0] += tok.lower()
    HW = [(norm(w) or [''])[0] for w, _ in hw]; HW = [MARK if re.fullmatch(r't[aáắấ][tc]', w) else w for w in HW]; at = {}
    for m in difflib.SequenceMatcher(None, W, HW, autojunk=False).get_matching_blocks():
        for i in range(m.size): at[m.a + i] = hw[m.b + i][1]
    g, e = groups(x); want = [w for w in W if w != MARK]; end = len(x) / SR; options = []
    for i, w in enumerate(W):  # sounds that could be this place holder: between the words before and after it, nearest first
        if w != MARK: continue
        lo = max([at[k] for k in at if k < i and W[k] != MARK], default=-.1); hi = min([at[k] for k in at if k > i and W[k] != MARK], default=end)
        guess = at.get(i, hi - .25 if hi < end else end - .2) + .03
        c = [j for j in range(len(g)) if lo - .02 <= g[j][0] * .005 <= hi + .1 and .05 <= (g[j][1] - g[j][0]) * .005 <= .36]; options.append(sorted(c, key=lambda j: abs(g[j][0] * .005 - guess))[:4])
    def cut(j):  # at the quietest moment on each side
        l0, r1 = g[j - 1][1] if j else 0, g[j + 1][0] if j + 1 < len(g) else len(e) - 1; L = max(l0, g[j][0] - 8)
        return L + int(np.argmin(e[L:g[j][0] + 1])), g[j][1] + int(np.argmin(e[g[j][1]:min(r1, g[j][1] + 14) + 1]))
    cuts = None; picks = [c for c in itertools.product(*options) if all(p < q for p, q in zip(c, c[1:]))]; picks.sort(key=lambda c: sum(o.index(j) for o, j in zip(options, c)))
    for pick in picks[:16]:  # right only when exactly the Vietnamese words are left
        cc, left, p = [cut(j) for j in pick], [], 0
        for L, R in cc + [(len(x) // H, 0)]: left += [x[p * H:L * H], np.zeros(int(.12 * SR), 'float32')]; p = R
        h = norm(hear('v', np.concatenate(left), SR))
        if any(re.fullmatch(r'(t|th)[aáàắấ][tcp]?', w) for w in h if w not in want) or len(h) < len(want) - 1 - len(want) // 10: continue
        if difflib.SequenceMatcher(None, ' '.join(want), ' '.join(h), autojunk=False).ratio() >= .87: cuts = cc; break
    if not cuts: return None
    out, p, en = [], 0, [q for q in runs if q['l'] == 'en']
    for (L, R), q in zip(cuts, en):
        seg = x[p * H:L * H]; k = np.where(np.abs(seg) > .012)[0]; seg = seg[:k[-1] + int(.025 * SR)] if len(k) else seg[:0]
        out += [fade(seg, 200), fade(english(q['s'], q is runs[-1] or bool(re.search(r'[,.:;?!]$', q['s']))), 200), np.zeros(int(.012 * SR), 'float32')]; p = R
    out.append(fade(x[p * H:], 200)); return squeeze(trim(np.concatenate(out), SR), SR, .16)
def sentence(kind, runs):
    said = ' '.join(q['s'] for q in runs); two = len({q['l'] for q in runs}) > 1; en = runs[0]['l'] == 'en' and not two; best = None
    heard = 0
    for steps, speed in ((12, 1.55), (16, 1.45), (12, 1.35), (20, 1.6), (14, 1.5), (18, 1.3), (12, 1.45), (16, 1.6)) if two else ((12, 1.55), (16, 1.45), (12, 1.35)):
        if two: x = mixed(runs, steps, speed)
        else: x = level(paced(runs[0]['l'], said, squeeze(trim(raw(runs[0]['l'], said, steps, speed * (.72 if en else 1)), SR), SR)))
        if x is None: continue
        heard += 1
        for who in (('en',) if en else ('vi', 'v') if two else ('v', 'vi')):
            h = hear(who, x, SR); c = score(said, h, en)
            if best is None or c > best[0]: best = (c, x, h)
            if c >= .95: break
        if best[0] >= .95 or heard > (2 if best[0] >= .88 else 4): break
    if two and (best is None or best[0] < .8):  # fall back: each run on its own, joined
        y = np.concatenate([a for q in runs for a in (english(q['s'], q is runs[-1]) if q['l'] == 'en' else level(paced('vi', q['s'], squeeze(trim(raw('vi', q['s'], 12, 1.3), SR), SR))), np.zeros(int(.02 * SR), 'float32'))]); h = hear('vi', y, SR); c = score(said, h)
        if best is None or c > best[0] + .05: best = (c, y, h + ' [joined]')
    return best
def split(runs):  # one line -> sentences, each a list of runs
    o = [[]]
    for q in runs:
        for i, p in enumerate(re.split(r'(?<=[.?!])\s+', q['s'])):
            if i: o.append([])
            o[-1].append({'l': q['l'], 's': p})
        if re.search(r'[.?!]$', q['s']): o.append([])
    return [x for x in o if x]
def line(kind, text, runs):
    key = hashlib.sha1(f'{VOICE}|{json.dumps(runs, ensure_ascii=False)}|{PACE}|9'.encode()).hexdigest()[:20]; f = f'{CACHE}/{key}.wav'; j = f'{CACHE}/{key}.json'
    if os.path.exists(j): x, r = sf.read(f, dtype='float32'); return x, r, json.load(open(j))
    out, heard, worst = [], [], 1
    for i, q in enumerate(split(runs)):
        c, x, h = sentence(kind, q); heard.append(h); worst = min(worst, c)
        if i: out.append(np.zeros(int(.24 * SR), 'float32'))
        out.append(x)
    x = np.concatenate(out); sf.write(f, x, SR); info = {'score': round(worst, 3), 'text': text, 'heard': ' '.join(heard)}; json.dump(info, open(j, 'w'), ensure_ascii=False); return x, SR, info
data = json.load(open(sys.argv[1])); out, tdir = sys.argv[2], sys.argv[3]
for L in data:
    parts, t, times, low = [], 0.4, [], []; rate = 44100; parts.append(np.zeros(int(.4 * rate), 'float32'))
    for ln in L['lines']:
        x, r, info = line(ln['k'], ln['s'], ln['r']); assert r == rate
        a = t; t += len(x) / rate; times.append([round(a, 2), round(t, 2)]); parts.append(x); gap = ln['gap']; parts.append(np.zeros(int(gap * rate), 'float32')); t += int(gap * rate) / rate
        if info['score'] < .86: low.append(info)
    y = np.concatenate(parts); tmp = f"{CACHE}/{L['id']}-{os.getpid()}.wav"; sf.write(tmp, y, rate)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp, '-af', 'loudnorm=I=-17:TP=-1.5:LRA=9', '-ac', '1', '-ar', '24000', '-b:a', '48k', f"{out}/{L['id']}.mp3"], check=True); os.remove(tmp)
    json.dump({'times': times, 'dur': round(len(y) / rate, 2), 'low': low}, open(f"{tdir}/{L['id']}.json", 'w'), ensure_ascii=False); print(L['id'], round(t), 's', len(low), 'to check', flush=True)
