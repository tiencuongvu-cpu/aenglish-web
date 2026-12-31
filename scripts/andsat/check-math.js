const G=require('../../public/andsat/js/mathgen.js');const katex=require('../../public/andsat/vendor/katex.min.js');
/* node check-math.js 0/4 checks only every 4th template, so four can run side by side */
const [sh,of]=(process.argv[2]||'0/1').split('/').map(Number);const TS=G.templates.filter((_,i)=>i%of===sh);
let bad={},n=0;const note=(id,m,q)=>{const k=id+': '+m;(bad[k]=bad[k]||{c:0,q}).c++;};
const by={};TS.forEach(t=>{by[t.skill]=by[t.skill]||{E:0,M:0,H:0,X:0};by[t.skill][t.d]++;
 const uniq=new Set();let sprN=0;
 for(let s=1;s<=300;s++)for(const spr of [0,1]){let q;try{q=G.make(t.id,s,spr)}catch(e){note(t.id,e.message);continue}n++;
  if(!q.ok)note(t.id,'check failed',q.q);if(!spr)uniq.add(q.q+q.fig);if(q.type==='spr')sprN++;
  const txt=[q.q,q.fig,...q.steps,q.tip,q.desmos,q.think,...(q.choices||[]).flatMap(c=>[c.t,c.why]),...(q.traps||[]).flatMap(c=>[c.t,c.why])].join('\n').replace(/is \$f\(x\)\$ undefined/g,'');
  if(/NaN|undefined|Infinity|null|\+ -|- -|\[object/.test(txt.replace(/<svg.*?<\/svg>/g,m=>/NaN|undefined/.test(m)?'NaN':'')))note(t.id,'text '+txt.match(/.{0,30}(NaN|undefined|Infinity|null|\+ -|- -|\[object).{0,20}/)?.[0],q.q);
  if(q.type==='mc'&&(q.choices.length!==4||new Set(q.choices.map(c=>c.t)).size!==4))note(t.id,'choices');
  if(s<=40)for(const m of txt.matchAll(/\$([^$]+)\$/g))try{katex.renderToString(m[1],{throwOnError:true,strict:false})}catch(e){note(t.id,'katex '+m[1])}
 }
 if(uniq.size<40)console.log('few variants',t.id,uniq.size);
});
console.log('templates',TS.length,'of',G.templates.length,'questions',n,by);console.log(bad);
