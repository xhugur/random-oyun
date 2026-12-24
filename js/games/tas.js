'use strict';
{
/* 1 er 2 at 3 fil 4 kale 5 vezir 6 şah */
const W=6,H=7,AD=['','Er','At','Fil','Kale','Vezir','Şah'],VAL=[0,1,3,3,5,9,4];
const OR=[[0,-1],[1,0],[0,1],[-1,0]],DG=[[1,-1],[1,1],[-1,1],[-1,-1]],AL=[...OR,...DG],KN=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];
const inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H;
const LG={W,H,
 /* occ(x,y): 0 boş, 1 hedef (alınabilir), 2 engel. cap: yalnız alınabilen kareler */
 mv(k,x,y,occ,cap){const o=[];const st=(L,far)=>{for(const[dx,dy]of L)for(let n=1;n<=far;n++){const a=x+dx*n,b=y+dy*n;if(!inb(a,b))break;const q=occ(a,b);if(q===2)break;if(q===1){o.push([a,b,1]);break}if(!cap)o.push([a,b,0])}};
  if(k===1){for(const[dx,dy]of OR){const a=x+dx,b=y+dy;if(!cap&&inb(a,b)&&occ(a,b)===0)o.push([a,b,0])}for(const[dx,dy]of DG){const a=x+dx,b=y+dy;if(inb(a,b)&&occ(a,b)===1)o.push([a,b,1])}}
  else if(k===2)st(KN,1);else if(k===3)st(DG,7);else if(k===4)st(OR,7);else if(k===5)st(AL,7);else st(AL,1);return o},
 /* k taşı (x,y)'den (tx,ty)'yi tehdit ediyor mu */
 hits(S,k,x,y,tx,ty,ig){const dx=tx-x,dy=ty-y,ax=Math.abs(dx),ay=Math.abs(dy);if(!dx&&!dy)return false;if(k===1)return ax===1&&ay===1;if(k===2)return ax*ay===2;if(k===6)return ax<2&&ay<2;const di=ax===ay,or=!dx||!dy;if(!(k===3?di:k===4?or:di||or))return false;const n=Math.max(ax,ay),sx=Math.sign(dx),sy=Math.sign(dy);for(let i=1;i<n;i++){const a=x+sx*i,b=y+sy*i;if(S.b[b*W+a])return false;if(S.P.x===a&&S.P.y===b)return false;for(const e of S.E)if(e!==ig&&e.x===a&&e.y===b)return false}return true},
 pocc:S=>(x,y)=>S.b[y*W+x]?2:S.E.some(e=>e.x===x&&e.y===y)?1:0,
 eocc:S=>(x,y)=>S.b[y*W+x]||S.E.some(e=>e.x===x&&e.y===y)?2:S.P.x===x&&S.P.y===y?1:0,
 pm:S=>LG.mv(S.P.k,S.P.x,S.P.y,LG.pocc(S)),
 enemy(S,ev){const P=S.P;let a=null;for(const e of S.E)if(LG.hits(S,e.k,e.x,e.y,P.x,P.y)&&(!a||VAL[e.k]<VAL[a.k]))a=e;if(a){ev.from=[a.x,a.y];a.x=P.x;a.y=P.y;ev.e=a;ev.dead=1;return}
  const occ=LG.eocc(S),K=S.E.find(e=>e.k===6);const safe=(e,x,y)=>{const ox=e.x,oy=e.y;e.x=x;e.y=y;const r=!LG.hits(S,P.k,P.x,P.y,x,y,e);e.x=ox;e.y=oy;return r};
  const go=(e,m)=>{ev.from=[e.x,e.y];e.x=m[0];e.y=m[1];ev.e=e};
  if(K&&LG.hits(S,P.k,P.x,P.y,K.x,K.y)){ev.check=1;let b=null,bs=-1;for(const m of LG.mv(6,K.x,K.y,occ))if(safe(K,m[0],m[1])){const s=Math.hypot(m[0]-P.x,m[1]-P.y)+m[1]*-.01+m[0]*.001;if(s>bs){bs=s;b=m}}if(b)go(K,b);else ev.mate=1;return}
  let b=null,bs=-99;for(const e of S.E){if(e.k===6)continue;for(const m of LG.mv(e.k,e.x,e.y,occ)){const ox=e.x,oy=e.y;let s=-(Math.abs(m[0]-P.x)+Math.abs(m[1]-P.y))*.35-VAL[e.k]*.05;e.x=m[0];e.y=m[1];if(LG.hits(S,e.k,m[0],m[1],P.x,P.y))s+=4;if(LG.hits(S,P.k,P.x,P.y,m[0],m[1],e))s-=5+VAL[e.k]*.3;e.x=ox;e.y=oy;if(s>bs+1e-9){bs=s;b=[e,m]}}}if(b)go(b[0],b[1])},
 step(S,x,y,skip){const ev={};const i=S.E.findIndex(e=>e.x===x&&e.y===y);S.P.x=x;S.P.y=y;if(i>=0){ev.cap=S.E[i].k;S.E.splice(i,1);if(ev.cap===6){ev.win=1;return ev}S.P.k=ev.cap}if(!skip)LG.enemy(S,ev);return ev},
 cp:S=>({b:S.b,P:{...S.P},E:S.E.map(e=>({...e}))}),
 solve(S0,md=8,mn=1500){const key=S=>S.P.k+''+S.P.x+S.P.y+S.E.map(e=>''+e.k+e.x+e.y).join('');let q=[[LG.cp(S0),null]],n=0;const seen=new Set([key(S0)]);for(let d=1;d<=md&&q.length;d++){const nx=[];for(const node of q)for(const m of LG.pm(node[0])){const T=LG.cp(node[0]);const ev=LG.step(T,m[0],m[1]);if(ev.win){const p=[[m[0],m[1]]];let a=node;while(a[1]){p.unshift(a[2]);a=a[1]}return{d,path:p,n}}if(ev.dead)continue;const k=key(T);if(seen.has(k))continue;seen.add(k);if(++n>mn)return null;nx.push([T,node,[m[0],m[1]]])}q=nx}return null},
 room(r,k0){const lo=Math.min(2+Math.floor(r/3),5);let best=null;const t0=Date.now();for(let t=0;t<200&&(!best||Date.now()-t0<220)&&Date.now()-t0<2500;t++){
   const b=Array(W*H).fill(0),S={b,P:{k:k0,x:rnd(W),y:H-1},E:[]};const free=(y0,y1)=>{for(;;){const x=rnd(W),y=y0+rnd(y1-y0+1);if(!b[y*W+x]&&!S.E.some(e=>e.x===x&&e.y===y)&&!(S.P.x===x&&S.P.y===y))return[x,y]}};
   const nw=rnd(3)+Math.min(r>>2,3);for(let i=0;i<nw;i++){const[x,y]=free(1,H-2);b[y*W+x]=1}const add=(k,a,c)=>{const[x,y]=free(a,c);S.E.push({k,x,y})};add(6,0,1);
   const n=Math.min(1+Math.floor(r/2.2)+(k0<4),6);for(let i=0;i<n;i++){const q=Math.random();/* zayıf kılıkla gelene güçlü bir av bırak */if(i===0&&(k0<3||t>60)){add(pick([4,4,5]),0,H-3);continue}add(r<2?pick([1,2,4]):q<.38?1:q<.58?2:q<.76?3:q<.92||r<5?4:5,0,H-3)}
   if(S.E.some(e=>LG.hits(S,e.k,e.x,e.y,S.P.x,S.P.y)))continue;const s=LG.solve(S,8,r<6?700:1100);if(!s||s.d<2)continue;const sc=-Math.abs(s.d-lo)*(s.d>lo?1.5:1);if(!best||sc>best.sc)best={S,sc,d:s.d};if(best.sc>=0)break}
  if(!best)return LG.room(Math.max(1,r-2),Math.min(5,k0+1));return{...best.S,par:best.d}}
};
OS._tas=LG;
const face=(y,c)=>`<circle cx="26" cy="${y}" r="3" fill="${c}"/><circle cx="38" cy="${y}" r="3" fill="${c}"/>`;
const pc=(k,a,b,e,me)=>{const base=`<path d="M14 58h36v-7H14z" fill="${b}"/>`;const S={1:`<path d="M20 52c2-10 5-14 5-20h14c0 6 3 10 5 20z" fill="${a}"/><circle cx="32" cy="22" r="12" fill="${a}"/>`+face(22,e),
 2:`<path d="M18 52c0-14 8-16 8-24-6 4-12 4-14 0 0-6 8-8 12-16l4-6 5 6c12 2 18 14 16 40z" fill="${a}"/><path d="M34 12c10 4 15 16 14 40h-6c2-18 0-30-8-40z" fill="${b}"/><circle cx="27" cy="20" r="3" fill="${e}"/>`,
 3:`<path d="M20 52c0-8 4-10 4-16h16c0 6 4 8 4 16z" fill="${a}"/><path d="M32 6c10 8 14 16 14 22 0 8-6 10-14 10s-14-2-14-10c0-6 4-14 14-22z" fill="${a}"/><circle cx="32" cy="6" r="4" fill="${b}"/><path d="M38 12l-6 8" stroke="${b}" stroke-width="3"/>`+face(28,e),
 4:`<path d="M18 52l3-26h22l3 26z" fill="${a}"/><path d="M14 8h8v6h6V8h8v6h6V8h8v18H14z" fill="${a}"/><path d="M14 23h36v5H14z" fill="${b}"/>`+face(37,e),
 5:`<path d="M18 52l-8-34 11 12 4-20 7 18 7-18 4 20 11-12-8 34z" fill="${a}"/><circle cx="10" cy="16" r="4" fill="${b}"/><circle cx="25" cy="8" r="4" fill="${b}"/><circle cx="39" cy="8" r="4" fill="${b}"/><circle cx="54" cy="16" r="4" fill="${b}"/>`+face(40,e),
 6:`<path d="M18 52c-14-20 4-30 14-20 10-10 28 0 14 20z" fill="${a}"/><path d="M20 24l-4-14 9 6 7-10 7 10 9-6-4 14z" fill="#f0b632" stroke="#a8741a" stroke-width="2"/>`+face(38,e)+`<path d="M26 45h12" stroke="${e}" stroke-width="3" stroke-linecap="round"/>`};
 return(me?`<path d="M16 34C4 44 4 56 6 62h52c2-6 2-18-10-28z" fill="#3a8fd8"/><path d="M48 34c12 10 12 22 10 28h-9c2-10 1-20-1-28z" fill="#2a6fb0"/>`:'')+S[k]+base};
const IM=(k,me)=>me?pc(k,'#fff4dc','#d9b67a',INK,1):pc(k,'#4a2f4f','#8a4a6a','#ffd0d0');
ART.icon.tas=`<rect width="64" height="64" fill="#e9d2a4"/><path d="M0 0h32v32H0zM32 32h32v32H32z" fill="#b98a5a"/><g transform="translate(3 14) scale(.68)">${IM(2,1)}</g><g transform="translate(30 4) scale(.5)">${IM(5)}</g>`;
OS.add({id:'tas',name:'Kılık Değiştiren Taş',cat:'Satranç macerası',c:'#7a3f63',d:'#4a2340',wall:'#e0b8a0',trim:'#4a2340',aw:'#f0b632',
 intro:'Tek taşsın. Kimi yersen onun gibi yürürsün. Şahı yakala, sıradaki odaya geç.',
 how:['Sarı noktalar gidebileceğin yerler. Dokun ve git.','Her hamlenden sonra rakip bir taş oynar. Gözü üstündeyse seni yer ve bir can kaybedersin.','Bir rakibe dokunursan nerelere vurabildiğini kırmızı görürsün.','Şah tehdit altındaysa kaçar. Onu köşeye sıkıştırman gerekir.'],
 twist:['Satranç bilmek yeter, ama yediğin taşa dönüşürsün. Vezirken er yemek pahalıya patlayabilir.','Her odadan sonra bir eşya seçersin. Her odayı bilgisayar önce kendisi çözer, yani çıkış hep vardır.'],
 goals:['4 oda geç','10 oda geç','20 oda geç'],redoText:'Bu tur biter, ilk odadan başlarsın.',
 start(ctx){
  const S=ctx.saved||{room:1,can:3,it:{geri:1,saat:0,pel:0}};if(!S.R){S.R=LG.room(S.room,S.kk||4);S.o=JSON.stringify(S.R);S.n=0;S.pv=null}
  let C=ctx.canvas(),k=C.k,T=50,ox=0,oy=0,busy=false,skip=false,sel=null,time=0,an=[];for(let i=1;i<7;i++){img('ts-m'+i,IM(i,1));img('ts-e'+i,IM(i))}
  const bar=h('div.tools');bar.style.cssText='position:absolute;left:8px;right:8px;bottom:12px;z-index:2;flex-wrap:nowrap;gap:8px';const mk=(t,fn)=>{const b=h('button.tool',{on:{click:fn}});b.style.cssText='flex:1;max-width:170px;flex-direction:column;gap:0;padding:4px 6px';b._t=t;bar.append(b);return b};
  const bG=mk('Geri al',()=>{if(busy||!S.pv||!S.it.geri)return;S.it.geri--;const R=JSON.parse(S.pv);S.R.P=R.P;S.R.E=R.E;S.pv=null;S.n--;sel=null;sfx('pick');ui()}),bS=mk('Kum saati',()=>{if(busy||(!S.it.saat&&!skip))return;skip=!skip;sfx('tap');if(skip)OS.toast('Bu hamleden sonra rakip oynamayacak');ui()}),bP=mk('Pelerin',()=>{if(busy||!S.it.pel)return;const s=ctx.sheet([h('h2','Hangi kılığa gireceksin?'),h('div.btns',[2,3,4,5].map(n=>h('button.btn',{on:{click(){s.close();S.it.pel--;S.R.P.k=n;sfx('good');ui()}}},AD[n])).concat(h('button.btn.w',{on:{click(){s.close()}}},'Vazgeç')))])});ctx.stage.append(bar);
  const ui=()=>{ctx.hud([['Oda',S.room],['Kılık',AD[S.R.P.k]],['Can',S.can]]);[[bG,S.it.geri,S.pv],[bS,S.it.saat,1],[bP,S.it.pel,1]].forEach(([b,n,ok])=>{b.innerHTML=`<span>${b._t}</span><small>${n} tane</small>`;b.disabled=!n||!ok;b.classList.toggle('on',b===bS&&skip)});if(!busy)ctx.save(S)};
  C.onsize=()=>{T=Math.floor(Math.min((C.w-20)/W,(C.h-104)/H,82));ox=(C.w-T*W)/2;oy=Math.max(12,(C.h-76-T*H)/2)};C.onsize();
  const X=x=>ox+(x+.5)*T,Y=y=>oy+(y+.5)*T;
  const prize=()=>{const L=shuffle([['Yedek can','Bir can daha',()=>S.can++,S.can<6],['Geri al ×2','İki hamleyi geri alma hakkı',()=>S.it.geri+=2,1],['Kum saati','Rakip bir kez oynamaz',()=>S.it.saat++,1],['Pelerin','Bir kez istediğin kılığa gir',()=>S.it.pel++,1]].filter(q=>q[3])).slice(0,3);const was=S.kk;const s=ctx.sheet([h('h2',`${S.room-1}. oda senin`),h('p',`${S.n} hamle, en kısası ${S.par}. ${AD[was]} kılığında devam ediyorsun. Bir eşya seç.`),h('div.btns',L.map(q=>h('button.teab',{on:{click(){s.close();q[2]();sfx('great');S.R=LG.room(S.room,was);S.o=JSON.stringify(S.R);S.n=0;S.pv=null;busy=false;ui()}}},[h('b',q[0]),h('span',q[1])])))])};
  const play=(x,y)=>{if(busy)return;sel=null;const R=S.R,P=R.P,pv=JSON.stringify({P:R.P,E:R.E}),fx=P.x,fy=P.y,was=P.k;busy=true;const ev=LG.step(R,x,y,skip);if(skip){S.it.saat--;skip=false}S.pv=pv;S.n++;
   an=[{me:1,k:was,f:[fx,fy],t:0,to:[x,y]}];if(ev.cap){ctx.fly(clamp(X(x),70,C.w-70),Y(y)-T*.5,ev.win?'Şah mat!':AD[ev.cap]+' oldun','#ffe07a')}sfx(ev.cap?'hit':'place');if(ev.e&&ev.from)an.push({e:ev.e,k:ev.e.k,f:ev.from,t:-1.1,to:[ev.e.x,ev.e.y],snd:ev.dead?'boom':'tap'});
   if(ev.win){S.kk=was;S.par=R.par;S.room++;const q=S.room-1;ctx.best(q);ctx.jeton(2);[4,10,20].forEach((g,i)=>q>=g&&ctx.star(i));S.R=null;ctx.save(S);S.R=R;R.P.k=was;sfx('win');ctx.after(700,prize);return}
   if(ev.dead){S.can--;const R2=JSON.parse(S.o);const keep=R;if(S.can>0){ctx.save({...S,R:R2,n:0,pv:null})}else ctx.clear();ctx.after(1000,()=>{if(S.can<=0)return ctx.end({title:'Son canın gitti',score:S.room-1,label:'Oda',text:`${AD[keep.P.k]} kılığındayken ${AD[ev.e.k]} seni yakaladı.`,jeton:(S.room-1)*1.5,snd:'lose'});S.R=R2;S.n=0;S.pv=null;busy=false;an=[];OS.toast(`${AD[ev.e.k]} seni yedi, oda baştan`);ui()});return}
   ctx.after(ev.e?460:200,()=>{busy=false;if(ev.check&&ev.e)OS.toast('Şah kaçtı');if(ev.mate)ctx.fly(clamp(X(x),70,C.w-70),Y(y)-T*.4,'Şah sıkıştı','#ffe07a');if(!LG.pm(S.R).length){S.can--;OS.toast('Kımıldayacak yer yok, oda baştan');if(S.can<=0){ctx.clear();return ctx.end({title:'Köşeye sıkıştın',score:S.room-1,label:'Oda',jeton:S.room-1,snd:'lose'})}S.R=JSON.parse(S.o);S.n=0;S.pv=null}ui()});ctx.hud([['Oda',S.room],['Kılık',AD[S.R.P.k]],['Can',S.can]])};
  ctx.pointer(C.c,{up(px,py,e,c){if(c||busy)return;const x=Math.floor((px-ox)/T),y=Math.floor((py-oy)/T);if(!inb(x,y))return;const m=LG.pm(S.R).find(q=>q[0]===x&&q[1]===y);if(m)return play(x,y);const en=S.R.E.find(q=>q.x===x&&q.y===y);sel=en&&sel!==en?en:null;sfx(en?'pick':'bad')}});
  ctx.loop(dt=>{time+=dt;an.forEach(a=>{const b=a.t;a.t+=dt*5.5;if(a.snd&&b<1&&a.t>=1)sfx(a.snd)});if(!busy)an=an.filter(a=>a.t<1)},()=>{k.fillStyle='#3a2036';k.fillRect(0,0,C.w,C.h);k.fillStyle='#2a1628';k.beginPath();k.roundRect(ox-8,oy-6,T*W+16,T*H+18,14);k.fill();const R=S.R;
   for(let y=0;y<H;y++)for(let x=0;x<W;x++){const a=ox+x*T,b=oy+y*T;if(R.b[y*W+x]){k.fillStyle='#5b3a55';k.fillRect(a,b,T,T);k.fillStyle='#8b6484';k.beginPath();k.roundRect(a+T*.1,b+T*.06,T*.8,T*.72,T*.12);k.fill();k.fillStyle='#6d4a68';k.fillRect(a+T*.2,b+T*.34,T*.6,T*.08);continue}k.fillStyle=(x+y)%2?'#c08f62':'#efd9ae';k.fillRect(a,b,T,T)}
   if(sel){for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!R.b[y*W+x]&&LG.hits({b:R.b,P:R.P,E:R.E},sel.k,sel.x,sel.y,x,y)){k.fillStyle='rgba(214,48,48,.5)';k.fillRect(ox+x*T,oy+y*T,T,T)}}
   const dr=(n,x,y,j=0)=>{const m=img(n);if(m.complete)k.drawImage(m,X(x)-T*.45,Y(y)-T*.47-j,T*.9,T*.9)};const ea=a=>{const t=clamp(a.t,0,1);return t*t*(3-2*t)},pos=a=>{const t=ea(a);return[a.f[0]+(a.to[0]-a.f[0])*t,a.f[1]+(a.to[1]-a.f[1])*t,Math.sin(t*Math.PI)*T*.25]};
   if(!busy)for(const m of LG.pm(R)){k.fillStyle=m[2]?'rgba(255,196,40,.55)':'rgba(255,190,30,.95)';k.beginPath();if(m[2]){k.fillRect(ox+m[0]*T,oy+m[1]*T,T,T)}else{k.arc(X(m[0]),Y(m[1]),T*.13,0,7);k.fill();k.strokeStyle='#8a5a1a';k.lineWidth=2;k.stroke()}}
   const am=an.find(a=>a.me),ae=an.find(a=>a.e);const dead=ae&&ae.snd==='boom'&&ae.t>=.9;if(!dead){if(am){const[x,y,j]=pos(am);dr('ts-m'+(am.t<1?am.k:R.P.k),x,y,j)}else dr('ts-m'+R.P.k,R.P.x,R.P.y,Math.abs(Math.sin(time*2.4))*T*.05)}
   for(const e of R.E){if(ae&&ae.e===e){const[x,y,j]=pos(ae);dr('ts-e'+e.k,x,y,j)}else dr('ts-e'+e.k,e.x,e.y)}});
  ui();if(S.kk&&!ctx.saved)0;ctx._S=S;ctx._X=X;ctx._Y=Y;ctx._busy=()=>busy;
 }});
}
