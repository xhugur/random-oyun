'use strict';
{
const UN=[['Çırak',15,.5],['Taş fırın',150,4],['Simit arabası',1200,25],['Sahil büfesi',9000,140],['Vapur büfesi',70000,800],['Simit sarayı',600000,4500]];
const cost=(i,n)=>Math.ceil(UN[i][1]*Math.pow(1.15,n));
OS.add({id:'firin',name:'Simit Tavı',cat:'Tıklama',c:'#d9713a',d:'#96421b',wall:'#f0a04b',trim:'#96421b',aw:'#d8382f',
 intro:'Simide dokun, fırını tavında tut, dükkânı büyüt.',
 how:['Her dokunuş simit pişirir ve fırını ısıtır.','Kazandığın simitlerle çırak, fırın ve araba al. Onlar sen yokken de çalışır.','Martı simit çalmaya gelirse martıya dokun, ödülü kap.'],
 twist:['Hızlı basmak yetmez: ısı yeşil bölgedeyken dokunuş 3 kat kazandırır, fırın taşarsa simit yanar.','Yeterince büyüyünce maya alıp yeni mahallede daha hızlı başlarsın.'],
 goals:['Toplam 1.000 simit pişir','Toplam 1 milyon simit pişir','Toplam 1 milyar simit pişir'],
 redoText:'Bütün dükkân ve maya sıfırlanır. Yıldızların kalır.',
 start(ctx){
  const S=ctx.saved||{m:0,tot:0,run:0,u:[0,0,0,0,0,0],hand:0,maya:0,t:Date.now()};
  const mult=()=>1+S.maya*.1,rate=()=>UN.reduce((a,u,i)=>a+u[2]*S.u[i],0)*mult();
  const tapv=()=>(Math.pow(1.9,S.hand)+rate()*.03)*mult();
  const hcost=()=>Math.ceil(40*Math.pow(3.1,S.hand));
  let heat=20,burn=0,tapsGood=0;
  const add=n=>{S.m+=n;S.tot+=n;S.run+=n;[1e3,1e6,1e9].forEach((g,i)=>S.tot>=g&&ctx.star(i))};
  const col=h('div.col.fir');const oven=h('button.oven',{'aria-label':'Simide dokun'},[h('div.sim',{html:ART.simit()}),h('div.sim.b',{html:ART.simit(1)})]);
  const pin=h('i.pin'),gauge=h('div.gauge',[h('i.zone'),pin]),msg=h('div.msg');
  const list=h('div.shoplist.scrolly');col.append(gauge,msg,oven,list);ctx.stage.append(col);
  const rows=[];const mk=(t,s,buy)=>{const b=h('button.buy',{on:{click(){buy()}}});const r=h('div.brow',[h('div',[h('b'),h('small')]),b]);r._=(n,d,c,ok)=>{r.firstChild.firstChild.textContent=n;r.firstChild.lastChild.textContent=d;b.textContent=c;b.disabled=!ok};list.append(r);return r};
  const spend=c=>{if(S.m<c)return false;S.m-=c;sfx('coin');ctx.save(S);return true};
  const hr=mk(0,0,()=>{if(spend(hcost())){S.hand++;ui()}});
  UN.forEach((u,i)=>rows.push(mk(0,0,()=>{if(spend(cost(i,S.u[i]))){S.u[i]++;ui()}})));
  const mayaGain=()=>Math.floor(Math.sqrt(S.run/5e4));
  const mr=mk(0,0,()=>{const g=mayaGain();const s=ctx.sheet([h('h2','Yeni mahalle'),h('p',`Dükkânını devredip ${g} maya alırsın. Her maya bütün kazancını kalıcı olarak %10 artırır.`),h('div.btns',[h('button.btn',{on:{click(){s.close();S.maya+=g;S.m=0;S.run=0;S.u=[0,0,0,0,0,0];S.hand=0;ctx.jeton(20);sfx('win');ctx.save(S);ui()}}},'Taşın'),h('button.btn.w',{on:{click(){s.close()}}},'Kal')])])});
  const ui=()=>{const r=rate();ctx.hud([['Simit',num(S.m)],['Saniyede',r<10?r.toFixed(1).replace('.',','):num(r)],['Maya',S.maya]]);
    hr._('Usta eli · '+S.hand,`Dokunuş: ${num(Math.max(1,tapv()))} simit`,num(hcost()),S.m>=hcost());
    UN.forEach((u,i)=>{const vis=i===0||S.u[i-1]>0||S.u[i]>0;rows[i].hidden=!vis;const c=cost(i,S.u[i]);rows[i]._(`${u[0]} · ${S.u[i]}`,`Saniyede +${u[2]*mult()<10?(u[2]*mult()).toFixed(1).replace('.',','):num(u[2]*mult())}`,num(c),S.m>=c)});
    const g=mayaGain();mr.hidden=S.run<5e4;mr._('Yeni mahalleye taşın',`${g} maya kazandırır`,'Taşın',g>0)};
  // dönüşte birikenler
  const away=()=>{const s=Math.min((Date.now()-S.t)/1000,8*3600);S.t=Date.now();if(s>60&&rate()>0){const g=rate()*s*.5;add(g);const x=ctx.sheet([h('h2','Hoş geldin usta'),h('p','Sen yokken çıraklar çalıştı.'),h('div.big',num(g)),h('p','simit pişti'),h('div.btns',h('button.btn',{on:{click(){x.close();sfx('coin')}}},'Topla'))]);ctx.save(S)}};
  oven.addEventListener('pointerdown',e=>{if(ctx.paused||burn>0)return;const z=heat>=55&&heat<=82;let v=Math.max(1,tapv());if(z)v*=3;add(v);heat+=6.5;
    const r=ctx.stage.getBoundingClientRect();ctx.fly(e.clientX-r.left+rnd(40)-20,e.clientY-r.top-20,'+'+num(v),z?'#ffe07a':'#fff');sfx(z?'good':'tap');
    oven.classList.remove('hit');void oven.offsetWidth;oven.classList.add('hit');
    if(z&&++tapsGood===1)msg.textContent='Tavında! Üç kat kazanıyorsun.';
    if(heat>=100){burn=2.5;heat=100;sfx('boom');oven.classList.add('burn');msg.textContent='Yandı! Fırının soğumasını bekle.'}});
  // martı
  let gull=null,gt=18+rnd(15);
  const sendGull=()=>{gull=h('button.gull',{'aria-label':'Martıya dokun',html:svg(64,48,`<path d="M4 18C16 6 26 10 32 22 38 10 48 6 60 18 50 16 44 20 40 28l-8 8-8-8c-4-8-10-12-20-10z" fill="#fff" stroke="${INK}" stroke-width="2.4"/><path d="M30 34l4 0-2 9z" fill="#f0a524"/><circle cx="29" cy="29" r="1.6" fill="${INK}"/><circle cx="35" cy="29" r="1.6" fill="${INK}"/>`)});
    gull.x=-70;gull.y=60+rnd(120);ctx.stage.append(gull);gull.addEventListener('pointerdown',e=>{e.stopPropagation();const v=Math.max(20,rate()*45+tapv()*20);add(v);ctx.fly(gull.x+35,gull.y+20,'+'+num(v),'#ffe07a');sfx('great');gull.remove();gull=null})};
  let acc=0,sv=0;
  ctx.onhide=()=>{S.t=Date.now();ctx.save(S)};ctx.onshow=away;
  ctx.loop(dt=>{add(rate()*dt);
    if(burn>0){burn-=dt;heat=Math.max(15,heat-dt*34);if(burn<=0){oven.classList.remove('burn');msg.textContent='Fırın hazır.'}}else heat=Math.max(0,heat-dt*(16+heat*.14));
    pin.style.transform=`translateX(${gauge.clientWidth*clamp(heat,0,100)/100}px)`;
    oven.classList.toggle('zone',heat>=55&&heat<=82&&burn<=0);
    if(gull){gull.x+=dt*85;gull.style.transform=`translate(${gull.x}px,${gull.y+Math.sin(gull.x/28)*14}px)`;if(gull.x>ctx.stage.clientWidth+20){gull.remove();gull=null;const l=S.m*.03;S.m-=l;if(l>1)msg.textContent=`Martı ${num(l)} simit kaptı.`}}
    else if((gt-=dt)<0){gt=25+rnd(25);sendGull()}
    if((acc+=dt)>.2){acc=0;ui()}if((sv+=dt)>4){sv=0;S.t=Date.now();ctx.save(S)}});
  ui();msg.textContent='Isıyı yeşil bölgede tut.';if(ctx.saved)away();
 }});
}
