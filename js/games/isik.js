'use strict';
{
/* yönler: 0 yukarı 1 sağ 2 aşağı 3 sol. renk bitleri: 1 kırmızı 2 yeşil 4 mavi. ayna o: 0 "/" 1 "\" */
const DX=[0,1,0,-1],DY=[-1,0,1,0],bend=(o,d)=>o?3-d:d^1;
const COL=['#5a5478','#ff5a4d','#5fe07a','#ffe14d','#5a9bff','#ff7ae0','#5ff0f0','#ffffff'];
const cfg=l=>({w:l<4?5:6,h:l<3?6:l<9?7:8,ne:l<3?1:l<14?2:3,bend:l<2?1:l<8?2:3,split:l<6?0:l<16?1:2,hand:l<5?0:l<9?1:l<15?2:l<24?3:4,mix:l<4?0:l<20?1:2,wall:l<3?1:3+l%3,decoy:l<3?0:l<10?1:2});
const LG={cfg,
 trace(S){const hit={},seg=[],seen=new Set(),q=[];S.g.forEach((c,i)=>c&&c.t==='e'&&q.push([i,c.d,c.c]));
  while(q.length){let[i,d,c]=q.pop();let a=i;for(;;){const x=i%S.w+DX[d],y=(i/S.w|0)+DY[d];if(x<0||x>=S.w||y<0||y>=S.h){seg.push([a,i,c,d,1]);break}i=y*S.w+x;const o=S.g[i];if(!o)continue;seg.push([a,i,c,d,0]);if(o.t==='t')hit[i]=(hit[i]||0)|c;if(o.t!=='m')break;const k=i+'.'+d+'.'+c;if(seen.has(k))break;seen.add(k);if(o.s)q.push([i,d,c]);d=bend(o.o,d);a=i}}
  return{hit,seg}},
 won(S){const{hit}=LG.trace(S);return S.g.every((c,i)=>!c||c.t!=='t'||hit[i]===c.c)},
 build(c,r){const N=c.w*c.h,g=Array(N).fill(null),used=new Set(),ri=n=>Math.floor(r()*n);const cs=shuffle([1,2,4],r).slice(0,c.ne),q=[];
  for(const col of cs){const e=ri(4),x=e===1?0:e===3?c.w-1:ri(c.w),y=e===2?0:e===0?c.h-1:ri(c.h),i=y*c.w+x;if(g[i]||used.has(i))return null;g[i]={t:'e',d:e,c:col};let sp=c.split;q.push({i,d:e,c:col,b:0});
   while(q.length){const w=q.pop();let i=w.i,d=w.d,b=w.b,run=0,lim=1+ri(4);for(let g0=0;;g0++){if(g0>60)return null;const x=i%c.w+DX[d],y=(i/c.w|0)+DY[d];if(x<0||x>=c.w||y<0||y>=c.h)return null;i=y*c.w+x;run++;const o=g[i];if(o){if(o.t==='t'){if(b<1||o.c&w.c)return null;o.c|=w.c;break}if(o.t!=='m')return null;if(o.s)return null;d=bend(o.o,d);b++;run=0;lim=1+ri(4);continue}
      if(used.has(i)){continue}if(run>=lim||x+DX[d]<0||x+DX[d]>=c.w||y+DY[d]<0||y+DY[d]>=c.h){if(b>=c.bend){g[i]={t:'t',c:w.c};break}const s=sp>0&&r()<.5&&b<c.bend;if(s)sp--;g[i]={t:'m',o:ri(2),s:s?1:0};if(s)q.push({i,d,c:w.c,b:b+1});d=bend(g[i].o,d);b++;run=0;lim=1+ri(4)}else used.add(i)}}}
  return{w:c.w,h:c.h,g,used}},
 gen(l){const c=cfg(l),r=seeded(l*9173+31);let best=null,bs=-1;for(let t=0;t<6000&&t<(best?2500:6000);t++){const S=LG.build(c,r);if(!S||!LG.won(S))continue;const T=S.g.filter(x=>x&&x.t==='t'),M=S.g.filter(x=>x&&x.t==='m');const mix=T.filter(x=>[3,5,6,7].includes(x.c)).length,sp=M.filter(m=>m.s).length;
   const need=c.hand+Math.min(1+(l>>2),3);if(M.length-sp<need||M.length>4+l*.7+c.ne)continue;const sc=Math.min(mix,c.mix)*4+Math.min(sp,c.split)*2+Math.min(M.length,10)*.3+r();if(sc>bs){bs=sc;best=S}if(mix>=c.mix&&sp>=c.split&&t>600)break}
  if(!best)return LG.gen(l+500);const S=best;/* boş yerlere duvar ve şaşırtma aynaları */const free=shuffle(S.g.map((x,i)=>x||S.used.has(i)?-1:i).filter(i=>i>=0),r);for(let i=0;i<c.decoy&&free.length;i++)S.g[free.pop()]={t:'m',o:Math.floor(r()*2),s:0,dc:1};for(let i=0;i<c.wall&&free.length;i++)S.g[free.pop()]={t:'w'};
  S.sol={};S.hand=0;S.free=[];S.mv=0;S.lv=l;S.used=undefined;const ms=S.g.map((x,i)=>x&&x.t==='m'&&!x.dc?i:-1).filter(i=>i>=0);ms.forEach(i=>S.sol[i]=S.g[i].o);
  const base=JSON.stringify(S.g);for(let t=0;t<60;t++){S.g=JSON.parse(base);S.hand=0;S.need=[];const o=shuffle(ms.filter(i=>!S.g[i].s),r);for(let k=0;k<c.hand&&k<o.length;k++){S.g[o[k]]=null;S.hand++;S.need.push(o[k])}let w=0;S.g.forEach((x,i)=>{if(x&&x.t==='m'){if(r()<.62)x.o^=1;if(!x.dc&&x.o!==S.sol[i])w++}});if(!LG.won(S)&&w+S.hand>=Math.min(2,ms.length))break}return S}
};
OS._isik=LG;
ART.icon.isik=`<rect width="64" height="64" fill="#2a2350"/><path d="M0 46h30" stroke="#ff5a4d" stroke-width="6"/><path d="M30 46V0" stroke="#ff5a4d" stroke-width="6"/><path d="M64 18H30" stroke="#5a9bff" stroke-width="6"/><path d="M18 58l24-24" stroke="#eef4ff" stroke-width="8" stroke-linecap="round"/><path d="M20 58l24-24" stroke="#8fa4d8" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="16" r="12" fill="#ff7ae0" stroke="#fff" stroke-width="3"/>`;
OS.add({id:'isik',name:'Işık Ustası',cat:'Işık bulmacası',c:'#4a3d8f',d:'#2a2350',wall:'#8f86c9',trim:'#2a2350',aw:'#ff7ae0',
 intro:'Aynaları çevir, renkli ışıkları karıştır, bütün lambaları doğru renkte yak.',
 how:['Bir aynaya dokun, yön değiştirir.','Alttaki rafta ayna varsa boş bir kareye sürükle. Yanlış yere koyduysan geri taşıyabilirsin.','Lambanın altındaki noktalar hangi renk ışıkları istediğini söyler.','Yarı saydam ayna ışığı ikiye böler: biri düz gider, biri döner.'],
 twist:['Işıklar boya gibi değil, gerçek ışık gibi karışır: kırmızı ile yeşil sarı, üçü birden beyaz olur.','Aynaların bir kısmı elinde. Nereye koyacağını kendin bulursun.'],
 goals:['6 bölüm geç','18 bölüm geç','40 bölüm geç'],redoText:'Bu bölüm baştan kurulur, bölüm numaran değişmez.',
 start(ctx){
  const lv=ctx.data.level||1,S=ctx.saved&&ctx.saved.lv===lv?ctx.saved:LG.gen(lv);let C=ctx.canvas(),k=C.k,T=50,ox=0,oy=0,ry=0,busy=false,tr=null,time=0,drag=null,dn=null;const rot={};
  const hint=h('button.tool',{html:ART.ui.bulb+'<span>5 jeton</span>','aria-label':'İpucu, 5 jeton'});hint.style.cssText='position:absolute;right:12px;bottom:14px;z-index:2';ctx.stage.append(hint);
  C.onsize=()=>{T=Math.floor(Math.min((C.w-16)/S.w,(C.h-112)/S.h,86));ox=(C.w-T*S.w)/2;oy=Math.max(10,(C.h-96-T*S.h)/2);ry=C.h-46};C.onsize();
  const msg=lv===1?'Aynaya dokun, ışığı lambaya gönder':lv===4?'İki renk aynı lambada karışır':lv===5?'Raftaki aynayı boş kareye sürükle':lv===6?'Açık renkli ayna ışığı ikiye böler':'';if(msg&&!ctx.saved)ctx.after(300,()=>OS.toast(msg));
  const refresh=()=>{tr=LG.trace(S);const ts=S.g.map((c,i)=>c&&c.t==='t'?i:-1).filter(i=>i>=0),ok=ts.filter(i=>tr.hit[i]===S.g[i].c).length;ctx.hud([['Bölüm',lv],['Lamba',ok+'/'+ts.length],['Hamle',S.mv]]);return ok===ts.length};
  const act=(snd='tap')=>{const w=refresh();sfx(snd);if(!w)return ctx.save(S);busy=true;ctx.clear();ctx.data.level=lv+1;ctx.best(lv);[6,18,40].forEach((g,i)=>lv>=g&&ctx.star(i));OS.persist();ctx.after(900,()=>ctx.end({title:'Bütün lambalar yandı',text:`${lv}. bölüm ${S.mv} hamlede bitti.`,jeton:4+Math.min(lv/4,8),again:'Sıradaki bölüm'}))};
  const cell=(x,y)=>{const a=Math.floor((x-ox)/T),b=Math.floor((y-oy)/T);return a<0||b<0||a>=S.w||b>=S.h?-1:b*S.w+a};
  const hx=i=>28+i*56;
  ctx.pointer(C.c,{down(x,y){if(busy)return;const i=cell(x,y);dn={x,y,i,m:0};if(i<0&&y>ry-34){const n=Math.floor(x/56);if(n<S.hand)drag={x,y,o:0,from:-1},S.hand--,sfx('pick')}},
   move(x,y){if(!dn)return;if(!dn.m&&Math.hypot(x-dn.x,y-dn.y)>10){dn.m=1;const c=S.g[dn.i];if(!drag&&c&&c.f&&!c.lk){drag={x,y,o:c.o,from:dn.i};S.g[dn.i]=null;refresh();sfx('pick')}}if(drag){drag.x=x;drag.y=y}},
   up(x,y,e,c){const D=dn;dn=null;if(drag){const d=drag;drag=null;const i=cell(x,y-(d.from<0||D.m?T*.55:0));if(i>=0&&!S.g[i]&&!c){S.g[i]={t:'m',o:d.o,s:0,f:1};if(i!==d.from)S.mv++;act('place')}else if(d.from>=0&&(i>=0||c)){S.g[d.from]={t:'m',o:d.o,s:0,f:1};refresh()}else{S.hand++;act('tap')}return}
    if(!D||busy||c||D.m)return;const m=S.g[D.i];if(!m||m.t!=='m')return;if(m.lk){sfx('bad');return}m.o^=1;rot[D.i]=1;S.mv++;act()}});
  hint.addEventListener('click',()=>{if(busy)return;if(OS.db.jeton<5)return OS.toast('İpucu için 5 jeton gerek');const bad=Object.keys(S.sol).map(Number).filter(i=>{const m=S.g[i];return!(m&&m.t==='m'&&m.o===S.sol[i]&&(!S.need.includes(i)||m.lk))});if(!bad.length)return;OS.db.jeton-=5;const i=pick(bad);if(S.need.includes(i)){const m=S.g[i];if(!m){if(S.hand>0)S.hand--;else{const j=S.g.findIndex(c=>c&&c.f&&!c.lk);if(j>=0)S.g[j]=null}}S.g[i]={t:'m',o:S.sol[i],s:0,f:1,lk:1}}else{S.g[i].o=S.sol[i];S.g[i].lk=1}rot[i]=1;act('good')});
  const mirror=(x,y,o,s,f,a=0,lk)=>{k.save();k.translate(x,y);k.rotate((o?Math.PI/4:-Math.PI/4)+a);const L=T*.42;if(f){k.fillStyle='rgba(240,178,80,.22)';k.beginPath();k.arc(0,0,T*.45,0,7);k.fill()}k.lineCap='round';k.lineWidth=T*.17;k.strokeStyle=f?'#c98a3a':'#15112c';k.beginPath();k.moveTo(-L,0);k.lineTo(L,0);k.stroke();k.lineWidth=T*.1;k.strokeStyle=s?'rgba(150,240,255,.75)':'#e8efff';k.beginPath();k.moveTo(-L,0);k.lineTo(L,0);k.stroke();if(s){k.setLineDash([T*.07,T*.13]);k.strokeStyle='#4a5f9a';k.lineWidth=T*.05;k.beginPath();k.moveTo(-L,0);k.lineTo(L,0);k.stroke();k.setLineDash([])}k.fillStyle=lk?'#ffe14d':f?'#7a4c1c':'#8f9cc9';k.beginPath();k.arc(0,0,T*.055,0,7);k.fill();k.restore()};
  const P=i=>[ox+(i%S.w+.5)*T,oy+((i/S.w|0)+.5)*T];
  ctx.loop(dt=>{time+=dt;for(const i in rot)if((rot[i]-=dt*7)<=0)delete rot[i]},()=>{const w=C.w,H=C.h;k.fillStyle='#1c1738';k.fillRect(0,0,w,H);
   for(let i=0;i<S.g.length;i++){const[x,y]=P(i);k.fillStyle=(i%S.w+(i/S.w|0))%2?'#2b2451':'#2f285a';k.fillRect(x-T/2,y-T/2,T,T)}
   S.g.forEach((c,i)=>{if(!c||c.t!=='w')return;const[x,y]=P(i);k.fillStyle='#120e26';k.beginPath();k.roundRect(x-T*.44,y-T*.44,T*.88,T*.88,T*.14);k.fill();k.fillStyle='#4b4374';k.beginPath();k.roundRect(x-T*.44,y-T*.44,T*.88,T*.76,T*.14);k.fill();k.fillStyle='#5b5288';k.fillRect(x-T*.28,y-T*.26,T*.22,T*.12);k.fillRect(x+T*.04,y,T*.24,T*.12)});
   k.save();k.globalCompositeOperation='lighter';k.lineCap='round';const pu=.85+Math.sin(time*5)*.15;for(const[wd,al]of[[.34,.1],[.2,.2],[.085,.95]]){for(const[a,b,c,d,out]of tr.seg){let[x1,y1]=P(a),[x2,y2]=P(b);if(out){x2+=DX[d]*T*.5;y2+=DY[d]*T*.5}k.globalAlpha=al*pu;k.strokeStyle=COL[c];k.lineWidth=T*wd;k.beginPath();k.moveTo(x1,y1);k.lineTo(x2,y2);k.stroke()}}k.restore();
   S.g.forEach((c,i)=>{if(!c)return;const[x,y]=P(i);if(c.t==='m')mirror(x,y,c.o,c.s,c.f,(rot[i]||0)*Math.PI/2,c.lk);
    if(c.t==='e'){k.save();k.translate(x,y);k.rotate(c.d*Math.PI/2);k.fillStyle='#120e26';k.beginPath();k.roundRect(-T*.34,-T*.3,T*.68,T*.72,T*.14);k.fill();k.fillStyle='#efe6d2';k.beginPath();k.roundRect(-T*.29,-T*.25,T*.58,T*.6,T*.1);k.fill();k.fillStyle=COL[c.c];k.beginPath();k.arc(0,T*.03,T*.19,0,7);k.fill();k.beginPath();k.moveTo(-T*.16,-T*.24);k.lineTo(T*.16,-T*.24);k.lineTo(T*.26,-T*.46);k.lineTo(-T*.26,-T*.46);k.closePath();k.fill();k.restore()}
    if(c.t==='t'){const g=tr.hit[i]||0,ok=g===c.c;if(ok){const q=k.createRadialGradient(x,y,2,x,y,T*.85);q.addColorStop(0,COL[g]);q.addColorStop(1,'rgba(0,0,0,0)');k.globalAlpha=.6*pu;k.fillStyle=q;k.fillRect(x-T,y-T,T*2,T*2);k.globalAlpha=1}
     k.fillStyle='#120e26';k.beginPath();k.arc(x,y-T*.05,T*.38,0,7);k.fill();k.lineWidth=T*.08;k.strokeStyle=COL[c.c];k.stroke();k.fillStyle=g?COL[g]:'#3a3363';k.beginPath();k.arc(x,y-T*.05,T*.25,0,7);k.fill();if(ok){k.strokeStyle='#2b1d2a';k.lineWidth=T*.07;k.lineCap='round';k.lineJoin='round';k.beginPath();k.moveTo(x-T*.11,y-T*.04);k.lineTo(x-T*.02,y+T*.05);k.lineTo(x+T*.13,y-T*.14);k.stroke()}
     const n=[1,2,4].filter(b=>c.c&b);n.forEach((b,j)=>{const px=x+(j-(n.length-1)/2)*T*.2;k.fillStyle='#120e26';k.beginPath();k.arc(px,y+T*.4,T*.105,0,7);k.fill();k.fillStyle=COL[b];k.beginPath();k.arc(px,y+T*.4,T*.075,0,7);k.fill()})}});
   if(cfg(lv).hand){k.fillStyle='#2f285a';k.beginPath();k.roundRect(8,ry-32,Math.max(cfg(lv).hand,2)*56+4,64,16);k.fill();const t0=T;T=50;for(let i=0;i<S.hand;i++)mirror(hx(i)+8,ry,0,0,1);T=t0}
   if(drag){const i=cell(drag.x,drag.y-T*.55);if(i>=0&&!S.g[i]){const[x,y]=P(i);k.strokeStyle='#ffe14d';k.lineWidth=3;k.strokeRect(x-T/2+2,y-T/2+2,T-4,T-4)}mirror(drag.x,drag.y-T*.55,drag.o,0,1)}});
  refresh();ctx._S=S;ctx._P=i=>P(i);ctx._ry=()=>ry;ctx._T=()=>T;
 }});
}
