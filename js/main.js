'use strict';
{
const SOKAK=[['Çarşı',1],['Macera',2]].map(([n,k])=>({n,g:OYUNLAR.filter(o=>o.sokak===k).map(o=>OS.games.find(g=>g.id===o.ad)).filter(Boolean)})).filter(s=>s.g.length);
OS.games=SOKAK.flatMap(s=>s.g);
/* çini desenleri CSS değişkeni olarak bir kez üretilir */
['#1e6fb8','#1f9384','#d8503c'].forEach((c,i)=>document.documentElement.style.setProperty('--t'+i,`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="${['#dfeefa','#dcf5ee','#ffe9dc'][i]}" d="M0 0h64v64H0z"/><g>${[ART.cini(c),`<path d="M0 0h20A20 20 0 0 1 0 20zM64 0v20A20 20 0 0 1 44 0zM0 64V44a20 20 0 0 1 20 20zM64 64H44a20 20 0 0 1 20-20z" fill="${c}"/><circle cx="32" cy="32" r="16" fill="${c}"/><circle cx="32" cy="32" r="7" fill="#dcf5ee"/>`,`<path d="M32 2l30 30-30 30L2 32z" fill="${c}"/><path d="M32 16c4 8 8 12 16 16-8 4-12 8-16 16-4-8-8-12-16-16 8-4 12-8 16-16z" fill="#ffe9dc"/>`][i]}</g><path d="M0 0h64v64H0z" fill="none" stroke="${c}" stroke-width="5"/></svg>`)}")`));
const app=$('#app'),street=h('main.street');app.append(street);
/* günün saatine göre gökyüzü */
const hr=new Date().getHours();const sky=hr>=6&&hr<17?['#4fb3bf','#ffe2ab']:hr>=17&&hr<20?['#f58b6c','#ffd9a0']:['#5b3f7a','#f08f78'];
document.documentElement.style.setProperty('--sky1',sky[0]);document.documentElement.style.setProperty('--sky2',sky[1]);
const jt=h('span'),st=h('span'),wrap=h('div.wrap');
const top=h('div.top',{html:ART.sky});
top.append(h('div.bar',[h('div.pill',{'aria-label':'Yıldız',html:ART.star}),h('div.pill',{'aria-label':'Jeton',html:ART.jeton}),h('span.sp'),h('button.pill.ic',{'aria-label':'Ayarlar',html:ART.ui.gear,on:{click(){sfx('tap');settings()}}})]),
 h('h1.logo','Oyun Sokağı'),h('div.cta',h('button.btn',{html:ART.ui.dice+'Rastgele oyna',on:{click(){sfx('good');const c=OS.games.filter(g=>g.id!==OS.db.last);OS.open(pick(c).id)}}})),
 h('div.gec',SOKAK.length>1?SOKAK.map((s,i)=>h('button',{on:{click(){sfx('tap');const e=$('#sk'+i);street.scrollTo({top:i?e.offsetTop:0,behavior:'smooth'})}}},s.n+' · '+s.g.length)):null));
top.querySelectorAll('.pill')[0].append(st);top.querySelectorAll('.pill')[1].append(jt);
const rows=h('div'),foot=h('div.foot');wrap.append(top,rows,foot);street.append(wrap);
const DECO=[['agac',0,'left:2%'],['kedi',0,'left:47%;bottom:34px'],['lamba',1,'left:46.5%'],['bisiklet',1,'left:8%'],['araba',2,'right:4%'],['bank',3,'left:5%'],['tramvay',4,'right:6%;bottom:12px'],['kedi',4,'left:12%;bottom:34px'],['lamba',4,'left:3%'],['lamba',6,'left:46.5%'],['agac',7,'right:2%'],['lamba',8,'left:3%'],['kedi',9,'left:60%;bottom:34px'],['lamba',10,'left:46.5%'],['bisiklet',11,'left:10%']];
OS.refresh=()=>{jt.textContent=OS.db.jeton.toLocaleString('tr-TR');st.textContent=OS.totalStars()+'/'+OS.games.length*3;
 rows.replaceChildren();let n=0;SOKAK.forEach((sk,si)=>{const sec=h('section.sok'+(si?'.gece':''),{id:'sk'+si});if(si)sec.append(h('div.tabela',[h('h2',sk.n+' Sokağı'),h('p','Yola, denize, yer altına ve uzaya açılan dükkânlar')]));
  for(let i=0;i<sk.g.length;i+=2,n++){const r=h('div.row');sk.g.slice(i,i+2).forEach((g,k)=>r.append(h('button.shop',{'aria-label':`${g.name}, ${g.cat}, ${OS.starCount(g.id)} yıldız`,html:ART.shop(g,n*3+k*2+n%2),on:{click(){sfx('good');OS.open(g.id)}}})));
  const p=h('div.pave');DECO.forEach(d=>{if(d[1]===n&&OS.db.deco.includes(d[0])){const D=ART.deco.find(x=>x.id===d[0]);p.append(h('div.deco',{style:d[2]+`;width:${D.w}px`,html:D.s}))}});sec.append(r,p)}rows.append(sec)});
 const ob=top.querySelector('.bal');ob&&ob.remove();if(OS.db.deco.includes('balon')){const D=ART.deco.find(x=>x.id==='balon');top.append(h('div.bal',{style:'position:absolute;left:4%;bottom:44px;width:62px;z-index:1',html:D.s}))}
 foot.replaceChildren(h('h2','Sokağı süsle'),h('p','Oyunlardan kazandığın jetonlarla sokağa yeni şeyler koy.'),h('div.items',ART.deco.map(D=>{const own=OS.db.deco.includes(D.id);return h('div.item',{html:D.s+`<span>${D.n}</span>`},own?h('div.own','Sokakta'):h('button',{disabled:OS.db.jeton<D.p,'aria-label':`${D.n}, ${D.p} jeton`,html:ART.jeton+D.p,on:{click(){if(OS.db.jeton<D.p)return;OS.db.jeton-=D.p;OS.db.deco.push(D.id);OS.persist();sfx('great');const y=street.scrollTop;OS.refresh();street.scrollTop=y;OS.toast(D.n+' sokağa geldi')}}}))})))};
const settings=()=>{const sw=h('button.sw',{role:'switch','aria-checked':String(OS.db.sound),'aria-label':'Ses',on:{click(){OS.db.sound=!OS.db.sound;sw.setAttribute('aria-checked',OS.db.sound);OS.persist();sfx('good')}}});
 const s=OS.sheet([h('h2','Ayarlar'),h('div.set',[h('span','Ses'),sw]),h('p',{style:'text-align:left;font-size:15px'},'iPhone sessizdeyken oyun sesi de susar. Bütün ilerleme yalnızca bu telefonda saklanır.'),
  h('div.btns',[!standalone()?h('button.btn.w',{on:{click(){s.close();howto()}}},'Ana ekrana ekle'):null,h('button.btn.w',{on:{click(){s.close();OS.confirm('Her şey silinsin mi?','Yıldızlar, jetonlar, rekorlar ve yarım kalan oyunlar silinir. Geri alınamaz.','Hepsini sil',()=>{OS.db.g={};OS.db.jeton=0;OS.db.deco=[];OS.flush();OS.refresh()})}}},'İlerlemeyi sıfırla'),h('button.btn',{on:{click(){s.close()}}},'Tamam')])])};
/* ana ekrana ekleme */
const standalone=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const framed=(()=>{try{return self!==top_()}catch(e){return true}})();function top_(){return window.top}
const howto=()=>{const s=OS.sheet([h('h2','Ana ekrana ekle'),h('p','Oyun tam ekran açılır ve internetsiz de çalışır.'),h('ul',(ios?['Sayfayı Safari’de aç.','Paylaş düğmesine dokun (kutudan çıkan ok). Göremiyorsan önce alttaki üç noktaya dokun.','Listeden “Ana Ekrana Ekle”yi seç, sonra “Ekle” de.','Ana ekrandaki Oyun Sokağı simgesinden oyna. İlerleme orada ayrı tutulur.']:['Tarayıcının menüsünü aç.','“Ana ekrana ekle” ya da “Uygulamayı yükle”yi seç.']).map(t=>h('li',t))),h('div.btns',h('button.btn',{on:{click(){s.close()}}},'Tamam'))])};
if(!standalone()&&!framed&&(OS.db.install||0)<3){const b=h('div.inst',[h('div',{style:'flex:1'},[h('b','Uygulama gibi oyna'),h('span','Ana ekrana eklersen tam ekran ve internetsiz çalışır.'),h('div',{style:'margin-top:10px'},h('button.btn',{style:'width:auto;height:auto;background:var(--red);border-radius:14px',on:{click(){howto()}}},'Nasıl eklenir?'))]),h('button',{'aria-label':'Kapat',on:{click(){OS.db.install=(OS.db.install||0)+1;OS.persist();b.remove()}}},'✕')]);app.append(b)}
OS.refresh();
document.fonts&&document.fonts.load&&document.fonts.load('16px Paytone','ağış');
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
if('serviceWorker'in navigator&&!framed&&location.protocol==='https:'||location.hostname==='localhost')try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
}
