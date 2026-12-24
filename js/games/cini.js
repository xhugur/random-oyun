'use strict';
{
const SH=[[[1]],[[1,1]],[[1,1,1]],[[1,1,1,1]],[[1,1,1,1,1]],[[1,1],[1,1]],[[1,1,1],[1,1,1]],[[1,1,1],[1,1,1],[1,1,1]],[[1,0],[1,1]],[[1,0],[1,0],[1,1]],[[0,1],[0,1],[1,1]],[[1,1,1],[0,1,0]],[[1,1,0],[0,1,1]],[[0,1,1],[1,1,0]],[[1,0,0],[1,0,0],[1,1,1]],[[1,0],[0,1]],[[0,1,0],[1,1,1],[0,1,0]]];
const WT=[3,5,6,5,3,6,4,2,7,5,5,5,4,4,3,3,2];const SUM=WT.reduce((a,b)=>a+b);
const turn=s=>s[0].map((_,x)=>s.map(r=>r[x]).reverse());
const LG={
 piece(){let r=Math.random()*SUM,i=0;while((r-=WT[i])>0)i++;let s=SH[i];for(let k=rnd(4);k--;)s=turn(s);return{s,c:rnd(3)}},
 fresh:()=>({g:Array(64).fill(-1),p:[LG.piece(),LG.piece(),LG.piece()],score:0,sir:2,combo:0,lines:0}),
 fits(g,s,x,y){for(let b=0;b<s.length;b++)for(let a=0;a<s[0].length;a++)if(s[b][a]){const X=x+a,Y=y+b;if(X<0||X>7||Y<0||Y>7||g[Y*8+X]>=0)return false}return true},
 any(g,s){for(let y=0;y<8;y++)for(let x=0;x<8;x++)if(LG.fits(g,s,x,y))return true;return false},
 alive(S){return S.p.some(p=>{if(!p)return false;let s=p.s;for(let k=0;k<(S.sir>0?4:1);k++){if(LG.any(S.g,s))return true;s=turn(s)}return false})},
 full(g){const L=[];for(let i=0;i<8;i++){const r=[...Array(8).keys()].map(k=>i*8+k),c=[...Array(8).keys()].map(k=>k*8+i);for(const l of[r,c])if(l.every(q=>g[q]>=0))L.push(l)}return L},
 put(S,i,x,y){const p=S.p[i];if(!LG.fits(S.g,p.s,x,y))return null;let n=0;p.s.forEach((r,b)=>r.forEach((v,a)=>{if(v){S.g[(y+b)*8+x+a]=p.c;n++}}));S.p[i]=null;S.score+=n;const L=LG.full(S.g);let gain=0,mono=0;
  if(L.length){S.combo++;L.forEach(l=>{const m=l.every(q=>S.g[q]===S.g[l[0]]);if(m)mono++;gain+=m?80:20});gain*=L.length;gain=Math.round(gain*(1+Math.min(S.combo-1,5)*.25));S.lines+=L.length;S.sir=Math.min(5,S.sir+L.length+mono*2)}else S.combo=0;
  const cl=[...new Set(L.flat())];cl.forEach(q=>S.g[q]=-1);S.score+=gain;if(S.p.every(q=>!q)){S.p=[LG.piece(),LG.piece(),LG.piece()];for(let t=0;t<30&&!LG.alive(S);t++)S.p[rnd(3)]=LG.piece()}return{n,gain,L,cl,mono}},turn
};
OS._cini=LG;
OS.add({id:'cini',name:'Çini Ustası',cat:'Bulmaca',c:'#1e6fb8',d:'#124a80',wall:'#e9e2cf',trim:'#1e5f9c',aw:'#1e6fb8',
 intro:'Çinileri duvara yerleştir, satır ve sütunları tamamla.',
 how:['Alttaki parçayı sürükleyip duvara bırak.','Dolan satır ve sütunlar silinir, yer açılır.','Hiçbir parça sığmayınca oyun biter.'],
 twist:['Renk önemli: tek renkle doldurduğun sıra 4 kat puan getirir.','Sır biriktirirsin. Bir parçaya dokununca 1 sır harcayıp parçayı çevirirsin.'],
 goals:['800 puan','2.500 puan','6.000 puan'],
 start(ctx){
  let S=ctx.saved||LG.fresh(),cs=0,drag=null,over=false;
  const col=h('div.col'),msg=h('div.msg'),bd=h('div.cboard'),tray=h('div.ctray');col.append(msg,bd,tray);ctx.stage.append(col);
  const cells=Array.from({length:64},()=>{const c=h('i');bd.append(c);return c});
  const pe=(p,s)=>{const e=h('div.cp',{style:`grid-template-columns:repeat(${p.s[0].length},${s}px);grid-auto-rows:${s}px`});p.s.forEach(r=>r.forEach(v=>e.append(h(v?'i.t'+p.c:'span'))));return e};
  const draw=()=>{S.g.forEach((v,i)=>{const c=v<0?'':'t'+v;if(cells[i].className!==c)cells[i].className=c});
   tray.replaceChildren(...S.p.map((p,i)=>{const d=h('div.slot');if(p&&!(drag&&drag.i===i)){d.append(pe(p,Math.min(cs*.52,26)));let s=p.s,ok=false;for(let k=0;k<(S.sir>0?4:1);k++){ok=ok||LG.any(S.g,s);s=turn(s)}d.classList.toggle('nope',!ok)}return d}));
   ctx.hud([['Puan',num(S.score)],['Sır',S.sir+'/5'],['En iyi',num(Math.max(ctx.data.best||0,S.score))]])};
  const target=(x,y)=>{const p=drag.p,w=p.s[0].length*cs,hh=p.s.length*cs;const X=Math.round((x-w/2-bd.offsetLeft)/cs),Y=Math.round((y-hh-50-bd.offsetTop)/cs);return[X,Y]};
  const prev=()=>{cells.forEach(c=>c.classList.remove('pv','cl'));if(!drag||!drag.t)return;const[X,Y]=drag.t,p=drag.p;if(!LG.fits(S.g,p.s,X,Y))return;const g=S.g.slice();p.s.forEach((r,b)=>r.forEach((v,a)=>{if(v){g[(Y+b)*8+X+a]=p.c;const c=cells[(Y+b)*8+X+a];c.classList.add('pv');c.style.setProperty('--pc',['#1c63a8','#25a08f','#d8503c'][p.c])}}));LG.full(g).flat().forEach(q=>cells[q].classList.add('cl'))};
  ctx.pointer(ctx.stage,{down(x,y,e){if(over||y<tray.offsetTop-10)return;const i=clamp(Math.floor((x-tray.offsetLeft)/(tray.clientWidth/3)),0,2),p=S.p[i];if(!p)return;drag={i,p,sx:x,sy:y,mv:0}},
   move(x,y){if(!drag)return;if(!drag.mv){if(Math.hypot(x-drag.sx,y-drag.sy)<8)return;drag.mv=1;sfx('pick');drag.e=pe(drag.p,cs);drag.e.classList.add('drag');ctx.stage.append(drag.e);draw()}
     const w=drag.p.s[0].length*cs,hh=drag.p.s.length*cs;drag.e.style.transform=`translate(${x-w/2}px,${y-hh-50}px)`;const t=target(x,y);if(!drag.t||t[0]!==drag.t[0]||t[1]!==drag.t[1]){drag.t=t;prev()}},
   up(x,y,e,c){if(!drag)return;const d=drag;drag=null;d.e&&d.e.remove();cells.forEach(q=>q.classList.remove('pv','cl'));if(c)return draw();
    if(!d.mv){if(S.sir>0){S.sir--;d.p.s=turn(d.p.s);sfx('pop');msg.textContent=''}else{sfx('bad');msg.textContent='Sır kalmadı. Sıra tamamlayınca kazanırsın.'}draw();ctx.save(S);return chk()}
    const r=d.t&&LG.put(S,d.i,d.t[0],d.t[1]);if(!r){sfx('bad');return draw()}
    sfx(r.mono?'great':r.L.length?'good':'place');if(r.gain){ctx.fly(bd.offsetLeft+cs*4,bd.offsetTop+cs*4,(r.mono?'Usta işi! ':'')+'+'+r.gain,'#ffe07a');msg.textContent=S.combo>1?`Üst üste ${S.combo}. sıra`:''}
    draw();r.cl.forEach(q=>{const c=cells[q];c.classList.add('flash');setTimeout(()=>c.classList.remove('flash'),320)});[800,2500,6000].forEach((g,i)=>S.score>=g&&ctx.star(i));ctx.save(S);chk()}});
  const chk=()=>{if(LG.alive(S))return;over=true;ctx.clear();ctx.after(600,()=>ctx.end({title:'Duvar doldu',score:S.score,text:`${S.lines} sıra tamamladın.`,jeton:S.score/110,snd:'lose'}))};
  ctx.fit((w,hh)=>{cs=Math.floor(Math.min(w-24,hh-172,520)/8);bd.style.cssText=`grid-template-columns:repeat(8,${cs}px);grid-auto-rows:${cs}px`;draw()});
  msg.textContent=S.score?'':'Parçayı sürükle. Dokunursan döner.';ctx._S=S;
 }});
}
