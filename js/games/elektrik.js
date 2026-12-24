'use strict';
{
/* yön bitleri: 1 yukarı 2 sağ 4 aşağı 8 sol */
const rot=(m,k)=>{for(k&=3;k--;)m=(m<<1&15)|(m>>3);return m};
const cfg=l=>{const w=Math.min(3+(l>=2)+(l>=4)+(l>=10)+(l>=20),7),hh=Math.min(4+(l>=3)+(l>=5)+(l>=7)+(l>=14)+(l>=24),9);return{w,h:hh,pairs:l<3?0:Math.min(1+Math.floor((l-1)/3),6),fix:l<6?0:Math.min(Math.floor(l/4),6)}};
const DX=[0,1,0,-1],DY=[-1,0,1,0];
const LG={cfg,rot,
 gen(l){const c=cfg(l),r=seeded(l*6151+77),N=c.w*c.h,m=Array(N).fill(0);const src=(c.h>>1)*c.w+(c.w>>1);
  const inn=new Set([src]),fr=[];const push=i=>{for(let d=0;d<4;d++){const x=i%c.w+DX[d],y=(i/c.w|0)+DY[d];if(x>=0&&x<c.w&&y>=0&&y<c.h)fr.push([i,d,y*c.w+x])}};push(src);
  while(inn.size<N){const k=r()<.55?fr.length-1-Math.floor(r()*Math.min(4,fr.length)):Math.floor(r()*fr.length);const[a,d,b]=fr.splice(k,1)[0];if(inn.has(b))continue;const deg=[1,2,4,8].filter(z=>m[a]&z).length;if(deg>=3)continue;m[a]|=1<<d;m[b]|=1<<((d+2)&3);inn.add(b);push(b);if(!fr.length)break}
  if(inn.size<N)return LG.gen(l+1000);
  const g=Array(N).fill(0),fix=Array(N).fill(0);const idx=shuffle([...Array(N).keys()].filter(i=>m[i]!==5&&m[i]!==10),r);let gi=1;
  for(let p=0;p<c.pairs;p++){const k=l>=12&&p%2?3:2;for(let q=0;q<k&&idx.length;q++)g[idx.pop()]=gi;gi++}
  for(let q=0;q<c.fix&&idx.length;q++)fix[idx.pop()]=1;
  const gr=Array.from({length:gi},()=>1+Math.floor(r()*3));let par=0;const seen=new Set();
  const o=m.map((x,i)=>{if(fix[i])return 0;const k=g[i]?gr[g[i]]:Math.floor(r()*4);let need=0;while(rot(rot(x,k),need)!==x)need++;if(g[i]){if(!seen.has(g[i])){seen.add(g[i]);par+=(4-k)&3}}else par+=need;return k});
  return{lv:l,w:c.w,h:c.h,m:m.map((x,i)=>rot(x,o[i])),sol:o,g,fix,src,mv:0,par,turn:Array(N).fill(0)}},
 lit(S){const on=new Set([S.src]),q=[S.src];while(q.length){const i=q.pop();for(let d=0;d<4;d++){if(!(S.m[i]>>d&1))continue;const x=i%S.w+DX[d],y=(i/S.w|0)+DY[d];if(x<0||x>=S.w||y<0||y>=S.h)continue;const j=y*S.w+x;if(!on.has(j)&&S.m[j]>>((d+2)&3)&1){on.add(j);q.push(j)}}}return on},
 turn(S,i){if(S.fix[i])return null;const L=S.g[i]?S.g.map((x,k)=>x===S.g[i]?k:-1).filter(k=>k>=0):[i];L.forEach(k=>{S.m[k]=rot(S.m[k],1);S.turn[k]++;S.sol[k]=(S.sol[k]+1)&3});S.mv++;return L}
};
OS._elek=LG;
const GC=['','#ff8f5c','#6fd0c0','#f58bb8','#a9cf5c','#b79cf0','#f0d35c'];
OS.add({id:'elektrik',name:'Devre',cat:'Bulmaca',c:'#2f3f63',d:'#1b2742',wall:'#d9cbb0',trim:'#2f3f63',aw:'#f2b632',
 intro:'Kabloları çevir, mahallenin bütün lambalarını yak.',
 how:['Bir karoya dokun, çeyrek tur döner.','Elektrik ortadaki trafodan çıkar. Bağlı kablolar sarı yanar.','Bütün lambalar yanınca bölüm biter. Ne kadar az hamle, o kadar iyi.'],
 twist:['Aynı renk köşeli karolar ikizdir: birini çevirince hepsi birlikte döner.','Vidalı karolar dönmez. Onlar zaten doğru yerde, yani sana ipucudur.'],
 goals:['5 bölüm geç','15 bölüm geç','30 bölüm geç'],redoText:'Bu bölüm baştan kurulur, bölüm numaran değişmez.',
 start(ctx){
  const lv=ctx.data.level||1,S=ctx.saved&&ctx.saved.lv===lv?ctx.saved:LG.gen(lv);S.lv=lv;let busy=false;
  const col=h('div.col'),msg=h('div.msg'),bd=h('div.eboard'),tools=h('div.tools');const hint=h('button.tool',{html:ART.ui.bulb+'<span></span>'});tools.append(hint);col.append(msg,bd,tools);ctx.stage.append(col);
  const line=(m)=>{let p='';if(m&1)p+='M32 32V0';if(m&2)p+='M32 32H64';if(m&4)p+='M32 32V64';if(m&8)p+='M32 32H0';return p};
  const base=S.m.map((m,i)=>rot(m,(4-(S.turn[i]&3))&3)); // çizim açısı sıfırken maske
  const cells=S.m.map((_,i)=>{const m=base[i],leafy=[1,2,4,8].includes(m)&&i!==S.src;const b=h('button.ec',{'aria-label':'Karo '+(i+1),on:{pointerdown(){tap(i)}}},[h('div.w',{html:svg(64,64,`<path d="${line(m)}" fill="none" stroke="#141c30" stroke-width="17"/><circle cx="32" cy="32" r="8.5" fill="#141c30"/><path class="wire" d="${line(m)}" fill="none" stroke-width="9"/><circle class="hub" cx="32" cy="32" r="4.5"/>`)}),
     h('div.tp',{html:svg(64,64,i===S.src?`<rect x="15" y="13" width="34" height="38" rx="5" fill="#d8432f" stroke="#141c30" stroke-width="3"/><path d="M35 18l-9 15h7l-3 13 10-17h-7z" fill="#ffe07a"/>`:leafy?`<circle class="glow" cx="32" cy="32" r="22"/><path class="lamp" d="M32 17c9 0 14 6 14 13 0 6-4 8-5 13H23c-1-5-5-7-5-13 0-7 5-13 14-13z" stroke="#141c30" stroke-width="3"/><path d="M25 43h14v6H25z" fill="#8b93a8" stroke="#141c30" stroke-width="2.5"/>`:`<circle class="hub" cx="32" cy="32" r="7"/>`)})]);
     if(S.g[i])b.style.setProperty('--g',GC[(S.g[i]-1)%6+1]),b.classList.add('tw');if(S.fix[i]){b.classList.add('fx');b.append(h('div.scr',{html:'<i></i><i></i><i></i><i></i>'}))}bd.append(b);return b});
  const draw=()=>{const on=LG.lit(S);cells.forEach((b,i)=>{b.firstChild.style.transform=`rotate(${S.turn[i]*90}deg)`;b.classList.toggle('on',on.has(i))});ctx.hud([['Bölüm',lv],['Hamle',S.mv],['Hedef',S.par]]);const t=`İpucu · 5 jeton`;hint.lastChild.textContent=t;hint.disabled=OS.db.jeton<5;return on.size===S.m.length};
  const win=()=>{busy=true;ctx.clear();ctx.data.level=lv+1;ctx.best(lv);[5,15,30].forEach((g,i)=>lv>=g&&ctx.star(i));OS.persist();const good=S.mv<=S.par+2;ctx.after(750,()=>ctx.end({title:'Mahalle aydınlandı',text:`${S.mv} hamle, hedef ${S.par}. ${good?'Usta işi, fazladan jeton senin.':'Hedefe yaklaşırsan fazladan jeton var.'}`,jeton:4+Math.min(lv/5,6)+(good?4:0),again:'Sıradaki bölüm'}))};
  const tap=i=>{if(busy||ctx.paused)return;const L=LG.turn(S,i);if(!L){sfx('bad');msg.textContent='Bu karo vidalı, dönmez.';return}sfx('tap');msg.textContent='';if(draw())win();else ctx.save(S)};
  hint.addEventListener('click',()=>{if(busy||OS.db.jeton<5)return;const w=S.m.map((_,i)=>i).filter(i=>!S.fix[i]&&S.sol[i]&&rot(S.m[i],(4-S.sol[i])&3)!==S.m[i]);if(!w.length)return;OS.db.jeton-=5;const i=pick(w);while(S.sol[i]&3)LG.turn(S,i);cells[i].classList.add('hintd');setTimeout(()=>cells[i].classList.remove('hintd'),900);sfx('good');if(draw())win();else ctx.save(S)});
  ctx.fit((w,hh)=>{const s=Math.floor(Math.min((Math.min(w,560)-20)/S.w,(hh-120)/S.h,84));bd.style.cssText=`grid-template-columns:repeat(${S.w},${s}px);grid-auto-rows:${s}px`});
  draw();msg.textContent=lv===1?'Karolara dokunup kabloları trafoya bağla.':lv===3?'Aynı renk köşeli karolar birlikte döner.':lv===6?'Vidalı karolar dönmez ama doğru yerdedir.':'';ctx._S=S;ctx._tap=tap;
 }});
}
