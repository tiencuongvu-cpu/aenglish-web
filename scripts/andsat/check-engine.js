const E=require('../../public/andsat/js/engine.js'),C=require('../../public/andsat/js/content.js');E.setRW(JSON.parse(require('fs').readFileSync(__dirname+'/../../private/andsat/rw.json')));
let bad=0;const a=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const sim=(kind,key,p)=>{const S=E.start(kind,key);for(;;){const m=S.mods[S.mi];m.qs.forEach((id,i)=>{const q=E.get(id);a(q,'missing '+id);const P=typeof p==='function'?p(q):p;const ok=((E.hash(id+P)%1000)/1000)<P;m.ans[id]=q.type==='spr'?(ok?String(q.ans):'-99'):(ok?q.ans:(q.ans+1)%4)});if(E.next(S)==='end')break;S.mi++}return E.result(S)};
for(const k of E.mocks().map(s=>s.slice(1))){console.log('mock',k,[0,.2,.35,.5,.6,.7,.8,.9,.96,1].map(p=>{const r=sim('full',k,p);return p+':'+r.rw+'+'+r.math+'('+r.rR+r.rM+')'}).join(' '));}
for(let k=1;k<=20;k++){const S=E.start('math',k);const m1=S.mods[0].qs;a(m1.length===22&&new Set(m1).size===22,'m1 '+k);for(const w of['E','H']){const u=new Set(m1.map(i=>i.split('.')[1]));const m2=E.buildMath(200+k,w,u);a(m2.length===22&&new Set(m2).size===22,'m2');const T=[...m1,...m2].map(i=>i.split('.')[1]);if(new Set(T).size!==44)console.log('tpl repeat',k,w,44-new Set(T).size);const d={};m2.forEach(i=>{const q=E.get(i);d[q.d]=(d[q.d]||0)+1});if(k<3)console.log(k,w,d,'spr',m2.filter(i=>i.endsWith('.s')).length)}}
const base=sim('math',1,1);a(base.math===800,'800');const S=sim('math',1,.999);
const one=(()=>{const S=E.start('math',2);let first=true;for(;;){const m=S.mods[S.mi];m.qs.forEach(id=>{const q=E.get(id);m.ans[id]=q.type==='spr'?String(q.ans).slice(0,q.ans<0?7:6):q.ans});if(S.mi===1){m.ans[m.qs[21]]=E.get(m.qs[21]).type==='spr'?'0':(E.get(m.qs[21]).ans+1)%4}if(E.next(S)==='end')break;S.mi++}return E.result(S)})();console.log('one miss',one.math);
for(const[k,q,w]of[[2/3,'2/3',1],[2/3,'.6666',1],[2/3,'.6667',1],[2/3,'0.667',1],[2/3,'0.666',1],[2/3,'.67',0],[2/3,'0.67',0],[3.5,'7/2',1],[3.5,'3.50',1],[-1/3,'-.3333',1],[-1/3,'-1/3',1],[12,'12',1],[12,'12.0',1],[5,'5.001',0]])a(E.right({type:'spr',ans:k},q)===!!w,'spr '+k+' '+q);
// every spr key must be typeable
const G=require('../../public/andsat/js/mathgen.js');let un=0;for(const t of G.templates)for(let s=1;s<200;s++){const q=G.make(t.id,s,true);if(q.type==='spr'){const m=(q.ansTxt.match(/^\$(-?)\\frac\{(\d+)\}\{(\d+)\}\$$/));const x=m?m[1]+m[2]+'/'+m[3]:String(Math.round(q.ans*1e6)/1e6);if(E.sprErr(x)||!E.right(q,x)){un++;console.log('untypeable',q.id,x,E.sprErr(x))}}}
const p=E.pick({skills:['LE1','BOU'],diff:'MIX',n:10,seed:42});console.log(p,E.readCode(E.codeOf({skills:['LE1','BOU'],diff:'MIX',n:10,seed:42})));a(JSON.stringify(p)===JSON.stringify(E.pick({skills:['LE1','BOU'],diff:'MIX',n:10,seed:42})),'stable');
for(const s of Object.keys(C.SKILLS))for(const d of['MIX','X','HX']){const n=E.pick({skills:[s],diff:d,n:10,seed:7}).length;if(n<10)process.stdout.write(s+d+':'+n+' ')}
console.log('\nbad',bad,'untypeable',un);
/* bank releases: math only ever added at the end, and old codes keep their questions */
{const R=require('./bank.json'),ids=G.templates.map(t=>t.id),src=require('fs').readFileSync(__dirname+'/../../public/andsat/js/engine.js','utf8').match(/const BANK = \[([^\]]*)\]/)[1].split(',').map(Number);
const ok=R.every((r,i)=>r.math.length===src[i+1]&&r.math.every((id,j)=>ids[j]===id))&&src.length===R.length+1&&ids.length===R[R.length-1].math.length;
const keep=E.pick(E.readCode('LE1-CIR-WIC-ALL-20-42')).join();const h=E.hash(keep);
if(!ok||h!==1126078127||E.readCode('LE1-MIX-5-1-V'+(R.length+1))){console.log('BANK RELEASE FAIL',ok,h);process.exitCode=1}else console.log('bank release',R.length,'ok');if(bad||un)process.exitCode=1}

/* mock tests 1-12 and math tests keep their math questions (1-12 were renewed on purpose on 2 Jan 2027); mocks 9-12 and every even one from 14 have the harder mix, the others the real-test mix */
{const D=Object.fromEntries(G.templates.map(t=>[t.id,t.d])),mix=a=>'EMHX'.split('').map(x=>a.filter(i=>D[i.split('.')[1]]===x).length).join();
const used=m=>new Set(m.map(i=>i.split('.')[1])),sum=L=>E.hash(L.map(s=>{const m=E.buildMath(s,1);return m.join()+E.buildMath(s,'E',used(m)).join()+E.buildMath(s,'H',used(m)).join()}).join(''));
const old=sum([...Array(8).keys()].map(i=>101+i).concat([...Array(30).keys()].map(i=>201+i))),hard=sum([109,110,111,112]);let ok=old===1033483514&&hard===1206037693;
for(const k of E.mocks().map(s=>+s.slice(1))){const m=E.buildMath(100+k,1),h=E.buildMath(100+k,'H',used(m)),want=E.hardMock(k)?'4,8,8,2|0,2,10,10':'8,9,5,0|';if(!(mix(m)+'|'+mix(h)).startsWith(want)){console.log('mix',k,mix(m),mix(h));ok=false}}
if(!ok){console.log('MOCK MATH CHANGED',old,hard);process.exitCode=1}else console.log('mock math ok')}

/* nothing that is live may change: compare with the fingerprints saved when each test or bank release was added (mock-math.js adds new ones) */
{const old=require('./mock-hash.json'),now=E.fingerprints(),K=Object.keys({...old,...now}),ch=K.filter(k=>old[k]!==now[k]);
for(const k of E.mocks().map(s=>+s.slice(1)))if(k>=E.mockMath.FIRST&&!E.mockMath.table[k])ch.push('test '+k+' has no fixed math: run mock-math.js');
if(ch.length){console.log('LIVE TESTS OR CODES CHANGED',ch.join(' '));process.exitCode=1}else console.log('fingerprints ok',K.length)}
