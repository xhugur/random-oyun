'use strict';
{
/* usuller: [ad, zaman, dizi] D düm, T tek, . boş; her karakter bir sekizlik */
const US=[['Sofyan','4 zamanlı','D.TT','D.TT','D.T.','DDTT'],['Düyek','8 zamanlı','DT.TD.T.','DTTTD.T.','DT.TD.TT','D.T.D.T.'],['Devr-i Hindî','7 zamanlı','DTTD.T.','D.TD.T.','DTTD.TT','D..D.T.'],['Aksak','9 zamanlı','D.T.D.T..','D.TTD.T..','D.T.D.TT.','DTT.D.T..'],['Curcuna','10 zamanlı','D.TT.D.T.T','D.T..D.T..','D.TT.D.TT.','D..T.D..T.']];
const BPM=[196,212,224,250,268];const HIC=[220,233.08,277.18,293.66,329.63,349.23,392,440];
const LG={US,
 chart(u){const e=60/BPM[u],pat=US[u].slice(2),n=[],mel=[];let t=0,bars=0;while(t<52){const f=clamp((bars-2)/14,0,1);const p=bars<4?pat[0]:Math.random()<.35+f*.4?pick(pat.slice(1)):pat[0];[...p].forEach((c,i)=>{if(c!=='.')n.push({t:t+i*e,k:c==='D'?0:1})});let q=bars*3%8;[...pat[0]].forEach((c,i)=>{if(c!=='.'||Math.random()<.3){q=clamp(q+rnd(5)-2,0,7);mel.push({t:t+i*e,f:HIC[q],l:e*1.4})}});t+=p.length*e;bars++}return{n,mel,len:t,e}},
 judge:d=>d<.055?2:d<.12?1:0,
 pct:S=>S.tot?Math.round((S.two+S.one*.6)/S.tot*100):0
};
OS._dum=LG;
ART.icon.dumtek=`<ellipse cx="30" cy="50" rx="24" ry="10" fill="#8a2f1f"/><path d="M6 24h48v26c0 14-48 14-48 0z" fill="#c9402f"/><path d="M6 26l12 28 12-26 12 26 12-28" fill="none" stroke="#ffe07a" stroke-width="3"/><ellipse cx="30" cy="24" rx="24" ry="10" fill="#fff3d6" stroke="#7a4a22" stroke-width="3"/><path d="M60 4L36 20" stroke="#8a5423" stroke-width="5" stroke-linecap="round"/><circle cx="36" cy="20" r="5" fill="#8a5423"/>`;
OS.add({id:'dumtek',name:'Düm Tek',cat:'Ritim',c:'#a52f3a',d:'#6b1822',wall:'#e8a08a',trim:'#6b1822',aw:'#f0b632',
 intro:'Davulun başına geç. Düm sağ elin tokmağı, tek ince çubuk.',
 how:['Notalar aşağı iner. Çizgiye değdiği an altındaki davula vur: solda Düm, sağda Tek.','Tam zamanında vurursan parlar, art arda vuruşlar serini büyütür.','Sesle görüntü kayarsa seçme ekranındaki gecikme ayarını değiştir.'],
 twist:['Şarkılar 4’lük değil: 7, 9 ve 10 zamanlı gerçek Türk usulleri çalarsın.','Her çalışta kalıplar ve ezgi yeniden kurulur, ezbere çalamazsın.'],
 goals:['Sofyan’ı %80 ile bitir','Aksak’ı %80 ile bitir','Beş usulü de %85 ile bitir'],redoText:'Usul seçme ekranına dönersin.',
 start(ctx){
  const D=ctx.data;D.pc=D.pc||[0,0,0,0,0];D.off=D.off||0;const C=ctx.canvas(),k=C.k;let ch=null,S=null,t=-2,base=null,u=0,fl=[0,0],mi=0,fin=false,say='',sayT=0,bt=0;
  const pads=h('div.dpads',[h('button.dp',{'aria-label':'Düm'},'DÜM'),h('button.dp.tk',{'aria-label':'Tek'},'TEK')]);ctx.css(`.dpads{position:absolute;left:12px;right:12px;bottom:14px;height:26%;min-height:120px;max-height:200px;display:grid;grid-template-columns:1fr 1fr;gap:12px;z-index:3;max-width:520px;margin:0 auto}.dp{border-radius:26px;background:#fff3d6;color:#a52f3a;font:400 28px/1 var(--disp);box-shadow:inset 0 0 0 8px #7a4a22,0 6px 0 rgba(43,29,42,.45);touch-action:none}.dp.tk{background:#ffe07a;color:#6b1822}.dp:active,.dp.dn{transform:translateY(4px);filter:brightness(1.1)}.us{display:flex;justify-content:space-between;align-items:center}`);ctx.stage.append(pads);pads.hidden=true;
  const snd=(kd,v=1)=>{const T=OS.audio.tone;if(kd===0){T(105,.22,'sine',1*v,0,55);T(60,.16,'triangle',.7*v)}else{T(880,.05,'square',.22*v,0,500);T(1900,.03,'triangle',.35*v)}};
  const hit=kd=>{if(!S||fin||ctx.paused)return;snd(kd);fl[kd]=.14;const now=t-D.off/1000;let b=null;for(const n of ch.n){if(n.j!==undefined||n.k!==kd)continue;const d=Math.abs(n.t-now);if(d>.17){if(n.t>now)break;continue}if(!b||d<b.d)b={d,n}}
    if(!b){S.cb=0;S.bos++;S.pt=Math.max(0,S.pt-2);return}const j=LG.judge(b.d);b.n.j=j;if(j===2){S.two++;S.cb++;S.pt+=10+Math.min(S.cb,50)/5;say='Tam!'}else if(j===1){S.one++;S.cb++;S.pt+=5;say=b.n.t>now?'Erken':'Geç'}else{S.cb=0;say='Kaçtı'}sayT=.35;S.mx=Math.max(S.mx,S.cb)};
  [...pads.children].forEach((b,i)=>b.addEventListener('pointerdown',e=>{e.preventDefault();hit(i)}));
  const KY=e=>{if(e.repeat||e.type!=='keydown')return;if(e.key==='f'||e.key==='ArrowLeft')hit(0);if(e.key==='j'||e.key==='ArrowRight')hit(1)};ctx.key(KY);
  const menu=()=>{pads.hidden=true;S=null;ctx.hud([['Usul','–'],['Başarı','–'],['Seri','–']]);const list=h('div.btns',US.map((x,i)=>h('button.teab.us',{on:{click(){s.close();go(i)}}},[h('div',[h('b',x[0]),h('span',x[1])]),h('b',D.pc[i]?'%'+D.pc[i]:'–')])));const of=h('span');const os=()=>of.textContent=`Gecikme: ${D.off>0?'+':''}${D.off} ms`;os();const ad=(n,l)=>h('button.tool',{style:'min-width:52px',on:{click(){D.off=clamp(D.off+n,-200,200);OS.persist();os();sfx('tap')}}},l);
    const s=ctx.sheet([h('h2','Usul seç'),list,h('div.set',{style:'margin-top:8px;--d:#6b1822'},[ad(-20,'−'),of,ad(20,'+')]),h('div.btns',h('button.btn.w',{on:{click(){s.close();OS.home()}}},'Sokağa dön'))])};
  const go=i=>{u=i;ch=LG.chart(i);S={two:0,one:0,cb:0,mx:0,bos:0,pt:0,tot:ch.n.length};t=-2.2;base=null;mi=0;bt=0;fin=false;pads.hidden=false;OS.audio.init()};
  const end=()=>{fin=true;const p=LG.pct(S);D.pc[u]=Math.max(D.pc[u],p);OS.persist();if(D.pc[0]>=80)ctx.star(0);if(D.pc[3]>=80)ctx.star(1);if(D.pc.every(x=>x>=85))ctx.star(2);ctx.end({title:`${US[u][0]}: %${p}`,score:Math.round(S.pt),text:`${S.two} tam, ${S.one} yakın, ${S.tot-S.two-S.one} kaçan. En uzun seri ${S.mx}.`,jeton:p/9,snd:p>=60?'win':'lose',again:'Usul seç'})};
  let ht=0;ctx.loop(dt=>{if(!S||fin)return;/* ses saatine kilitlen, yoksa kare süresini kullan */const ck=OS.audio.clock();if(ck!==null){if(base===null||Math.abs(ck-base-t)>.25)base=ck-t;t=ck-base}else{t+=dt;base=null}
    /* sayım ve ezgi, biraz önceden kuyruğa alınır */while(bt<4&&t>-2.2+bt*ch.e*2-.05&&bt*ch.e*2<2.1){OS.audio.tone(1200,.04,'square',.2);bt++}while(mi<ch.mel.length&&ch.mel[mi].t<t+.1){const m=ch.mel[mi++];if(m.t>t-.05){OS.audio.tone(m.f,m.l,'sawtooth',.13,Math.max(0,m.t-t));OS.audio.tone(m.f*2,m.l*.6,'triangle',.1,Math.max(0,m.t-t))}}
    const now=t-D.off/1000;for(const n of ch.n){if(n.t>now)break;if(n.j===undefined&&now-n.t>.17){n.j=0;S.cb=0}}fl=fl.map(f=>Math.max(0,f-dt));sayT=Math.max(0,sayT-dt);if(t>ch.len+.8)end();if((ht+=dt)>.1&&S){ht=0;const dn=S.two+S.one+ch.n.filter(n=>n.j===0).length;ctx.hud([['Usul',US[u][0].length>9?'Hindî':US[u][0]],['Başarı',dn?'%'+Math.round((S.two+S.one*.6)/dn*100):'–'],['Seri',S.cb]])}},
  ()=>{const w=C.w,H=C.h,pw=Math.min(w-24,520),x0=(w-pw)/2,pt=H-14-clamp(H*.26,120,200),L=pt-46;k.fillStyle='#7d1f2a';k.fillRect(0,0,w,H);k.fillStyle='#8f2833';k.fillRect(x0,0,pw/2-6,L);k.fillStyle='#97303a';k.fillRect(x0+pw/2+6,0,pw/2-6,L);
   if(!S)return;const cx=[x0+pw/4-3,x0+pw*.75+3],now=t-D.off/1000,V=(L-10)/1.7;/* ölçü çizgileri */const bl=US[u][2].length*ch.e;k.strokeStyle='rgba(255,243,214,.35)';k.lineWidth=2;for(let b=Math.max(0,Math.floor(now/bl));b*bl<now+1.8;b++){const y=L-(b*bl-now)*V;k.beginPath();k.moveTo(x0,y);k.lineTo(x0+pw,y);k.stroke()}
   [0,1].forEach(i=>{k.strokeStyle='#fff3d6';k.lineWidth=5;k.beginPath();k.arc(cx[i],L,30,0,7);k.stroke();if(fl[i]>0){k.fillStyle=`rgba(255,240,190,${fl[i]*5})`;k.beginPath();k.arc(cx[i],L,34+(.14-fl[i])*120,0,7);k.fill()}});
   for(const n of ch.n){const y=L-(n.t-now)*V;if(y<-40)break;if(y>H||(n.j>0))continue;k.globalAlpha=n.j===0?.3:1;k.fillStyle=n.k?'#ffe07a':'#fff3d6';k.strokeStyle=INK;k.lineWidth=3;k.beginPath();if(n.k)k.arc(cx[1],y,20,0,7);else k.arc(cx[0],y,27,0,7);k.fill();k.stroke();k.fillStyle=n.k?'#6b1822':'#a52f3a';k.font='15px Paytone,sans-serif';k.textAlign='center';k.textBaseline='middle';k.fillText(n.k?'Tek':'Düm',cx[n.k],y+1);k.globalAlpha=1}
   k.textAlign='center';if(t<0){k.fillStyle='#fff';k.font='34px Paytone,sans-serif';k.fillText(US[u][0],w/2,H*.24);k.font='800 17px Figtree,sans-serif';k.fillText(US[u][1],w/2,H*.24+34)}else if(sayT>0){k.fillStyle=say==='Tam!'?'#ffe07a':'#fff';k.font='26px Paytone,sans-serif';k.fillText(say,w/2,L-70)}});
  ctx.after(30,menu);ctx._go=go;ctx._hit=hit;ctx._st=()=>({t,ch,S,off:D.off});
 }});
}
