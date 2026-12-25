'use strict';
{
/* Er Meydanı ekranı. Kurallar js/meydan/motor.js, denge js/meydan/veri.js, bilgisayar js/meydan/yapay.js içinde. */
const M=MEYDAN,{W,H,BEY}=M,SEV=['Çırak','Kalfa','Usta'];
ART.icon.meydan=`<rect width="64" height="64" fill="#2f5d50"/><path d="M0 40h64v24H0z" fill="#e3c88f"/><path d="M0 40h16v12H0zM32 40h16v12H32zM16 52h16v12H16zM48 52h16v12H48z" fill="#cfae70"/><g transform="translate(-3 6) scale(.62)">${M.figur('yeniceri',0)}</g><g transform="translate(28 6) scale(.62)">${M.figur('cazu',1)}</g>`;
const kalp=d=>`<svg viewBox="0 0 20 18" class="kl${d?'':' bos'}"><path d="M10 17C2 11 0 8 0 5a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 3-2 6-10 12z"/></svg>`;
const ozet=k=>`${k.can} can · ${k.vur} hasar`;
OS.add({id:'meydan',name:'Er Meydanı',cat:'Taktik savaş',c:'#2f5d50',d:'#1b3d34',wall:'#d9c08c',trim:'#6b3a2a',aw:'#2f5d50',
 intro:'İki bey karşı karşıya. Beş yiğidini seç, meydana diz, kartlarını akıllıca oyna ve rakip beye 5 kez vur.',
 how:['Sırayla 5 karakter ve 1 efsane kart seçilir, sonra karakterler kendi iki sırana dizilir.',
  'Her tur 3 aksiyonun var: ilerle, vur, yetenek kullan ya da çeşmeden iç. Bir karakter bir turda istediği kadar ilerler ama vuruşunu ve yeteneğini birer kez kullanır.',
  'Her tur elinden 1 kart oynayabilirsin, kart aksiyon harcamaz. Tur başında 1 kart çekersin, elinde en çok 5 kart ve efsane kartın durur.',
  'Vuruş bedavadır, yetenek mana ister. Her tur başında herkes 1 mana kazanır.',
  'Kareler düz sayılır, çapraz 2 karedir. Kaya, ağaç ve harabe yolu da oku da keser.',
  'Çeşmenin yanındaki karakter 1 aksiyonla 7 can kazanır. İçilen çeşme kaybolur, bir tur sonra başka yerde çıkar.',
  'Bey kıpırdamaz ve vurmaz. Darbenin gücü ne olursa olsun 1 can kaybeder. Bir karakter bir beye turda yalnız 1 kez vurabilir. Kartlar beye zarar vermez.',
  'Turunu ayakta karakteri olmadan bitiren bey teslim olur. İlk oyuncunun ilk turu 2 aksiyondur.'],
 twist:['Satranç gibi yer tutarsın ama her taşın canı, manası ve kendi yeteneği var.','Kartlar taşlarını değiştirir: silah kuşanır, muskayla yeni yetenek öğrenir, düşen geri döner.'],
 goals:['Bilgisayarı yen','Usta bilgisayarı yen','Usta bilgisayarı beyin en az 4 canla yen'],redoText:'Bu maç silinir, baştan başlarsın.',
 start(ctx){
  const kok=h('div.mey');ctx.stage.append(kok);
  if(!ctx.saved||ctx.saved.v!==1)return menu();
  mac(ctx.saved);

  function menu(){const b=(t,a,o)=>h('button.teab',{on:{click(){sfx('good');const S=M.yeni(o);ctx.save(S);kok.replaceChildren();mac(S)}}},[h('b',t),h('span',a)]);
   kok.append(h('div.mmenu',[h('div.mvs',{html:M.fig('pehlivan',0)+M.fig('okcu',0)+`<b>Er Meydanı</b>`+M.fig('ayaz',1)+M.fig('akinci',1)}),
    b('Bilgisayara karşı: Çırak','Oyunu öğrenmek için',{mod:'ai',zor:0}),b('Bilgisayara karşı: Kalfa','Planlı oynar',{mod:'ai',zor:1}),b('Bilgisayara karşı: Usta','Senin cevabını da hesaplar',{mod:'ai',zor:2}),b('İki kişi, aynı telefon','Sırası gelen telefonu alır, eller gizli kalır',{mod:'iki'})]))}

  function mac(S){
   const ai=S.mod==='ai',ADI=ai?['Sen',SEV[S.zor]+' bilgisayar']:['Mavi','Kızıl'];
   const bot=s=>ai&&s===1;
   const ust=h('div.mbar.kizil'),orta=h('div.mtah'),alt=h('div.mbar.mavi'),pan=h('div.mpan');kok.append(ust,orta,alt,pan);
   const cv=h('canvas'),k=cv.getContext('2d');orta.append(cv);
   let sel=null,mod=null,kart=null,mesgul=false,geri=null,TW=50,TH=46,ox=0,oy=0,zaman=0,CW=0,CH=0,sars=0,acik=ai||S.faz!=='oyna',secili=null,panKey='';
   /* mod: {y: yetenek} ya da {c: el sırası, h: ilk hedef} */
   const G=S.U.map(()=>null),an=[],yazi=[],iz=[];let kuyruk=0;
   const X=x=>ox+(x+.5)*TW,Y=y=>oy+(y+.5)*TH;
   const gorsel=u=>G[u.i]||(G[u.i]={x:u.x,y:u.y,can:u.can,a:u.olu?0:1});
   const ben=()=>S.faz==='oyna'&&!bot(S.sira)&&!mesgul&&acik;
   const kaydet=()=>{if(S.faz!=='bitti')ctx.save(S)};
   const boy=()=>{const w=orta.clientWidth,hh=orta.clientHeight;if(!w||!hh)return;const p=Math.min(devicePixelRatio||1,3);CW=w;CH=hh;cv.width=Math.round(w*p);cv.height=Math.round(hh*p);k.setTransform(p,0,0,p,0,0);
    TW=Math.min((w-12)/W,72);TH=Math.min((hh-20)/(H+.35),TW);TW=Math.min(TW,TH*1.3);ox=(w-TW*W)/2;oy=(hh-TH*H)/2+TH*.12};
   ctx.fit(boy);boy();new ResizeObserver(boy).observe(orta);

   /* ---- üst ve alt şerit ---- */
   const serit=(e,s)=>{const p=S.P[s],sira=S.faz!=='bitti'&&M.kim(S)===s;e.classList.toggle('sira',sira);
    const sag=S.faz==='oyna'&&S.sira===s?`<i class="ak">${Array.from({length:Math.max(3,S.aks)},(_,i)=>`<u class="${i<S.aks?'':'yok'}"></u>`).join('')}</i>`:'';
    e.innerHTML=`<b>${ADI[s]}</b><span class="kls" aria-label="Bey canı ${p.bey}">${Array.from({length:M.BC},(_,i)=>kalp(i<p.bey)).join('')}</span>${p.bk?'<em>Korumalı</em>':''}<s></s>${sag}${S.faz==='oyna'?`<span class="el"><svg viewBox="0 0 16 20"><rect x="1" y="1" width="14" height="18" rx="2.5" fill="#fff6e3"/><path d="M8 5l4 5-4 5-4-5z" fill="#9a4fd0"/></svg>${p.el.length}</span>`:''}`;
   };
   const kartEl=(id,o={})=>{const K=M.kart[id],sn=M.sinif[K.sinif],t=M.tip[K.tip];return h('button.mk.sn'+K.sinif+(o.kapali?'.kapali':''),{style:`--k:${sn.c};--t:${t.c}`,'aria-label':`${K.ad}, ${sn.ad}, ${t.ad}. ${K.acik}`,html:`<small>${sn.ad}</small>${M.simge(id)}<b>${K.ad}</b><i>${t.ad}</i>`,on:o.on?{click:o.on}:{}})};
   const sec=x=>{sel=x;mod=null;kart=null;ciz()};
   const btn=(html,fn,o={})=>h('button.tool'+(o.on?'.on':''),{html,disabled:o.off,on:{click(){if(!o.off)fn()}}});

   /* ---- alt pano ---- */
   function ciz(){serit(ust,1);serit(alt,0);const L=[];const s=M.kim(S);
    pan.className='mpan f-'+S.faz;
    if(S.faz==='sec'){pan.classList.add('buyuk');L.push(h('p.mbas',bot(s)?'Bilgisayar seçiyor...':`${ai?'Bir karakter seç':ADI[s]+' seçiyor'} (${S.U.filter(u=>u.s===s).length+1}/5)`));
     const g=h('div.havuz.scrolly');for(const id in M.kisi){const kk=M.kisi[id],al=S.U.find(u=>u.id===id);g.append(h('button.hv'+(secili===id?'.on':'')+(al?'.al'+al.s:''),{disabled:!!al,'aria-label':kk.ad+', '+kk.rol,html:M.fig(id,al?al.s:s)+`<b>${kk.ad}</b><small>${kk.rol}</small>`,on:{click(){sfx('pick');secili=id;ciz()}}}))}
     L.push(g);const id=secili&&S.havuz.includes(secili)?secili:null;
     L.push(h('div.kunye',id?[h('div',{html:kunye(id)}),btn('Seç',()=>secKisi(id),{off:bot(s)})]:h('div',{html:'<span>Karaktere dokun, özelliklerini gör. Her karakterden yalnız bir tane var.</span>'})))}
    else if(S.faz==='ozel'){pan.classList.add('buyuk');L.push(h('p.mbas',bot(s)?'Bilgisayar seçiyor...':`${ai?'Bir efsane kart seç':ADI[s]+' efsane kart seçiyor'}`));const id=secili&&S.ozel.includes(secili)?secili:null;
     L.push(h('div.ozl',S.ozel.map(q=>{const e=kartEl(q,{on(){sfx('card');secili=q;ciz()}});if(q===id)e.classList.add('on');return e})));
     L.push(h('div.kunye',id?[h('div',{html:`<b>${M.kart[id].ad}</b><span>${M.kart[id].acik}</span>`}),btn('Al',()=>secOzel(id),{off:bot(s)})]:h('div',{html:'<span>Efsane kartlar yalnız şimdi seçilir ve bir kez oynanır. Seçilmeyenler oyundan çıkar.</span>'})))}
    else if(S.faz==='diz'){const D=M.dizilecek(S,s);if(!bot(s)&&(!sel||!D.some(u=>u.i===sel)))sel=D[0]&&D[0].i;L.push(h('p.mbas',bot(s)?'Bilgisayar diziyor...':`${ai?'Karakterini':ADI[s]+': karakterini'} parlayan karelerden birine koy`));
     L.push(h('div.dz',D.map(u=>h('button.hv'+(u.i===sel?'.on':''),{html:M.fig(u.id,u.s)+`<b>${M.kisi[u.id].ad}</b>`,on:{click(){if(bot(s))return;sfx('pick');sel=u.i;ciz()}}}))))}
    else if(S.faz==='oyna'){const g=bot(s)?0:s,p=S.P[g],bn=ben();
     if(!acik){L.push(h('p.mbas','Sıra '+ADI[s]+' oyuncuda'))}
     else if(kart!=null&&p.el[kart]){const id=p.el[kart],K=M.kart[id],hd=M.kartHedef(S,g,id);const yok=!bn||!S.kh||(hd&&!hd.length);
      const ip=!bn?'Sıran gelince oynayabilirsin.':!S.kh?'Bu tur kart hakkını kullandın.':hd&&!hd.length?(K.hedef==='olu'?'Düşen karakterin yok.':'Uygun hedef yok.'):mod&&mod.h!=null?'Şimdi parlayan karelerden birini seç.':hd&&K.hedef!=='olu'?'Tahtada parlayan bir karaktere dokun.':'';
      const sag=[h('b',K.ad),h('span',K.acik)];if(ip)sag.push(h('em',ip));const br=h('div.tools');if(!yok&&!hd)br.append(btn('Oyna',()=>yap({t:'kart',c:kart})));
      if(!yok&&K.hedef==='olu'&&(!mod||mod.h==null))hd.forEach(i=>br.append(btn(M.kisi[S.U[i].id].ad,()=>{mod={c:kart,h:i};ciz()})));if(br.children.length)sag.push(br);
      L.push(h('div.kd',[kartEl(id),h('div.kdy',sag)]))}
     else if(sel!=null&&!S.U[sel].olu){const u=S.U[sel],kk=M.kisi[u.id],dost=u.s===g;const ek=[u.zir?`Zırh ${u.zir}`:'',u.kal?`Kalkan ${u.kal}`:'',u.zeh?`Zehirli (${u.zeh} tur)`:'',u.don?'Donmuş':'',u.kos?'Köstekli':'',u.giz?'Görünmez':''].filter(Boolean).join(' · ');
      const ip=mod&&mod.y?M.yet[mod.y].acik+' Parlayan hedefe dokun.':ek||(dost&&bn?(S.aks?'Noktalara dokun: ilerle. Kırmızı hedefe dokun: vur.':'Aksiyonun bitti.'):kk.rol);
      const br=h('div.tools');if(dost){const cs=M.cesmede(S,u);if(cs)br.append(btn('Çeşmeden iç',()=>yap({t:'cesme',u:u.i}),{off:!bn||!S.aks}));
       for(const y of M.yetler(u)){const D=M.yet[y],hd=M.hedefler(S,u,y);br.append(btn(`${D.ad}<small class="mn">${D.mana}</small>`,()=>{sfx('tap');if(D.hedef==='kendi')return yap({t:'yet',u:u.i,k:y,h:u.i});if(mod&&mod.y===y)mod=null;else{mod={y};if(!hd.length)OS.toast(u.mn<D.mana?'Mana yetmiyor':u.yd.includes(y)?'Bu tur kullanıldı':'Menzilde hedef yok')}ciz()},{on:mod&&mod.y===y,off:!bn||!S.aks||u.don||u.mn<D.mana||u.yd.includes(y)}))}}
      else for(const y of M.yetler(u))br.append(h('span.yb',{html:`<b>${M.yet[y].ad}</b> ${M.yet[y].acik}`}));
      L.push(h('div.kd',[h('div.pf',{html:M.fig(u.id,u.s)}),h('div.kdy',[h('b',{html:`${kk.ad} <small>${kk.rol}</small>`}),h('div.ist',{html:`<i class="c">Can ${u.can}/${u.max}</i><i class="m">Mana ${u.mn}/${u.mm}</i><i>Hasar ${M.vur(S,u)}</i><i>Menzil ${M.men(u)}</i><i>Hız ${M.hiz(u)}</i>`}),dost||ek?h('span',ip):null,br])]))}
     else L.push(h('div.eld.scrolly',p.el.length?p.el.map((id,i)=>kartEl(id,{kapali:!S.kh&&bn,on(){sfx('card');kart=i;sel=null;mod={c:i};ciz()}})):h('p.mbas','Elinde kart yok')));
     L.push(h('div.mson',[h('span',bot(s)?'Bilgisayar oynuyor...':!acik?'':`${S.aks} aksiyon · ${S.kh} kart`),geri&&bn?btn('Geri al',geriAl):null,sel!=null||kart!=null?btn('Kartlar',()=>{sfx('tap');sec(null)}):null,btn('Turu bitir',bitir,{off:!bn})]))}
    pan.replaceChildren(...L)}
   const kunye=id=>{const kk=M.kisi[id],y=M.yet[kk.yet];return`<b>${kk.ad} <small>${kk.rol}</small></b><span class="ist"><i class="c">Can ${kk.can}</i><i class="m">Mana ${kk.mana}</i><i>Hasar ${kk.vur}</i><i>Menzil ${kk.men}</i><i>Hız ${kk.hiz}</i></span><span><b>${y.ad}</b> (${y.mana} mana): ${y.acik}</span>`};

   /* ---- kurulum ---- */
   function secKisi(id){if(!M.sec(S,id))return;secili=null;sfx('place');sonra()}
   function secOzel(id){if(!M.ozelSec(S,id))return;secili=null;sfx('great');sonra()}
   function koy(u,x,y){if(!M.diz(S,u,x,y))return false;G[u.i]={x,y,can:u.can,a:1,d:1};sel=null;sfx('place');if(S.faz==='oyna'&&!ai)acik=false;sonra();return true}
   function sonra(){kaydet();boyla();ciz();if(S.faz==='bitti')return;if(S.faz==='oyna'&&S.tur===1&&S.n===10){S.n=11;kaydet();bildir(ai?'Savaş başladı, ilk hamle senin':'Savaş başladı')}
    if(S.faz==='oyna')return turBasi();if(bot(M.kim(S)))ctx.after(650,()=>{if(S.faz==='sec')secKisi(M.AI.sec(S));else if(S.faz==='ozel'){const q=M.AI.ozel(S);bildir('Bilgisayar '+M.kart[q].ad+' aldı');secOzel(q)}else if(S.faz==='diz')koy(...M.AI.diz(S))})}
   const boyla=()=>{kok.classList.toggle('secim',S.faz==='sec'||S.faz==='ozel')};
   const bildir=t=>OS.toast(h('span',t).outerHTML);
   function turBasi(){if(bot(S.sira)){mesgul=true;ciz();ctx.after(500,yapay);return}
    if(!ai&&!acik){const s=ctx.sheet([h('div.mdev',{html:M.fig('yeniceri',S.sira)}),h('h2',`Sıra ${ADI[S.sira]} oyuncuda`),h('p','Telefonu al. Kartların, hazır olunca görünecek.'),h('div.btns',h('button.btn',{on:{click(){s.close()}}},'Hazırım'))],{onclose(){if(!ctx.alive)return;acik=true;sfx('good');ciz()}})}}

   /* ---- hamle ---- */
   function yap(a){if(!ben())return;const once=a.t==='yuru'?JSON.stringify(S):null;const ev=M.uygula(S,a);if(!ev.length){sfx('bad');return}
    geri=once;if(a.t==='kart'){kart=null;sel=null}mod=null;const t=oynat(ev);mesgul=true;kaydet();ciz();
    ctx.after(t,()=>{mesgul=false;if(S.faz==='bitti')return son();if(sel!=null&&S.U[sel].olu)sel=null;ciz();if(!S.aks&&!S.kh)ctx.fly(CW/2,CH/2,'Turu bitirebilirsin','#ffe07a')})}
   function geriAl(){if(!geri||!ben())return;const e=JSON.parse(geri);for(const q in S)delete S[q];Object.assign(S,e);S.U.forEach(u=>{G[u.i]=null});geri=null;mod=null;sfx('pick');kaydet();ciz()}
   function bitir(){if(!ben())return;const yp=()=>{sfx('tap');geri=null;sel=kart=mod=null;const ev=M.uygula(S,{t:'bitir'});mesgul=true;if(!ai)acik=false;const t=oynat(ev);kaydet();ciz();ctx.after(Math.max(350,t),()=>{mesgul=false;if(S.faz==='bitti')return son();ciz();turBasi()})};
    if(S.aks>1){const s=ctx.sheet([h('h2','Turu bitir?'),h('p',`${S.aks} aksiyonun daha var.`),h('div.btns',[h('button.btn',{on:{click(){s.close();yp()}}},'Bitir'),h('button.btn.w',{on:{click(){s.close()}}},'Oynamaya devam et')])])}else yp()}
   function yapay(){const L=M.AI.plan(S,S.zor);const ad=()=>{if(S.faz==='bitti'){mesgul=false;return son()}const a=L.shift()||{t:'bitir'};
     if(a.t==='kart'){const id=S.P[1].el[a.c],e=h('div.mgos',kartEl(id));e.append(h('span',M.kart[id].acik));kok.append(e);sfx('card');ctx.after(1700,()=>{e.remove();uyg(a)});return}uyg(a)};
    const uyg=a=>{const ev=M.uygula(S,a),t=oynat(ev);kaydet();if(a.t==='bitir'){mesgul=false;if(S.faz==='bitti')return son();ciz();const c=ev.find(q=>q.t==='cek'&&q.s===0);if(c)ctx.fly(CW/2,CH*.5,'Sıra sende','#ffe07a');return}ciz();ctx.after(t+260,ad)};ad()}
   function son(){ctx.clear();const kz=S.kaz,sen=kz===0;const na=S.neden==='bey'?'Bey 5. darbede düştü.':'Meydanda karakter kalmadı, bey teslim oldu.';const r=Math.ceil(S.tur/2);
    if(ai&&sen){ctx.star(0);if(S.zor===2){ctx.star(1);if(S.P[0].bey>=4)ctx.star(2)}}
    ciz();ctx.after(700,()=>ctx.end({title:ai?(sen?'Meydan senin!':'Beyin düştü'):`${ADI[kz]} bey kazandı!`,text:`${na} Maç ${r} raunt sürdü.`,jeton:ai?(sen?[15,25,40][S.zor]:5):10,snd:!ai||sen?'win':'lose',again:'Yeni maç'}))}

   /* ---- olayları canlandır, süreyi (ms) döndür ---- */
   function oynat(ev){let t=0;const ek=(d,o)=>an.push({b:zaman+t/1000,s:d/1000,...o});const yz=(u,m,c,x,y)=>{const n=yazi.filter(q=>q.u===u&&u>=0&&Math.abs(q.b-zaman-t/1000)<.5).length;yazi.push({b:zaman+t/1000+n*.28,u,m,c,x:x??S.U[u]?.x,y:y??S.U[u]?.y})};
    for(const e of ev){const u=e.u!=null?S.U[e.u]:null;
     if(e.t==='git'){const n=e.yol.length-1,d=e.sicra?320:n*(e.it?80:130);ek(d,{t:'git',u:e.u,yol:e.yol,sicra:e.sicra});ses(t,e.sicra?'pop':'tap');t+=d}
     else if(e.t==='vur'){const d=e.ok?260:200;ek(d+120,{t:e.ok?'ok':'hamle',u:e.u,x:e.x,y:e.y,k:e.k,dost:e.dost,fx:u.x,fy:u.y});ses(t+(e.ok?0:90),e.dost?'pour':e.ok?'card':'hit');t+=d}
     else if(e.t==='hasar'||e.t==='zehir'){if(e.t==='hasar'){const o=ev.find(q=>q.t==='oldu'&&q.u===e.u);yz(e.u,'-'+e.n,'#ff5a4a',o?o.x:u.x,o?o.y:u.y);ek(260,{t:'titre',u:e.u});ses(t,'hit')}}
     else if(e.t==='blok')yz(e.u,'Kalkan -'+e.n,'#9fd0ff');
     else if(e.t==='oldu'){ek(500,{t:'ol',u:e.u,x:e.x,y:e.y});ses(t+150,'boom');t+=250}
     else if(e.t==='sifa'){if(e.n)yz(e.u,'+'+e.n,'#7ee08a');ses(t,'good')}
     else if(e.t==='mana'){if(e.n)yz(e.u,'+'+e.n+' mana','#8fc6ff');ses(t,'good')}
     else if(e.t==='kalkan'){yz(e.u,'+'+e.n,'#9fd0ff');ses(t,'place')}
     else if(e.t==='yazi'){yz(e.u,e.m,e.c||'#ffe07a');ses(t,'pop')}
     else if(e.t==='don'){yz(e.u,'Dondu','#bdeeff');ses(t,'pop')}
     else if(e.t==='dirildi'){G[e.u]=null;yz(e.u,'Geri döndü!','#ffe07a');ses(t,'great')}
     else if(e.t==='patla'){ek(350,{t:'patla',x:e.x,y:e.y});ses(t,'boom')}
     else if(e.t==='sars'){sars=.6;ses(t,'boom')}
     else if(e.t==='bey'){yz(-1,'Beye darbe!','#ff5a4a',BEY[e.s][0],BEY[e.s][1]);ek(400,{t:'beyt',s:e.s});ses(t,'boom');t+=250}
     else if(e.t==='beyblok')yz(-1,'Korundu','#9fd0ff',BEY[e.s][0],BEY[e.s][1]);
     else if(e.t==='beykalkan'){yz(-1,'Bey korunuyor','#ffe07a',BEY[e.s][0],BEY[e.s][1]);ses(t,'great')}
     else if(e.t==='aks'){yz(-1,'Aksiyon kazandın','#ffe07a',3,4);ses(t,'great')}
     else if(e.t==='calindi'){yz(-1,'Kartlar çalındı','#ffe07a',3,4);ses(t,'card')}
     else if(e.t==='icti')ses(t,'pour');
     else if(e.t==='cesme'){yz(-1,'Çeşme','#8fe3ff',S.ces.x,S.ces.y);ses(t,'pour')}
     else if(e.t==='cek'&&!bot(e.s))ses(t,'card')}
    return t+280}
   const ses=(t,n)=>t<20?sfx(n):ctx.after(t,()=>sfx(n));

   /* ---- dokunma ---- */
   ctx.pointer(cv,{up(px,py,e,c){if(c)return;const x=Math.floor((px-ox)/TW),y=Math.floor((py-oy)/TH);if(!M.ic(x,y)){if(ben())sec(null);return}dokun(x,y)}});
   function dokun(x,y){const s=M.kim(S);
    if(S.faz==='diz'){if(bot(s)||sel==null)return;if(!koy(S.U[sel],x,y))sfx('bad');return}
    if(S.faz!=='oyna'||!acik)return;const u=M.kimde(S,x,y),bn=ben(),rb=bn&&x===BEY[1-s][0]&&y===BEY[1-s][1];
    if(kart!=null&&bn&&S.kh){const id=S.P[s].el[kart],K=M.kart[id],hd=M.kartHedef(S,s,id);
     if(mod&&mod.h!=null){if(M.kartYer(S,s,id,S.U[mod.h]).some(q=>q[0]===x&&q[1]===y))return yap({t:'kart',c:kart,h:mod.h,x,y});sfx('bad');if(K.hedef==='isin')mod={c:kart};return ciz()}
     if(hd&&u&&hd.includes(u.i)){if(K.hedef==='isin'){mod={c:kart,h:u.i};sfx('pick');return ciz()}return yap({t:'kart',c:kart,h:u.i})}
     sfx('tap');return sec(u?u.i:null)}
    const a=sel!=null?S.U[sel]:null;
    if(bn&&a&&!a.olu&&a.s===s&&S.aks){const hd=M.hedefler(S,a,mod&&mod.y),t=rb?'b':u?u.i:null;
     if(t!=null&&hd.includes(t))return yap(mod&&mod.y?{t:'yet',u:a.i,k:mod.y,h:t}:{t:'vur',u:a.i,h:t});
     if(S.ces&&S.ces.x===x&&S.ces.y===y){if(M.cesmede(S,a))return yap({t:'cesme',u:a.i});OS.toast('Önce çeşmenin yanına gel');return}
     if(!u&&!(mod&&mod.y)&&M.yollar(S,a).has(y*W+x))return yap({t:'yuru',u:a.i,x,y});
     if(u&&u.s!==s&&!mod)OS.toast(u.giz?'Görünmez, hedef alınamıyor':a.vd?'Bu karakter bu tur vurdu':'Menzil dışında ya da önü kapalı');
     if(rb)OS.toast(a.bv?'Bu karakter bu tur beye vurdu':'Bey menzil dışında')}
    sfx(u?'pick':'tap');sec(u&&sel!==u.i?u.i:null)}

   /* ---- tahta ---- */
   const resim=(n,b,w=64,hh=76)=>img('my-'+n,b,w,hh,200);
   const yuv=(x,y,w,hh,r)=>{k.beginPath();k.roundRect(x,y,w,hh,r)};
   const kare=(x,y,c)=>{k.fillStyle=c;yuv(ox+x*TW+2,oy+y*TH+2,TW-4,TH-4,7);k.fill()};
   const nokta=(x,y,c)=>{k.fillStyle=c;k.strokeStyle='rgba(27,61,52,.8)';k.lineWidth=2;k.beginPath();k.arc(X(x),Y(y),Math.min(TW,TH)*.15,0,7);k.fill();k.stroke()};
   const halka=(x,y,c)=>{const p=1+Math.sin(zaman*6)*1.5;k.strokeStyle=c;k.lineWidth=3.5;yuv(ox+x*TW+1+p,oy+y*TH+1+p,TW-2-2*p,TH-2-2*p,9);k.stroke()};
   function tahta(){k.clearRect(0,0,CW,CH);k.save();if(sars>0)k.translate(Math.sin(zaman*70)*sars*8,Math.cos(zaman*61)*sars*6);
    k.fillStyle='#6b3a2a';yuv(ox-6,oy-6,TW*W+12,TH*H+14,12);k.fill();
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){k.fillStyle=(x+y)%2?'#d6b87c':'#ead3a0';k.fillRect(ox+x*TW,oy+y*TH,TW+.5,TH+.5);if(y<2||y>=H-2){k.fillStyle=y<2?'rgba(216,56,47,.13)':'rgba(47,127,208,.15)';k.fillRect(ox+x*TW,oy+y*TH,TW+.5,TH+.5)}}
    const s=M.kim(S),bn=ben();const hl=[];
    if(S.faz==='diz'&&!bot(s)&&sel!=null)for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(M.bolge(s,y)&&M.bos(S,x,y))kare(x,y,`rgba(255,224,122,${.55+Math.sin(zaman*5)*.2})`);
    if(S.faz==='oyna'&&acik&&kart!=null&&bn&&S.kh){const id=S.P[s].el[kart];if(id){const K=M.kart[id];if(mod&&mod.h!=null)for(const[x,y]of M.kartYer(S,s,id,S.U[mod.h]))kare(x,y,'rgba(255,224,122,.75)');else if(K.hedef!=='olu')for(const i of M.kartHedef(S,s,id)||[])hl.push([S.U[i].x,S.U[i].y,K.hedef==='dusman'?'#e0301e':'#2fae5a'])}}
    const a=sel!=null&&S.faz==='oyna'?S.U[sel]:null;
    if(a&&!a.olu&&acik&&!mesgul){kare(a.x,a.y,'rgba(255,255,255,.65)');
     if(a.s===s&&bn&&S.aks){const y=mod&&mod.y;if(y||!a.vd){const D=y?M.yet[y]:null,mn=D?D.men:M.men(a);if(mn>1||y)for(let yy=0;yy<H;yy++)for(let x=0;x<W;x++)if(!S.eng[yy*W+x]&&M.uzak(a,{x,y:yy})<=mn&&M.uzak(a,{x,y:yy})&&(D&&(D.asar||D.sicra)||M.gor(S,a,{x,y:yy})))kare(x,yy,D&&D.hedef!=='dusman'?'rgba(70,180,100,.3)':'rgba(224,80,40,.2)')}
      if(!y)for(const i of M.yollar(S,a).keys())nokta(i%W,Math.floor(i/W),'#fff6e3');
      for(const i of M.hedefler(S,a,y)){const q=i==='b'?{x:BEY[1-s][0],y:BEY[1-s][1]}:S.U[i];hl.push([q.x,q.y,y&&M.yet[y].hedef!=='dusman'?'#2fae5a':'#e0301e'])}
      if(!y&&M.cesmede(S,a))hl.push([S.ces.x,S.ces.y,'#22b8d8'])}
     else if(a.s!==s||!bn)for(const i of M.yollar(S,{...a,don:0,kos:0}).keys())nokta(i%W,Math.floor(i/W),'rgba(224,90,60,.65)')}
    hl.forEach(q=>halka(...q));
    /* derinlik sırasıyla çiz */
    const ustte=[];const D=[];for(let i=0;i<W*H;i++)if(S.eng[i])D.push([Math.floor(i/W)-.05,()=>dik(resim('e'+S.eng[i],M.engel[S.eng[i]]),i%W,Math.floor(i/W),1.02)]);
    if(S.ces)D.push([S.ces.y,()=>{dik(resim('ces',M.cesmeCiz),S.ces.x,S.ces.y,1.02);k.fillStyle='rgba(143,227,255,.9)';for(let i=0;i<3;i++){const t=(zaman*.8+i/3)%1;k.beginPath();k.arc(X(S.ces.x)+Math.sin(i*2.4+zaman)*TW*.25,Y(S.ces.y)-t*TH*.8,2.4*(1-t)+1,0,7);k.fill()}}]);
    for(const b of[0,1])D.push([BEY[b][1],()=>{const t=an.find(q=>q.t==='beyt'&&q.s===b&&q.b<=zaman),dx=t?Math.sin(zaman*50)*4:0;const o=S.P[b].bey<=0;k.globalAlpha=o?.35:1;const g=resim('bey'+b,M.beyCiz(b,!b),72,90);const hh=Math.min(TH*1.45,TW*1.3),w=hh*.8;if(g.complete)k.drawImage(g,X(BEY[b][0])-w/2+dx,Y(BEY[b][1])+TH*.46-hh,w,hh);k.globalAlpha=1;if(S.P[b].bk){k.strokeStyle='#ffe07a';k.lineWidth=3;k.beginPath();k.ellipse(X(3),Y(BEY[b][1])-TH*.1,w*.62,hh*.55,0,0,7);k.stroke()}}]);
    for(const u of S.U){if(u.x<0&&!an.some(q=>q.u===u.i&&(q.t==='ol'||q.t==='hamle')))continue;const g=gorsel(u);let x=u.x,y=u.y,dx=0,dy=0,al=1,z=0;
     for(const q of an){if(q.u!==u.i)continue;const t=(zaman-q.b)/q.s;
      if(q.t==='git'){const n=q.yol.length-1,f=clamp(t,0,1)*n,i=Math.min(Math.floor(f),n-1),r=f-i,A=q.yol[i],B=q.yol[i+1];x=A[0]+(B[0]-A[0])*r;y=A[1]+(B[1]-A[1])*r;z=q.sicra?Math.sin(clamp(t,0,1)*Math.PI)*TH*.9:Math.abs(Math.sin(r*Math.PI))*TH*.08;if(t<1)break}
      else if(q.t==='hamle'&&t>=0&&t<=1){const r=Math.sin(t*Math.PI)*.42;dx=clamp(q.x-q.fx,-1,1)*r*TW;dy=clamp(q.y-q.fy,-1,1)*r*TH}
      else if(q.t==='titre'&&t>=0&&t<=1)dx=Math.sin(t*22)*4;
      else if(q.t==='ol'){x=q.x;y=q.y;al=clamp(1-t,0,1);z=clamp(t,0,1)*TH*.4}}
     if(x<0)continue;D.push([y,()=>birim(u,g,x,y,dx,dy-z,al)]);if(al===1)ustte.push(()=>gosterge(u,g,x,y,dx,dy-z))}
    D.sort((p,q)=>p[0]-q[0]).forEach(q=>q[1]());ustte.forEach(f=>f());
    for(const q of an){const t=(zaman-q.b)/q.s;if(t<0||t>1)continue;if(q.t==='ok'){const r=Math.min(1,t*1.35),x=X(q.fx)+(X(q.x)-X(q.fx))*r,y=Y(q.fy)+(Y(q.y)-Y(q.fy))*r-Math.sin(r*Math.PI)*TH*.6-TH*.2;const c=q.dost?'#7ee08a':{simsek:'#ffe85a',dondur:'#aeeaff',zehir:'#7fd05a',humbara:'#2b2733'}[q.k]||'#fff6e3';k.fillStyle=c;k.strokeStyle='rgba(43,29,42,.7)';k.lineWidth=2;k.beginPath();k.arc(x,y,q.k?8:5,0,7);k.fill();k.stroke()}
     else if(q.t==='patla'){k.fillStyle=`rgba(255,140,40,${.7*(1-t)})`;k.beginPath();k.ellipse(X(q.x),Y(q.y),TW*1.5*t,TH*1.5*t,0,0,7);k.fill()}}
    k.textAlign='center';k.textBaseline='middle';for(const q of yazi){const t=(zaman-q.b)/1.05;if(t<0||t>1||q.x<0)continue;k.font=`400 ${Math.min(19,TW*.38)}px Paytone,sans-serif`;k.globalAlpha=t>.7?(1-t)/.3:1;const w=k.measureText(q.m).width/2+5;const x=clamp(X(q.x),w,CW-w),y=Math.max(14,Y(q.y)-TH*.45-t*TH*.6);k.lineWidth=5;k.lineJoin='round';k.strokeStyle='#2b1d2a';k.strokeText(q.m,x,y);k.fillStyle=q.c;k.fillText(q.m,x,y);k.globalAlpha=1}
    k.restore()}
   const dik=(g,x,y,o)=>{const hh=Math.min(TH*1.3*o,TW*1.19*o),w=hh*64/76;if(g.complete)k.drawImage(g,X(x)-w/2,Y(y)+TH*.47-hh,w,hh)};
   function birim(u,g,x,y,dx,dy,al){k.globalAlpha=al*(u.giz?.5:1);const hh=Math.min(TH*1.28,TW*1.17),w=hh*64/76,cx=X(x)+dx,by=Y(y)+TH*.36+dy;const m=resim(u.id+u.s,M.figur(u.id,u.s));if(m.complete)k.drawImage(m,cx-w/2,by-hh+2,w,hh);
    if(u.don){k.fillStyle='rgba(160,230,255,.6)';yuv(cx-w*.42,by-hh*.92,w*.84,hh*.94,8);k.fill();k.strokeStyle='#fff';k.lineWidth=1.5;k.stroke()}
    k.globalAlpha=1}
   function gosterge(u,g,x,y,dx,dy){g.can+=(u.can-g.can)*.16;if(Math.abs(g.can-u.can)<.05)g.can=u.can;
    const bw=TW*.8,bh=Math.max(10,Math.min(13,TH*.26)),bx=X(x)+dx-bw/2,yy=Y(y)+dy+TH*.47-bh;k.fillStyle='#2b1d2a';yuv(bx,yy,bw,bh+1,4);k.fill();const r=g.can/u.max;if(r>0){k.fillStyle=u.can/u.max>.5?'#37a552':u.can/u.max>.25?'#d98a1a':'#d8322a';yuv(bx+1.5,yy+1.5,Math.max(3,(bw-3)*r),bh-4,2.5);k.fill()}k.fillStyle='#57a8ff';k.fillRect(bx+2,yy+bh-2,(bw-4)*u.mn/u.mm,2);
    k.font=`800 ${bh-1}px Figtree,sans-serif`;k.textAlign='center';k.textBaseline='middle';k.fillStyle='#fff';k.strokeStyle='#2b1d2a';k.lineWidth=2.5;k.strokeText(u.can,bx+bw/2,yy+bh/2-.5);k.fillText(u.can,bx+bw/2,yy+bh/2-.5);
    const im=[];if(u.kal)im.push(['#2f7fd0',u.kal]);if(u.zeh)im.push(['#3f8a2a',u.zeh]);if(u.kos)im.push(['#6d6680','×']);if(u.gk+u.gt)im.push(['#c4591a','+'+(u.gk+u.gt)]);im.forEach(([c,t],i)=>{const q=Math.min(8.5,TW*.17),ix=X(x)+dx+TW*.36,iy=Y(y)+dy-TH*.62+i*q*1.9+q;k.fillStyle=c;k.strokeStyle='#fff';k.lineWidth=1.5;k.beginPath();k.arc(ix,iy,q,0,7);k.fill();k.stroke();k.fillStyle='#fff';k.font=`800 ${q*1.25}px Figtree,sans-serif`;k.fillText(t,ix,iy+.5)});
    if(ben()&&acik&&u.s===S.sira&&S.aks&&!u.don&&sel===null&&kart===null&&(!u.vd)){k.fillStyle='#fff6e3';const q=Y(y)-TH*.95+Math.sin(zaman*4)*2;k.strokeStyle='#2b1d2a';k.lineWidth=1.5;k.beginPath();k.moveTo(X(x)-5,q);k.lineTo(X(x)+5,q);k.lineTo(X(x),q+7);k.closePath();k.fill();k.stroke()}}
   ctx.loop(dt=>{zaman+=dt;if(sars>0)sars-=dt;for(let i=an.length-1;i>=0;i--)if(zaman>an[i].b+an[i].s)an.splice(i,1);for(let i=yazi.length-1;i>=0;i--)if(zaman>yazi[i].b+1.1)yazi.splice(i,1)},()=>{if(!kok.classList.contains('secim'))tahta()});
   ctx._t={S,X,Y,dokun,M,ben:()=>ben(),cv};
   sonra()}
 }});
}
