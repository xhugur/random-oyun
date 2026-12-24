'use strict';
{
const UP={isik:['Uzun fener','Işık daha uzağa gider',5],guc:['Parlak fitil','Işık daha çok yakar',6],genis:['Geniş mercek','Işık daha geniş açılır',4],duduk:['Düdük','Belli aralıkla çevrendekileri savurur',5],bozaci:['Bozacı','Çevrende dönen bir testi',5],hiz:['Hafif çarık','Daha hızlı yürürsün',4],can:['Sahlep','Canın dolar, üst sınır artar',4],miknat:['Cep mıknatısı','Işık tozları uzaktan gelir',4]};
const DAWN=300;
const LG={UP,DAWN,
 fresh:()=>({t:0,x:0,y:0,hp:6,mx:6,a:0,xp:0,lv:1,need:6,up:{},E:[],G:[],L:[],inv:0,sp:0,dk:3,ba:0,kill:0,lamps:0,boss:0}),
 r:(S,u)=>S.up[u]||0,
 range:S=>150+LG.r(S,'isik')*26,arc:S=>.42+LG.r(S,'genis')*.13,dps:S=>15+LG.r(S,'guc')*7,
 spawn(S,R){const a=Math.random()*6.283,m=S.t/60;const q=Math.random();let e;if(q<.62||m<.6)e={k:0,hp:9+m*7,v:42+m*4,r:13};else if(q<.87)e={k:1,hp:6+m*5,v:78+m*5,r:10};else e={k:2,hp:38+m*22,v:30+m*3,r:20};e.m=e.hp;e.x=S.x+Math.cos(a)*R;e.y=S.y+Math.sin(a)*R;S.E.push(e)},
 lampAt(gx,gy){const r=seeded(gx*7349+gy*9151+3);return{x:gx*340+60+r()*200,y:gy*340+60+r()*200}},
 step(S,dt,ix,iy,R){const ev=[];S.t+=dt;S.inv=Math.max(0,S.inv-dt);const sp=(112+LG.r(S,'hiz')*16)*dt;if(ix||iy){S.x+=ix*sp;S.y+=iy*sp;const ta=Math.atan2(iy,ix);let d=((ta-S.a+9.4248)%6.2832)-3.1416;S.a+=clamp(d,-8*dt,8*dt)}
  if((S.sp-=dt)<0){S.sp=Math.max(.16,1.05-S.t*.0032);const n=1+(S.t/110|0);for(let i=0;i<n&&S.E.length<130;i++)LG.spawn(S,R)}
  if(S.t>90*(S.boss+1)&&S.boss<3){S.boss++;LG.spawn(S,R);const e=S.E[S.E.length-1];e.k=3;e.hp=e.m=260*S.boss;e.v=44;e.r=32;ev.push(['boss'])}
  /* sokak lambaları: yanında 1,5 saniye durunca yanar */
  const gx=Math.floor(S.x/340),gy=Math.floor(S.y/340);S.near=null;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const p=LG.lampAt(gx+a,gy+b),id=(gx+a)+','+(gy+b);let L=S.L.find(l=>l.id===id);if(!L&&Math.hypot(p.x-S.x,p.y-S.y)<52){L={id,...p,c:0,on:0,cool:0};S.L.push(L)}}
  for(const L of S.L){if(L.on>0){L.on-=dt;if(L.on<=0)L.cool=25}else if(L.cool>0)L.cool-=dt;else if(Math.hypot(L.x-S.x,L.y-S.y)<52){L.c+=dt/1.5;if(L.c>=1){L.c=0;L.on=16;S.lamps++;ev.push(['lamp'])}}else L.c=Math.max(0,L.c-dt)}
  const rg=LG.range(S),ar=LG.arc(S),dp=LG.dps(S)*dt;S.ba+=dt*2.6;const bz=LG.r(S,'bozaci');let whistle=0;if(LG.r(S,'duduk')&&(S.dk-=dt)<0){S.dk=5.5-LG.r(S,'duduk')*.6;whistle=1;ev.push(['duduk'])}
  for(const e of S.E){const dx=S.x-e.x,dy=S.y-e.y,d=Math.hypot(dx,dy)||1;let sl=1;e.lit=0;
   if(d<rg){let q=Math.abs(((Math.atan2(-dy,-dx)-S.a+9.4248)%6.2832)-3.1416);if(q<ar){e.hp-=dp*(1.25-.5*d/rg);e.lit=1;sl=.55}}
   for(const L of S.L)if(L.on>0){const q=Math.hypot(L.x-e.x,L.y-e.y);if(q<105){e.hp-=26*dt;e.lit=1;sl=.35}}
   for(let i=0;i<bz;i++){const a=S.ba+i*6.283/bz,bx=S.x+Math.cos(a)*62,by=S.y+Math.sin(a)*62;if(Math.hypot(bx-e.x,by-e.y)<e.r+12){e.hp-=40*dt;e.lit=1}}
   if(whistle&&d<150){e.kx=-dx/d*330;e.ky=-dy/d*330;e.hp-=6*LG.r(S,'duduk')}
   if(e.kx||e.ky){e.x+=e.kx*dt;e.y+=e.ky*dt;e.kx*=.88;e.ky*=.88;if(Math.abs(e.kx)+Math.abs(e.ky)<8)e.kx=e.ky=0}else{e.x+=dx/d*e.v*sl*dt;e.y+=dy/d*e.v*sl*dt}
   if(d<e.r+11&&S.inv<=0&&e.hp>0){S.hp-=e.k===3?2:1;S.inv=.9;ev.push(['hurt'])}
   if(d>R*1.7&&e.k!==3){const a=Math.random()*6.283;e.x=S.x+Math.cos(a)*R;e.y=S.y+Math.sin(a)*R}}
  /* birbirini itme: ucuz komşu taraması */
  for(let i=0;i<S.E.length;i++){const a=S.E[i];for(let j=i+1;j<Math.min(S.E.length,i+14);j++){const b=S.E[j],dx=b.x-a.x,dy=b.y-a.y,q=a.r+b.r-4;if(Math.abs(dx)<q&&Math.abs(dy)<q){const d=Math.hypot(dx,dy)||1;if(d<q){const o=(q-d)*.25;a.x-=dx/d*o;a.y-=dy/d*o;b.x+=dx/d*o;b.y+=dy/d*o}}}}
  S.E=S.E.filter(e=>{if(e.hp>0)return true;S.kill++;S.G.push({x:e.x,y:e.y,v:[1,1,3,14][e.k]});ev.push(['kill',e.x,e.y,e.k]);return false});
  const mg=46+LG.r(S,'miknat')*34;S.G=S.G.filter(g=>{const dx=S.x-g.x,dy=S.y-g.y,d=Math.hypot(dx,dy)||1;if(d<16){S.xp+=g.v;ev.push(['xp']);return false}if(d<mg){g.x+=dx/d*260*dt;g.y+=dy/d*260*dt}return d<1200});if(S.G.length>160)S.G.splice(0,20);
  if(S.xp>=S.need){S.xp-=S.need;S.lv++;S.need=Math.round(5+S.lv*4.2);ev.push(['level'])}
  if(S.hp<=0)ev.push(['dead']);else if(S.t>=DAWN)ev.push(['dawn']);return ev},
 choices:S=>shuffle(Object.keys(UP).filter(u=>LG.r(S,u)<UP[u][2])).slice(0,3),
 take(S,u){S.up[u]=LG.r(S,u)+1;if(u==='can'){S.mx+=2;S.hp=S.mx}}
};
OS._bekci=LG;
const HERO=`<path d="M16 60c0-18 6-24 16-24s16 6 16 24z" fill="#2f4a7a"/><path d="M30 38h4v22h-4z" fill="#f0c869"/><circle cx="32" cy="25" r="13" fill="#eab78a"/><path d="M17 20c1-14 29-14 30 0z" fill="#22355c"/><path d="M15 19h34v5H15z" fill="#16243f"/><circle cx="32" cy="13" r="3" fill="#f0c869"/><path d="M22 30c4 5 16 5 20 0-1 3-4 5-6 4-2 1-6 1-8 0-2 1-5-1-6-4z" fill="#4a2f1d"/><circle cx="27" cy="26" r="2" fill="${INK}"/><circle cx="37" cy="26" r="2" fill="${INK}"/>`;
const gh=(c,d)=>`<path d="M10 58V30C10 14 20 6 32 6s22 8 22 24v28l-7-6-7 6-8-6-8 6-7-6z" fill="${c}"/><path d="M42 9c8 4 12 11 12 21v28l-7-6-5 4z" fill="${d}"/><ellipse cx="25" cy="28" rx="4" ry="6" fill="#fff"/><ellipse cx="40" cy="28" rx="4" ry="6" fill="#fff"/><circle cx="26" cy="30" r="2" fill="${INK}"/><circle cx="39" cy="30" r="2" fill="${INK}"/>`;
ART.icon.bekci=`<path d="M34 34L64 12v44z" fill="#ffe07a" opacity=".85"/><g transform="translate(-10 2) scale(.98)">${HERO}</g>`;
OS.add({id:'bekci',name:'Gece Bekçisi',cat:'Hayatta kalma',c:'#26224a',d:'#15122e',wall:'#6f6aa8',trim:'#26224a',aw:'#f0c869',
 intro:'Gölgeler mahalleye indi. Fenerinle şafağa kadar dayan.',
 how:['Parmağını ekrana koyup sürükle, bekçi yürür. Fener yürüdüğün yöne bakar ve gölgeleri kendiliğinden yakar.','Yanan gölgeler ışık tozu bırakır. Yeterince toplayınca üç güçten birini seçersin.','Şafak 5. dakikada söker.'],
 twist:['Silahın bir yön: kaçarken arkan karanlıkta kalır. Ne zaman döneceğini iyi seç.','Sönük sokak lambasının yanında kısa süre durursan yanar ve çevresini 16 saniye güvenli yapar.'],
 goals:['2 dakika dayan','Şafağı gör','Bir gecede 8 lamba yak'],
 start(ctx){
  const S=LG.fresh(),C=ctx.canvas(),k=C.k;let fin=false,pf=[],hz=0,R=0;const J=ctx.stick(C.c);const he=img('bk-h',HERO),gs=[['#4a3f7a','#352b5e'],['#8a3f6a','#64294b'],['#2f5a6a','#1f404d'],['#a3322e','#74201d']].map((c,i)=>img('bk-g'+i,gh(...c)));C.onsize=()=>{R=Math.hypot(C.w,C.h)/2+30};C.onsize();
  const hud=()=>ctx.hud([['Şafağa',`${Math.max(0,DAWN-S.t)/60|0}:${String(Math.max(0,DAWN-S.t)%60|0).padStart(2,'0')}`],['Can',Math.max(0,S.hp)+'/'+S.mx],['Seviye',S.lv]]);
  const over=w=>{fin=true;hud();if(w)ctx.star(1);const p=S.kill+(w?300:0)+S.lamps*10;ctx.after(600,()=>ctx.end({title:w?'Gün doğdu!':'Fener söndü',score:p,text:`${S.kill} gölge dağıttın, ${S.lamps} lamba yaktın, ${S.t/60|0} dakika ${S.t%60|0} saniye dayandın.`,jeton:S.t/16+(w?15:0),snd:w?'win':'lose'}))};
  const level=()=>{const o=LG.choices(S);if(!o.length)return;sfx('great');const s=ctx.sheet([h('h2','Seviye '+S.lv),h('p','Bir güç seç.'),h('div.btns',o.map(u=>h('button.teab',{on:{click(){s.close();sfx('good');LG.take(S,u);hud()}}},[h('b',`${UP[u][0]} ${LG.r(S,u)?LG.r(S,u)+1:''}`),h('span',UP[u][1])])))])};
  let ht=0;ctx.loop(dt=>{if(fin)return;for(const e of LG.step(S,dt,J.x,J.y,R)){if(e[0]==='kill'){sfx(e[3]===3?'great':'pop');for(let i=0;i<5;i++)pf.push({x:e[1],y:e[2],vx:rnd(120)-60,vy:rnd(120)-60,t:.4})}else if(e[0]==='hurt'){sfx('bad');hz=.25}else if(e[0]==='xp')sfx('pick');else if(e[0]==='lamp'){sfx('great');OS.toast('Lamba yandı');S.lamps>=8&&ctx.star(2)}else if(e[0]==='duduk')sfx('hit');else if(e[0]==='boss'){sfx('boom');OS.toast('Büyük gölge geliyor')}else if(e[0]==='level')level();else if(e[0]==='dead')return over(0);else if(e[0]==='dawn')return over(1)}
    if(S.t>=120)ctx.star(0);hz=Math.max(0,hz-dt);pf=pf.filter(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;return(p.t-=dt)>0});if((ht+=dt)>.2){ht=0;hud()}},
  ()=>{const w=C.w,H=C.h,ox=w/2-S.x,oy=H/2-S.y,q=clamp((S.t-DAWN*.75)/(DAWN*.25),0,1);k.fillStyle=`rgb(${38+q*120|0},${34+q*70|0},${74+q*40|0})`;k.fillRect(0,0,w,H);
   /* taş döşeli yol dokusu */
   const G=68;k.fillStyle='rgba(255,255,255,.05)';for(let y=Math.floor(-oy/G)-1;y<(H-oy)/G+1;y++)for(let x=Math.floor(-ox/G)-1;x<(w-ox)/G+1;x++){const r=((x*73856093^y*19349663)>>>3)%7;if(r<4){k.beginPath();k.ellipse(ox+x*G+(y%2?G/2:0)+r*4,oy+y*G+r*6,20+r*3,12+r,0,0,7);k.fill()}}
   const lampDraw=(p,L)=>{const x=ox+p.x,y=oy+p.y;if(L&&L.on>0){const g=k.createRadialGradient(x,y,8,x,y,105);g.addColorStop(0,'rgba(255,224,122,.55)');g.addColorStop(1,'rgba(255,224,122,.06)');k.fillStyle=g;k.beginPath();k.arc(x,y,105,0,7);k.fill()}k.fillStyle=INK;k.fillRect(x-3,y-34,6,44);k.fillRect(x-10,y+8,20,6);k.fillStyle=L&&L.on>0?'#ffe07a':'#6d6890';k.beginPath();k.moveTo(x-9,y-52);k.lineTo(x+9,y-52);k.lineTo(x+6,y-32);k.lineTo(x-6,y-32);k.fill();if(L&&L.c>0){k.strokeStyle='#ffe07a';k.lineWidth=5;k.beginPath();k.arc(x,y-20,34,-1.57,-1.57+L.c*6.283);k.stroke()}};
   const gx=Math.floor(S.x/340),gy=Math.floor(S.y/340);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)lampDraw(LG.lampAt(gx+a,gy+b),S.L.find(l=>l.id===(gx+a)+','+(gy+b)));
   const rg=LG.range(S),ar=LG.arc(S),g=k.createRadialGradient(w/2,H/2,10,w/2,H/2,rg);g.addColorStop(0,'rgba(255,233,150,.8)');g.addColorStop(1,'rgba(255,233,150,.08)');k.fillStyle=g;k.beginPath();k.moveTo(w/2,H/2);k.arc(w/2,H/2,rg,S.a-ar,S.a+ar);k.fill();
   S.G.forEach(o=>{k.fillStyle=o.v>5?'#ff8f5c':'#ffe07a';k.beginPath();const x=ox+o.x,y=oy+o.y,s=o.v>2?7:5;k.moveTo(x,y-s);k.lineTo(x+s*.7,y);k.lineTo(x,y+s);k.lineTo(x-s*.7,y);k.fill()});
   S.E.forEach(e=>{const x=ox+e.x,y=oy+e.y;if(x<-40||x>w+40||y<-40||y>H+40)return;const m=gs[e.k],z=e.r*2.5;if(m.complete)k.drawImage(m,x-z/2,y-z/2,z,z);if(e.lit){k.strokeStyle='rgba(255,240,180,.8)';k.lineWidth=2;k.beginPath();k.arc(x,y,e.r+3,-1.57,-1.57+6.283*clamp(e.hp/e.m,0,1));k.stroke()}});
   const bz=LG.r(S,'bozaci');for(let i=0;i<bz;i++){const a=S.ba+i*6.283/bz,x=w/2+Math.cos(a)*62,y=H/2+Math.sin(a)*62;k.fillStyle='#c9602f';k.beginPath();k.arc(x,y,11,0,7);k.fill();k.fillStyle='#fff3d6';k.fillRect(x-5,y-13,10,5)}
   if(!(S.inv>0&&(S.inv*16|0)%2)&&he.complete){k.save();k.translate(w/2,H/2);if(Math.cos(S.a)<0)k.scale(-1,1);k.drawImage(he,-24,-30,48,48);k.restore()}
   pf.forEach(p=>{k.fillStyle='rgba(255,224,122,.8)';k.beginPath();k.arc(ox+p.x,oy+p.y,4,0,7);k.fill()});
   if(hz>0){k.fillStyle=`rgba(216,50,42,${hz})`;k.fillRect(0,0,w,H)}
   k.fillStyle='rgba(255,255,255,.2)';k.fillRect(12,10,w-24,8);k.fillStyle='#ffe07a';k.fillRect(12,10,(w-24)*Math.min(1,S.xp/S.need),8);
   if(S.t<4){k.fillStyle='#fff';k.font='800 16px Figtree,sans-serif';k.textAlign='center';k.fillText('Parmağını koy ve sürükle',w/2,H-40)}J.draw(k)});
  hud();ctx._S=S;
 }});
}
