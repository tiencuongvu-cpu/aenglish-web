/* Splits a spoken line into Vietnamese and English runs, so each language gets its own pronunciation.
   A word is Vietnamese when it has a Vietnamese mark or is a Vietnamese syllable; the rest is English.
   `word` in the script forces English; [[shown|spoken]] gives other words to say. */
'use strict';
const VI = /^(?:ngh|ng|nh|gh|gi|ch|kh|ph|qu|th|tr|[bcdghklmnprstvx])?(?:oai|oay|uoi|uya|uyu|ieu|yeu|ia|ie|iu|oa|oe|oi|ai|ao|au|ay|eo|eu|ua|ue|ui|uo|uy|ya|a|e|i|o|u|y)(?:ch|nh|ng|[cmnpt])?$/;
/* English words that look like Vietnamese syllables */
const EN = new Set('trap true dot yes the be he me we she so do no go on in an at it is as am up us or of if by my to but not that this then than them can man men pen hop hot cut set sum mean main gain tie die lie pie due sue sit hit put get let met net pet run sun fun son ten tan sin cost can’t vs mat map gap tap top pop pump camp chat hip lip tip trip thin thick theme cat bat rat pan pet chart tone tune can bee see tea too two may say pay day way he hi each lap nap cup'.split(' '));
/* Vietnamese in Vietnamese neighbours, English beside English words */
const EITHER = new Set('to an a in so do am me tan cut can hit men hat son lap thin than sun tap ten tai chat'.split(' '));
const VIONLY = new Set('hai hay cao ta cho them may tim tin sinh khoanh parabol axit delta cos pi theta sin oxy hypebol elip video logic cm km kg protein virus ca bê xê đê ích'.split(' '));
/* names of letters in Vietnamese maths */
const LET = { a: 'a', b: 'bê', c: 'xê', d: 'đê', e: 'e', f: 'ép', g: 'giê', h: 'hát', i: 'i', j: 'gi', k: 'ca', l: 'lờ', m: 'mờ', n: 'nờ', o: 'ô', p: 'pê', q: 'quy', r: 'rờ', s: 'ét', t: 'tê', u: 'u', v: 'vê', w: 'vê kép', x: 'ích', y: 'i', z: 'dét' };
/* letter names in American English: the voice reads "ess ay tee" far better than "S A T" */
const LEN = { a: 'ay', b: 'bee', c: 'see', d: 'dee', e: 'ee', f: 'eff', g: 'gee', h: 'aitch', i: 'eye', j: 'jay', k: 'kay', l: 'ell', m: 'em', n: 'en', o: 'oh', p: 'pee', q: 'cue', r: 'are', s: 'ess', t: 'tee', u: 'you', v: 'vee', w: 'double you', x: 'ex', y: 'why', z: 'zee' };
const names = c => [...c.toLowerCase()].map(x => LEN[x]).join(' ');
/* said letter by letter in English */
const ABBR = new Set(['SAT', 'DSAT', 'ADSAT', 'GPA', 'DNA', 'RNA', 'US', 'UK', 'NASA', 'SSS', 'SAS', 'AA', 'SOH', 'CAH', 'TOA', 'FANBOYS', 'PEMDAS', 'CO', 'EN', 'II', 'UV', 'AI', 'TV']), WORDY = { SOH: 'soh', CAH: 'cah', TOA: 'toa', NASA: 'NASA', FANBOYS: 'fanboys', PEMDAS: 'pemdas' };
/* function names as Vietnamese students say them */
const SAY = { cos: 'cốt', tan: 'tang', sin: 'sin', pi: 'pi' };
const strip = w => w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
function runs(text) {
  const forced = []; const src = text.replace(/`([^`]+)`/g, (_, a) => a.split(' ').map(w => { forced.push(w); return '\u0001' + w; }).join(' '));
  const T = src.split(' ').filter(Boolean).map(raw => {
    const f = raw[0] === '\u0001', w = f ? raw.slice(1) : raw, c = strip(w), l = c.toLowerCase(); let k;
    if (f) k = 'en'; else if (!c) k = '='; else if (/^\d/.test(c)) k = '#';
    else if (ABBR.has(c)) k = 'en'; else if (/^[A-Za-z]$/.test(c)) k = 'L'; else if (/^[A-Z]{2,4}$/.test(c)) k = 'G';
    else if (/[^\x00-\x7f’']/.test(c)) k = 'vi'; else if (VIONLY.has(l)) k = 'vi'; else if (EITHER.has(l)) k = '?'; else if (EN.has(l)) k = 'en'; else k = VI.test(l) ? 'vi' : 'en';
    return { w, c, k };
  });
  const hard = i => T[i] && (T[i].k === 'en' || T[i].k === 'vi') ? T[i].k : null, stop = i => T[i] && /[.,:;?!]$/.test(T[i].w);
  T.forEach((t, i) => {
    const p = i && !stop(i - 1) ? T[i - 1].r || hard(i - 1) : null, n = stop(i) ? null : hard(i + 1);
    if (t.k === '?') t.r = p === 'en' && /^(than|to)$/i.test(t.c) ? 'en' : /^so$/i.test(t.c) && p !== 'en' ? 'vi' : p === 'en' && (n !== 'vi') || n === 'en' && p !== 'vi' ? 'en' : 'vi';
    else if (t.k === '#') t.r = p === 'en' && !stop(i - 1) ? 'en' : 'vi';
    else if (t.k === 'L') t.r = p === 'en' && /^(choice|text|part|point|angle|side|step|line|function)$/i.test(strip(T[i - 1].w)) ? 'en' : t.c === 'I' ? 'en' : 'vi';
    else if (t.k === 'G') t.r = 'vi'; else if (t.k === '=') t.r = p || 'vi'; else t.r = t.k;
    if (t.r === 'vi' && (t.k === 'L' || t.k === 'G')) t.w = t.w.replace(t.c, [...t.c.toLowerCase()].map(x => LET[x]).join(' '));
    if (t.r === 'vi' && SAY[t.c.toLowerCase()] && t.k === 'vi') t.w = t.w.replace(t.c, SAY[t.c.toLowerCase()]);
    if (t.r === 'en' && t.k === '#' && +t.c <= 6) t.w = t.w.replace(t.c, 'zero one two three four five six'.split(' ')[+t.c]);
    if (t.r === 'en' && /^[B-HJ-Z]$/i.test(t.c)) t.w = t.w.replace(t.c, names(t.c));
    if (t.r === 'en' && ABBR.has(t.c)) t.w = t.w.replace(t.c, WORDY[t.c] || names(t.c));
  });
  const o = []; T.forEach(t => { const l = o[o.length - 1]; if (l && l.l === t.r) l.s += ' ' + t.w; else o.push({ l: t.r, s: t.w }); });
  return o;
}
module.exports = { runs };
