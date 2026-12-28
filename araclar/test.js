global.localStorage={getItem:()=>null,setItem:()=>{}};
const fs=require('fs'),vm=require('vm');
const W=(process.argv[2]||require('path').join(__dirname,'..','www')).replace(/\/$/,'')+'/';
const files=['engine.js',...[...fs.readFileSync(W+'index.html','utf8').matchAll(/src="(projects\d*\.js)"/g)].map(m=>m[1])];
const code=files.map(f=>fs.readFileSync(W+f,'utf8').replace(/^'use strict';/m,'').replace(/if \(typeof module[^\n]*\n/g,'')).join('\n')+'\n;globalThis.__P=PROJECTS;globalThis.__E={compile,planMaterials};';
vm.runInThisContext("'use strict';\n"+code);
const PROJECTS=__P,E=__E;
let bad=0; const ids=new Set();
function rnd(p){const o={};p.params.forEach(q=>{o[q.id]=q.type==='bool'?Math.random()<.5:q.min+Math.round(Math.random()*(q.max-q.min)/q.step)*q.step});return o}
function def(p){const o={};p.params.forEach(q=>o[q.id]=q.def);return o}
const seen={};
for(const pr of PROJECTS){
 if(ids.has(pr.id)){console.log('DUP id',pr.id);bad++} ids.add(pr.id);
 const ext=[];[0,1].forEach(m=>{const o={};pr.params.forEach(q=>o[q.id]=q.type==='bool'?!!m:(m?q.max:q.min));ext.push(o)});
 for(let t=0;t<300;t++){
  const prm=t===0?def(pr):t<3?ext[t-1]:rnd(pr);
  let c; try{c=E.compile(pr,prm)}catch(e){console.log(pr.id,'EXC',e.message,JSON.stringify(prm));bad++;break}
  const P=c.parts;
  for(let i=0;i<P.length;i++){const a=P[i].box; if(a.slice(3).some(v=>!(v>0))){ if(!seen[pr.id+'np']){console.log(pr.id,'nonpositive',P[i].name,JSON.stringify(prm));seen[pr.id+'np']=1};bad++}
   for(let j=i+1;j<P.length;j++){if(P[i].rot||P[j].rot||P[i].poly||P[j].poly)continue;const b=P[j].box;let ov=true;for(let k=0;k<3;k++){if(a[k]+a[k+3]<=b[k]+0.01||b[k]+b[k+3]<=a[k]+0.01)ov=false}
    if(ov){const key=pr.id+P[i].name+P[j].name; if(!seen[key]){console.log(pr.id,'OVERLAP',P[i].name,'x',P[j].name,JSON.stringify(prm));seen[key]=1} bad++}}}
  const ms=Math.max(...P.map(p=>p.step)); if(ms>c.steps.length||P.some(p=>!p.step)){console.log(pr.id,'step',ms,c.steps.length);bad++}
  for(let s=1;s<=c.steps.length;s++){ if(!c.steps[s-1].title){console.log(pr.id,'notitle',s);bad++} }
  E.planMaterials(c.groups).forEach(pl=>{if(pl.nest.tooBig.length&&!seen[pr.id+'tb']){seen[pr.id+'tb']=1;console.log(pr.id,'tooBig',pl.m.id,pl.nest.tooBig.map(x=>x.name+' '+x.L+'x'+x.W).join(','),JSON.stringify(prm))}})
 }
}
console.log('projects',PROJECTS.length,'bad',bad);
process.exitCode=bad?1:0;
