'use strict';
{
const R=['A','2','3','4','5','6','7','8','9','10','J','Q','K'],SS='kdms',J=10;
const TEA={tavsan:['Tavşan kanı','Yaptığın her pişti 10 yerine 16 puan'],acik:['Açık çay','Karşındakinin elini görürsün'],seker:['Kıtlama şeker','Topladığın her karo +1 puan'],
 kacak:['Kaçak çay','7’lilerin de Vale gibi her şeyi toplar'],limon:['Limonlu çay','Bir seferde 6+ kart toplarsan +4 puan'],ada:['Ada çayı','Tur sonunda yerdeki kartlar senin, +4 puan']};
const TARGET=51;
const cp=c=>c.r===J||c.r===0?1:(c.r===1&&c.s==='m')?2:(c.r===9&&c.s==='d')?3:0;
const LG={
 round(S){S.deck=shuffle([...SS].flatMap(s=>R.map((_,r)=>({r,s}))));S.table=[];while(S.table.length<4)S.table.push(S.deck.pop());
   let g=0;while(S.table[3].r===J&&g++<20){S.deck.unshift(S.table.pop());S.table.push(S.deck.pop())}
   S.hands=[[],[]];S.cnt=[0,0];S.rp=[0,0];S.pis=[0,0];S.last=-1;S.seen=S.table.slice(3).map(c=>c.r);S.first=S.first?0:1;S.turn=S.first;LG.deal(S)},
 deal(S){for(let i=0;i<4;i++)for(const p of[0,1])S.hands[p].push(S.deck.pop())},
 takes(S,p,c){if(!S.table.length)return false;const t=S.table[S.table.length-1];return t.r===c.r||c.r===J||(c.r===6&&S.tea[p]==='kacak')},
 worth(S,p,c){const t=S.table.concat(c);let v=t.reduce((a,x)=>a+cp(x)+(S.tea[p]==='seker'&&x.s==='d'?1:0),0);let pi=0;
   if(S.table.length===1&&S.table[0].r===c.r){pi=S.tea[p]==='tavsan'?16:10;if(c.r===J)pi*=2;v+=pi}if(S.tea[p]==='limon'&&t.length>=6)v+=4;return[v,pi,t.length]},
 play(S,p,i){const c=S.hands[p].splice(i,1)[0];S.seen.push(c.r);let res={c,take:false,pi:0,v:0};
   if(LG.takes(S,p,c)){const[v,pi,n]=LG.worth(S,p,c);S.rp[p]+=v;S.cnt[p]+=n;if(pi)S.pis[p]++;S.last=p;res={c,take:true,pi,v,n};S.took=S.table.concat(c);S.table=[]}else S.table.push(c);
   S.turn=1-p;return res},
 next(S){if(S.hands[0].length||S.hands[1].length)return'go';if(S.deck.length){LG.deal(S);return'deal'}
   const o=S.tea[0]==='ada'?0:S.tea[1]==='ada'?1:S.last<0?0:S.last;const v=S.table.reduce((a,x)=>a+cp(x)+(S.tea[o]==='seker'&&x.s==='d'?1:0),0);S.rp[o]+=v;S.cnt[o]+=S.table.length;S.table=[];
   for(const p of[0,1])if(S.tea[p]==='ada')S.rp[p]+=4;if(S.cnt[0]!==S.cnt[1])S.rp[S.cnt[0]>S.cnt[1]?0:1]+=3;S.sc[0]+=S.rp[0];S.sc[1]+=S.rp[1];return'end'},
 ai(S,p=1){const H=S.hands[p],opp=S.hands[1-p],left=r=>4-S.seen.filter(x=>x===r).length-H.filter(x=>x.r===r).length;let best=0,bv=-1e9;
   H.forEach((c,i)=>{let v;if(LG.takes(S,p,c)){const[w,pi,n]=LG.worth(S,p,c);v=w*2+n*.5+1;if((c.r===J)&&!pi)v-=n<4&&w<4?6:0}
     else{const pile=S.table.length?S.table.reduce((a,x)=>a+cp(x),0)+cp(c)*1+S.table.length*.3:7;const known=S.tea[p]==='acik';
       const risk=known?(opp.some(x=>x.r===c.r)?1:0):Math.min(1,left(c.r)*.17);v=-risk*(pile+1)-cp(c)*.6;if(c.r===J)v-=9;if(c.r===6&&S.tea[p]==='kacak')v-=6}
     v+=Math.random()*.4;if(v>bv){bv=v;best=i}});return best}
};
OS._pisti=LG;OS._tea=TEA;
OS.add({id:'pisti',name:'Pişti Demi',cat:'Kart',c:'#1f6f62',d:'#124a41',wall:'#d98b5f',trim:'#6b3322',aw:'#1f6f62',
 intro:`Kahvede pişti. ${TARGET} puana ilk ulaşan kazanır.`,
 how:['Yerdeki son kartla aynı sayıyı atarsan bütün yeri toplarsın. Vale her şeyi toplar.','Yerde tek kart varken aynısını atarsan pişti: 10 puan. Vale ile Vale piştisi iki kat.','As ve Vale 1, sinek 2’lisi 2, karo 10’lusu 3, çok kart toplayan 3 puan alır.'],
 twist:['Her turun başında bir çay seçersin. Her çayın ayrı bir gücü var ve bütün tur sürer.','Rakip de kendi çayını seçer. Onun gücünü görüp ona göre oyna.'],
 goals:['Bir maç kazan','5 maç kazan','Bir maçı 25+ farkla kazan'],
 start(ctx){
  let S=ctx.saved||{sc:[0,0],n:0};let busy=true;
  const col=h('div.col.pis'),rv=h('div.rv'),opp=h('div.hand.opp'),mid=h('div.mid'),pile=h('div.pile'),dk=h('div.deck'),msg=h('div.msg'),me=h('div.hand'),tea=h('div.teas');
  mid.append(dk,pile);col.append(rv,opp,mid,msg,me,tea);ctx.stage.append(col);
  const face=c=>`<b class="${ART.red(c.s)?'r':''}">${R[c.r]}</b>${ART.suit(c.s)}`;
  const hud=()=>ctx.hud([['Sen',S.sc[0]+(S.rp?S.rp[0]:0)],['Rıza Usta',S.sc[1]+(S.rp?S.rp[1]:0)],['Destede',S.deck?S.deck.length:52]]);
  const draw=()=>{hud();const pk=S.tea&&S.tea[0]==='acik';
   opp.replaceChildren(...S.hands[1].map(c=>pk?h('div.pc.sm',{html:face(c)}):h('div.pc.sm.bk')));
   me.replaceChildren(...S.hands[0].map((c,i)=>h('button.pc'+(LG.takes(S,0,c)&&S.turn===0?'.hot':''),{html:face(c),'aria-label':R[c.r],on:{click(){play(i)}}})));
   dk.className='deck'+(S.deck.length?'':' none');
   const t=S.table.slice(-4),o=S.table.length-t.length;pile.replaceChildren(...t.map((c,i)=>{const k=o+i;const closed=k<3&&S.hid&&k<S.hid;return h('div.pc'+(closed?'.bk':''),{style:`transform:translate(-50%,-50%) rotate(${((k*47)%23)-11}deg) translate(${(k*31%13)-6}px,${(k*17%11)-5}px)`,html:closed?'':face(c)})}));
   if(S.table.length)pile.append(h('span.cnt',S.table.length+' kart'));
   tea.innerHTML=S.tea?`<span><b>${TEA[S.tea[0]][0]}</b>${TEA[S.tea[0]][1]}</span><span><b>Rakip: ${TEA[S.tea[1]][0]}</b>${TEA[S.tea[1]][1]}</span>`:''};
  const step=(p,i)=>{busy=true;const r=LG.play(S,p,i);if(r.take)S.hid=0;sfx('card');
   if(r.take){S.table=S.took;draw();S.table=[];ctx.after(520,()=>{const w=ctx.stage.clientWidth/2,y=mid.offsetTop+mid.clientHeight/2;ctx.fly(w,y,(r.pi?(r.c.r===J?'VALE PİŞTİSİ ':'PİŞTİ '):'')+'+'+r.v,p?'#ffb3a1':'#ffe07a');sfx(r.pi?(p?'bad':'great'):p?'place':'good');msg.textContent=p?`Rıza Usta ${r.n} kart topladı.`:`${r.n} kart topladın.`;draw();ctx.after(450,cont)})}
   else{draw();ctx.after(p?250:420,cont)}};
  const cont=()=>{const n=LG.next(S);if(n==='end')return roundEnd();if(n==='deal'){sfx('card');draw()}ctx.save(S);turn()};
  const turn=()=>{draw();if(S.turn===0){busy=false}else{busy=true;ctx.after(650,()=>step(1,LG.ai(S,1)))}};
  const play=i=>{if(busy||S.turn!==0)return;msg.textContent='';step(0,i)};
  const roundEnd=()=>{draw();const[a,b]=S.sc,rp=S.rp;S.rp=null;S.hands=null;ctx.save(S);
   if((a>=TARGET||b>=TARGET)&&a!==b){ctx.clear();const w=a>b;if(w){ctx.data.wins=(ctx.data.wins||0)+1;ctx.star(0);ctx.data.wins>=5&&ctx.star(1);a-b>=25&&ctx.star(2)}
     return ctx.end({title:w?'Maç senin!':'Rıza Usta aldı',text:`Sonuç ${a} – ${b}. Toplam galibiyetin: ${ctx.data.wins||0}.`,jeton:w?14:4,snd:w?'win':'lose',again:'Yeni maç'})}
   const s=ctx.sheet([h('h2','Tur bitti'),h('p',`Bu turda sen ${rp[0]}, Rıza Usta ${rp[1]} puan topladı.`),h('div.big',`${a} – ${b}`),h('p',`${S.cnt[0]} karta karşı ${S.cnt[1]} kart. Çok toplayana 3 puan yazıldı.`),h('div.btns',h('button.btn',{on:{click(){s.close();newRound()}}},'Yeni çay söyle'))])};
  const newRound=()=>{const k=shuffle(Object.keys(TEA)).slice(0,3);hud();
   const s=ctx.sheet([h('h2','Çayını seç'),h('p','Gücü bu tur boyunca sende.'),h('div.btns',k.map(t=>h('button.teab',{on:{click(){s.close();sfx('good');S.tea=[t,pick(Object.keys(TEA).filter(x=>x!==t&&x!=='acik'))];S.n++;LG.round(S);S.hid=3;ctx.save(S);turn()}}},[h('b',TEA[t][0]),h('span',TEA[t][1])])))])};
  if(S.hands){turn()}else newRound();
  ctx._S=()=>S;ctx._busy=()=>busy;ctx._play=play;
 }});
}
