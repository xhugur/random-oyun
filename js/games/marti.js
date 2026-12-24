'use strict';
{
/* birim: piksel benzeri dünya birimi, y aşağı doğru artar; 10 birim = 1 metre */
const LG={
 fresh:()=>({x:120,y:-60,vx:210,vy:0,P:[[-400,40],[0,40]],up:false,t:0,st:-900,sim:0,run:0,best:0,I:[],F:[],lastF:0,ground:false,air:0}),
 grow(S,to){const P=S.P;while(P[P.length-1][0]<to){const[a,b]=P[P.length-1];const k=Math.min(a/26000,1);const w=150+Math.random()*(130-k*20);const hi=P.length%2;P.push([a+w,hi?95+Math.random()*(45+k*50):-35-Math.random()*(45+k*60)]);
   if(hi&&P.length>6&&Math.random()<.55){const n=5+rnd(4),bx=a+w*.2,by=Math.min(b,0)-90-Math.random()*90;for(let i=0;i<n;i++)S.I.push({x:bx+i*36,y:by-Math.sin(i/(n-1)*3.14)*44})}
   if(a-S.lastF>2600&&a>1500&&hi===0){S.lastF=a;S.F.push({x:a+w,t:Math.random()*6})}}
  while(P.length>4&&P[2][0]<S.x-900)P.splice(0,2)},
 h(S,x){const P=S.P;let i=0;while(i<P.length-2&&P[i+1][0]<x)i++;const[a,b]=P[i],[c,d]=P[i+1],t=clamp((x-a)/(c-a),0,1);return b+(d-b)*(1-Math.cos(t*Math.PI))/2},
 step(S,dt,hold){const ev=[];S.t+=dt;LG.grow(S,S.x+1600);const G=hold?1250:430;S.vy+=G*dt;if(!hold&&S.vy>0&&!S.ground)S.vy*=1-.9*dt;S.x+=S.vx*dt;S.y+=S.vy*dt;const g=LG.h(S,S.x);
  if(S.y>=g){const sl=(LG.h(S,S.x+3)-LG.h(S,S.x-3))/6,L=Math.hypot(1,sl),tx=1/L,ty=sl/L;const v=Math.hypot(S.vx,S.vy)||1;const al=(S.vx*tx+S.vy*ty)/v;let nv=S.vx*tx+S.vy*ty;
    if(!S.ground&&S.air>.25){if(al>.93&&sl>.12){S.run++;S.best=Math.max(S.best,S.run);nv=v*1.035+14;ev.push(['good',S.run])}else if(al<.8){S.run=0;nv=v*Math.max(al,.45);ev.push(['bad'])}}
    if(!hold&&sl<0)nv-=34*dt;nv=clamp(nv,95,980);S.vx=tx*nv;S.vy=ty*nv;S.y=g;S.ground=true;S.air=0}
  else{if(S.y<g-3){S.ground=false;S.air+=dt}if(S.y<-520){S.vy=Math.max(S.vy,-40);S.vy+=500*dt}}
  S.vx=Math.max(S.vx,60);const sp=130+Math.min(S.t*1.75,215);S.st=Math.max(S.st+sp*dt,S.x-1150);
  S.I=S.I.filter(i=>{if(Math.hypot(i.x-S.x,i.y-(S.y-12))<34){S.sim++;ev.push(['sim',i.x,i.y]);return false}return i.x>S.x-500});
  S.F=S.F.filter(f=>{if(!f.on&&Math.abs(f.x-S.x)<46&&S.y>LG.h(S,f.x)-120){f.on=1;S.sim+=5;S.vy=-430;S.vx+=70;S.ground=false;S.y-=6;ev.push(['ferry'])}return f.x>S.x-900});
  if(S.st>S.x-18)ev.push(['over']);return ev}
};
OS._marti=LG;
const BIRD=`<path d="M6 34c10-4 16-14 28-14 10 0 14 4 18 8l10 4-10 4c-4 10-14 14-24 14S10 44 6 34z" fill="#fff"/><path d="M14 40c10 4 24 2 30-6 0 10-8 16-20 16-6 0-9-4-10-10z" fill="#d9dee8"/><path d="M50 29l13 3-13 4z" fill="#f0a524"/><circle cx="46" cy="27" r="2.6" fill="${INK}"/><path d="M2 34l12-3-4 9z" fill="#5f6a80"/>`;
ART.icon.marti=`<path d="M0 46c8-8 14-8 22 0s14 8 22 0 14-8 20-2v20H0z" fill="#2f86a5"/><path d="M0 54c10-6 16-6 24 0s16 6 40-2v12H0z" fill="#1f647f"/><g transform="translate(0 -8)">${BIRD}<path d="M20 28C14 14 20 6 34 4c0 10-2 18-4 24z" fill="#aab3c4"/></g>`;
OS.add({id:'marti',name:'Martı Süzülüşü',cat:'Tek parmak',c:'#2f86a5',d:'#1a5066',wall:'#9fd0d8',trim:'#1f647f',aw:'#2f86a5',
 intro:'Dalgaların üstünden kay, fırtınadan kaç.',
 how:['İnerken ekrana basılı tut, martı dalar ve hızlanır.','Yokuşa gelince bırak, hızınla havalanır.','İnişi dalganın aşağı yamacına denk getirirsen hızın ve seri sayın artar.','Arkandaki fırtına sana yetişirse uçuş biter.'],
 twist:['Vapurlara konarsan seni yukarı fırlatır ve 5 simit verir.','Bekleyen bir bitiş yok: fırtına giderek hızlanır, tek çare iyi iniş yapmak.'],
 goals:['800 metre uç','1.600 metre uç','3.000 metre uç'],
 start(ctx){
  const S=LG.fresh(),C=ctx.canvas(),k=C.k;let hold=false,fin=false,on=false,Z=1,cx=0,cy=0,pf=[],kb=null;const bd=img('mr-b',BIRD),wing=img('mr-w',`<path d="M20 60C6 34 14 10 40 4c2 22-2 40-8 56z" fill="#aab3c4"/><path d="M20 60C14 44 18 26 34 12c0 18-2 34-6 48z" fill="#c9d0dc"/>`),ico=img('mr-s',ART.icon.firin),fer=img('mr-f',`<path d="M10 52h108l-10 22H22z" fill="#fff"/><path d="M8 50h112v7H8z" fill="#d8382f"/><path d="M26 34h74v16H26z" fill="#fff6e3"/><path d="M36 20h48v14H36z" fill="#fff"/><path d="M56 2h16v18H56z" fill="#f0b632"/><path d="M56 2h16v6H56z" fill="${INK}"/><g fill="#3e4a63"><path d="M32 39h9v6h-9zM46 39h9v6h-9zM60 39h9v6h-9zM74 39h9v6h-9zM88 39h7v6h-7z"/></g>`,128,76,256);
  ctx.pointer(C.c,{down(){hold=true;on=true},up(){hold=false}});const hud=()=>ctx.hud([['Metre',num(Math.max(0,(S.x-120)/10))],['Simit',S.sim],['Seri',S.run]]);
  const over=()=>{fin=true;const m=Math.floor((S.x-120)/10);ctx.after(500,()=>ctx.end({title:'Fırtına yetişti',score:m+S.sim*5,text:`${num(m)} metre uçtun, ${S.sim} simit kaptın. En uzun iniş serin ${S.best}.`,jeton:m/140,snd:'lose'}))};
  let ht=0;ctx.loop(dt=>{if(!on||fin)return;for(let q=0;q<2;q++)for(const e of LG.step(S,dt/2,hold)){if(e[0]==='good'){sfx(e[1]%5===0?'great':'good');ctx.fly(C.w*.36,C.h*.42,e[1]>1?`Güzel iniş ×${e[1]}`:'Güzel iniş','#fff');for(let i=0;i<8;i++)pf.push({x:S.x,y:S.y,vx:-60+rnd(60),vy:-rnd(160),t:.5})}else if(e[0]==='bad'){sfx('place');for(let i=0;i<6;i++)pf.push({x:S.x,y:S.y,vx:rnd(120)-60,vy:-rnd(110),t:.4})}else if(e[0]==='sim')sfx('coin');else if(e[0]==='ferry'){sfx('great');OS.toast('Vapur! +5 simit')}else if(e[0]==='over'){over();return}}
    const m=(S.x-120)/10;[800,1600,3000].forEach((g,i)=>m>=g&&ctx.star(i));pf=pf.filter(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=400*dt;return(p.t-=dt)>0});if((ht+=dt)>.12){ht=0;hud()}},
  ()=>{const w=C.w,H=C.h;const tz=clamp(.62*H/(Math.max(230,-S.y+230)),.42,1.05)*Math.min(1,w/420+.1);Z+=(tz-Z)*.06;cx=S.x-w*.28/Z;const B=H*.62;const X=x=>(x-cx)*Z,Y=y=>B+y*Z;const dg=clamp(1-(S.x-S.st)/900,0,1);
   const g=k.createLinearGradient(0,0,0,H);g.addColorStop(0,dg>.5?'#6b7f9a':'#f2a36b');g.addColorStop(1,dg>.5?'#a9b4c4':'#ffe2ab');k.fillStyle=g;k.fillRect(0,0,w,H);k.fillStyle='rgba(255,246,214,.9)';k.beginPath();k.arc(w*.78,H*.2,36,0,7);k.fill();
   /* uzak kıyı */
   k.fillStyle='rgba(168,82,106,.45)';const o=-(cx*.12)%420;for(let i=-1;i<w/420+2;i++){const x=o+i*420;k.beginPath();k.moveTo(x,H*.6);k.quadraticCurveTo(x+90,H*.42,x+190,H*.55);k.quadraticCurveTo(x+300,H*.44,x+420,H*.6);k.fill();k.fillRect(x+92,H*.38,5,H*.2);k.beginPath();k.arc(x+120,H*.52,24,Math.PI,0);k.fill();k.fillRect(x+146,H*.4,5,H*.2)}
   const wave=(sh,c,of)=>{k.fillStyle=c;k.beginPath();k.moveTo(0,H);for(let x=0;x<=w+8;x+=8)k.lineTo(x,Y(LG.h(S,cx+x/Z)+sh)+(of?Math.sin(x*.03+S.t*3)*3:0));k.lineTo(w,H);k.fill()};
   LG.grow(S,cx+w/Z+500);S.F.forEach(f=>{const y=LG.h(S,f.x);if(fer.complete)k.drawImage(fer,X(f.x)-64*Z*1.1,Y(y)-66*Z*1.1+Math.sin(S.t*2+f.t)*3,128*Z*1.1,76*Z*1.1)});
   wave(0,'#3f9fbd');k.strokeStyle='#d5f1f4';k.lineWidth=5;k.beginPath();for(let x=0;x<=w+8;x+=8)k[x?'lineTo':'moveTo'](x,Y(LG.h(S,cx+x/Z)));k.stroke();wave(34,'#2f86a5',1);wave(90,'#1f647f',1);
   S.I.forEach(i=>{const x=X(i.x),y=Y(i.y);if(x>-30&&x<w+30&&ico.complete)k.drawImage(ico,x-15,y-15,30,30)});
   pf.forEach(p=>{k.fillStyle='rgba(255,255,255,.85)';k.beginPath();k.arc(X(p.x),Y(p.y),3.5,0,7);k.fill()});
   const a=Math.atan2(S.vy,S.vx),s=Math.max(44,56*Z);k.save();k.translate(X(S.x),Y(S.y)-s*.24);k.rotate(clamp(a,-.9,.9));if(bd.complete)k.drawImage(bd,-s/2,-s/2,s,s);if(wing.complete){k.translate(-s*.02,s*.02);k.rotate(hold?.9:S.ground?.3:-.35+Math.sin(S.t*9)*.3);k.drawImage(wing,-s*.32,-s*.6,s*.55,s*.62)}k.restore();
   /* fırtına */
   const sx=X(S.st);if(sx>-160){const q=k.createLinearGradient(sx-60,0,sx+110,0);q.addColorStop(0,'rgba(52,52,78,.96)');q.addColorStop(1,'rgba(52,52,78,0)');k.fillStyle=q;k.fillRect(0,0,sx+110,H);k.fillStyle='#4a4a6a';for(let i=0;i<7;i++){k.beginPath();k.arc(sx-10+Math.sin(S.t*2+i*2)*14,H*(i+.5)/7,H/10,0,7);k.fill()}}
   else{k.fillStyle='rgba(43,29,42,.6)';k.beginPath();k.roundRect?k.roundRect(10,10,128,30,15):k.rect(10,10,128,30);k.fill();k.fillStyle='#fff';k.font='700 14px Figtree,sans-serif';k.textAlign='left';k.textBaseline='middle';k.fillText(`Fırtına ${Math.round((S.x-S.st)/10)} m`,22,26)}
   if(!on){k.fillStyle=INK;k.font='800 17px Figtree,sans-serif';k.textAlign='center';k.fillText('İnişte basılı tut, yokuşta bırak',w/2,H*.34)}});
  hud();ctx._S=S;ctx._hold=v=>{hold=v;on=true};
 }});
}
