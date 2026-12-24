'use strict';
/* Oyun Sokağı: çekirdek. Oyun kaydı, kayıt dosyası, ses, ekran kabuğu. */
const OS={games:[],cur:null};
const KEY='oyunsokagi.v1';
OS.db=(()=>{let d={};try{d=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
  return Object.assign({jeton:0,sound:true,deco:[],g:{},install:0},d)})();
let saveT=0;
OS.flush=()=>{clearTimeout(saveT);saveT=0;try{localStorage.setItem(KEY,JSON.stringify(OS.db))}catch(e){}};
OS.persist=()=>{if(!saveT)saveT=setTimeout(OS.flush,250)};
OS.gd=id=>OS.db.g[id]||(OS.db.g[id]={stars:0,best:0,plays:0});
OS.starCount=id=>{const s=OS.gd(id).stars;return (s&1)+(s>>1&1)+(s>>2&1)};
OS.totalStars=()=>OS.games.reduce((a,g)=>a+OS.starCount(g.id),0);

/* yardımcılar */
const $=(s,r=document)=>r.querySelector(s);
function h(sel,a,kids){
  const [tag,...cls]=sel.split('.');const e=document.createElement(tag||'div');if(cls.length)e.className=cls.join(' ');
  if(a&&(typeof a==='string'||typeof a==='number'||Array.isArray(a)||a.nodeType)){kids=a;a=null}
  if(a)for(const k in a){const v=a[k];if(k==='html')e.innerHTML=v;else if(k==='on')for(const n in v)e.addEventListener(n,v[n]);
    else if(k==='style')e.style.cssText=v;else if(v===true)e.setAttribute(k,'');else if(v!==false&&v!=null)e.setAttribute(k,v)}
  if(kids!=null)(Array.isArray(kids)?kids:[kids]).forEach(k=>k!=null&&e.append(k));
  if(tag==='button'&&!e.hasAttribute('type'))e.type='button';
  return e}
const rnd=(n)=>Math.floor(Math.random()*n);
const pick=a=>a[rnd(a.length)];
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
function shuffle(a,r=Math.random){for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function seeded(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const UN=['','Bin','Mn','Mr','Tn','Kt','Kn','Sk','Sp'];
function num(n){n=Math.floor(n);if(n<10000)return n.toLocaleString('tr-TR');let i=0;while(n>=1000&&i<UN.length-1){n/=1000;i++}
  return (n>=100?Math.floor(n):(Math.floor(n*10)/10)).toLocaleString('tr-TR')+' '+UN[i]}

/* ses: dosyasız, WebAudio ile üretilir */
OS.audio=(()=>{let ac=null,out=null;
  const init=()=>{if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
      try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(e){}
      ac=new C();out=ac.createGain();out.gain.value=.32;out.connect(ac.destination)}
    if(ac.state!=='running')ac.resume().catch(()=>{})};
  for(const e of['pointerup','touchend','click'])addEventListener(e,init,{capture:true,passive:true});
  const tone=(f,t=.12,type='sine',v=.5,at=0,to=0)=>{if(!ac||ac.state!=='running'||!OS.db.sound)return;const s=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();
    o.type=type;o.frequency.setValueAtTime(f,s);if(to)o.frequency.exponentialRampToValueAtTime(to,s+t);
    g.gain.setValueAtTime(0.0001,s);g.gain.linearRampToValueAtTime(v,s+.008);g.gain.exponentialRampToValueAtTime(.0001,s+t);
    o.connect(g).connect(out);o.start(s);o.stop(s+t+.02)};
  const seq=(ns,d,type,v)=>ns.forEach((n,i)=>tone(n,d*1.8,type,v,i*d));
  const F={tap:()=>tone(520,.06,'triangle',.4),pick:()=>tone(660,.05,'triangle',.3),place:()=>tone(230,.1,'triangle',.7,0,150),
    good:()=>seq([660,880],.07,'triangle',.45),great:()=>seq([523,659,784,1047],.07,'triangle',.5),bad:()=>tone(190,.22,'sawtooth',.22,0,90),
    win:()=>seq([523,659,784,1047,784,1047,1319],.09,'triangle',.5),lose:()=>seq([440,392,330,262],.14,'triangle',.4),
    coin:()=>seq([988,1319],.06,'square',.13),pour:()=>{for(let i=0;i<5;i++)tone(300+i*70,.07,'sine',.35,i*.05)},hit:()=>tone(1400,.05,'triangle',.4,0,700),
    boom:()=>tone(120,.35,'sawtooth',.4,0,40),card:()=>tone(900,.04,'triangle',.25,0,400),pop:()=>tone(420,.09,'sine',.5,0,840)};
  return{init,tone,/* ritim oyunu için ses saati */clock:()=>ac&&ac.state==='running'?ac.currentTime:null,play:n=>F[n]&&F[n](),resume:()=>ac&&ac.state!=='running'&&ac.resume().catch(()=>{})}})();
const sfx=n=>OS.audio.play(n);

/* oyun kaydı */
OS.add=g=>OS.games.push(g);

/* sayfa (sheet) */
OS.sheet=(kids,{onclose,cls}={})=>{const s=h('div.sheet'+(cls||''),{role:'dialog','aria-modal':'true'},kids);const v=h('div.veil',s);
  $('#app').append(v);const api={el:v,close(){if(!v.isConnected)return;v.remove();onclose&&onclose()}};return api};
OS.toast=(html)=>{document.querySelectorAll('.toast').forEach(t=>t.remove());const t=h('div.toast',{role:'status',html});$('#app').append(t);setTimeout(()=>t.remove(),2300)};
OS.confirm=(title,text,yes,fn)=>{const s=OS.sheet([h('h2',title),h('p',text),h('div.btns',[h('button.btn',{on:{click(){s.close();fn()}}},yes),h('button.btn.w',{on:{click(){s.close()}}},'Vazgeç')])]);return s};

/* oyun ekranı */
OS.open=id=>{const g=OS.games.find(x=>x.id===id);if(!g)return;OS.closeGame();
  const data=OS.gd(id);data.plays++;OS.db.last=id;OS.persist();
  const root=h('div.play',{style:`--c:${g.c};--d:${g.d};--fg:${g.fg||'#fff'}`});
  const stage=h('div.stage'),hud=h('div.hud');
  const btn=(ic,l,fn)=>h('button',{'aria-label':l,html:ART.ui[ic],on:{click:()=>{sfx('tap');fn()}}});
  root.append(h('header',[btn('back','Sokağa dön',()=>OS.home()),h('h1',g.name),btn('help','Nasıl oynanır',()=>help()),btn('redo','Baştan başla',()=>redo())]),hud,stage);
  $('#app').append(root);if(!$('.street').hidden)OS.scroll=$('.street').scrollTop;$('.street').hidden=true;$('.inst')&&($('.inst').hidden=true);
  let run=0,sheets=0,cleanup=[];
  const ctx={g,data,root,stage,h,
    get paused(){return sheets>0||document.hidden},
    get alive(){return OS.cur===api},
    hud(list){while(hud.children.length<list.length)hud.append(h('div',[h('small'),h('b')]));while(hud.children.length>list.length)hud.lastChild.remove();
      list.forEach(([k,v],i)=>{const e=hud.children[i],t=String(v);if(e.firstChild.textContent!==k)e.firstChild.textContent=k;if(e.lastChild.textContent!==t)e.lastChild.textContent=t})},
    save(s){data.save=s;OS.persist()},get saved(){return data.save},clear(){delete data.save;OS.persist()},
    best(v){if(v>(data.best||0)){data.best=v;OS.persist();return true}return false},
    star(i){if(data.stars>>i&1)return;data.stars|=1<<i;ctx.jeton(15);OS.toast(ART.star+`<span>Yıldız: ${g.goals[i]}</span>`);sfx('great')},
    jeton(n){n=Math.round(n);if(n>0){OS.db.jeton+=n;OS.persist()}return n},
    after(ms,fn){const r=run;const go=()=>{if(OS.cur!==api||r!==run)return;if(ctx.paused)return void setTimeout(go,120);fn()};setTimeout(go,ms)},
    wait(ms){return new Promise(r=>ctx.after(ms,r))},
    loop(fn,draw){const r=run;let last=0;const f=t=>{if(OS.cur!==api||r!==run)return;requestAnimationFrame(f);const dt=last?Math.min((t-last)/1000,.05):0;last=t;if(!ctx.paused)fn(dt,t/1000);draw&&draw()};requestAnimationFrame(f)},
    fit(fn){const ro=new ResizeObserver(()=>{const w=stage.clientWidth,hh=stage.clientHeight;if(w&&hh)fn(w,hh)});ro.observe(stage);cleanup.push(()=>ro.disconnect())},
    canvas(){const c=h('canvas'),k=c.getContext('2d');stage.append(c);const o={c,k,w:0,h:0};
      const size=(w,hh)=>{const p=Math.min(devicePixelRatio||1,3);o.w=w;o.h=hh;c.width=Math.round(w*p);c.height=Math.round(hh*p);k.setTransform(p,0,0,p,0,0);o.onsize&&o.onsize()};
      size(stage.clientWidth,stage.clientHeight);ctx.fit((w,hh)=>{if(w!==o.w||hh!==o.h)size(w,hh)});return o},
    pointer(el,{down,move,up}){let id=null;const pos=e=>{const r=el.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top,e]};
      el.addEventListener('pointerdown',e=>{if(id!==null||ctx.paused)return;id=e.pointerId;try{el.setPointerCapture(id)}catch(x){}down&&down(...pos(e))});
      el.addEventListener('pointermove',e=>{if(e.pointerId===id)move&&move(...pos(e))});
      const end=e=>{if(e.pointerId!==id)return;id=null;up&&up(...pos(e),e.type==='pointercancel')};
      el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end)},
    /* parmağın değdiği yerde beliren yön kolu */
    stick(el,{tap}={}){const s={x:0,y:0,on:false,ox:0,oy:0,R:46};let t0,mv;ctx.pointer(el,{down(x,y){s.on=true;s.ox=x;s.oy=y;s.x=s.y=0;t0=performance.now();mv=0},
      move(x,y){let dx=x-s.ox,dy=y-s.oy,d=Math.hypot(dx,dy);if(d>8)mv=1;if(d>s.R){s.ox=x-dx/d*s.R;s.oy=y-dy/d*s.R;dx=dx/d*s.R;dy=dy/d*s.R;d=s.R}s.x=d<7?0:dx/s.R;s.y=d<7?0:dy/s.R},
      up(x,y,e,c){s.on=false;s.x=s.y=0;if(!c&&!mv&&performance.now()-t0<300&&tap)tap(x,y)}});
      s.draw=k=>{if(!s.on)return;k.fillStyle='rgba(255,255,255,.16)';k.beginPath();k.arc(s.ox,s.oy,s.R+12,0,7);k.fill();k.fillStyle='rgba(255,255,255,.5)';k.beginPath();k.arc(s.ox+s.x*s.R,s.oy+s.y*s.R,22,0,7);k.fill()};return s},
    key(fn){for(const n of['keydown','keyup']){addEventListener(n,fn);cleanup.push(()=>removeEventListener(n,fn))}},
    css(t){stage.append(h('style',t))},
    fly(x,y,t,col){const e=h('div.fly',{style:`left:${x}px;top:${y}px;${col?'color:'+col:''}`},t);stage.append(e);setTimeout(()=>e.remove(),900)},
    sheet(kids,o={}){sheets++;const s=OS.sheet(kids,{...o,onclose(){sheets--;o.onclose&&o.onclose()}});s.el.style.setProperty('--c',g.c);return s},
    end({title,text,score,label,jeton=0,again='Tekrar oyna',next,snd='win'}){
      const nb=score!=null&&ctx.best(score);const j=ctx.jeton(jeton);sfx(snd);
      const s=ctx.sheet([h('h2',title),score!=null?h('div.big',num(score)):null,score!=null?h('p',nb?'Yeni rekor!':`${label||'Puan'} · En iyi ${num(data.best)}`):null,text?h('p',text):null,
        j?h('p',{html:`<b>+${j} jeton kazandın</b>`}):null,goals(),
        h('div.btns',[h('button.btn',{on:{click(){s.close();next?next():restart(true)}}},again),h('button.btn.w',{on:{click(){s.close();OS.home()}}},'Sokağa dön')])]);return s},
    restart:f=>restart(f)};
  const goals=()=>h('div.goals',g.goals.map((t,i)=>h('div'+(data.stars>>i&1?'':'.no'),{html:ART.star+`<span>${t}</span>`})));
  const help=()=>{const s=ctx.sheet([h('h2',g.name),h('p',g.intro),h('h3','Nasıl oynanır'),h('ul',g.how.map(t=>h('li',t))),h('h3','Bildiğin oyundan farkı'),h('ul',g.twist.map(t=>h('li',t))),h('h3','Yıldızlar'),goals(),
    h('div.btns',h('button.btn',{on:{click(){sfx('tap');s.close()}}},data.seen?'Devam et':'Başla'))],{onclose(){data.seen=1;OS.persist()}})};
  const redo=()=>{const s=ctx.sheet([h('h2','Baştan mı?'),h('p',g.redoText||'Bu tur silinir. Rekorun ve yıldızların kalır.'),h('div.btns',[h('button.btn',{on:{click(){s.close();restart(true)}}},'Baştan başla'),h('button.btn.w',{on:{click(){s.close()}}},'Vazgeç')])])};
  const stop=()=>{run++;cleanup.forEach(f=>f());cleanup=[];ctx.onhide=null};
  const restart=fresh=>{stop();stage.replaceChildren();hud.replaceChildren();if(fresh)ctx.clear();g.start(ctx)};
  const api={ctx,close(){stop();OS.cur=null;document.querySelectorAll('.veil').forEach(v=>v.remove());root.remove()}};
  OS.cur=api;g.start(ctx);if(!data.seen)help();
};
OS.closeGame=()=>{if(OS.cur){const c=OS.cur;c.ctx.onhide&&c.ctx.onhide();c.close();OS.flush()}};
OS.home=()=>{OS.closeGame();$('.street').hidden=false;OS.refresh();$('.street').scrollTop=OS.scroll||0;$('.inst')&&($('.inst').hidden=false)};

document.addEventListener('visibilitychange',()=>{if(document.hidden){const c=OS.cur;c&&c.ctx.onhide&&c.ctx.onhide();OS.flush()}else{OS.audio.resume();const c=OS.cur;c&&c.ctx.onshow&&c.ctx.onshow()}});
addEventListener('pagehide',()=>{const c=OS.cur;c&&c.ctx.onhide&&c.ctx.onhide();OS.flush()});
/* iOS: yakınlaştırma, sayfa esnemesi ve uzun basma menüsü kapalı */
for(const e of['gesturestart','gesturechange','contextmenu','dblclick'])document.addEventListener(e,x=>x.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{if(!(e.target.closest&&e.target.closest('.street,.sheet,.scrolly')))e.preventDefault()},{passive:false});
