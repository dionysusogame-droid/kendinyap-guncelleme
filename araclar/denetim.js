// Kullanım: node araclar/denetim.js www [proje-id ...]  — her projede havada kalan ve iç içe geçen parçaları bulur (eğik parçalar dahil)
global.localStorage={getItem:()=>null,setItem:()=>{}};
const fs=require('fs'),vm=require('vm');
const W=(process.argv[2]||'www').replace(/\/$/,'')+'/',only=process.argv.slice(3);
const files=['engine.js',...[...fs.readFileSync(W+'index.html','utf8').matchAll(/src="(projects\d*\.js)"/g)].map(m=>m[1])];
vm.runInThisContext("'use strict';\n"+files.map(f=>fs.readFileSync(W+f,'utf8').replace(/^'use strict';/m,'').replace(/if \(typeof module[^\n]*\n/g,'')).join('\n')+'\n;globalThis.__P=PROJECTS;globalThis.__E={compile,solidOf,satGap,axisGap,vdot};');
const {compile,solidOf,satGap,axisGap,vdot}=__E; const up=s=>s.v[4][2]+s.v[7][2]>s.v[0][2]+s.v[3][2]; let bad=0; let seed=7; const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
const pick=(p,f)=>{const o={};p.params.forEach(q=>o[q.id]=q.type==='bool'?f(q,1)>.5:q.min+Math.round(f(q)*(q.max-q.min)/q.step)*q.step);return o};
for(const pr of __P){
  if(only.length&&!only.includes(pr.id))continue;
  const def={};pr.params.forEach(q=>def[q.id]=q.def);
  const sets=[def,pick(pr,()=>0),pick(pr,()=>1)];for(let i=0;i<(only.length?25:9);i++)sets.push(pick(pr,()=>R()));
  const fl={},ov={};
  sets.forEach((prm,si)=>{
    const P=compile(pr,prm).parts,S=P.map(p=>solidOf(p)),n=P.length,par=P.map((_,i)=>i),f=i=>par[i]===i?i:(par[i]=f(par[i]));
    const bb=S.map(s=>[0,1,2].map(k=>[Math.min(...s.v.map(v=>v[k])),Math.max(...s.v.map(v=>v[k]))]));
    for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
      if([0,1,2].some(k=>bb[i][k][0]>bb[j][k][1]+2||bb[j][k][0]>bb[i][k][1]+2))continue;
      const g=satGap(S[i],S[j],true);
      const gec=(P[i].rot&&!P[i].rot.deg)||(P[j].rot&&!P[j].rot.deg);
      if(g.gap<-3&&!gec&&!P[i].gec&&!P[j].gec&&(P[i].rot||P[j].rot||P[i].poly||P[j].poly)){const k=P[i].name+' x '+P[j].name;if(!ov[k]||ov[k].d<-g.gap)ov[k]={d:-g.gap,si,prm}}
      if(g.gap<=(/Kapa|Kapı|klapa/i.test(P[i].name+P[j].name)?4.5:1.6)){
        // yalnız kenardan değen parça bağlı sayılmaz
        const weak=g.axes.some(m=>Math.abs(vdot(m,g.n))<0.5&&axisGap(S[i],S[j],m).gap>-4);
        if(!weak||g.gap<-3)par[f(i)]=f(j);
      }
    }
    // eğik elemanın iki ucu da bir parçaya ya da yere değmeli
    P.forEach((p,i)=>{ if(!p.strut||p.strut==='free'||/^Çatı( pane|$)/.test(p.name))return;
      const X=p.rot.ax==='x',th=X?p.box[4]:p.box[3],L=p.box[5],c=[p.box[0]+p.box[3]/2,p.box[1]+p.box[4]/2,p.box[2]+L/2];
      [0,1].forEach(w=>{ if((p.bos||'').includes((w===1)===up(S[i])?'u':'a'))return;
        const h=Math.min(1.3*th,L*0.3),a=S[i].v.slice(),lo=[0,1,2,3],hi=[4,5,6,7],mix=(u,v,t)=>u.map((q,k)=>q+(v[k]-q)*t),v=[];
        for(let k=0;k<4;k++){const A=a[lo[k]],B=a[hi[k]];v[k]=w?mix(B,A,h/L):A;v[k+4]=w?B:mix(A,B,h/L);}
        const tip={v,n:S[i].n}; if(Math.min(...v.map(q=>q[2]))<Math.min(...bb.map(b=>b[2][0]))+2)return;
        if(!P.some((q,j)=>j!==i&&satGap(tip,S[j],true).gap<1.6)){const k='UCU BOŞTA '+p.name+(((v[0][2]+v[4][2])/2>c[2])?' (üst)':' (alt)');if(!fl[k])fl[k]={si,prm,n:1};}
        else if(p.cut&&Math.abs(p.cut[w])>0.05){ // kesilen yüzün iki köşesi de bir parçanın üstünde olmalı
          const F=S[i].v.slice(w?4:0,w?8:4),C=X?[[0,1],[2,3]]:[[0,2],[1,3]];
          C.forEach(([a,b])=>{const m=F[a];
            const d=Math.min(...[F[a],F[b],F[a].map((q,k)=>(q+F[b][k])/2)].map(m=>Math.min(...S.map((q,j)=>j===i?1e9:Math.max(...q.n.map(n=>{const t=q.v.map(v=>vdot(v,n)),u=vdot(m,n);return Math.max(Math.min(...t)-u,u-Math.max(...t));}))))));
            if(d>8){const k='UCU TAŞIYOR '+p.name+(m[2]>c[2]?' (üst)':' (alt)');if(!fl[k])fl[k]={si,prm,n:d.toFixed(0)};}});
        }
      });
    });
    const comp={};P.forEach((p,i)=>{(comp[f(i)]=comp[f(i)]||[]).push(i)});
    const gz=Math.min(...bb.map(b=>b[2][0])),cs=Object.values(comp).sort((a,b)=>b.length-a.length);
    const sig=c=>c.map(i=>P[i].name).sort().join('|'),main=new Set([sig(cs[0])]);
    cs.slice(1).forEach(c=>{if(main.has(sig(c)))return; if(c.every(i=>/^(Çekmece|Kova) ?/.test(P[i].name)||/^Çekmece|^Kova/.test(P[i].name)))return;const low=Math.min(...c.map(i=>bb[i][2][0]));const names=[...new Set(c.map(i=>P[i].name))].join(', ');const k=(low>gz+3?'HAVADA ':'AYRI ')+names;if(!fl[k])fl[k]={si,prm,n:c.length}});
  });
  const izin=pr.ayri?new RegExp(pr.ayri):null;
  const a=Object.entries(fl).filter(([k])=>!(izin&&izin.test(k))),b=Object.entries(ov);
  if(a.length||b.length){bad++;console.log('\n## '+pr.id);a.forEach(([k,v])=>console.log('  '+k,'x'+v.n,v.si===0?'(varsayılan)':JSON.stringify(v.prm)));b.forEach(([k,v])=>console.log('  İÇ İÇE '+k,v.d.toFixed(1)+' mm',v.si===0?'(varsayılan)':''));}
}
console.log('\nsorunlu proje:',bad,'/',only.length||__P.length);process.exitCode=bad?1:0;
