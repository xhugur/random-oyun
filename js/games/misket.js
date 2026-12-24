'use strict';
{
const CO=[['#2b8fae','#ffe08a'],['#5d9c45','#fff3b0'],['#d9689a','#fff'],['#e07a35','#3a2d66']];
const RS=.088,RT=.064;
const LG={RS,
 rack(){const M=[];const pos=[[0,0]];for(let i=0;i<6;i++)pos.push([Math.cos(i*1.0472)*.2,Math.sin(i*1.0472)*.2]);for(let i=0;i<6;i++)pos.push([Math.cos(i*1.0472+.52)*.36,Math.sin(i*1.0472+.52)*.36]);
  const kinds=shuffle([1,1,1,1,1,1,1,1,2,2,3,4,4]);pos.forEach((p,i)=>{const k=kinds[i];M.push({x:p[0]+(Math.random()-.5)*.01,y:p[1]+(Math.random()-.5)*.01,vx:0,vy:0,r:k===3?.082:RT,m:k===3?3.2:1,k,c:rnd(4)})});return M},
 fresh:()=>({M:LG.rack(),sc:[0,0],turn:0,left:[8,8],sh:null}),
 val:k=>k===2?3:k===3?2:1,
 place:(a)=>({x:Math.cos(a)*.99,y:Math.sin(a)*.99,vx:0,vy:0,r:RS,m:1.5,k:0}),
 /* tek fizik adımı; çıkanları döndürür */
 step(A,dt,ev){const F=.62;for(const b of A){const v=Math.hypot(b.vx,b.vy);if(v){const n=Math.max(0,v-F*dt)/v;b.vx*=n;b.vy*=n;b.x+=b.vx*dt;b.y+=b.vy*dt}}
  for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const a=A[i],b=A[j],dx=b.x-a.x,dy=b.y-a.y,R=a.r+b.r,d2=dx*dx+dy*dy;if(d2>=R*R||d2===0)continue;const d=Math.sqrt(d2),nx=dx/d,ny=dy/d,o=R-d,s=a.m+b.m;a.x-=nx*o*b.m/s;a.y-=ny*o*b.m/s;b.x+=nx*o*a.m/s;b.y+=ny*o*a.m/s;
    const rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(rv>=0)continue;const J=-1.94*rv/(1/a.m+1/b.m);a.vx-=J*nx/a.m;a.vy-=J*ny/a.m;b.vx+=J*nx/b.m;b.vy+=J*ny/b.m;ev&&ev.push(-rv);
    for(const q of[a,b])if(q.k===4&&-rv>.55)q.br=1}
  for(let i=A.length-1;i>=0;i--){const b=A[i];if(b.br){A.splice(i,1);const s=Math.hypot(b.vx,b.vy)||.3,an=Math.atan2(b.vy,b.vx);for(const q of[-1,1])A.push({x:b.x+Math.cos(an+q*1.57)*.047,y:b.y+Math.sin(an+q*1.57)*.047,vx:Math.cos(an+q*.45)*s,vy:Math.sin(an+q*.45)*s,r:.045,m:.5,k:5,c:b.c})}}},
 moving:A=>A.some(b=>b.vx||b.vy),
 out:b=>Math.hypot(b.x,b.y)>1+b.r*.4,
 sim(M,sh,vx,vy){const A=M.map(b=>({...b})),s={...sh,vx,vy};A.push(s);let sc=0,t=0;while(LG.moving(A)&&t<4){LG.step(A,1/60);t+=1/60;for(let i=A.length-1;i>=0;i--)if(A[i]!==s&&LG.out(A[i])){sc+=LG.val(A[i].k);A.splice(i,1)}if(LG.out(s)&&A.includes(s)&&t>.15)A.splice(A.indexOf(s),1)}return{sc,stay:A.includes(s)}},
 ai(S,skill){let best=null;const n=4+skill*3;for(let i=0;i<n;i++){const sh=S.sh?{...S.sh}:LG.place(Math.random()*6.283);const t=pick(S.M);const a=Math.atan2(t.y-sh.y,t.x-sh.x)+(Math.random()-.5)*.12,v=1.3+Math.random()*1.1;const r=LG.sim(S.M,sh,Math.cos(a)*v,Math.sin(a)*v);const q=r.sc+(r.sc&&r.stay?1.2:0)+Math.random()*.1;if(!best||q>best.q)best={q,sh,a,v}}const e=(Math.random()-.5)*Math.max(.02,.3-skill*.03);best.a+=e;return best}
};
OS._mis=LG;
OS.add({id:'misket',name:'Misket Halkası',cat:'Beceri',c:'#c9975a',d:'#7c4f22',fg:INK,wall:'#9cc0a4',trim:'#7c4f22',aw:'#d8453a',
 intro:'Misketleri halkanın dışına çıkar, mahallenin şampiyonu ol.',
 how:['Kırmızı misketini geriye çek ve bırak. Ne kadar çekersen o kadar hızlı gider.','Atış öncesi halkanın kenarında bir yere dokunup misketini oraya taşıyabilirsin.','Bir misket çıkarır ve kendi misketin içeride kalırsa bir daha atarsın. Bir turda en çok iki ek atış olur.'],
 twist:['Altın misket 3 puan. Demir misket ağırdır ve 2 puan. Çatlak misket sert vurulunca ikiye bölünür, her parçası 1 puan.','İki tarafın da 8 atışı var. Rakibin, sen kazandıkça ustalaşır.'],
 goals:['Bir maç kazan','5 maç kazan','Bir maçı 8+ farkla kazan'],
 start(ctx){
  const S=ctx.saved||LG.fresh(),C=ctx.canvas(),k=C.k;let R=0,cx=0,cy=0,aim=null,live=false,got=0,A=null,sh=null,ang=1.571,fin=false,msg='',acc=0,aiT=0,plan=null;
  C.onsize=()=>{R=Math.min(C.w*.43,(C.h-96)*.44);cx=C.w/2;cy=(C.h-20)/2+4};C.onsize();
  const skill=()=>Math.min(ctx.data.wins||0,9);const newSh=()=>{sh=S.sh?{...S.sh,vx:0,vy:0}:LG.place(ang)};
  const hud=()=>ctx.hud([['Sen',S.sc[0]],['Rakip',S.sc[1]],['Atışın',S.left[0]]]);
  const begin=()=>{hud();if(!S.M.length||(!S.left[0]&&!S.left[1]))return over();if(!S.left[S.turn]){S.turn=1-S.turn;S.sh=null}if(S.turn===0){newSh();msg=S.sh?'Bir daha at!':'Misketini geriye çekip bırak'}else{msg='Rakip nişan alıyor';newSh();plan=null;aiT=.9}ctx.save(S)};
  const over=()=>{fin=true;const[a,b]=S.sc,w=a>b;ctx.clear();if(w){ctx.data.wins=(ctx.data.wins||0)+1;ctx.star(0);ctx.data.wins>=5&&ctx.star(1);a-b>=8&&ctx.star(2)}ctx.after(600,()=>ctx.end({title:w?'Misketler senin!':a===b?'Berabere':'Rakip topladı',text:`Sonuç ${a} – ${b}. Toplam galibiyetin: ${ctx.data.wins||0}.`,jeton:w?12:4,snd:w?'win':'lose',again:'Yeni maç'}))};
  const shoot=(vx,vy)=>{sh.vx=vx;sh.vy=vy;A=S.M.concat(sh);live=true;got=0;acc=0;S.left[S.turn]--;msg='';sfx('card')};
  const settle=()=>{live=false;const stay=A.includes(sh);S.M=A.filter(b=>b!==sh);S.M.forEach(b=>{b.vx=b.vy=0});A=null;if(got&&stay&&S.M.length&&(S.bon||0)<2){S.bon=(S.bon||0)+1;S.sh={...sh,vx:0,vy:0};S.left[S.turn]++}else{S.bon=0;S.sh=null;S.turn=1-S.turn}begin()};
  const W=(x,y)=>[(x-cx)/R,(y-cy)/R];
  ctx.pointer(C.c,{down(x,y){if(live||fin||S.turn)return;const[a,b]=W(x,y);const d=Math.hypot(a-sh.x,b-sh.y);if(d>.24&&!S.sh&&Math.hypot(a,b)>.8){ang=Math.atan2(b,a);sh=LG.place(ang);sfx('pick');aim={x,y,mv:1};return}aim={x,y,dx:0,dy:0}},
   move(x,y){if(!aim)return;if(aim.mv){const[a,b]=W(x,y);ang=Math.atan2(b,a);sh=LG.place(ang);return}aim.dx=(x-aim.x)/R;aim.dy=(y-aim.y)/R},
   up(x,y,e,c){const a=aim;aim=null;if(!a||a.mv||c)return;const d=Math.hypot(a.dx,a.dy);if(d<.09)return;const v=1.1+Math.min(d,.9)/.9*1.7;shoot(-a.dx/d*v,-a.dy/d*v)}});
  const ball=(b,x,y)=>{const r=b.r*R;k.fillStyle='rgba(43,29,42,.3)';k.beginPath();k.ellipse(x+r*.3,y+r*.45,r,r*.8,0,0,7);k.fill();const c=b.k===0?[S.turn&&(sh===b)?'#3a3550':'#d8322a','#fff']:b.k===2?['#f3b51f','#fff3b0']:b.k===3?['#7d8596','#c9d0dc']:b.k>=4?['#e9f0f0','#5f7594']:CO[b.c];
   k.fillStyle=c[0];k.beginPath();k.arc(x,y,r,0,7);k.fill();k.strokeStyle=c[1];k.lineCap='round';k.lineWidth=r*(b.k===4?.16:.34);k.save();k.beginPath();k.arc(x,y,r*.96,0,7);k.clip();k.beginPath();const ph=(b.x+b.y)*9;if(b.k===4){k.moveTo(x-r*.2,y-r);k.lineTo(x+r*.2,y-r*.3);k.lineTo(x-r*.25,y+r*.2);k.lineTo(x+r*.2,y+r)}else{k.moveTo(x-r*Math.cos(ph),y-r*Math.sin(ph));k.quadraticCurveTo(x+r*Math.sin(ph)*.7,y-r*Math.cos(ph)*.7,x+r*Math.cos(ph),y+r*Math.sin(ph))}k.stroke();k.restore();
   k.fillStyle='rgba(255,255,255,.75)';k.beginPath();k.ellipse(x-r*.36,y-r*.42,r*.26,r*.16,-.6,0,7);k.fill();if(b.k===2||b.k===3){k.fillStyle=INK;k.font=`${Math.round(r*1.05)}px Paytone,sans-serif`;k.textAlign='center';k.textBaseline='middle';k.fillText(LG.val(b.k),x,y+1)}};
  ctx.loop(dt=>{if(fin)return;if(live){acc+=dt;const st=1/240;while(acc>=st){acc-=st;const ev=[];LG.step(A,st,ev);if(ev.length&&Math.max(...ev)>.12)sfx('hit');for(let i=A.length-1;i>=0;i--){const b=A[i];if(b===sh){if(LG.out(b)&&(b.x*b.vx+b.y*b.vy)>0)A.splice(i,1);continue}if(LG.out(b)){A.splice(i,1);const v=LG.val(b.k);got+=v;S.sc[S.turn]+=v;sfx('coin');ctx.fly(clamp(cx+b.x*R,30,C.w-30),cy+b.y*R,'+'+v,S.turn?'#ffd0c4':'#fff');hud()}}}if(!LG.moving(A))settle()}
    else if(S.turn===1){aiT-=dt;if(!plan&&aiT<.6){plan=LG.ai(S,skill());sh=plan.sh}if(aiT<0&&plan)shoot(Math.cos(plan.a)*plan.v,Math.sin(plan.a)*plan.v)}},
  ()=>{k.fillStyle='#c9975a';k.fillRect(0,0,C.w,C.h);k.fillStyle='rgba(124,79,34,.28)';for(let i=0;i<46;i++){k.beginPath();k.ellipse((i*97.3)%C.w,(i*61.7+i*i*3)%C.h,2+i%3,1.5+i%2,0,0,7);k.fill()}
   k.fillStyle='#ddb27a';k.beginPath();k.arc(cx,cy,R,0,7);k.fill();k.strokeStyle='#fff6e3';k.lineWidth=5;k.stroke();k.strokeStyle='rgba(124,79,34,.35)';k.lineWidth=2;k.beginPath();k.arc(cx,cy,R*1.03,0,7);k.stroke();
   (live?A:S.M.concat(sh||[])).forEach(b=>ball(b,cx+b.x*R,cy+b.y*R));
   if(aim&&!aim.mv){const d=Math.hypot(aim.dx,aim.dy);if(d>.09){const q=Math.min(d,.9),nx=-aim.dx/d,ny=-aim.dy/d,x=cx+sh.x*R,y=cy+sh.y*R;k.strokeStyle='#fff';k.lineWidth=5;k.lineCap='round';k.setLineDash([1,12]);k.beginPath();k.moveTo(x+nx*sh.r*R*1.4,y+ny*sh.r*R*1.4);k.lineTo(x+nx*R*(.2+q*1.1),y+ny*R*(.2+q*1.1));k.stroke();k.setLineDash([]);k.strokeStyle='rgba(216,50,42,.7)';k.lineWidth=7;k.beginPath();k.moveTo(x-nx*sh.r*R,y-ny*sh.r*R);k.lineTo(x-nx*R*q*.5,y-ny*R*q*.5);k.stroke()}}
   k.fillStyle=INK;k.font='800 16px Figtree,sans-serif';k.textAlign='center';k.textBaseline='alphabetic';if(msg)k.fillText(msg,C.w/2,C.h-16);k.fillText(`Rakibin atışı: ${S.left[1]}`,C.w/2,24)});
  begin();ctx._S=S;ctx._st=()=>({live,turn:S.turn,sh,fin,R,cx,cy});
 }});
}
