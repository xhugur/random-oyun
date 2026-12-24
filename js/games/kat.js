'use strict';
{
const COLS=['#e8674a','#3fa79a','#f6d6a0','#5b86c4','#d9689a','#8fb552'];
const LG={
 fresh:()=>({f:[{x:0,w:1,c:4}],n:0,per:0,run:0,demir:1,pts:0}),
 speed:n=>Math.min(1.15+n*.038,2.9),
 amp:n=>.92-Math.min(n*.004,.12),
 sway:(n,t)=>n<8?0:Math.sin(t*1.7)*Math.min((n-7)*.006,.16),
 /* rel: bloğun kuleye göre merkezi */
 land(S,rel){const p=S.f[S.f.length-1],d=rel-p.x,ad=Math.abs(d);if(ad>=p.w)return{miss:1};const perfect=ad<Math.max(.028,p.w*.06);let x,w,cut=null;
   if(perfect){x=p.x;w=p.w;S.per++;S.run++;if(S.run%3===0&&S.demir<3){S.demir++;}}else{S.run=0;w=p.w-ad;x=p.x+d/2;const s=Math.sign(d);cut={x:rel+s*(p.w-ad)/2,w:ad,s}}
   S.n++;S.pts+=perfect?1+Math.min(S.run,5):1;S.f.push({x,w,c:(S.f.length*5+1)%6,k:rnd(4),p:perfect});if(S.f.length>40)S.f.shift();return{perfect,cut}}
};
OS._kat=LG;
OS.add({id:'kat',name:'Kat Çık',cat:'Refleks',c:'#f0a93a',d:'#8a4a14',fg:INK,wall:'#e88f79',trim:'#5a3350',aw:'#3fa79a',
 intro:'Vinçten katları bırak, apartmanı gökyüzüne çıkar.',
 how:['Ekrana dokun, kat düşsün. Taşan kısım kırılır ve bina incelir.','Tam oturtursan kat hiç kaybolmaz. Üst üste tam oturtmak puanı artırır.','Kat boşa düşerse inşaat biter.'],
 twist:['Üç kez üst üste tam oturtunca demir kazanırsın. Demir basıp binayı yeniden genişletirsin. Ne zaman kullanacağın sana kalmış.','8. kattan sonra bina rüzgârda sallanır. Vince değil, kuleye bakarak bırak.'],
 goals:['15 kat','30 kat','50 kat'],
 start(ctx){
  const S=LG.fresh(),C=ctx.canvas(),k=C.k;let t=0,cam=0,blk={},drop=null,cuts=[],fin=false,fl=0,ph=0;
  const bt=h('button.tool.demir');ctx.stage.append(bt);
  const next=()=>{blk={c:(S.f.length*5+1)%6,k:rnd(4)};ph=rnd(2)?0:Math.PI};next();
  const U=()=>Math.min(C.w*.5,230),FH=()=>Math.max(34,Math.min(C.h*.075,52));
  const bx=()=>Math.sin(t*LG.speed(S.n)+ph)*LG.amp(S.n);
  const hud=()=>{ctx.hud([['Kat',S.n],['Puan',S.pts],['En iyi',Math.max(ctx.data.best||0,S.pts)]]);bt.textContent=`Demir bas · ${S.demir}`;bt.disabled=!S.demir||fin||S.f[S.f.length-1].w>.98};
  bt.addEventListener('pointerdown',e=>{e.stopPropagation();const p=S.f[S.f.length-1];if(!S.demir||fin||drop||p.w>.98||ctx.paused)return;S.demir--;p.w=Math.min(1,p.w+.28);sfx('great');fl=.4;hud()});
  C.c.addEventListener('pointerdown',()=>{if(fin||drop||ctx.paused)return;drop={x:bx(),y:0,v:0};sfx('pick')});
  const over=()=>{fin=true;[15,30,50].forEach((g,i)=>S.n>=g&&ctx.star(i));hud();ctx.after(900,()=>ctx.end({title:'İnşaat durdu',score:S.pts,text:`${S.n} kat çıktın, ${S.per} tanesi tam oturdu.`,jeton:S.n/3,snd:'lose'}))};
  const land=()=>{const sw=LG.sway(S.n,t),r=LG.land(S,drop.x-sw);
    if(r.miss){cuts.push({x:drop.x,y:S.n+1,w:S.f[S.f.length-1].w,c:blk.c,vx:0,vy:0,r:0,s:Math.sign(drop.x)});drop=null;sfx('boom');return over()}
    if(r.cut){cuts.push({x:r.cut.x+sw,y:S.n,w:r.cut.w,c:blk.c,vx:r.cut.s*.5,vy:.6,r:0,s:r.cut.s});sfx('place')}else{sfx(S.run%3===0?'great':'good');fl=.3;ctx.fly(C.w/2+drop.x*U(),C.h*.42,S.run>1?`Tam oturdu ×${S.run}`:'Tam oturdu','#fff')}
    drop=null;next();[15,30,50].forEach((g,i)=>S.n>=g&&ctx.star(i));hud()};
  const floor=(x,y,w,hh,f,top)=>{const X=C.w/2+x*U()-w*U()/2,W=w*U();k.fillStyle=COLS[f.c];k.fillRect(X,y,W,hh+1);k.fillStyle='rgba(43,29,42,.16)';k.fillRect(X+W*.82,y,W*.18,hh);k.fillStyle='#fff3d6';k.fillRect(X-3,y+hh-5,W+6,6);k.fillStyle='rgba(43,29,42,.2)';k.fillRect(X,y,W,3);
    const n=Math.max(1,Math.floor(W/44)),g=W/n;k.save();k.beginPath();k.rect(X-3,y,W+6,hh);k.clip();for(let i=0;i<n;i++){const wx=X+g*(i+.5)-10,wy=y+hh*.2;if(W<18)break;k.fillStyle='#fff3d6';k.fillRect(wx-3,wy-3,26,hh*.5+6);k.fillStyle=(i+(f.k||0))%3?'#3e4a63':'#ffd86b';k.fillRect(wx,wy,20,hh*.5);k.fillStyle='#fff3d6';k.fillRect(wx+9,wy,2,hh*.5);
      if((i+(f.k||0))%4===1){k.fillStyle='#8a4a14';k.fillRect(wx-4,wy+hh*.5,28,5);k.fillStyle='#d8432f';for(let q=0;q<4;q++){k.beginPath();k.arc(wx+q*7,wy+hh*.5-1,3.5,0,7);k.fill()}}}k.restore()};
  ctx.loop(dt=>{t+=dt;fl=Math.max(0,fl-dt);cam+=((S.n)-cam)*Math.min(1,dt*7);if(drop){drop.v+=dt*30;drop.y+=drop.v*dt;if(drop.y>=2.3)land()}
    cuts.forEach(c=>{c.vy-=dt*16;c.x+=c.vx*dt;c.y+=c.vy*dt;c.r+=dt*2.5*c.s});cuts=cuts.filter(c=>c.y>cam-14)},
  ()=>{const w=C.w,H=C.h,fh=FH(),base=H*.8,u=U();const sky=k.createLinearGradient(0,0,0,H);const q=clamp(cam/60,0,1);const mix=(a,b)=>`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*q)).join()})`;sky.addColorStop(0,mix([242,150,80],[74,58,120]));sky.addColorStop(1,mix([255,214,130],[240,140,120]));k.fillStyle=sky;k.fillRect(0,0,w,H);
   k.fillStyle=mix([255,240,196],[255,240,210]);k.beginPath();k.arc(w*.8,H*.2+cam*2,34,0,7);k.fill();
   k.fillStyle='rgba(168,82,60,.35)';for(let i=0;i<9;i++){const bw=w/8,hh=60+((i*53)%70);k.fillRect(i*bw-10,H-hh+cam*5,bw-4,hh+400)}
   k.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<6;i++){const y=((i*170+cam*fh*.35)%(H+120))-60,x=(i*137+t*6)%(w+160)-80;k.beginPath();k.ellipse(x,y,44,13,0,0,7);k.ellipse(x+20,y-10,24,14,0,0,7);k.fill()}
   const gy=n=>base-(n-cam)*fh;const y0=gy(0)+fh;if(y0<H+10){k.fillStyle='#8a4a14';k.fillRect(0,y0,w,H-y0+400)}
   const first=S.n-S.f.length+1;S.f.forEach((f,i)=>{const n=first+i,y=gy(n);if(y>H+fh||y<-fh)return;const sw=LG.sway(S.n,t)*Math.max(0,1-(S.n-n)*.09);floor(f.x+sw,y,f.w,fh,f)});
   if(fl>0){const f=S.f[S.f.length-1],sw=LG.sway(S.n,t);k.strokeStyle=`rgba(255,255,255,${fl*2.5})`;k.lineWidth=5;k.strokeRect(w/2+(f.x+sw-f.w/2)*u-4,gy(S.n)-2,f.w*u+8,fh+4)}
   if(!fin){const x=drop?drop.x:bx(),y=gy(S.n+3.3)+(drop?drop.y*fh:0),bw=S.f[S.f.length-1].w;k.strokeStyle=INK;const cx=drop?bx():x;k.lineWidth=7;k.beginPath();k.moveTo(0,16);k.lineTo(w,16);k.stroke();k.fillStyle='#d8432f';k.fillRect(w/2+cx*u-16,8,32,18);k.lineWidth=2.5;const ry=gy(S.n+3.3);k.beginPath();if(!drop){k.moveTo(w/2+x*u,24);k.lineTo(w/2+x*u,y-18);k.moveTo(w/2+(x-bw/2)*u,y);k.lineTo(w/2+x*u,y-18);k.lineTo(w/2+(x+bw/2)*u,y)}else{k.moveTo(w/2+cx*u,24);k.lineTo(w/2+cx*u,ry-18)}k.stroke();floor(x,y,bw,fh,blk)}
   cuts.forEach(c=>{k.save();k.translate(w/2+c.x*u,gy(c.y)+fh/2);k.rotate(c.r);k.fillStyle=COLS[c.c];k.fillRect(-c.w*u/2,-fh/2,c.w*u,fh);k.fillStyle='rgba(43,29,42,.2)';k.fillRect(-c.w*u/2,fh/2-6,c.w*u,6);k.restore()});
   if(S.n===0){k.fillStyle=INK;k.font='800 17px Figtree,sans-serif';k.textAlign='center';k.fillText('Dokun, kat düşsün',w/2,H*.56)}});
  hud();ctx._S=S;ctx._pos=()=>({b:bx(),t,sw:LG.sway(S.n,t),drop,fin});
 }});
}
