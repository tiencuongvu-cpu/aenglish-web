/* vocab-deep/d*.txt (word|family|synonyms|antonyms|collocations|second example|note) -> public/andsat/data/books/words.json.
   American IPA is made from the CMU Pronouncing Dictionary once and kept in vocab-deep/ipa.json:
   CMU=/path/to/node_modules/cmu-pronouncing-dictionary node build-words.js */
const fs = require('fs'), path = require('path'), D = path.join(__dirname, 'vocab-deep'), OUT = path.join(__dirname, '../../public/andsat/data/books/words.json');
const { VOCAB } = require('../../public/andsat/js/content.js'), IF = path.join(D, 'ipa.json');
let ipa = fs.existsSync(IF) ? JSON.parse(fs.readFileSync(IF)) : {};
const V = { AA: 'ɑː', AE: 'æ', AH: 'ʌ', AO: 'ɔː', AW: 'aʊ', AY: 'aɪ', EH: 'e', ER: 'ɜːr', EY: 'eɪ', IH: 'ɪ', IY: 'iː', OW: 'oʊ', OY: 'ɔɪ', UH: 'ʊ', UW: 'uː' };
const C = { B: 'b', CH: 'tʃ', D: 'd', DH: 'ð', F: 'f', G: 'ɡ', HH: 'h', JH: 'dʒ', K: 'k', L: 'l', M: 'm', N: 'n', NG: 'ŋ', P: 'p', R: 'r', S: 's', SH: 'ʃ', T: 't', TH: 'θ', V: 'v', W: 'w', Y: 'j', Z: 'z', ZH: 'ʒ' };
const ON = new Set('P R,P L,B R,B L,T R,D R,K R,K L,G R,G L,F R,F L,TH R,SH R,S P,S T,S K,S M,S N,S L,S W,T W,D W,K W,G W,S P R,S P L,S T R,S K R,S K W,K Y,P Y,B Y,F Y,M Y,V Y,HH Y,G Y,S K Y,S P Y'.split(','));
const OV = { verbose: 'vɜːrˈboʊs', diffident: 'ˈdɪfɪdənt', enthrall: 'ɪnˈθrɔːl', adumbrate: 'ˈædəmˌbreɪt', anodyne: 'ˈænəˌdaɪn', palliate: 'ˈpæliˌeɪt', inquiry: 'ɪnˈkwaɪri', adversity: 'ædˈvɜːrsəti', erroneous: 'ɪˈroʊniəs',
  minute: 'maɪˈnuːt', project: 'prəˈdʒekt', conduct: 'kənˈdʌkt', intimate: 'ˈɪntɪˌmeɪt', moderate: 'ˈmɑːdəˌreɪt', exploit: 'ɪkˈsplɔɪt', detach: 'dɪˈtætʃ', traverse: 'trəˈvɜːrs', decade: 'ˈdekeɪd', address: 'əˈdres', convert: 'kənˈvɜːrt', object: 'əbˈdʒekt', contest: 'kənˈtest', content: 'kənˈtent', subordinate: 'səˈbɔːrdɪnət', elaborate: 'ɪˈlæbərət', legitimize: 'lɪˈdʒɪtəˌmaɪz', postulate: 'ˈpɑːstʃəˌleɪt', genuine: 'ˈdʒenjuɪn', hierarchy: 'ˈhaɪəˌrɑːrki', hospitable: 'hɑːˈspɪtəbəl', tenuous: 'ˈtenjuəs', liberal: 'ˈlɪbərəl', convoluted: 'ˈkɑːnvəˌluːtɪd', occupy: 'ˈɑːkjəˌpaɪ' };
function conv(arp, w) { let p = arp.replace(/ER0(?= [A-Z]+\d)/g, 'AH0 R').replace(/IH2(?= N IH1| N [A-Z]+ [A-Z]+1)/, 'IH0').split(' ');
  const vi = p.map((x, i) => /\d/.test(x) ? i : -1).filter(i => i >= 0), g = w.replace(/([^aeiou])e$/, '$1').replace(/le$/, 'el').match(/[aeiouy]+/g) || [];
  if (g.length === vi.length) vi.forEach((i, k) => { if (p[i] === 'AH0' && g[k] === 'i') p[i] = 'IH0'; });
  vi.forEach((i, k) => { if (p[i].slice(-1) === '2' && ((vi[k + 1] && p[vi[k + 1]].slice(-1) === '1') || (k === 1 && vi.length === 2))) p[i] = p[i].slice(0, -1) + (p[i][0] === 'A' && p[i][1] === 'H' ? '3' : '4'); });
  const v = p.map((x, i) => /\d/.test(x) ? i : -1).filter(i => i >= 0), start = {};
  v.forEach((i, k) => { let s = k ? v[k - 1] + 1 : 0; if (k) { while (s < i && !(i - s === 1 && p[s] !== 'NG') && !ON.has(p.slice(s, i).join(' '))) s++; } start[s] = p[i].slice(-1); });
  return p.map((x, i) => { const st = v.length > 1 && start[i] === '1' ? 'ˈ' : v.length > 1 && start[i] === '2' ? 'ˌ' : '', b = x.replace(/\d/, ''), z = x.slice(-1) === '0';
    return st + (C[b] || (b === 'AH' && z ? 'ə' : b === 'ER' && z ? 'ər' : b === 'IY' && z ? 'i' : V[b])); }).join('').replace(/ɔːr/g, 'ɔːr'); }
const rows = fs.readdirSync(D).filter(f => /^d\d\.txt$/.test(f)).flatMap(f => fs.readFileSync(path.join(D, f), 'utf8').trim().split('\n').map(l => l.split('|')));
const by = Object.fromEntries(rows.map(r => [r[0], r])), bad = [];
(async () => {
  if (process.env.CMU) { const { dictionary: cmu } = await import(path.join(process.env.CMU, 'index.js')); const multi = [];
    VOCAB.forEach(({ w }) => { if (OV[w]) return (ipa[w] = OV[w]); if (ipa[w]) return; const t = w.split(/[ ]/).map(x => cmu[x] || cmu[x.replace('-', '')]); if (t.every(Boolean)) ipa[w] = t.map((x, i) => conv(x, w.split(' ')[i])).join(' '); else multi.push(w); });
    console.log('no IPA:', multi.join(', ')); fs.writeFileSync(IF, JSON.stringify(ipa, null, 0).replace(/","/g, '",\n"')); }
  const none = s => /^\(không có/.test(s) || !s ? '' : s, out = {};
  VOCAB.forEach(v => { const r = by[v.w]; if (!r) return bad.push('missing ' + v.w); const [w, f, s, a, c, x, n] = r, old = v.s.split('; ')[0].split(', ').map(t => t.trim());
    const syn = s.split(/, /).filter(t => !old.includes(t)).join(', '), o = { i: ipa[w], f: none(f), s: none(syn), a: none(a), c: none(c), x, n };
    const stem = w.split(' ')[0].slice(0, Math.max(3, w.split(' ')[0].length - 2)).toLowerCase(); if (!x.toLowerCase().includes(stem) && !{ 'bear out': 1, uphold: 1 }[w]) bad.push(`example lacks word: ${w}: ${x}`);
    if (!ipa[w]) bad.push('no ipa ' + w); if (!/[.?!]"?$/.test(x)) bad.push('no stop ' + w); if (x === v.x) bad.push('same example ' + w);
    if (a.split(', ').some(t => old.includes(t) || s.split(', ').includes(t))) bad.push('syn = ant ' + w);
    Object.keys(o).forEach(k => o[k] || delete o[k]); out[w] = o; });
  rows.forEach(r => VOCAB.some(v => v.w === r[0]) || bad.push('extra ' + r[0])); if (rows.length !== Object.keys(by).length) bad.push('duplicate rows');
  fs.writeFileSync(OUT, JSON.stringify(out)); console.log(Object.keys(out).length, 'words', (fs.statSync(OUT).size / 1024 | 0) + ' KB'); bad.forEach(b => console.log('BAD', b)); process.exitCode = bad.length ? 1 : 0;
})();
