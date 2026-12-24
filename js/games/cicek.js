'use strict';
{
/* 0 lale 1 papatya 2 lavanta 3 ayçiçeği 4 gül */
const T=[{n:'Lale',d:3.2,r:1.7,rg:2.3,c:'#e23a55'},{n:'Papatya',d:3.2,r:.95,rg:2.1,sp:.85,c:'#ffffff'},{n:'Lavanta',d:1.8,r:1.1,rg:2.5,sl:1.6,c:'#8d62c9'},{n:'Ayçiçeği',d:2.2,r:1,rg:2,gold:4,c:'#f7b916'},{n:'Gül',d:12,r:.52,rg:2.9,big:1,c:'#c9284f'}];
const CN=4,RN=5,MAXL=7;
/* yol: hücre birimiyle, ızgara (0..4, 0..5) */
const PT=[[-.55,5.7],[-.55,-.55],[4.55,-.55],[4.55,5.7]];const SEG=PT.slice(1).map((p,i)=>Math.hypot(p[0]-PT[i][0],p[1]-PT[i][1])),LEN=SEG.reduce((a,b)=>a+b);
const at=d=>{let i=0;while(i<SEG.length-1&&d>SEG[i]){d-=SEG[i];i++}const t=d/SEG[i];return[PT[i][0]+(PT[i+1][0]-PT[i][0])*t,PT[i][1]+(PT[i+1][1]-PT[i][1])*t]};
const LG={T,LEN,
 fresh:()=>({pl:Array(20).fill(null),gold:75,buy:0,wave:0,hp:10,E:[],q:[],qt:0,sh:[],rest:0,on:false,kill:0}),
 cost:S=>10+S.buy*3,
 nb(i){const x=i%CN,y=i/CN|0,r=[];x&&r.push(i-1);x<CN-1&&r.push(i+1);y&&r.push(i-CN);y<RN-1&&r.push(i+CN);return r},
 bon(S,i){const t=S.pl[i].t,s=new Set();LG.nb(i).forEach(j=>S.pl[j]&&S.pl[j].t!==t&&s.add(S.pl[j].t));return s.size},
 add(S){const f=S.pl.map((p,i)=>p?-1:i).filter(i=>i>=0);const c=LG.cost(S);if(!f.length||S.gold<c)return-1;S.gold-=c;S.buy++;const i=pick(f);S.pl[i]={t:rnd(5),l:1,cd:0};return i},
 drop(S,a,b){const p=S.pl[a],q=S.pl[b];if(!p||a===b)return 0;if(!q){S.pl[b]=p;S.pl[a]=null;return 1}if(q.t===p.t&&q.l===p.l&&p.l<MAXL){q.l++;S.pl[a]=null;return 2}S.pl[a]=q;S.pl[b]=p;return 1},
 sell(S,a){const p=S.pl[a];if(!p)return 0;const g=6*Math.pow(2,p.l-1);S.pl[a]=null;S.gold+=g;return g},
 start(S){S.wave++;S.on=true;const w=S.wave,hp=6*Math.pow(1.21,w-1)+w*3;const boss=w%5===0,n=boss?5+w/5:7+Math.min(w,16);S.q=[];
  for(let i=0;i<n;i++){const f=w>2&&i%4===3;S.q.push({hp:hp*(f?.6:1),m:hp*(f?.6:1),v:f?1.05:.62,k:f?1:0,g:f?.9:.55})}if(boss)S.q.push({hp:hp*9,m:hp*9,v:.4,k:2,g:1});S.qt=.3},
 dmg(p){return T[p.t].d*Math.pow(2.15,p.l-1)},
 step(S,dt){const ev=[];if(!S.on)return ev;
  if(S.q.length&&(S.qt-=dt)<=0){const e=S.q.shift();S.qt=e.g;e.d=0;e.s=0;S.E.push(e)}
  for(const e of S.E){e.s=Math.max(0,e.s-dt);e.d+=e.v*(e.s>0?.5:1)*dt;[e.x,e.y]=at(e.d);if(e.d>=LEN){e.hp=0;e.out=1;S.hp-=e.k===2?4:1;ev.push(['leak'])}}
  S.pl.forEach((p,i)=>{if(!p||(p.cd-=dt)>0)return;const t=T[p.t],x=i%CN+.5,y=(i/CN|0)+.5;let b=null;for(const e of S.E){if(e.hp<=0||Math.hypot(e.x-x,e.y-y)>t.rg)continue;if(!b||(t.big?e.hp>b.hp:t.sl?(e.s<b.s||(e.s===b.s&&e.d>b.d)):e.d>b.d))b=e}
   if(!b){p.cd=0;return}p.cd=1/(t.r*(1+.15*LG.bon(S,i)));p.k=.15;S.sh.push({x,y,e:b,t:p.t,d:LG.dmg(p),l:p.l})});
  let w=0;for(const s of S.sh){const e=s.e,dx=e.x-s.x,dy=e.y-s.y,d=Math.hypot(dx,dy),v=9*dt;if(e.out)continue;if(d<=v){const hit=T[s.t].sp?S.E.filter(o=>o.hp>0&&Math.hypot(o.x-e.x,o.y-e.y)<T[s.t].sp):[e];hit.forEach(o=>{if(o.hp<=0)return;o.hp-=s.d;o.h=.1;if(T[s.t].sl)o.s=T[s.t].sl;if(o.hp<=0){const g=o.k===2?35:1.6+S.wave*.16;S.gold+=g;S.kill++;ev.push(['kill',o.x,o.y,o.k])}});if(T[s.t].sp)ev.push(['boom',e.x,e.y]);continue}s.x+=dx/d*v;s.y+=dy/d*v;S.sh[w++]=s}S.sh.length=w;
  S.E=S.E.filter(e=>e.hp>0);if(S.hp<=0){S.on=false;ev.push(['over'])}
  else if(!S.q.length&&!S.E.length){S.on=false;S.sh=[];let g=12+S.wave*2;S.pl.forEach(p=>{if(p&&T[p.t].gold)g+=T[p.t].gold*Math.pow(1.9,p.l-1)});g=Math.round(g);S.gold+=g;ev.push(['clear',g])}
  return ev}
};
OS._cicek=LG;
OS.add({id:'cicek',name:'Bahçe Nöbeti',cat:'Strateji',c:'#6ba84f',d:'#36682a',wall:'#e8b84a',trim:'#7a5418',aw:'#5d9c45',
 intro:'Çiçek dik, birleştir, salyangozları bahçeden geçirme.',
 how:['Tohum al: rastgele bir çiçek boş bir saksıya dikilir.','Aynı tür ve aynı seviye iki çiçeği üst üste sürükle, bir seviye büyüsün. Boş saksıya sürükleyip yerini değiştir.','Lale hızlı, papatya alan, lavanta yavaşlatır, ayçiçeği altın verir, gül en güçlüye vurur.'],
 twist:['Komşuluk önemli: bir çiçek, yanındaki her farklı tür için %15 daha hızlı atar. Dizilişi sen kurarsın.','Çiçeği sepete sürükleyip satabilirsin. Dalgayı ne zaman başlatacağına da sen karar verirsin.'],
 goals:['5. dalgayı geç','12. dalgayı geç','20. dalgayı geç'],
 start(ctx){
  const S=ctx.saved||LG.fresh();S.E=[];S.q=[];S.sh=[];S.on=false;
  const col=h('div.cic'),bar=h('div.tools');const C=ctx.canvas(),k=C.k;
  const bb=h('button.tool'),bw=h('button.tool'),bx=h('div.tool.bin',{html:ART.ui.bin+'Sat'}),b2=h('button.tool','1×');bar.append(bx,bb,bw,b2);col.append(bar);ctx.stage.append(col);
  let u=0,ox=0,oy=0,drag=null,fin=false,fx=[],sp=1;
  const fl=ART.flower.map((f,i)=>img('fl'+i,f));
  const snail=(c,d)=>`<path d="M4 52c0-6 4-8 8-8V26l-4-10M12 26l4-11" fill="none" stroke="#e7c48a" stroke-width="5" stroke-linecap="round"/><path d="M4 54c2-10 10-12 16-8l36 2c6 2 6 8 2 8H8c-3 0-4-1-4-2z" fill="#e7c48a"/><circle cx="36" cy="33" r="20" fill="${c}"/><path d="M36 33c4-4 10 0 8 6-3 8-16 7-19-2-3-11 9-20 20-15" fill="none" stroke="${d}" stroke-width="5" stroke-linecap="round"/><circle cx="8" cy="15" r="3" fill="${INK}"/><circle cx="17" cy="14" r="3" fill="${INK}"/>`;
  const sn=[img('sn0',snail('#c97a3b','#8f4b1b')),img('sn1',snail('#4aa3b5','#23697a')),img('sn2',snail('#8b3fa0','#571d69'))];
  C.onsize=()=>{const H=C.h-78;u=Math.min(C.w/6.05,H/6.55,92);ox=(C.w-4*u)/2;oy=(H-5.3*u)/2+u*.42};C.onsize();
  const cell=(x,y)=>{const a=Math.floor((x-ox)/u),b=Math.floor((y-oy)/u);return a>=0&&a<CN&&b>=0&&b<RN?b*CN+a:-1};
  const inBin=e=>{const r=bx.getBoundingClientRect();return e.clientX>r.left-8&&e.clientX<r.right+8&&e.clientY>r.top-14&&e.clientY<r.bottom+20};
  const ui=()=>{ctx.hud([['Dalga',S.wave+(S.on||!S.wave?0:0)],['Can',Math.max(0,S.hp)],['Altın',Math.floor(S.gold)]]);const c=LG.cost(S);const t=`Tohum · ${c}`;if(bb.textContent!==t)bb.textContent=t;bb.disabled=S.gold<c||S.pl.every(p=>p);const w=S.on?'Dalga sürüyor':`${S.wave+1}. dalga`;if(bw.textContent!==w)bw.textContent=w;bw.disabled=S.on;bw.classList.toggle('on',!S.on)};
  const sv=()=>{if(!S.on)ctx.save(S)};
  bb.addEventListener('pointerdown',()=>{if(fin||ctx.paused)return;const i=LG.add(S);if(i<0)return sfx('bad');sfx('place');fx.push({x:i%CN+.5,y:(i/CN|0)+.5,t:.3,r:1});sv();ui()});
  bw.addEventListener('click',()=>{if(S.on||fin)return;if(!S.pl.some(p=>p)){OS.toast('Önce bir tohum al');return}LG.start(S);sfx('good');ui()});
  b2.addEventListener('click',()=>{sp=sp===1?2:1;b2.textContent=sp+'×';b2.classList.toggle('on',sp===2);sfx('tap')});
  ctx.pointer(C.c,{down(x,y){const i=cell(x,y);if(i>=0&&S.pl[i]){drag={i,x,y,sx:x,sy:y};sfx('pick')}},move(x,y,e){if(drag){drag.x=x;drag.y=y;bx.classList.toggle('on',inBin(e))}},
   up(x,y,e,c){if(!drag)return;const i=drag.i;drag=null;bx.classList.remove('on');if(c)return;if(inBin(e)){const g=LG.sell(S,i);if(g){sfx('coin');ctx.fly(C.w*.2,C.h-90,'+'+g,'#ffe07a')}}else{const j=cell(x,y);if(j>=0){const r=LG.drop(S,i,j);if(r===2){sfx('great');fx.push({x:j%CN+.5,y:(j/CN|0)+.5,t:.4,r:1.3})}else if(r)sfx('place')}}sv();ui()}});
  const over=()=>{fin=true;ctx.clear();const w=S.wave-1;ctx.after(500,()=>ctx.end({title:'Bahçe yenildi',score:w,label:'Geçilen dalga',text:`${S.kill} salyangoz durdurdun.`,jeton:w*1.3,snd:'lose'}))};
  let ut=0;
  ctx.loop(dt=>{for(let q=0;q<sp;q++)for(const e of LG.step(S,dt)){if(e[0]==='kill'){fx.push({x:e[1],y:e[2],t:.3,r:e[3]===2?1.6:.7});sfx('pop')}else if(e[0]==='boom')fx.push({x:e[1],y:e[2],t:.2,r:.85});else if(e[0]==='leak')sfx('bad');else if(e[0]==='clear'){sfx('good');OS.toast(`${S.wave}. dalga geçti, +${e[1]} altın`);[5,12,20].forEach((g,i)=>S.wave>=g&&ctx.star(i));sv()}else if(e[0]==='over')over()}
   fx=fx.filter(f=>(f.t-=dt)>0);if((ut+=dt)>.12){ut=0;ui()}},
  ()=>{k.clearRect(0,0,C.w,C.h);const P=(x,y)=>[ox+x*u,oy+y*u];
   k.lineJoin='round';k.lineCap='butt';for(const[w,c]of[[.86,'#36682a'],[.74,'#d9b77c'],[.5,'#e6c994']]){k.strokeStyle=c;k.lineWidth=u*w;k.beginPath();k.moveTo(...P(PT[0][0],9));PT.forEach(p=>k.lineTo(...P(...p)));k.lineTo(...P(PT[3][0],9));k.stroke()}
   for(let i=0;i<20;i++){const[x,y]=P(i%CN+.5,(i/CN|0)+.5);k.fillStyle='#5b9442';k.beginPath();k.roundRect?k.roundRect(x-u*.45,y-u*.45,u*.9,u*.9,u*.16):k.rect(x-u*.45,y-u*.45,u*.9,u*.9);k.fill();k.fillStyle='#4a7d35';k.beginPath();k.ellipse(x,y+u*.27,u*.3,u*.1,0,0,7);k.fill()}
   const hv=drag?cell(drag.x,drag.y):-1;
   if(drag){const p=S.pl[drag.i];S.pl.forEach((q,i)=>{if(q&&p&&i!==drag.i&&q.t===p.t&&q.l===p.l){const[x,y]=P(i%CN+.5,(i/CN|0)+.5);k.strokeStyle='#ffe07a';k.lineWidth=4;k.beginPath();k.arc(x,y,u*.44,0,7);k.stroke()}});
     if(hv>=0&&p){const[x,y]=P(hv%CN+.5,(hv/CN|0)+.5);k.strokeStyle='rgba(255,255,255,.8)';k.lineWidth=2;k.beginPath();k.arc(x,y,T[p.t].rg*u,0,7);k.stroke()}}
   const fd=(p,x,y,s)=>{const m=fl[p.t];if(m.complete)k.drawImage(m,x-s/2,y-s/2,s,s);k.fillStyle=INK;k.beginPath();k.arc(x+s*.36,y+s*.34,s*.21,0,7);k.fill();k.fillStyle='#fff';k.font=`${Math.round(s*.27)}px Paytone,sans-serif`;k.textAlign='center';k.textBaseline='middle';k.fillText(p.l,x+s*.36,y+s*.35)};
   S.pl.forEach((p,i)=>{if(!p||(drag&&drag.i===i))return;const[x,y]=P(i%CN+.5,(i/CN|0)+.5);p.k=Math.max(0,(p.k||0)-.016);const b=LG.bon(S,i);fd(p,x,y-(p.k>0?3:0),u*(.7+Math.min(p.l,6)*.025));k.fillStyle='#ffe07a';for(let q=0;q<b;q++){k.beginPath();k.arc(x-u*.34+q*u*.13,y-u*.37,u*.045,0,7);k.fill()}});
   for(const e of S.E){const[x,y]=P(e.x,e.y),s=u*(e.k===2?1:.6),m=sn[e.k];const up=e.d<SEG[0],dn=e.d>SEG[0]+SEG[1];k.save();k.translate(x,y);if(up||dn)k.scale(up?1:-1,1);else k.scale(-1,1);if(e.h>0){e.h-=.016;k.globalAlpha=.6}if(m.complete)k.drawImage(m,-s/2,-s/2,s,s);k.restore();
     if(e.s>0){k.fillStyle='rgba(141,98,201,.5)';k.beginPath();k.arc(x,y,s*.5,0,7);k.fill()}k.fillStyle=INK;k.fillRect(x-s*.4,y-s*.62,s*.8,5);k.fillStyle='#ff6b57';k.fillRect(x-s*.4+1,y-s*.62+1,Math.max(0,(s*.8-2)*e.hp/e.m),3)}
   for(const s of S.sh){const[x,y]=P(s.x,s.y);k.fillStyle=T[s.t].c;k.strokeStyle=INK;k.lineWidth=1.5;k.beginPath();k.arc(x,y,3.5+s.l*.7,0,7);k.fill();k.stroke()}
   for(const f of fx){const[x,y]=P(f.x,f.y);k.strokeStyle=`rgba(255,255,255,${clamp(f.t*3,0,1)})`;k.lineWidth=4;k.beginPath();k.arc(x,y,u*f.r*(1-f.t*1.8)*.7+2,0,7);k.stroke()}
   if(drag&&S.pl[drag.i])fd(S.pl[drag.i],drag.x,drag.y-26,u*.95)});
  ui();ctx._S=S;
 }});
}
