'use strict';
{
const N=4,names=['kiraz','çilek','erik','limon','portakal','elma','armut','şeftali','nar','ananas','karpuz','kasa'];
const LG={
 fresh:()=>({g:Array(16).fill(null),score:0,id:1,mv:0,ord:null,sold:0}),
 free:S=>S.g.map((t,i)=>t?-1:i).filter(i=>i>=0),
 spawn(S,v){const f=LG.free(S);if(!f.length)return null;const i=pick(f);S.g[i]={id:S.id++,v:v??(Math.random()<.88?0:1)};return i},
 maxv:S=>Math.max(0,...S.g.map(t=>t?t.v:0)),
 order(S){const m=LG.maxv(S);const v=clamp(m-rnd(3),1,10),L=Math.max(8,12+v*3-Math.floor(S.mv/120));S.ord={v,left:L,max:L}},
 // yön: 0 sol 1 sağ 2 yukarı 3 aşağı
 move(S,d){let moved=false,gain=0;const merged=[],dead=[];
  for(let l=0;l<N;l++){const idx=[...Array(N).keys()].map(k=>d===0?l*N+k:d===1?l*N+N-1-k:d===2?k*N+l:(N-1-k)*N+l);
   let w=0,last=null; // çürük (v=-1) duvardır
   for(let k=0;k<N;k++){const t=S.g[idx[k]];if(!t)continue;
    if(t.v===-1){w=k+1;last=null;continue}
    if(last&&last.v===t.v&&!last.m&&t.v<11){S.g[idx[k]]=null;last.v++;last.m=1;gain+=2<<last.v;dead.push({id:t.id,to:idx[w-1]});merged.push(idx[w-1]);moved=true}
    else{if(w!==k){S.g[idx[w]]=t;S.g[idx[k]]=null;moved=true}last=t;w++}}}
  S.g.forEach(t=>t&&delete t.m);
  // birleşmenin yanındaki çürük kasa temizlenir
  const cleaned=[];for(const i of merged)for(const j of LG.nb(i))if(S.g[j]&&S.g[j].v===-1){cleaned.push(j);S.g[j]=null;gain+=10}
  S.score+=gain;return{moved,gain,merged,dead,cleaned}},
 nb(i){const r=[],x=i%N,y=i>>2;x&&r.push(i-1);x<3&&r.push(i+1);y&&r.push(i-4);y<3&&r.push(i+4);return r},
 stuck(S){if(LG.free(S).length)return false;for(let i=0;i<16;i++){const t=S.g[i];if(!t||t.v<0)continue;for(const j of LG.nb(i))if(S.g[j].v===t.v&&t.v<11)return false}return true},
 canSell:S=>S.ord&&S.g.some(t=>t&&t.v>=S.ord.v),
 sell(S,i){const t=S.g[i];if(!t||!S.ord||t.v<S.ord.v)return 0;const p=(2<<S.ord.v)*3+S.ord.left*2;S.g[i]=null;S.score+=p;S.sold++;S.ord=null;return p},
 tick(S){S.mv++;if(Math.random()<Math.min(.45,(S.mv-60)/1100))LG.spawn(S);if(!S.ord){if(S.mv%12===0)LG.order(S);return null}if(--S.ord.left<=0){S.ord=null;const i=LG.spawn(S,-1);return i}return null}
};
OS._manav=LG;
OS.add({id:'manav',name:'Kasa Kasa',cat:'Bulmaca',c:'#e4573d',d:'#a52f1e',wall:'#5fae8b',trim:'#256b52',aw:'#2f8f5b',
 intro:'Aynı meyveleri birleştir, müşteriyi bekletme.',
 how:['Kaydır: bütün meyveler o yöne gider, aynı olanlar birleşip büyür.','Müşteri gelince istediği meyveye ya da daha büyüğüne dokunup sat.','Tahta dolar ve hamle kalmazsa dükkân kapanır.'],
 twist:['Satış tahtadan meyve siler. En büyük meyveyi satıp yer mi açacaksın, büyütmeye devam mı edeceksin?','Müşteri beklemekten sıkılırsa tezgâha yerinden oynamayan çürük bir kasa bırakır. Yanında birleştirme yaparak temizlersin.','Dükkân ünlendikçe bazı hamlelerde iki kasa birden gelir.'],
 goals:['3.000 puan','12.000 puan','30.000 puan'],
 start(ctx){
  let S=ctx.saved;const isNew=!S;if(!S){S=LG.fresh();LG.spawn(S);LG.spawn(S)}
  const col=h('div.col'),cust=h('div.cust'),bd=h('div.mboard'),ladder=h('div.ladder');
  col.append(cust,bd,ladder);ctx.stage.append(col);
  let cs=0,busy=false;const els=new Map();
  for(let i=0;i<16;i++)bd.append(h('i.cell'));
  const place=(e,i)=>{e.style.transform=`translate(${(i%N)*cs}px,${(i>>2)*cs}px)`};
  const mk=(t,i)=>{const e=h('div.mt',h('div.in'));e.i=i;els.set(t.id,e);place(e,i);bd.append(e);face(e,t);return e};
  const face=(e,t)=>{if(e.v===t.v)return;e.v=t.v;e.firstChild.innerHTML=t.v<0?ART.rot:ART.f(t.v);e.className='mt v'+t.v};
  const draw=()=>{const live=new Set();S.g.forEach((t,i)=>{if(!t)return;live.add(t.id);const e=els.get(t.id);if(!e)mk(t,i).classList.add('new');else{e.i=i;place(e,i);face(e,t)}
     els.get(t.id).classList.toggle('want',!!(S.ord&&t.v>=S.ord.v))});
    for(const[id,e]of els)if(!live.has(id)){els.delete(id);e.style.opacity=0;setTimeout(()=>e.remove(),130)}
    ctx.hud([['Puan',num(S.score)],['Satış',S.sold],['En iyi',num(Math.max(ctx.data.best||0,S.score))]]);
    if(S.ord){cust.innerHTML=`${ART.f(S.ord.v)}<div><b>Müşteri ${names[S.ord.v]} istiyor</b><small>${LG.canSell(S)?'Parlayan meyveye dokunup sat':S.ord.left+' hamle bekler'}</small><i class="t"><i style="width:${S.ord.left/S.ord.max*100}%"></i></i></div>`}
    else cust.innerHTML=`<div><b>Tezgâh sakin</b><small>Sıradaki müşteri yolda</small><i class="t"></i></div>`;
    const m=LG.maxv(S);ladder.innerHTML=ART.fruit.slice(0,Math.max(6,m+2)).map((f,i)=>`<span class="${i>m?'no':''}">${ART.f(i)}</span>`).join('')};
  const check=()=>{[3e3,12e3,3e4].forEach((g,i)=>S.score>=g&&ctx.star(i))};
  const over=()=>{ctx.clear();busy=true;ctx.after(500,()=>ctx.end({title:'Tezgâh doldu',score:S.score,text:`${S.sold} müşteriye satış yaptın. En büyük meyven: ${names[LG.maxv(S)]}.`,jeton:S.score/400,snd:'lose'}))};
  const after=()=>{check();if(LG.stuck(S)&&!LG.canSell(S))over();else ctx.save(S)};
  const go=d=>{if(busy)return;const r=LG.move(S,d);if(!r.moved)return;sfx(r.merged.length?'good':'place');
    r.dead.forEach(x=>{const e=els.get(x.id);e&&place(e,x.to)});LG.spawn(S);const rot=LG.tick(S);if(rot!=null){sfx('bad');OS.toast('Müşteri gitti, çürük kasa bıraktı')}
    draw();r.merged.forEach(i=>{const e=S.g[i]&&els.get(S.g[i].id);if(e){e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')}});after()};
  const sell=i=>{if(busy)return;const p=LG.sell(S,i);if(!p){if(S.g[i]&&S.ord){sfx('bad')}return}sfx('coin');ctx.fly(bd.offsetLeft+(i%N+.5)*cs,bd.offsetTop+((i>>2)+.5)*cs,'+'+p,'#ffe07a');
    if(LG.free(S).length===16)LG.spawn(S);draw();after()};
  let sx,sy,done;ctx.pointer(ctx.stage,{down(x,y){sx=x;sy=y;done=false},move(x,y){if(done)return;const dx=x-sx,dy=y-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<26)return;done=true;go(Math.abs(dx)>Math.abs(dy)?(dx<0?0:1):(dy<0?2:3))},
    up(x,y,e,c){if(done||c)return;const r=bd.getBoundingClientRect(),q=Math.floor((e.clientX-r.left)/cs),w=Math.floor((e.clientY-r.top)/cs);if(q>=0&&q<4&&w>=0&&w<4)sell(w*4+q)}});
  ctx.fit((w,hh)=>{const s=Math.floor(Math.min(w-24,hh-150,520)/4)*4;cs=s/4;bd.style.width=bd.style.height=s+'px';bd.style.setProperty('--s',cs+'px');els.forEach(e=>{e.style.transition='none';place(e,e.i);requestAnimationFrame(()=>e.style.transition='')})});
  draw();ctx._S=S;ctx._go=go;ctx._sell=sell;
 }});
}
