'use strict';
{
const COL=[['#ff8f5c','#d9602f'],['#6fd0c0','#3fa08f'],['#f58bb8','#c2557f'],['#ffe07a','#cf9f2a']],NAME=['Kor','Yosun','Pamuk','Bal'];
const LG={
 fresh(){const S={P:[],on:0,a:-1.57,dir:1,r:0,ship:null,pas:[],fare:0,del:0,fuel:3,top:0,t:0,id:0,A:[],combo:0};LG.add(S,0,0,34,0);S.r=LG.orb(S.P[0]);LG.grow(S,-1400);S.P[0].w=null;return S},
 orb:p=>p.r+30,
 add(S,x,y,r,c){const p={id:S.id++,x,y,r,c,w:Math.random()<.72?{to:(c+1+rnd(3))%4}:null};S.P.push(p);return p},
 grow(S,to){while(S.P[S.P.length-1].y>to){const l=S.P.filter(p=>!p.alt).at(-1);const d=clamp(-l.y/9000,0,1);const an=-1.57+(Math.random()-.5)*1.5,D=175+Math.random()*(45+d*45);let x=clamp(l.x+Math.cos(an)*D,-125,125);const y=l.y-Math.max(120,Math.sqrt(Math.max(0,D*D-(x-l.x)**2)));const p=LG.add(S,x,y,20+Math.random()*16-d*4,rnd(4));if(Math.random()<.55){const ax=x>0?x-150-rnd(30):x+150+rnd(30);if(Math.abs(ax)<=140){const q=LG.add(S,ax,y+rnd(50)-25,18+rnd(12),(p.c+1+rnd(3))%4);q.alt=1;S.P.splice(S.P.indexOf(q),1);S.P.splice(S.P.length-1,0,q)}}
   if(-y>1200&&Math.random()<.25+d*.3)S.A.push({x:rnd(260)-130,y:y+75,v:(30+rnd(40)+d*40)*(rnd(2)?1:-1),r:9+rnd(6)})}},
 launch(S){if(S.ship)return false;const p=S.P.find(q=>q.id===S.on),v=300;const x=p.x+Math.cos(S.a)*S.r,y=p.y+Math.sin(S.a)*S.r;S.ship={x,y,vx:-Math.sin(S.a)*S.dir*v,vy:Math.cos(S.a)*S.dir*v,from:p.id,t:0};S.on=-1;return true},
 land(S,p,ev){const s=S.ship;S.a=Math.atan2(s.y-p.y,s.x-p.x);S.dir=(s.x-p.x)*s.vy-(s.y-p.y)*s.vx>=0?1:-1;S.r=LG.orb(p);S.on=p.id;S.ship=null;S.ot=0;const n=S.pas.length;S.pas=S.pas.filter(q=>q!==p.c);const g=n-S.pas.length;if(g){S.del+=g;S.combo++;const f=g*10*g+(S.combo-1)*5;S.fare+=f;ev.push(['drop',f,g])}
   if(p.w&&S.pas.length<3){S.pas.push(p.w.to);p.w=null;ev.push(['pick'])}else ev.push(['land']);const h=Math.floor(-p.y/100);if(h>S.top){S.fare+=(h-S.top);S.top=h}},
 step(S,dt){const ev=[];S.t+=dt;S.A.forEach(a=>{a.x+=a.v*dt;if(Math.abs(a.x)>175)a.v*=-1,a.x=clamp(a.x,-175,175)});
  if(!S.ship){const p=S.P.find(q=>q.id===S.on);S.ot=(S.ot||0)+dt;S.a+=S.dir*dt*(2.1+Math.min(-p.y/9000,1)*1.1);if(S.ot>3.2)S.r-=dt*9;if(S.r<p.r+5){ev.push(['burn'])}}
  else{const s=S.ship;s.t+=dt;let ax=0,ay=0;for(const p of S.P){if(p.id===s.from&&s.t<.5)continue;const dx=p.x-s.x,dy=p.y-s.y,d=Math.hypot(dx,dy);if(d<LG.orb(p)+15){LG.land(S,p,ev);return ev}if(d<130){const f=52000/(d*d);ax+=dx/d*f*40;ay+=dy/d*f*40}}s.vx+=ax*dt;s.vy+=ay*dt;const v=Math.hypot(s.vx,s.vy);s.vx*=300/v;s.vy*=300/v;s.x+=s.vx*dt;s.y+=s.vy*dt;
    if(S.A.some(a=>Math.hypot(a.x-s.x,a.y-s.y)<a.r+9))ev.push(['burn']);else if(Math.abs(s.x)>250||s.t>2.6)ev.push(['lost'])}
  return ev},
 respawn(S){S.fuel--;S.combo=0;const y=S.ship?S.ship.y:S.P.find(q=>q.id===S.on).y;let b=null;for(const p of S.P){const d=Math.abs(p.y-y);if(p.y<=-(S.top)*100+160&&(!b||d<b.d))b={d,p}}const p=b?b.p:S.P[0];S.ship=null;S.on=p.id;S.r=LG.orb(p);S.ot=0;S.a=1.57;S.pas=[]}
};
OS._uzay=LG;
const BUS=`<path d="M6 20a8 8 0 0 1 8-8h38c5 0 8 6 9 14v16H6z" fill="#3a78c9"/><path d="M6 32h55v5H6z" fill="#fff6e3"/><g fill="#dff1f7"><path d="M12 17h10v11H12zM26 17h10v11H26zM40 17h10c4 0 6 6 6 11H40z"/></g><circle cx="18" cy="43" r="6" fill="${INK}"/><circle cx="48" cy="43" r="6" fill="${INK}"/><path d="M6 26L0 22v14l6-2z" fill="#f48a1d"/><path d="M22 12V6h20v6z" fill="#f0c869"/>`;
ART.icon.uzay=`<circle cx="22" cy="42" r="18" fill="#ff8f5c"/><path d="M36 30a18 18 0 0 1-22 28c14 0 24-12 22-28z" fill="#d9602f"/><ellipse cx="22" cy="42" rx="28" ry="7" fill="none" stroke="#ffe07a" stroke-width="3" transform="rotate(-18 22 42)"/><g transform="translate(24 0) rotate(-14 20 20) scale(.62)">${BUS}</g>`;
OS.add({id:'uzay',name:'Uzay Dolmuşu',cat:'Tek dokunuş',c:'#352c5e',d:'#1c1638',wall:'#8a7fc0',trim:'#352c5e',aw:'#ff8f5c',
 intro:'Gezegenden gezegene zıpla, yolcuları kendi gezegenlerinde indir.',
 how:['Dolmuş gezegenin çevresinde döner. Dokununca o anki yönünde fırlar.','Bir gezegenin yörüngesine girince yolcu biner. Yolcunun rengi, ineceği gezegenin rengidir.','En çok 3 yolcu taşırsın. Aynı anda ne kadar çok yolcu indirirsen o kadar çok kazanırsın.','3 yakıtın var. Uzayda kaybolunca biri gider.'],
 twist:['Yalnızca ileri gitmek yetmez, doğru renge uğramak gerekir: kestirme mi, yolcu mu?','Bir gezegende çok oyalanırsan yörünge daralır ve yanarsın.'],
 goals:['8 yolcu indir','20 yolcu indir','40 yolcu indir'],
 start(ctx){
  const S=LG.fresh(),C=ctx.canvas(),k=C.k;let cam=0,fin=false,pf=[],Z=1,tr=[],blink=0;const bus=img('uz-b',BUS,64,52),st=Array.from({length:60},()=>[Math.random(),Math.random(),.3+Math.random()*.7]);
  C.c.addEventListener('pointerdown',()=>{if(fin||ctx.paused||blink>0)return;if(LG.launch(S))sfx('pop')});
  const hud=()=>ctx.hud([['Kazanç',num(S.fare)],['Yolcu',S.del],['Yakıt',S.fuel]]);const over=()=>{fin=true;ctx.after(600,()=>ctx.end({title:'Yakıt bitti',score:S.fare,label:'Kazanç',text:`${S.del} yolcuyu evine götürdün, ${S.top*100} ışık adımı yol aldın.`,jeton:S.del*.9,snd:'lose'}))};
  const sc=()=>{const p=S.ship||(()=>{const q=S.P.find(q=>q.id===S.on);return{x:q.x+Math.cos(S.a)*S.r,y:q.y+Math.sin(S.a)*S.r}})();return p};
  ctx.loop(dt=>{if(fin)return;if(blink>0)blink-=dt;for(const e of LG.step(S,dt)){if(e[0]==='drop'){sfx(e[2]>1?'great':'coin');ctx.fly(C.w/2,C.h*.4,`+${e[1]}${e[2]>1?' ('+e[2]+' yolcu)':''}`,'#ffe07a')}else if(e[0]==='pick')sfx('good');else if(e[0]==='land')sfx('place');else{sfx('boom');const p=sc();for(let i=0;i<14;i++)pf.push({x:p.x,y:p.y,vx:rnd(200)-100,vy:rnd(200)-100,t:.6});OS.toast(e[0]==='lost'?'Uzayda kayboldun':'Yandı');if(S.fuel<=1){S.fuel=0;hud();return over()}LG.respawn(S);blink=.7}}
    [8,20,40].forEach((g,i)=>S.del>=g&&ctx.star(i));const f=S.on>=0?S.P.find(q=>q.id===S.on).y:S.ship.y;cam+=((f-C.h*.2/Z)-cam)*Math.min(1,dt*4);LG.grow(S,cam-C.h/Z);S.P=S.P.filter(p=>p.y<cam+C.h/Z+300||p.id===S.on);S.A=S.A.filter(a=>a.y<cam+C.h/Z);const p=sc();tr.push([p.x,p.y]);if(tr.length>16)tr.shift();pf=pf.filter(q=>{q.x+=q.vx*dt;q.y+=q.vy*dt;return(q.t-=dt)>0});hud()},
  ()=>{const w=C.w,H=C.h;Z=Math.min(w/370,1.5);const X=x=>w/2+x*Z,Y=y=>H/2+(y-cam)*Z;k.fillStyle='#241c48';k.fillRect(0,0,w,H);st.forEach(s=>{k.fillStyle=`rgba(255,246,227,${s[2]*.7})`;const y=((s[1]*H-cam*s[2]*.25)%H+H)%H;k.fillRect(s[0]*w,y,s[2]*2.5,s[2]*2.5)});
   S.P.forEach(p=>{const x=X(p.x),y=Y(p.y),r=p.r*Z;if(y<-80||y>H+80)return;const c=COL[p.c];const want=S.pas.includes(p.c);k.strokeStyle=want?'#fff':'rgba(255,255,255,.22)';k.lineWidth=want?3:1.5;k.setLineDash(want?[]:[4,7]);k.beginPath();k.arc(x,y,LG.orb(p)*Z,0,7);k.stroke();k.setLineDash([]);
     k.fillStyle=c[0];k.beginPath();k.arc(x,y,r,0,7);k.fill();k.save();k.clip();k.fillStyle=c[1];k.beginPath();k.arc(x+r*.55,y+r*.45,r*1.05,0,7);k.fill();k.fillStyle=c[0];k.beginPath();k.arc(x-r*.1,y-r*.1,r*.92,0,7);k.fill();k.fillStyle=c[1];if(p.c===0){[[-.4,-.2,.2],[.2,.3,.26],[.25,-.4,.14]].forEach(q=>{k.beginPath();k.arc(x+q[0]*r,y+q[1]*r,q[2]*r,0,7);k.fill()})}else if(p.c===1){k.fillRect(x-r,y-r*.35,r*2,r*.2);k.fillRect(x-r,y+r*.15,r*2,r*.28)}else if(p.c===2){k.beginPath();k.arc(x-r*.3,y+r*.1,r*.32,0,7);k.arc(x+r*.1,y-r*.1,r*.38,0,7);k.fill()}else{k.beginPath();for(let i=0;i<3;i++){k.moveTo(x-r+i*r*.7,y+r);k.lineTo(x-r*.3+i*r*.7,y-r);k.lineTo(x+i*r*.7,y-r);k.lineTo(x-r*.7+i*r*.7,y+r)}k.fill()}k.restore();
     if(p.w){k.fillStyle=COL[p.w.to][0];k.strokeStyle=INK;k.lineWidth=2;const py=y-r-10*Z;k.beginPath();k.arc(x,py-9*Z,6*Z,0,7);k.fill();k.stroke();k.beginPath();k.arc(x,py+5*Z,8*Z,Math.PI,0);k.fill();k.stroke()}});
   S.A.forEach(a=>{const x=X(a.x),y=Y(a.y),r=a.r*Z;k.fillStyle='#8d8798';k.beginPath();for(let i=0;i<7;i++){const q=i*.9+S.t*a.v*.02;k.lineTo(x+Math.cos(q)*r*(i%2?1:.78),y+Math.sin(q)*r*(i%2?1:.78))}k.fill()});
   tr.forEach((t,i)=>{k.fillStyle=`rgba(255,200,120,${i/40})`;k.beginPath();k.arc(X(t[0]),Y(t[1]),i*.35*Z,0,7);k.fill()});
   if(!fin){const p=sc(),an=S.ship?Math.atan2(S.ship.vy,S.ship.vx):S.a+S.dir*1.57,s=40*Z;if(!S.ship){k.strokeStyle='rgba(255,255,255,.35)';k.lineWidth=2;k.setLineDash([3,8]);k.beginPath();k.moveTo(X(p.x),Y(p.y));k.lineTo(X(p.x)+Math.cos(an)*70*Z,Y(p.y)+Math.sin(an)*70*Z);k.stroke();k.setLineDash([])}
     if(!(blink>0&&(blink*14|0)%2)&&bus.complete){k.save();k.translate(X(p.x),Y(p.y));k.rotate(an);if(Math.cos(an)<0)k.scale(1,-1);k.drawImage(bus,-s/2,-s*.42,s,s*.81);k.restore()}}
   pf.forEach(p=>{k.fillStyle='#ffb45c';k.beginPath();k.arc(X(p.x),Y(p.y),4,0,7);k.fill()});
   /* koltuklar */
   k.fillStyle='rgba(28,22,56,.85)';k.beginPath();k.roundRect?k.roundRect(w/2-74,H-62,148,48,24):k.rect(w/2-74,H-62,148,48);k.fill();for(let i=0;i<3;i++){const x=w/2-44+i*44,c=S.pas[i];k.fillStyle=c===undefined?'rgba(255,255,255,.15)':COL[c][0];k.beginPath();k.arc(x,H-38,15,0,7);k.fill()}
   if(S.top<1&&S.on===0){k.fillStyle='#fff';k.font='800 16px Figtree,sans-serif';k.textAlign='center';k.fillText('Yukarı bakınca dokun',w/2,H-84)}});
  hud();ctx._S=S;ctx._launch=()=>LG.launch(S);
 }});
}
