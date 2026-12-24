'use strict';
{
const OWN=['#b9b2a6','#2f7fd0','#d8432f','#e0a21c'],DK=['#8c8579','#1d5795','#9c2817','#a87408'];
const LG={
 gen(l){const r=seeded(l*977+5);const n=Math.min(5+Math.floor(l/2),11),foes=l>=6&&l%3===0?2:1;const P=[];let g=0;
  const add=(x,y,o,c,s)=>P.push({x,y,o,c,s,cat:0,sel:0});
  add(.5+(r()-.5)*.5,.9,1,12+0,1);if(foes===2){add(.2,.1,2,8+l*.4|0,1);add(.8,.12,3,8+l*.4|0,1)}else add(.5+(r()-.5)*.5,.1,2,9+Math.min(l,18)*.7|0,l>10?2:1);
  while(P.length<n&&g++<900){const x=.12+r()*.76,y=.17+r()*.66;if(P.some(p=>Math.hypot((p.x-x)*.62,p.y-y)<(n>9?.155:.17)))continue;const s=r()<.3?0:r()<.7?1:2;add(x,y,0,4+Math.floor(r()*8)+s*4,s)}
  return{l,P,F:[],t:0,wind:r()*6.283,wt:12,ai:[0,0,2.5,3.2],ct:14}},
 cap:p=>[16,32,50][p.s],
 rate:p=>[.7,1,1.35][p.s],
 speed(S,a){return .19*(1+.55*Math.cos(a-S.wind))},
 send(S,i,j,asp){const p=S.P[i],q=S.P[j],n=Math.floor(p.c/2);if(i===j||n<1)return 0;p.c-=n;for(let k=0;k<n;k++){S.F.push({x:p.x,y:p.y,o:p.o,j,d:(k/6|0)*.16,ox:(k%6-2.5)*.03,ph:Math.random()*6})}return n},
 step(S,dt,asp){S.t+=dt;if((S.wt-=dt)<0){S.wt=12;S.wind+=1.2+Math.random()*2.4}
  if((S.ct-=dt)<0){S.ct=15;const c=S.P.filter(p=>p.o&&!p.cat);if(c.length)pick(c).cat=6}
  for(const p of S.P){if(p.cat>0){p.cat=Math.max(0,p.cat-dt);continue}if(p.o&&p.c<LG.cap(p))p.c=Math.min(LG.cap(p),p.c+LG.rate(p)*dt)}
  const F=S.F;let w=0,hit=[];for(let i=0;i<F.length;i++){const f=F[i];if(f.d>0){f.d-=dt;F[w++]=f;continue}const q=S.P[f.j],dx=(q.x-f.x),dy=(q.y-f.y)*asp,d=Math.hypot(dx,dy),a=Math.atan2(dy,dx),v=LG.speed(S,a)*dt*1.25;
   if(d<v+.02){if(q.o===f.o)q.c++;else{q.c-=1;if(q.c<0){q.o=f.o;q.c=1;q.sel=0;hit.push(f.j)}}continue}f.x+=dx/d*v;f.y+=dy/d*v/asp;f.a=a;F[w++]=f}F.length=w;
  for(const o of[2,3]){if((S.ai[o]-=dt)>0)continue;S.ai[o]=Math.max(1.5,4.4-S.l*.13)+Math.random()*1.2;LG.think(S,o,asp)}return hit},
 think(S,o,asp){const mine=S.P.map((p,i)=>i).filter(i=>S.P[i].o===o);if(!mine.length)return;let best=null;
  S.P.forEach((q,j)=>{if(q.o===o)return;let inc=0;S.F.forEach(f=>{if(f.j===j)inc+=f.o===o?1:q.o===f.o?-1:0});
   const src=mine.filter(i=>S.P[i].c>=6).map(i=>{const p=S.P[i],dx=q.x-p.x,dy=(q.y-p.y)*asp;return{i,n:Math.floor(p.c/2),t:Math.hypot(dx,dy)/(LG.speed(S,Math.atan2(dy,dx))*1.25)}}).sort((a,b)=>a.t-b.t).slice(0,S.l<4?2:3);
   let sum=inc,use=[],T=0;for(const s of src){use.push(s.i);sum+=s.n;T=Math.max(T,s.t);const need=q.c+(q.o?LG.rate(q)*T:0)+1.5;if(sum>=need){const v=(q.s+1)*(q.o===1?1.5:1)/(need*.6+T*2.2+3);if(!best||v>best.v)best={v,use:use.slice(),j};break}}});
  if(best)best.use.forEach(i=>LG.send(S,i,best.j,asp));
  else if(S.l>5){const f=mine.filter(i=>S.P[i].c>=LG.cap(S.P[i])*.9);if(f.length&&mine.length>1){const j=pick(mine);LG.send(S,f[0],j,asp)}}},
 winner(S){const a=new Set();S.P.forEach(p=>p.o&&a.add(p.o));S.F.forEach(f=>a.add(f.o));return a.size===1?[...a][0]:a.has(1)?0:2}
};
OS._guv=LG;
const bird=c=>`<path d="M4 20c6 1 9-2 13-6 5-5 13-4 14 2l5 2-5 2c-1 7-8 10-14 10C10 30 6 26 4 20z" fill="${c}"/><circle cx="28" cy="15" r="1.5" fill="${INK}"/>`;
OS.add({id:'guvercin',name:'Dam Savaşı',cat:'Strateji',c:'#6fb7bf',d:'#2f6f7a',fg:INK,wall:'#7fb9c9',trim:'#2c5a73',aw:'#2f7fd0',
 intro:'Güvercinlerini uçur, mahallenin bütün damlarını al.',
 how:['Mavi damlar senin. Kendi damından bir hedefe sürükle: güvercinlerin yarısı uçar.','Parmağını birkaç mavi damın üstünden geçirip bırakırsan hepsi birlikte saldırır.','Damdaki sayıdan fazla güvercin gönderirsen o dam senin olur.'],
 twist:['Rüzgâr her 12 saniyede yön değiştirir. Arkana alırsan hızlı, karşına alırsan yavaş uçarsın.','Ara sıra bir dama kedi oturur ve orada güvercin çoğalmaz. Saldırmak için en iyi an.'],
 goals:['3 bölüm geç','8 bölüm geç','15 bölüm geç'],redoText:'Bu bölüm baştan başlar, bölüm numaran değişmez.',
 start(ctx){
  const lv=ctx.data.level||1,S=LG.gen(lv),C=ctx.canvas(),k=C.k;let drag=null,fin=false,started=false,time=0;
  const asp=()=>(C.h-70)/C.w,X=x=>x*C.w,Y=y=>46+y*(C.h-70);
  const cat=img('cat',ART.cat().replace(/<svg[^>]*>|<\/svg>/g,''));const bi=OWN.map((c,i)=>img('bird'+i,bird(i?c:'#777')+`<path d="M12 21c5 1 9-1 12-5 1 7-3 10-7 10-3 0-4-2-5-5z" fill="${DK[i]}"/>`,40,36,80));
  const streak=Array.from({length:14},()=>[Math.random(),Math.random(),.5+Math.random()]);
  const R=p=>[23,28,34][p.s]*Math.min(1.25,C.w/390);
  const at=(x,y)=>{let b=-1,bd=1e9;S.P.forEach((p,i)=>{const d=Math.hypot(X(p.x)-x,Y(p.y)-y);if(d<R(p)+16&&d<bd){bd=d;b=i}});return b};
  const clr=()=>S.P.forEach(p=>p.sel=0);
  ctx.pointer(C.c,{down(x,y){if(fin)return;const i=at(x,y);const any=S.P.some(p=>p.sel);if(any&&i>=0&&!S.P[i].sel){fire(i);return}if(i>=0&&S.P[i].o===1){S.P[i].sel=1;drag={x,y,m:0,t:i};sfx('pick')}else clr()},
   move(x,y){if(!drag)return;drag.x=x;drag.y=y;const i=at(x,y);if(i!==drag.t)drag.m=1;drag.t=i;if(i>=0&&S.P[i].o===1&&!S.P[i].sel){S.P[i].sel=1;sfx('pick')}},
   up(x,y,e,c){if(!drag)return;const i=at(x,y);const m=drag.m;drag=null;if(c)return clr();if(m){if(i>=0)fire(i);else clr()}}});
  const fire=j=>{let n=0;started=true;S.P.forEach((p,i)=>{if(p.sel&&p.o===1&&i!==j)n+=LG.send(S,i,j,asp())});clr();if(n)sfx('card')};
  const over=w=>{fin=true;const ok=w===1;if(ok){ctx.data.level=lv+1;ctx.best(lv);[3,8,15].forEach((g,i)=>lv>=g&&ctx.star(i))}OS.persist();ctx.after(700,()=>ctx.end({title:ok?`${lv}. bölüm senin`:'Damlar elden gitti',text:ok?`${Math.round(time)} saniyede bütün damları aldın.`:'Önce yakındaki az güvercinli damları almayı dene.',jeton:ok?5+Math.min(lv/2,8):2,snd:ok?'win':'lose',again:ok?'Sıradaki bölüm':'Tekrar dene'}))};
  const roof=(p,i)=>{const x=X(p.x),y=Y(p.y),r=R(p),c=OWN[p.o],d=DK[p.o];
   k.fillStyle='rgba(43,29,42,.2)';k.beginPath();k.ellipse(x+5,y+r*.95,r*1.1,r*.32,0,0,7);k.fill();
   k.fillStyle='#fbeccb';k.fillRect(x-r*.82,y-r*.1,r*1.64,r);k.fillStyle='rgba(43,29,42,.14)';k.fillRect(x+r*.4,y-r*.1,r*.42,r);
   k.fillStyle=c;k.beginPath();k.moveTo(x-r*1.12,y);k.lineTo(x-r*.55,y-r*.85);k.lineTo(x+r*.55,y-r*.85);k.lineTo(x+r*1.12,y);k.closePath();k.fill();
   k.fillStyle=d;k.beginPath();k.moveTo(x+r*.2,y-r*.85);k.lineTo(x+r*.55,y-r*.85);k.lineTo(x+r*1.12,y);k.lineTo(x+r*.5,y);k.closePath();k.fill();k.fillRect(x-r*1.12,y,r*2.24,4);
   if(p.sel){k.strokeStyle='#fff';k.lineWidth=4;k.beginPath();k.arc(x,y,r*1.42,0,7);k.stroke()}
   k.fillStyle=INK;k.font=`${Math.round(r*.62)}px Paytone,sans-serif`;k.textAlign='center';k.textBaseline='middle';k.fillText(Math.floor(p.c),x,y+r*.5);
   if(p.o&&p.c>=LG.cap(p)-.5){k.fillStyle='#fff';k.font='700 11px Figtree,sans-serif';k.fillText('dolu',x,y-r*.42)}
   if(p.cat>0&&cat.complete)k.drawImage(cat,x-r*.5,y-r*1.55,r,r)};
  ctx.loop(dt=>{if(!fin){if(started||ctx.data.plays>3){time+=dt;const hit=LG.step(S,dt,asp());hit.forEach(j=>sfx(S.P[j].o===1?'good':'bad'));const w=LG.winner(S);if(w)over(w)}}else LG.step(S,dt*.3,asp());
    const cx=Math.cos(S.wind),sy=Math.sin(S.wind);streak.forEach(s=>{s[0]=(s[0]+cx*dt*.12*s[2]+1)%1;s[1]=(s[1]+sy*dt*.1*s[2]+1)%1});
    const n=[0,0,0,0];S.P.forEach(p=>n[p.o]++);ctx.hud([['Bölüm',lv],['Senin',n[1]+'/'+S.P.length],['Rakip',n[2]+n[3]]])},
  ()=>{k.clearRect(0,0,C.w,C.h);k.fillStyle='#8cc7c9';k.fillRect(0,0,C.w,C.h);
   k.strokeStyle='#7ab6ba';k.lineWidth=20;k.beginPath();k.moveTo(-10,C.h*.36);k.bezierCurveTo(C.w*.3,C.h*.28,C.w*.6,C.h*.46,C.w+10,C.h*.34);k.moveTo(-10,C.h*.7);k.bezierCurveTo(C.w*.4,C.h*.78,C.w*.6,C.h*.62,C.w+10,C.h*.74);k.stroke();
   k.strokeStyle='rgba(255,255,255,.55)';k.lineWidth=2.5;k.lineCap='round';k.beginPath();streak.forEach(s=>{const x=s[0]*C.w,y=s[1]*C.h,L=16*s[2]+8;k.moveTo(x,y);k.lineTo(x-Math.cos(S.wind)*L,y-Math.sin(S.wind)*L)});k.stroke();
   if(drag){k.strokeStyle='rgba(255,255,255,.9)';k.lineWidth=5;k.setLineDash([2,10]);k.beginPath();S.P.forEach(p=>{if(p.sel){k.moveTo(X(p.x),Y(p.y));k.lineTo(drag.x,drag.y)}});k.stroke();k.setLineDash([])}
   S.P.forEach(roof);
   const t=performance.now()/90;S.F.forEach(f=>{if(f.d>0)return;const x=X(f.x+f.ox),y=Y(f.y)+Math.sin(t+f.ph)*3+f.ox*70;const m=bi[f.o];if(!m.complete)return;k.save();k.translate(x,y);if(Math.cos(f.a||0)<0)k.scale(-1,1);k.scale(1,.8+.25*Math.sin(t+f.ph));k.drawImage(m,-10,-9,20,18);k.restore()});
   // rüzgâr gülü
   k.save();k.translate(30,26);k.fillStyle=DK[1];k.beginPath();k.arc(0,0,19,0,7);k.fill();k.rotate(S.wind);k.fillStyle='#fff';k.beginPath();k.moveTo(13,0);k.lineTo(-7,-8);k.lineTo(-3,0);k.lineTo(-7,8);k.closePath();k.fill();k.restore();
   k.fillStyle=INK;k.font='700 14px Figtree,sans-serif';k.textAlign='left';k.textBaseline='middle';k.fillText(`Rüzgâr · ${Math.ceil(S.wt)} sn`,56,26);
   if(!started){k.textAlign='center';k.font='800 15px Figtree,sans-serif';k.fillText('Mavi damdan hedefe sürükle',C.w/2,C.h-10)}});
  ctx._S=S;ctx._asp=asp;ctx._send=(i,j)=>{started=true;LG.send(S,i,j,asp())};
 }});
}
