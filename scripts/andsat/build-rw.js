const fs=require('fs'),path=require('path');const dir=path.join(__dirname,'rw');
const STEM={WIC:'Which choice completes the text with the most logical and precise word or phrase?',BOU:'Which choice completes the text so that it conforms to the conventions of Standard English?',FSS:'Which choice completes the text so that it conforms to the conventions of Standard English?',TRA:'Which choice completes the text with the most logical transition?',INF:'Which choice most logically completes the text?'};
let perm=[0,1,2,3];const out={},err=[];const seen=new Map();
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.txt')).sort()){const set=f.slice(0,-4);out[set]=[];
 fs.readFileSync(path.join(dir,f),'utf8').split(/^#/m).slice(1).forEach((b,i)=>{const L=b.trim().split('\n');const [skill,d]=L[0].trim().split(' ');const id=`r.${set}.${i+1}`;const q={id,sec:'R',skill,d,p:'',q:'',ch:[],e:''};
  for(const l of L.slice(1)){const m=l.match(/^(P1|P2|P|Q|T|G|R|N|K|E|\+|-) (.*)$/);if(!m){err.push(id+' line? '+l);continue}const t=m[1],v=t[0]==='P'?m[2].replace(/\\n/g,'\n'):m[2];
   if(t==='P')q.p=v;else if(t==='P1')q.p1=v;else if(t==='P2')q.p2=v;else if(t==='Q')q.q=v;else if(t==='T')q.tt=v;else if(t==='G')q.g=v;else if(t==='R')(q.rows=q.rows||[]).push(v.split('|'));else if(t==='N')(q.notes=q.notes||[]).push(v);else if(t==='K')q.think=v;else if(t==='E')q.e=v;
   else if(t==='+')q.ch.unshift({t:v.trim(),why:''});else{const[a,w]=v.split(' || ');if(!w)err.push(id+' no why');q.ch.push({t:a.trim(),why:w})}}
  if(!q.q)q.q=STEM[skill];if(!q.q)err.push(id+' no stem');if(q.ch.length!==4)err.push(id+' choices '+q.ch.length);if(new Set(q.ch.map(c=>c.t)).size!==4)err.push(id+' dup choice');if(!q.e)err.push(id+' no E');if(!'EMHX'.includes(d))err.push(id+' diff');
  if(q.q===STEM[skill]&&skill!=='FSS'&&(q.p.match(/______/g)||[]).length!==1)err.push(id+' blank');
  const key=(q.p||q.p1||q.notes[0]);if(seen.has(key))err.push(id+' dup of '+seen.get(key));seen.set(key,id);
  /* deterministic shuffle, spread keys evenly */ let h=0;for(const c of id+q.ch[0].t)h=h*31+c.charCodeAt(0)|0;h>>>=0;if(i%4===0){perm=[0,1,2,3];for(let z=3;z>0;z--){const y=(h>>>(z*3))%(z+1);[perm[z],perm[y]]=[perm[y],perm[z]]}}const tgt=perm[i%4];const wrong=q.ch.slice(1);if(h>>>3&1)wrong.reverse();if(h>>>4&1)wrong.push(wrong.shift());const ch=wrong.slice();ch.splice(tgt,0,q.ch[0]);q.ans=tgt;q.choices=ch;delete q.ch;
  out[set].push(q)})}
const all=Object.values(out).flat();
/* two dollar signs in one text would be read as TeX by md() in exam.js: write them as \u00a4, which it prints as $ */
const cash=v=>typeof v==='string'?((v.match(/\$/g)||[]).length>1?v.replace(/\$/g,'\u00a4'):v):v&&typeof v==='object'?(Object.keys(v).forEach(k=>{v[k]=cash(v[k])}),v):v;all.forEach(cash);
/* release each question was added in: see freeze.js */
const REL=require('./bank.json');for(const[set,l]of Object.entries(out)){if(/^t\d/.test(set))continue;l.forEach((q,i)=>{const v=REL.findIndex(r=>r.rw[set]>i)+1;if(!v)err.push(q.id+' is not in a bank release: run node scripts/andsat/freeze.js');else if(v>1)q.v=v})}
REL.forEach((r,i)=>Object.entries(r.rw).forEach(([s,n])=>{if(!out[s]||out[s].length<n)err.push(`release ${i+1}: ${s} lost questions, ${n} expected`)}));const full=require('./explain.js').build(all,err);const mq=require('./build-math-q.js')(err);fs.writeFileSync(path.join(__dirname,'../../private/andsat/rw.json'),JSON.stringify(all.concat(mq)).replace(/\},\{"id"/g,'},\n{"id"'));
const c={};all.forEach(q=>{const k=q.skill;c[k]=c[k]||{E:0,M:0,H:0,X:0};c[k][q.d]++});const k=[0,0,0,0];all.forEach(q=>k[q.ans]++);
const lng=all.filter(q=>q.choices[q.ans].t.length>25);const uniqL=q=>{const L=q.choices.map(x=>x.t.length),a=L[q.ans];return L.every((v,i)=>i===q.ans||v<a)};const len=lng.filter(uniqL).length+'/'+lng.length;
if(err.length)process.exitCode=1;console.log('total',all.length,Object.entries(out).map(([k,v])=>k+':'+v.length).join(' '),'keys',k,'longest=correct',len);console.table(c);console.log('full explanations',full);console.log('book math questions',mq.length);console.log(err);
