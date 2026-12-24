'use strict';
{
const W=7;
/* hücre: 0 boş 1 toprak 2 sert toprak 3 taş(düşer) 4 bakır 5 gümüş 6 elmas 7 havuç 8 kemik 9 mantar(patlar) */
const VAL={4:3,5:8,6:20,8:35},NM={4:'Bakır',5:'Gümüş',6:'Elmas',8:'Eski kemik'};
const SHOP={dis:['Keskin pençe','Sert toprak daha az yorar',[30,90,240]],kar:['Büyük karın','Enerji sınırı +8',[20,50,110,220,400]],gz:['Keskin burun','Karanlıkta daha uzağı görürsün',[40,120,300]],kask:['Kask','Bir kez taş düşmesinden korur',[60,180]]};
const LG={W,SHOP,VAL,
 row(d){const r=[];for(let x=0;x<W;x++){const q=Math.random();let c=1;const deep=Math.min(d/140,1);if(q<.09)c=3;else if(q<.09+.10+deep*.2)c=2;else if(q<.34+deep*.12)c=4;else if(d>12&&q<.39+deep*.17)c=5;else if(d>35&&q<.42+deep*.21)c=6;else if(q>.965)c=7;else if(d>20&&q>.952)c=8;else if(d>15&&q>.925)c=9;r.push(c)}if(d<2)return r.map(()=>1);if(d%6===5&&!r.includes(7))r[rnd(W)]=7;return r},
 fresh(D){const u=D.up||{};const S={R:[],x:3,y:-1,e:24+(u.kar||0)*8,mx:24+(u.kar||0)*8,gold:0,helm:u.kask||0,maxd:0,n:0};for(let i=0;i<14;i++)S.R.push(LG.row(i));return S},
 g:(S,x,y)=>x<0||x>=W?99:y<0?0:S.R[y][x],
 fill(S){while(S.R.length<S.y+16)S.R.push(LG.row(S.R.length))},
 cost(c,u){return c===2?Math.max(1,3-(u.dis||0)):c===0?.34:1},
 /* taşlar: altı boşsa düşer; oyuncunun üstüne düşerse vurur */
 settle(S,ev){let again=true,g=0;while(again&&g++<40){again=false;for(let y=Math.min(S.R.length-2,S.y+9);y>=Math.max(0,S.y-12);y--)for(let x=0;x<W;x++){if(S.R[y][x]!==3)continue;if(S.x===x&&S.y===y+1)continue;if(S.R[y+1][x]===0){S.R[y][x]=0;S.R[y+1][x]=3;const p=ev.fall.find(f=>f[0]===x&&f[2]===y),n=(p?p[3]:0)+1;ev.fall.push([x,y,y+1,n]);again=true;/* iki kare ve üstünden düşen taş ezer */if(n>1&&S.x===x&&S.y===y+2)ev.hit=[x,y+1]}}}},
 move(S,dx,dy,u){const nx=S.x+dx,ny=S.y+dy;if(nx<0||nx>=W||ny<-1||(ny===-1&&S.y===-1&&dy===-1))return null;const c=LG.g(S,nx,ny);const ev={c,fall:[],gain:0,boom:null,hit:null};
   if(c===3){/* yandan itme */if(dx&&LG.g(S,nx+dx,ny)===0&&ny>=0){S.R[ny][nx+dx]=3;S.R[ny][nx]=0;ev.push=1}else return{blocked:1}}
   S.e-=LG.cost(c,u);S.n++;const ox=S.x,oy=S.y;if(ny>=0)S.R[ny][nx]=0;S.x=nx;S.y=ny;LG.fill(S);S.maxd=Math.max(S.maxd,ny+1);
   if(VAL[c]){ev.gain=VAL[c];S.gold+=ev.gain}if(c===7)S.e=Math.min(S.mx,S.e+9);if(c===9){ev.boom=[nx,ny];for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const X=nx+a,Y=ny+b;if(X>=0&&X<W&&Y>=0){const q=S.R[Y][X];if(VAL[q]){S.gold+=VAL[q];ev.gain+=VAL[q]}S.R[Y][X]=0}}}
   /* az önce terk edilen hücrenin üstündeki taş, sen kımıldayınca düşer */
   LG.settle(S,ev);if(ev.hit){if(S.helm>0){S.helm--;ev.saved=1;S.R[ev.hit[1]][ev.hit[0]]=0}else ev.dead=1}if(S.e<=0)ev.tired=1;return ev}
};
OS._kost=LG;
const A={kos:`<path d="M10 40c0-20 10-30 22-30s22 10 22 30c0 14-10 20-22 20S10 54 10 40z" fill="#5a4a58"/><path d="M18 44c0-10 6-16 14-16s14 6 14 16-6 14-14 14-14-4-14-14z" fill="#8d7a88"/><ellipse cx="32" cy="32" rx="7" ry="5" fill="#f58bb8"/><circle cx="22" cy="25" r="6" fill="#fff"/><circle cx="42" cy="25" r="6" fill="#fff"/><circle cx="23" cy="26" r="2.4" fill="${INK}"/><circle cx="41" cy="26" r="2.4" fill="${INK}"/><path d="M13 18C16 4 48 4 51 18z" fill="#f0b632"/><circle cx="32" cy="11" r="4.5" fill="#fff6c9"/><path d="M4 44l10-4 2 8zM60 44l-10-4-2 8z" fill="#f2c9a0"/><path d="M28 40h8v5h-8z" fill="#fff"/>`,
 3:`<path d="M8 40C6 22 20 8 34 8s24 12 22 28-12 22-26 22S10 54 8 40z" fill="#8d8798"/><path d="M34 8c14 0 24 12 22 28s-12 22-26 22c14-8 18-34 4-50z" fill="#6d6778"/><path d="M20 24l8-6M18 36l5 4" stroke="#b9b3c4" stroke-width="4" stroke-linecap="round"/>`,
 4:`<path d="M14 40l8-16 14-4 14 12-4 16-18 4z" fill="#d9793a"/><path d="M22 24l14-4-4 16-12 4z" fill="#f0a070"/>`,5:`<path d="M12 38l10-18 16-2 14 16-8 16-20 2z" fill="#c4cbd9"/><path d="M22 20l16-2-6 16-14 4z" fill="#eef1f7"/>`,6:`<path d="M14 24l10-12h16l10 12-18 30z" fill="#6fd8ee"/><path d="M24 12h16l-8 12zM14 24h18v30z" fill="#b8f0fa"/>`,
 7:`<path d="M32 60C20 46 18 30 22 22c4-6 16-6 20 0 4 8 2 24-10 38z" fill="#f0812a"/><path d="M32 22C24 14 22 8 24 3c5 2 7 6 8 10 1-5 3-9 8-11 2 6-1 13-8 20z" fill="#5d9c45"/><path d="M24 32h8M30 42h8" stroke="#c4601a" stroke-width="3"/>`,8:`<path d="M14 18c-8-4-4-14 4-10 2-8 12-4 8 4l20 26c8-4 14 6 6 10 0 8-10 8-12 0L18 24c-2 0-3-3-4-6z" fill="#f4ead2" stroke="#b9a87e" stroke-width="2"/>`,
 9:`<path d="M24 34h16l3 22H21z" fill="#f4ead2"/><path d="M6 36C6 18 18 8 32 8s26 10 26 28z" fill="#c9402f"/><circle cx="22" cy="24" r="5" fill="#fff"/><circle cx="40" cy="20" r="6" fill="#fff"/><circle cx="48" cy="31" r="3" fill="#fff"/>`};
ART.icon.kostebek=`<path d="M0 34h64v30H0z" fill="#8a5a34"/><path d="M8 34c0-16 48-16 48 0v22H8z" fill="#4a2f22"/><g transform="translate(6 4) scale(.82)">${A.kos}</g><g transform="translate(44 44) scale(.3)">${A[6]}</g>`;
OS.add({id:'kostebek',name:'Köstebek Madeni',cat:'Kazı',c:'#7a4c2c',d:'#4a2b18',wall:'#c08a5a',trim:'#4a2b18',aw:'#f0b632',
 intro:'Kaz, topla, enerjin bitmeden daha derine in.',
 how:['Gitmek istediğin yöne kaydır ya da komşu kareye dokun.','Her kazı enerji harcar, sert toprak daha çok yorar. Havuç enerji verir.','Altı boşalan taş düşer, yüksekten düşerse ezer. Boşluk varsa taşı yandan itebilirsin.','Mantar patlar ve çevresini açar.'],
 twist:['Süre yok, her adım bir hamle. Taşları tuzak değil araç gibi kullanabilirsin.','Topladıkların turdan sonra da kalır: pençe, karın, burun ve kask alıp bir dahaki sefere daha derine inersin.'],
 goals:['30 metreye in','70 metreye in','130 metreye in'],redoText:'Bu tur biter, topladıkların cebinde kalır.',
 start(ctx){
  const D=ctx.data;D.up=D.up||{};D.cep=D.cep||0;let S=ctx.saved||LG.fresh(D),C=ctx.canvas(),k=C.k,T=40,cam=-2,busy=false,fin=false,an={x:S.x,y:S.y},fall=[],bm=null,dir=1;
  Object.keys(A).forEach(n=>img('ks-'+n,A[n]));const bt=h('button.tool',{html:'Dükkân'});bt.style.cssText='position:absolute;right:12px;bottom:14px;z-index:3';ctx.stage.append(bt);
  C.onsize=()=>{T=Math.min((C.w-12)/W,C.h/9.5,74)};C.onsize();
  const hud=()=>ctx.hud([['Derinlik',Math.max(0,S.y+1)+' m'],['Enerji',Math.max(0,Math.ceil(S.e))+'/'+S.mx],['Cep',D.cep+S.gold]]);
  const shop=(after)=>{const body=h('div.btns');const s=ctx.sheet([h('h2','Köstebek dükkânı'),h('p',''),body,h('div.btns',h('button.btn',{on:{click(){s.close();after&&after()}}},after?'Yeniden kaz':'Tamam'))]);const ui=()=>{s.el.querySelector('.sheet p').textContent=`Cebinde ${D.cep} var. Aldıkların bir sonraki turda çalışır.`;body.replaceChildren(...Object.entries(SHOP).map(([id,q])=>{const l=D.up[id]||0,c=q[2][l];const b=h('button.teab',{disabled:!c||D.cep<c,on:{click(){if(!c||D.cep<c)return;D.cep-=c;D.up[id]=l+1;OS.persist();sfx('great');ui()}}},[h('b',`${q[0]} · ${l}/${q[2].length}`),h('span',c?`${q[1]} · ${c}`:'Sonuna kadar geliştirildi')]);if(b.disabled)b.style.opacity=.5;return b}))};ui()};
  bt.addEventListener('click',()=>{sfx('tap');shop()});
  const over=(t,x)=>{fin=true;const d=S.maxd;D.cep+=S.gold;const g=S.gold;S.gold=0;ctx.clear();hud();ctx.after(650,()=>ctx.end({title:t,score:d,label:'Derinlik (metre)',text:`${x} ${g} değerinde maden topladın, cebinde ${D.cep} var.`,jeton:d/7,snd:'lose',again:'Dükkâna uğra',next(){shop(()=>ctx.restart(true))}}))};
  const go=(dx,dy)=>{if(busy||fin||ctx.paused)return;if(dx)dir=dx;const ev=LG.move(S,dx,dy,D.up);if(!ev)return;if(ev.blocked){sfx('bad');return}
    if(ev.boom){sfx('boom');bm={x:ev.boom[0],y:ev.boom[1],t:.35}}else sfx(ev.gain?'coin':ev.c===7?'good':ev.c===0?'tap':'place');
    if(ev.gain)ctx.fly(C.w/2+(S.x-3)*T,(S.y-cam+.3)*T,'+'+ev.gain,'#ffe07a');if(ev.c===7)ctx.fly(C.w/2+(S.x-3)*T,(S.y-cam+.3)*T,'Enerji +9','#b9f0a0');
    ev.fall.forEach(f=>{const q=fall.find(a=>a.x===f[0]&&a.to===f[1]);if(q)q.to=f[2];else fall.push({x:f[0],y:f[1],to:f[2]})});if(ev.fall.length)sfx('boom');
    if(ev.saved)OS.toast('Kaskın seni kurtardı');[30,70,130].forEach((g,i)=>S.maxd>=g&&ctx.star(i));hud();if(ev.dead)return over('Taş düştü','Üstündeki taşa dikkat etmelisin.');if(ev.tired)return over('Enerji bitti','Yorgun köstebek uykuya daldı.');ctx.save(S)};
  let sx,sy,dn;ctx.pointer(C.c,{down(x,y){sx=x;sy=y;dn=0},move(x,y){const dx=x-sx,dy=y-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<30)return;if(dn&&performance.now()-dn<150)return;dn=performance.now();sx=x;sy=y;Math.abs(dx)>Math.abs(dy)?go(Math.sign(dx),0):go(0,Math.sign(dy))},up(x,y,e,c){if(dn||c)return;const gx=Math.floor((x-(C.w-W*T)/2)/T),gy=Math.floor(y/T+cam);const dx=gx-S.x,dy=gy-S.y;if(!dx&&!dy)return;Math.abs(dx)>Math.abs(dy)?go(Math.sign(dx),0):go(0,Math.sign(dy))}});
  ctx.loop(dt=>{an.x+=(S.x-an.x)*Math.min(1,dt*18);an.y+=(S.y-an.y)*Math.min(1,dt*18);cam+=(S.y-C.h/T*.4-cam)*Math.min(1,dt*6);fall=fall.filter(f=>(f.y+=dt*13)<f.to);if(bm&&(bm.t-=dt)<0)bm=null},
  ()=>{const w=C.w,H=C.h,ox=(w-W*T)/2,X=x=>ox+x*T,Y=y=>(y-cam)*T;k.fillStyle='#4a2f22';k.fillRect(0,0,w,H);const s0=Y(0);if(s0>0){const g=k.createLinearGradient(0,0,0,s0);g.addColorStop(0,'#f58b6c');g.addColorStop(1,'#ffd9a0');k.fillStyle=g;k.fillRect(0,0,w,s0);k.fillStyle='#5d9c45';k.fillRect(0,s0-8,w,10)}
   const y0=Math.max(0,Math.floor(cam)),y1=Math.min(S.R.length-1,Math.ceil(cam+H/T)),see=3.1+(D.up.gz||0)*1.3;
   for(let y=y0;y<=y1;y++){const d=Math.min(y/150,1);for(let x=-1;x<=W;x++){const c=x<0||x>=W?98:S.R[y][x],px=X(x),py=Y(y);if(c===98){k.fillStyle='#33201a';k.fillRect(px-T,py,T*2+1,T+1);if(x<0)k.fillRect(0,py,ox,T+1);else k.fillRect(ox+W*T,py,ox+9,T+1);continue}
     const mv=c===3&&fall.find(f=>f.x===x&&f.to===y);if(c!==0&&c!==3){k.fillStyle=c===2?`rgb(${104-d*30|0},${78-d*14|0},${84+d*20|0})`:`rgb(${168-d*70|0},${108-d*50|0},${62-d*4|0})`;k.fillRect(px,py,T+1,T+1);k.fillStyle='rgba(255,255,255,.1)';k.fillRect(px+3,py+3,T*.3,4);k.fillStyle='rgba(43,29,42,.16)';k.fillRect(px+T*.55,py+T*.7,T*.3,4);if(c===2){k.strokeStyle='rgba(43,29,42,.35)';k.lineWidth=3;k.beginPath();k.moveTo(px+T*.2,py+T*.3);k.lineTo(px+T*.45,py+T*.5);k.lineTo(px+T*.35,py+T*.8);k.moveTo(px+T*.7,py+T*.15);k.lineTo(px+T*.65,py+T*.45);k.stroke()}}
     const m=A[c]&&img('ks-'+c);if(m&&m.complete){const q=T*(c===3?.94:.7);k.drawImage(m,px+(T-q)/2,(mv?Y(mv.y):py)+(T-q)/2,q,q)}}}
   const lx=X(an.x+.5),ly=Y(an.y+.5);const m=img('ks-kos');if(m.complete){k.save();k.translate(lx,ly);if(fin){k.rotate(1.2)}k.scale(dir,1);k.drawImage(m,-T*.46,-T*.48,T*.92,T*.92);k.restore()}
   if(bm){k.fillStyle=`rgba(255,200,90,${bm.t*2})`;k.beginPath();k.arc(X(bm.x+.5),Y(bm.y+.5),T*1.6*(1-bm.t),0,7);k.fill()}
   const dk=clamp((S.y-2)/12,0,1)*.92;if(dk>0){const g=k.createRadialGradient(lx,ly,T*(see-1.7),lx,ly,T*(see+.7));g.addColorStop(0,'rgba(26,16,20,0)');g.addColorStop(1,`rgba(26,16,20,${dk})`);k.fillStyle=g;k.fillRect(0,0,w,H)}
   k.fillStyle='rgba(43,29,42,.6)';k.fillRect(12,8,w-24,10);k.fillStyle=S.e/S.mx<.25?'#ff6b57':'#8fd05f';k.fillRect(12,8,(w-24)*clamp(S.e/S.mx,0,1),10)});
  hud();ctx._S=S;ctx._go=go;
 }});
}
