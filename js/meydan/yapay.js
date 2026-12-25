'use strict';
/* Er Meydanı bilgisayar oyuncusu. Kendi elini ve tahtayı görür, rakibin elini bilmez. */
{
const M=MEYDAN,{W,H,BEY}=M;
const DEGER={akinci:5,golge:4,okcu:7,yeniceri:6,humbaraci:4,cazu:6,ayaz:6,yilanci:5,lokman:5,dervis:3,kalkanci:4,pehlivan:4};
const KD=[2.5,4,6,8];
const BC=[-9999,-70,-42,-24,-10,0,0];
/* s tarafı için puan */
const puan=(S,s)=>{if(S.kaz!==null)return S.kaz===s?1e4:-1e4;let v=BC[S.P[s].bey]-BC[S.P[1-s].bey]+(S.P[s].bk-S.P[1-s].bk)*8;
 for(const k of S.P[s].el)v+=KD[M.kart[k].sinif];
 for(const u of S.U){if(u.olu)continue;const b=BEY[1-u.s],k=u.s===s?1:-1;let d=Math.abs(u.x-b[0])+Math.abs(u.y-b[1])-M.men(u);if(d<0)d=0;
  let p=9+u.can*1.15+u.mn*.35+u.kal*.8+u.zir*3+u.gk*2.2+u.mk*2+u.ek.length*3+(u.giz?4:0)-u.zeh*2-(u.don?6:0)-(u.kos?2.5:0)-d*.75;
  if(d<=0)p+=3;
  if(S.ces&&u.can<u.max-3)p-=Math.min(6,M.uzak(u,S.ces))*.25;
  v+=k*p}
 return v};
const hamleler=(S,kart)=>{const o=[],s=S.sira;
 if(S.aks>0)for(const u of S.U){if(u.olu||u.s!==s||u.don)continue;
  for(const h of M.hedefler(S,u))o.push({t:'vur',u:u.i,h});
  for(const y of M.yetler(u))for(const h of M.hedefler(S,u,y))o.push({t:'yet',u:u.i,k:y,h});
  if(M.cesmede(S,u)&&u.can<u.max-1)o.push({t:'cesme',u:u.i});
  for(const i of M.yollar(S,u).keys())o.push({t:'yuru',u:u.i,x:i%W,y:Math.floor(i/W)})}
 if(kart&&S.kh)S.P[s].el.forEach((k,c)=>{if(S.P[s].el.indexOf(k)!==c)return;const L=M.kartHedef(S,s,k);if(!L){o.push({t:'kart',c});return}
  for(const h of L){const t=M.kart[k].hedef;if(t==='olu'||t==='isin'){const Y=M.kartYer(S,s,k,S.U[h]);kar(Y).sort((a,b)=>uz(a,s)-uz(b,s)).slice(0,t==='olu'?4:10).forEach(([x,y])=>o.push({t:'kart',c,h,x,y}))}else o.push({t:'kart',c,h})}});
 return o};
const kar=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const uz=(q,s)=>Math.abs(q[0]-BEY[1-s][0])+Math.abs(q[1]-BEY[1-s][1]);
const iz=S=>S.aks+'|'+S.kh+'|'+S.U.map(u=>u.x+','+u.y+','+u.can+','+u.mn+','+u.kal+','+u.vd+u.gt+u.gk+u.mk+u.zir).join(';')+S.P[0].bey+S.P[1].bey;
/* ışın araması: tur boyunca yapılabilecek hamle dizileri */
const ara=(S0,s,gen,kart,gur=0)=>{let q=[{S:S0,L:[],v:puan(S0,s)}],hep=q.slice();for(let d=0;d<8&&q.length;d++){const z=[],g=new Set();for(const n of q)for(const a of hamleler(n.S,kart)){const T=M.kopya(n.S);M.uygula(T,a,true);const k=iz(T);if(g.has(k))continue;g.add(k);z.push({S:T,L:[...n.L,a],v:puan(T,s)+(gur?(Math.random()-.5)*gur:0)});if(T.kaz===s)return[z[z.length-1]]}
  /* aksiyon veren kartlar elenmesin diye kalan aksiyon sıralamada sayılır */
  z.sort((a,b)=>b.v+b.S.aks*3-a.v-a.S.aks*3);q=z.slice(0,gen);hep.push(...q)}
 return hep.sort((a,b)=>b.v-a.v)};
M.AI={puan,ara,
 /* bütün turu planlar, hamle listesi döndürür */
 plan(S,zor){const s=S.sira;if(!zor){const r=ara(S,s,2,true,9);return r[0].L}
  const r=ara(S,s,zor>1?12:8,true);if(r[0].S.kaz===s)return r[0].L;let b=null,bv=-1e9;
  for(const n of r.slice(0,zor>1?14:8)){const T=M.kopya(n.S);M.uygula(T,{t:'bitir'},true);let v;if(T.kaz!==null)v=puan(T,s);else{const c=ara(T,1-s,2,false)[0];v=puan(c.S,s)}v=v*.75+n.v*.25;if(v>bv){bv=v;b=n}}return b.L},
 sec(S){const s=M.kim(S),ben=S.U.filter(u=>u.s===s).map(u=>u.id);const rol=r=>ben.some(b=>M.kisi[b].rol===r);
  return S.havuz.slice().sort((a,b)=>f(b)-f(a))[0];function f(id){const k=M.kisi[id];let v=DEGER[id]+Math.random()*4;if(rol(k.rol))v-=2;if(k.men>1&&ben.filter(b=>M.kisi[b].men>1).length>2)v-=3;return v}},
 ozel:S=>{const D={dev:6,kum:6,zelzele:7,anka:6,semender:6,yuzuk:6,pelerin:4,yankesici:4};return S.ozel.slice().sort((a,b)=>D[b]+Math.random()*3-D[a]-Math.random()*3)[0]},
 diz(S){const s=M.kim(S),L=M.dizilecek(S,s),u=L[Math.floor(Math.random()*L.length)],k=M.kisi[u.id],on=s?1:H-2,ar=s?0:H-1;const c=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(M.bolge(s,y)&&M.bos(S,x,y))c.push([x,y]);
  const g=([x,y])=>(k.men===1&&k.rol!=='Şifacı'&&k.rol!=='Destek'?(y===on?4:0):(y===ar?2:1))-Math.abs(x-3)*.7+Math.random()*2;c.sort((a,b)=>g(b)-g(a));return[u,c[0][0],c[0][1]]}};
}
