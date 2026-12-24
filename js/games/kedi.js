'use strict';
{
const DIR=[[-1,0],[1,0],[0,-1],[0,1]];const FOE={fare:1,karga:1,kopek:1};
const NM={fare:'Fare',karga:'Karga',kopek:'Köpek',balik:'Balık',yumak:'Yumak',sut:'Süt',kutu:'Kutu',nane:'Kedi nanesi'};
const MAX=12;
const LG={
 card(S){const d=S.st,r=Math.random();const a=(x,y)=>x+rnd(y-x+1),up=Math.floor(d/22);let t,v;
  if(r<.24){t='fare';v=a(1,3)+Math.floor(up*.7)}else if(r<.38){t='karga';v=a(3,5)+up}else if(r<Math.min(.52,.45+d/900)){t='kopek';v=a(5,7)+up}
  else if(r<.64){t='balik';v=a(2,5)}else if(r<.78){t='yumak';v=a(3,6)+Math.floor(up*.8)}else if(r<.90){t='sut';v=a(2,6)+up}else if(r<.965){t='kutu';v=0}else{t='nane';v=0}
  return{t,v,id:S.id++}},
 fresh(){const S={g:[],cat:4,hp:MAX,yarn:0,pts:0,st:0,id:1,jump:0};for(let i=0;i<9;i++)S.g.push(i===4?null:LG.card(S));return S},
 ok(S,i){const a=S.cat,dx=Math.abs(i%3-a%3),dy=Math.abs((i/3|0)-(a/3|0));return dx+dy===1?1:dx===1&&dy===1&&S.jump>=8?2:0},
 fight(S,v){const y=Math.min(S.yarn,v);S.yarn-=y;S.hp-=v-y;return v-y},
 go(S,i){const k=LG.ok(S,i);if(!k)return null;const c=S.g[i],ev={c,hurt:0,pts:0,msg:''};if(k===2)S.jump=0;else S.jump=Math.min(8,S.jump+1);
  if(FOE[c.t]){ev.hurt=LG.fight(S,c.v);if(S.hp>0)ev.pts=c.v}
  else if(c.t==='balik'){S.hp=Math.min(MAX,S.hp+c.v);ev.msg='+'+c.v+' can'}
  else if(c.t==='yumak'){S.yarn=Math.min(20,S.yarn+c.v);ev.msg='+'+c.v+' yumak'}
  else if(c.t==='sut')ev.pts=c.v
  else if(c.t==='nane'){S.g.forEach(x=>{if(x&&FOE[x.t])x.v=Math.max(1,x.v-3)});ev.msg='Hepsi uyuştu'}
  else{const r=Math.random();if(r<.4){ev.pts=8+Math.floor(S.st/10);ev.msg='Süt bulundu'}else if(r<.62){S.hp=Math.min(MAX,S.hp+5);ev.msg='Balık çıktı'}else if(r<.82){S.yarn=Math.min(20,S.yarn+6);ev.msg='Yumak çıktı'}else{ev.hurt=LG.fight(S,3);ev.msg='Fare tuzağı'}}
  S.pts+=ev.pts;S.st++;
  // kedinin arkasındaki kartlar kayar
  const a=S.cat,ax=a%3,ay=a/3|0,dx=i%3-ax,dy=(i/3|0)-ay;let sx=dx,sy=k===2?0:dy;let q=a;for(;;){const x=q%3-sx,y=(q/3|0)-sy;if(x<0||x>2||y<0||y>2)break;const p=y*3+x;S.g[q]=S.g[p];q=p}
  S.g[q]=LG.card(S);S.g[i]=null;S.cat=i;
  if(S.st%4===0)S.g.forEach(x=>{if(x&&x.t==='kopek'){x.v++;x.up=1}});
  return ev}
};
OS._kedi=LG;
OS.add({id:'kedi',name:'Çatı Kedisi',cat:'Kart macerası',c:'#5a4a8f',d:'#3a2d66',wall:'#8d7fc4',trim:'#3a2d66',aw:'#f08a2c',
 intro:'Kediyi kartların üstünde gezdir, süt topla, hayatta kal.',
 how:['Yanındaki karta dokun ya da o yöne kaydır. Kedi o karta geçer, arkasındaki kartlar kayar.','Fare, karga ve köpek üstündeki sayı kadar can yakar. Yumak varsa önce yumak harcanır.','Balık can verir, süt puandır. Düşmanı yenmek de sayısı kadar puan kazandırır.'],
 twist:['Köpekler bekledikçe sinirlenir: her 4 adımda sayıları bir artar. Kaçmak hep doğru değil.','8 adımda bir zıplama dolar ve kedi çapraza atlayabilir.'],
 goals:['75 puan','150 puan','300 puan'],
 start(ctx){
  const S=ctx.saved||LG.fresh();let cs=0,busy=false;const els=new Map();
  const col=h('div.col'),bars=h('div.kbars'),bd=h('div.kboard'),msg=h('div.msg'),jb=h('div.jump');col.append(bars,bd,jb,msg);ctx.stage.append(col);
  const cat=h('div.kc.cat',[h('div.art',{html:ART.cat()})]);bd.append(cat);
  const place=(e,i)=>{e.style.transform=`translate(${i%3*cs}px,${(i/3|0)*cs}px)`};
  const draw=()=>{place(cat,S.cat);const live=new Set();S.g.forEach((c,i)=>{if(!c)return;live.add(c.id);let e=els.get(c.id);if(!e){e=h('div.kc.new.'+(FOE[c.t]?'foe':c.t),[h('div.art',{html:ART.k[c.t]}),h('b'),h('small',NM[c.t])]);els.set(c.id,e);place(e,i);bd.append(e)}place(e,i);const t=c.v?String(c.v):'?';const b=e.children[1];if(b.textContent!==t)b.textContent=t;b.hidden=!c.v&&c.t!=='kutu';
     const k=LG.ok(S,i);e.classList.toggle('can',k===1);e.classList.toggle('jmp',k===2);e.classList.toggle('dead',!!(FOE[c.t]&&c.v>=S.hp+S.yarn&&k));if(c.up){delete c.up;e.classList.remove('grow');void e.offsetWidth;e.classList.add('grow')}});
    for(const[id,e]of els)if(!live.has(id)){els.delete(id);e.classList.add('gone');setTimeout(()=>e.remove(),160)}
    bars.innerHTML=`<div class="hp"><i style="width:${Math.max(0,S.hp)/MAX*100}%"></i><span>Can ${Math.max(0,S.hp)}/${MAX}</span></div><div class="ya">${ART.k.yumak}<span>${S.yarn}</span></div>`;
    jb.innerHTML=`<span>Zıplama</span>${Array.from({length:8},(_,i)=>`<i class="${i<S.jump?'on':''}"></i>`).join('')}`;jb.classList.toggle('rdy',S.jump>=8);
    ctx.hud([['Puan',S.pts],['Adım',S.st],['En iyi',Math.max(ctx.data.best||0,S.pts)]])};
  const go=i=>{if(busy||i<0||i>8)return;const ev=LG.go(S,i);if(!ev){if(i!==S.cat)sfx('bad');return}
    const x=bd.offsetLeft+(i%3+.5)*cs,y=bd.offsetTop+((i/3|0)+.5)*cs;
    if(ev.hurt){ctx.fly(x,y,'−'+ev.hurt,'#ffb3a1');sfx('bad');cat.classList.remove('hurt');void cat.offsetWidth;cat.classList.add('hurt')}else if(ev.pts){ctx.fly(x,y,'+'+ev.pts,'#ffe07a');sfx(FOE[ev.c.t]?'good':'coin')}else sfx('pop');
    msg.textContent=ev.msg;draw();[75,150,300].forEach((g,k)=>S.pts>=g&&ctx.star(k));
    if(S.hp<=0){busy=true;ctx.clear();ctx.after(500,()=>ctx.end({title:'Kedi eve kaçtı',score:S.pts,text:`${S.st} adım dayandın. Son gördüğü: ${NM[ev.c.t].toLowerCase()}.`,jeton:S.pts/12,snd:'lose'}))}else ctx.save(S)};
  let sx,sy,dn;const near=d=>{const x=S.cat%3+d[0],y=(S.cat/3|0)+d[1];return x<0||x>2||y<0||y>2?-1:y*3+x};
  ctx.pointer(ctx.stage,{down(x,y){sx=x;sy=y;dn=0},move(x,y){if(dn)return;const dx=x-sx,dy=y-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<28)return;dn=1;go(near(Math.abs(dx)>Math.abs(dy)?DIR[dx<0?0:1]:DIR[dy<0?2:3]))},
   up(x,y,e,c){if(dn||c)return;const r=bd.getBoundingClientRect(),q=Math.floor((e.clientX-r.left)/cs),w=Math.floor((e.clientY-r.top)/cs);if(q>=0&&q<3&&w>=0&&w<3)go(w*3+q)}});
  ctx.fit((w,hh)=>{cs=Math.floor(Math.min(w-24,hh-150,500)/3);bd.style.width=bd.style.height=cs*3+'px';bd.style.setProperty('--s',cs+'px');place(cat,S.cat);S.g.forEach((c,i)=>c&&els.get(c.id)&&place(els.get(c.id),i))});
  draw();msg.textContent=S.st?'':'Bir komşu karta dokun.';ctx._S=S;ctx._go=go;
 }});
}
