const a=JSON.parse(require('fs').readFileSync(__dirname+'/../../private/andsat/rw.json')).filter(q=>q.sec==='R');const out=[];
for(const q of a){const t=[q.p,q.p1,q.p2,q.q].join(' ');
 if(/bolded/.test(q.q)&&!/\*\*/.test(q.p))out.push(q.id+' no bold');if(/\*\*/.test(t)&&!/bolded/.test(q.q))out.push(q.id+' bold unused');
 if(/ (a|an) ______/.test(t)){const an=/ an ______/.test(t);for(const c of q.choices)if(/^[aeiou]/i.test(c.t)!==an&&!/^(uni|eu|hour|hon)/i.test(c.t))out.push(q.id+' article '+(an?'an ':'a ')+c.t)}
 if(q.sec==='R'&&q.skill==='COT'&&q.p.length<80)out.push(q.id+' short');
 for(const c of q.choices)if(c.t.length>12&&q.p&&['WIC'].includes(q.skill)&&q.p.includes(c.t))out.push(q.id+' in text '+c.t);
 if(q.rows){const w=q.rows[0].length;if(q.rows.some(r=>r.length!==w))out.push(q.id+' table')
  const nums=new Set((q.rows.flat().join(' ')+' '+(q.p||'')).match(/\d[\d,.]*\d|\d/g));const c=q.choices[q.ans].t;for(const n of c.match(/\d[\d,.]*\d|\d/g)||[])if(!nums.has(n))out.push(q.id+' key number '+n)}
 for(const c of q.choices){const e=/[.?!"”]$/.test(c.t);if(e!==/[.?!"”]$/.test(q.choices[0].t)&&!['BOU'].includes(q.skill))out.push(q.id+' end punct: '+c.t.slice(-30))}
}
const wc={};for(const q of a){const n=[q.p,q.p1,q.p2,...(q.notes||[])].join(' ').split(' ').length;(wc[q.id.split('.')[1]]=wc[q.id.split('.')[1]]||[]).push(n)}
// Mock tests: the right answer must not be easy to spot because it is the longest choice (chance is 25%).
{const skill={},test={};for(const q of a){const m=/^r\.t(\d+)[aeh]\./.exec(q.id);if(!m||!['TSP','CTC','CID','COT','COQ','INF','SYN'].includes(q.skill))continue;
  const l=q.choices.map(c=>c.t.length),k=l[q.ans]>Math.max(...l.filter((_,i)=>i!==q.ans))?1:0;
  for(const [o,n] of [[skill,q.skill],[test,'mock test '+m[1]]]){o[n]=o[n]||[0,0];o[n][0]+=k;o[n][1]++}}
 const bad=(o,max)=>{for(const [n,[k,t]] of Object.entries(o))if(k/t>max){out.push(n+': the right answer is the longest choice in '+k+' of '+t);process.exitCode=1}};
 bad(skill,.31);bad(test,.42);
 console.log('right answer is the longest choice: '+Object.entries(skill).map(([n,[k,t]])=>n+' '+Math.round(100*k/t)+'%').join(', '))}
console.log(out);console.log(Object.entries(wc).map(([k,v])=>k+' avg words '+Math.round(v.reduce((x,y)=>x+y)/v.length)).join('; '));
