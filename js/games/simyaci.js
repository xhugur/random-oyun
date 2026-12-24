'use strict';
{
const sv=b=>'<svg viewBox="0 0 64 64">'+b+'</svg>';
/* özel çizimler */
const Z={un:sv('<path d="M14 24c-6 12-6 30 2 34h32c8-4 8-22 2-34z" fill="#f4ead2" stroke="#b9a87e" stroke-width="3"/><path d="M18 24c4-4 0-10-2-14h32c-2 4-6 10-2 14z" fill="#e6d5ac" stroke="#b9a87e" stroke-width="3"/><path d="M32 32v18M26 38l6 5 6-5" stroke="#d8a02f" stroke-width="4" fill="none"/>'),
hamur:sv('<path d="M8 44c0-16 10-26 24-26s24 10 24 26c0 8-10 10-24 10S8 52 8 44z" fill="#f2deb0" stroke="#c9a86a" stroke-width="3"/><path d="M20 32c4-4 8-5 12-5" stroke="#fff6df" stroke-width="5" fill="none" stroke-linecap="round"/>'),
susam:sv('<g fill="#f0d79a" stroke="#c9a05a" stroke-width="2"><ellipse cx="20" cy="22" rx="6" ry="9"/><ellipse cx="40" cy="18" rx="6" ry="9" transform="rotate(40 40 18)"/><ellipse cx="32" cy="38" rx="6" ry="9" transform="rotate(-30 32 38)"/><ellipse cx="50" cy="42" rx="6" ry="9"/><ellipse cx="14" cy="48" rx="6" ry="9" transform="rotate(60 14 48)"/></g>'),
simit:sv('<circle cx="32" cy="32" r="19" fill="none" stroke="#8a4b1c" stroke-width="15"/><circle cx="32" cy="32" r="19" fill="none" stroke="#c8762c" stroke-width="10"/><g fill="#ffe9b8"><circle cx="32" cy="12" r="2"/><circle cx="46" cy="18" r="2"/><circle cx="52" cy="33" r="2"/><circle cx="44" cy="47" r="2"/><circle cx="30" cy="52" r="2"/><circle cx="16" cy="45" r="2"/><circle cx="12" cy="30" r="2"/><circle cx="19" cy="17" r="2"/></g>'),
cay:sv('<ellipse cx="32" cy="55" rx="22" ry="6" fill="#fff" stroke="#c9402f" stroke-width="3"/><path d="M20 10h24c0 12-6 14-6 20s6 8 5 18c0 5-22 5-22 0-1-10 5-12 5-18s-6-8-6-20z" fill="#d9efff" stroke="#9bb8cc" stroke-width="2"/><path d="M21 16h22c-1 8-5 10-5 14s6 8 4 17c-2 3-18 3-20 0-2-9 4-13 4-17s-4-6-5-14z" fill="#b5341a"/>'),
komur:sv('<path d="M10 40l8-18 16-8 18 10 4 20-14 12H20z" fill="#3a3440"/><path d="M18 22l16-8 6 14-14 8z" fill="#5d5566"/>'),
baklava:sv('<path d="M32 12l24 16-24 16L8 28z" fill="#e0a03a"/><path d="M8 28l24 16v12L8 40zM56 28L32 44v12l24-16z" fill="#a8621c"/><path d="M8 34l24 16 24-16" stroke="#f0c878" stroke-width="3" fill="none"/><ellipse cx="32" cy="27" rx="10" ry="5" fill="#7fb04a"/>'),
hali:sv('<path d="M8 14h48v36H8z" fill="#b3221f"/><path d="M14 20h36v24H14z" fill="#24507a"/><path d="M32 22l14 10-14 10-14-10z" fill="#f0b632"/><path d="M32 27l7 5-7 5-7-5z" fill="#b3221f"/><path d="M8 10v4M16 10v4M24 10v4M32 10v4M40 10v4M48 10v4M56 10v4M8 50v5M16 50v5M24 50v5M32 50v5M40 50v5M48 50v5M56 50v5" stroke="#f4ead2" stroke-width="3"/>'),
ucan:sv('<ellipse cx="18" cy="52" rx="14" ry="6" fill="#cfe0f0"/><ellipse cx="44" cy="56" rx="12" ry="5" fill="#cfe0f0"/><path d="M4 34c10-12 20 4 30-6s16-10 26-8l-6 18c-10-2-16 0-26 8S12 40 8 48z" fill="#b3221f"/><path d="M14 35c6-3 14 4 22-3s12-7 18-7l-3 8c-8-1-13 2-20 7s-14 0-19 2z" fill="#f0b632"/><circle cx="32" cy="16" r="6" fill="#f2c9a0"/><path d="M24 14c0-10 16-10 16 0z" fill="#24507a"/><path d="M24 32c0-14 16-14 16-3z" fill="#4f9a5a"/>'),
cini:sv('<path d="M8 8h48v48H8z" fill="#fdf6e6" stroke="#2f7fb0" stroke-width="4"/><path d="M32 14c8 8 8 14 0 18-8-4-8-10 0-18zM32 50c-8-8-8-14 0-18 8 4 8 10 0 18zM14 32c8-8 14-8 18 0-4 8-10 8-18 0zM50 32c-8 8-14 8-18 0 4-8 10-8 18 0z" fill="#2f7fb0"/><circle cx="32" cy="32" r="5" fill="#c9402f"/>'),
peri:sv('<path d="M10 58l6-30h14l5 30z" fill="#e6c79a"/><path d="M36 58l4-22h11l5 22z" fill="#d9b482"/><path d="M12 28L23 8l11 20z" fill="#8a6a55"/><path d="M36 37l9-15 10 15z" fill="#7a5a48"/><path d="M20 44h6v8h-6z" fill="#8a6a55"/>'),
fili:sv('<path d="M32 56V30" stroke="#5d8a3f" stroke-width="6" stroke-linecap="round"/><path d="M32 34C14 34 10 22 10 14c14 0 22 6 22 20zM32 30c0-14 8-20 22-20 0 12-6 20-22 20z" fill="#7fc04f"/><path d="M16 58h32" stroke="#8a5a34" stroke-width="7" stroke-linecap="round"/>'),
toprak:sv('<path d="M6 46c4-14 14-24 26-24s22 10 26 24c0 8-52 8-52 0z" fill="#8a5a34"/><path d="M16 40c4-8 10-12 16-12" stroke="#b07a48" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="40" cy="42" r="3" fill="#5d3a20"/><circle cx="26" cy="46" r="3" fill="#5d3a20"/>'),
camur:sv('<path d="M6 44c0-10 10-10 12-18s20-8 24 0 16 8 16 18-52 12-52 0z" fill="#6b4a30"/><ellipse cx="28" cy="36" rx="8" ry="4" fill="#8f6a48"/><ellipse cx="44" cy="46" rx="6" ry="3" fill="#8f6a48"/>'),
kum:sv('<path d="M4 50c10-4 14-22 26-22s18 18 30 22z" fill="#f0cf86"/><path d="M18 46c6-10 10-12 14-12" stroke="#fff0c4" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="40" cy="44" r="2" fill="#c9a05a"/><circle cx="30" cy="46" r="2" fill="#c9a05a"/>'),
tas:sv('<path d="M8 44l6-18 16-10 18 6 10 20-8 12H16z" fill="#9a96a6"/><path d="M14 26l16-10 18 6-14 12z" fill="#c4c0cf"/>'),
yogurt:sv('<path d="M8 28h48c0 18-10 28-24 28S8 46 8 28z" fill="#c9793a"/><ellipse cx="32" cy="28" rx="24" ry="9" fill="#fff" stroke="#e4ddd0" stroke-width="2"/><path d="M22 28q10-7 20 0" stroke="#ddd3c2" stroke-width="3" fill="none"/>'),
ayran:sv('<path d="M16 16h32l-4 40H20z" fill="#d98a4a"/><path d="M14 16c0-8 6-6 8-10 4 4 6-2 10 0 4-3 6 2 10 2 4 2 8 2 8 8z" fill="#fff"/><path d="M19 30h26" stroke="#a85f28" stroke-width="4"/>'),
goz:'🧿',tut:sv('<path d="M6 40h52c-4 16-48 16-52 0z" fill="#4aa3c9"/><path d="M22 40c0-14 20-14 20 0z" fill="#fff"/><path d="M40 12c6 0 8 8 2 12L34 38" stroke="#8a5a34" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M12 47h14M34 49h16" stroke="#d9efff" stroke-width="3" stroke-linecap="round"/>')};
/* kimlik|ad|resim|tarifler|bilmece */
const RAW=`su|Su|💧||
ates|Ateş|🔥||
toprak|Toprak|#toprak||
hava|Hava|💨||
buhar|Buhar|♨️|su+ates|Çaydanlığın ağzından kaçan şey.
camur|Çamur|#camur|su+toprak|Yağmurdan sonra paçaya bulaşan.
kum|Kum|#kum|toprak+hava|Rüzgâr toprağı ufaladı, kumsala serdi.
tas|Taş|#tas|toprak+ates|Yanardağın içi soğuyunca kalan.
gunes|Güneş|☀️|ates+hava|Göğe asılı en büyük ateş.
dere|Dere|🏞️|su+su|Sular birleşti, akmaya başladı.
deniz|Deniz|🌊|dere+su,dere+dere|Bütün derelerin son durağı.
bulut|Bulut|☁️|buhar+hava|Buhar göğe çıkınca ne olur?
yagmur|Yağmur|🌧️|bulut+su,bulut+dere|Şemsiye satıcısının en sevdiği.
simsek|Şimşek|⚡|bulut+ates,bulut+bulut|Önce ışığı gelir, sonra sesi.
kar|Kar|❄️|yagmur+hava,bulut+dag|Okulları tatil eden beyazlık.
gokkusagi|Gökkuşağı|🌈|yagmur+gunes|Yağmur ile güneş aynı anda.
filiz|Filiz|#fili|toprak+yagmur|Toprak yağmuru içti, başını çıkardı.
agac|Ağaç|🌳|filiz+su,filiz+toprak|Filiz su içti, büyüdü.
orman|Orman|🌲|agac+agac|Tek ağaçla olmaz.
cicek|Çiçek|🌸|filiz+gunes|Filiz güneşi görünce süslendi.
bugday|Başak|🌾|filiz+camur|Tarlada altın gibi sallanır.
komur|Kömür|#komur|agac+ates,orman+ates|Ağaç yandı, geriye bu kaldı.
dag|Dağ|⛰️|tas+tas|Taş üstüne taş, tepesi karlı.
tugla|Tuğla|🧱|camur+ates,camur+gunes|Çamuru pişirirsen duvarcı sevinir.
ev|Ev|🏠|tugla+tugla|Tuğlalar üst üste, içi sıcacık.
mahalle|Mahalle|🏘️|ev+ev|Komşuların olduğu yer.
sehir|Şehir|🏙️|mahalle+mahalle|Mahalleler birleşti, trafik başladı.
istanbul|İstanbul|🌉|sehir+deniz|İçinden deniz geçen şehir.
kale|Kale|🏰|ev+tas,ev+dag|Taştan ev, surları yüksek.
kizkulesi|Kız Kulesi|🗼|kale+deniz,istanbul+kale|Denizin ortasında nöbet tutar.
demir|Demir|🔩|tas+ates,dag+ates|Taşı eritince içinden çıkan.
altin|Altın|🥇|demir+gunes|Güneş renginde maden.
cam|Cam|🪟|kum+ates|Kum erir, saydam olur.
nazar|Nazar boncuğu|#goz|cam+deniz|Deniz mavisi cam, kem gözden korur.
lamba|Lamba|💡|cam+simsek|Şimşeği cama hapsettiler.
kumsaati|Kum saati|⏳|kum+cam|Zamanı tane tane döker.
canli|Canlı|🦠|deniz+simsek|Denize şimşek düştü, bir şey kıpırdadı.
balik|Balık|🐟|canli+deniz,canli+su|Canlıların yüzeni.
kus|Kuş|🐦|canli+hava|Canlıların uçanı.
koyun|Koyun|🐑|canli+cicek,canli+filiz|Otlakta me der.
kedi|Kedi|🐈|canli+ev|Evin asıl sahibi.
marti|Martı|🕊️|kus+deniz,kus+balik|Vapurda simit bekler.
ari|Arı|🐝|kus+cicek|Çiçekten çiçeğe vızıldar.
insan|İnsan|🧑|canli+camur,canli+toprak|Çamurdan yoğruldu derler.
esek|Eşek|🐴|koyun+dag|Yükü sırtında, inadı başında.
anka|Zümrüdüanka|🦅|kus+ates|Yanar, külünden yeniden doğar.
ejderha|Ejderha|🐉|anka+dag,balik+ates|Masal dağının ateş püskürteni.
bal|Bal|🍯|ari+cicek,ari+agac|Arıların kış azığı.
seker|Şeker|🍬|bal+ates|Tatlının kristali.
sut|Süt|🥛|koyun+su,koyun+insan|Sağılınca gelir.
yogurt|Yoğurt|#yogurt|sut+canli|Süt mayalandı, tuttu.
ayran|Ayran|#ayran|yogurt+su|Kebabın yanına köpüklü.
tuz|Tuz|🧂|deniz+ates|Deniz kurudu, tadı kaldı.
peynir|Peynir|🧀|sut+tuz|Tuzlu sütün katısı.
yun|Yün|🧶|koyun+hava|Koyunun kış montu.
hali|Halı|#hali|yun+cicek|Yünden dokunmuş çiçek bahçesi.
ucanhali|Uçan halı|#ucan|hali+hava|Masalların en rahat ulaşımı.
et|Et|🥩|koyun+ates|Kasabın vitrininde durur.
un|Un|#un|bugday+tas|Değirmen taşı başağı ezdi.
hamur|Hamur|#hamur|un+su|Yoğur yoğur, kıvamını bul.
ekmek|Ekmek|🍞|hamur+ates|Fırından sıcak çıkar.
susam|Susam|#susam|bugday+gunes|Simidin üstündeki minikler.
simit|Simit|#simit|hamur+susam,ekmek+susam|Susamlı halka, sabah sokakta satılır.
borek|Börek|🥧|hamur+peynir|Peynirli, kat kat.
lahmacun|Lahmacun|🍕|hamur+et|İnce hamur, kıymalı, limon sık.
kebap|Kebap|🍢|et+komur|Kömürün üstünde cızırdar.
doner|Döner|🥙|et+ekmek|Ekmek arası, yanında ayran.
turlu|Balık ekmek|🥪|balik+ekmek|Köprünün altında yenir.
baklava|Baklava|#baklava|hamur+bal,hamur+seker|Kırk kat, şerbetli.
lokum|Lokum|🍥|seker+cicek|Gül kokulu, tatlı ye tatlı konuş.
dondurma|Dondurma|🍨|sut+kar|Maraş’ın karı, keçinin sütü.
helva|Helva|🍮|un+seker|Un var, şeker var, yapsana!
findik|Fındık|🌰|agac+yagmur|Karadeniz’in yağmurunda yetişir.
zeytin|Zeytin|🫒|agac+deniz|Ege kıyısının ağacı.
sabun|Sabun|🧼|zeytin+komur|Zeytin yağı ile külden, ellerini yıka.
hamam|Hamam|🛁|ev+buhar|Buharla dolu ev, tellak içeride.
caydanlik|Çaydanlık|🫖|demir+su,demir+buhar|Ocakta fokurdayan demir.
cayyapragi|Çay yaprağı|🍃|filiz+dag|Rize’nin yamacında toplanır.
cay|Çay|#cay|caydanlik+cayyapragi,cayyapragi+buhar|İnce belli, tavşan kanı.
kahve|Kahve|☕|findik+ates,findik+komur|Kavrulmuş çekirdek, kırk yıl hatırı var.
fal|Kahve falı|🔮|kahve+insan|Fincanı kapat, neyse halin çıksın.
kahvalti|Kahvaltı|🍳|cay+simit,cay+peynir,simit+peynir|Çay var, yanına ne koysak?
kagit|Kâğıt|📄|agac+tas|Ağaç dövüldü, üstüne yazı yazılır.
kitap|Kitap|📖|kagit+insan,kagit+kagit|İnsan kâğıda derdini anlattı.
gece|Gece|🌌|gunes+deniz,gunes+dag|Güneş battı, geriye ne kaldı?
ay|Ay|🌙|gece+tas,gece+gunes|Gecenin taştan lambası.
yildiz|Yıldız|⭐|gece+ates,gece+lamba|Geceye serpilmiş ateşler.
masal|Masal|📚|kitap+gece|Bir varmış bir yokmuş, uyku vakti.
karagoz|Karagöz|🎭|masal+lamba|Perdede gölge, arkada ışık.
hoca|Nasreddin Hoca|👳|masal+esek,insan+esek|Eşeğe ters biner.
yatutarsa|Ya tutarsa|#tut|hoca+dere,hoca+yogurt|Göle maya çalan kim?
saz|Saz|🪕|agac+demir|Ağaç gövde, demir tel.
asik|Âşık|🎤|saz+insan|Sazı elinde, sözü dilinde.
davul|Davul|🥁|koyun+agac|Deri ile tahta, düğünde çalınır.
ask|Aşk|❤️|insan+insan,insan+cicek|İki kişilik bir duygu.
dugun|Düğün|💃|davul+ask,davul+insan|Davulsuz olmaz, sevda ister.
aile|Aile|👨‍👩‍👧|ask+ev|Sevda eve girince.
kardanadam|Kardan adam|⛄|kar+insan|Burnu havuç, güneşi sevmez.
cini|Çini|#cini|tugla+cicek,camur+cicek|Pişmiş toprakta açan çiçek.
peri|Peri bacası|#peri|dag+hava,dag+yagmur|Kapadokya’da rüzgârın heykeli.
balon|Balon|🎈|peri+ates,peri+hava|Kapadokya sabahında gökyüzünü süsler.
motor|Tren|🚂|demir+komur|Kömür yer, rayda gider, çuf çuf.
vapur|Vapur|⛴️|motor+deniz,motor+istanbul|Kadıköy’den kalkar.
dolmus|Dolmuş|🚐|motor+mahalle,motor+insan|Müsait bir yerde inecek var!
ucak|Uçak|✈️|motor+hava,motor+kus|Demirden kuş.
roket|Roket|🚀|ucak+ates,ucak+yildiz|Uçağa daha çok ateş verdiler.
uzayli|Uzaylı|👽|canli+yildiz,roket+ay|Başka bir yıldızın canlısı.
robot|Robot|🤖|demir+canli,demir+insan|Demirden canlı, bip bop.
telefon|Telefon|📱|robot+cam,cam+insan|Cebinde duran akıllı cam.
oyun|Oyun|🎮|telefon+insan,telefon+kedi|Telefonda en eğlenceli şey.
sokak|Oyun Sokağı|🏪|oyun+mahalle|Tanıdık bir yer. Tam da buradasın.
felsefe|Felsefe taşı|💎|altin+anka|Her simyacının aradığı: altın ile küllerinden doğan.`;
const IT=RAW.split('\n').map(l=>{const[id,ad,r,t,b]=l.split('|');return{id,ad,r:r[0]==='#'?Z[r.slice(1)]:r,t:t?t.split(',').map(q=>q.split('+')):[],b}}),BY={},TAR={};IT.forEach((x,i)=>{x.i=i;BY[x.id]=x});const key=(a,b)=>a<b?a+'+'+b:b+'+'+a;IT.forEach(x=>x.t.forEach(([a,b])=>{TAR[key(a,b)]=x.id}));
OS._sim={IT,BY,TAR,key};
ART.icon.simyaci=`<path d="M0 0h64v64H0z" fill="#e6d9f5"/><path d="M10 28h44c4 20-4 30-22 30S6 48 10 28z" fill="#3a2f4a"/><path d="M6 24h52v8H6z" fill="#554468"/><ellipse cx="32" cy="24" rx="22" ry="6" fill="#7fe08a"/><circle cx="22" cy="14" r="6" fill="#7fe08a"/><circle cx="38" cy="10" r="4" fill="#a8f0b0"/><circle cx="44" cy="18" r="3" fill="#7fe08a"/><path d="M18 58l-4 6M46 58l4 6" stroke="#2b1d2a" stroke-width="5"/>`;
OS.add({id:'simyaci',name:'Simyacı',cat:'Keşif',c:'#5a4378',d:'#3a2850',wall:'#cbb8e0',trim:'#3a2850',aw:'#4f9a5a',
 intro:`Su, ateş, toprak ve hava ile başla. İkişer ikişer kat, ${IT.length} şeyi keşfet.`,
 how:['Raftan iki şeye dokun, kazan onları karıştırır. Aynı şeyi iki kez de atabilirsin.','Bir şey seçince daha önce denediklerin soluklaşır. Aynı denemeyi iki kez yapmazsın.','Müşterinin bilmecesi o an yapabileceğin bir şeyi anlatır. Çözersen jeton kazanırsın.'],
 twist:['Tarifler bizim sokaktan: simit, tavşan kanı çay, Karagöz, hatta göle maya çalmak.','Körlemesine denemek yerine bilmecelerin peşinden gidersin.'],
 goals:['30 şey keşfet','70 şey keşfet','Felsefe taşını bul'],redoText:'Bütün keşiflerin silinir ve dört elementle yeniden başlarsın.',
 start(ctx){const S=ctx.saved||{k:['su','ates','toprak','hava'],d:{},o:null,oc:0};let a=null,busy=false,q='';ctx.save(S);
  ctx.css(`.smw{position:absolute;inset:0;display:flex;flex-direction:column;gap:9px;padding:8px 10px 0;max-width:560px;margin:0 auto}.sor{display:flex;gap:10px;align-items:center;background:#fff6df;color:#2b1d2a;border-radius:14px;padding:8px 10px 8px 12px;min-height:60px}.sor p{margin:0;flex:1;font-weight:700;font-size:15.5px;line-height:1.3}.sor .tool{min-width:62px;min-height:44px;padding:2px 10px}.skaz{position:relative;height:128px;flex:none;display:flex;align-items:center;justify-content:center;gap:8px}.sgo{width:78px;height:78px;border-radius:20px;background:#3a2850;display:grid;place-items:center;font-size:42px;line-height:1}.sgo svg{width:48px;height:48px}.sgo.dol{background:#fff6df}.skz{width:118px;height:118px}.skz svg{width:100%;height:100%;overflow:visible}.skz .k{transition:transform .18s;transform-origin:50% 90%}.skz.cal .k{transform:scale(1.08,.94)}.sson{position:absolute;inset:0;display:none;place-items:center;pointer-events:none;z-index:3}.sson.ac{display:grid}.sson div{background:#fff6df;color:#2b1d2a;border-radius:20px;padding:8px 22px 10px;text-align:center;font:400 20px/1.15 var(--disp);animation:sgel .4s cubic-bezier(.3,1.5,.6,1)}.sson i{display:block;font-style:normal;font-size:54px;line-height:1.15}.sson svg{width:58px;height:58px}@keyframes sgel{from{transform:scale(.2)}}.sson.yok div{font-size:17px;padding:10px 18px;background:#3a2850;color:#e8dcf5}
  .sraf{flex:1;min-height:0;overflow:auto;-webkit-overflow-scrolling:touch;display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:7px;align-content:start;padding:2px 0 16px}.sit{background:#fff6df;color:#2b1d2a;border-radius:13px;padding:7px 2px 6px;font-weight:700;font-size:13px;line-height:1.12;text-align:center;min-height:76px;position:relative}.sit i{display:block;font-style:normal;font-size:31px;line-height:1.2;height:38px}.sit svg{width:36px;height:36px;display:block;margin:0 auto}.sit.den{opacity:.35}.sit.sec{background:#ffd35c}.sit.bit{background:#cfbfe2}.sit.yen::after{content:"";position:absolute;right:6px;top:6px;width:9px;height:9px;border-radius:9px;background:#d8432f}`);
  const has=id=>S.k.includes(id);/* yapılabilecek ama henüz bulunmamışlar */const can=()=>IT.filter(x=>!has(x.id)&&x.t.some(([p,r])=>has(p)&&has(r)));const done=id=>S.k.every(o=>S.d[key(id,o)]);
  const w=h('div.smw'),or=h('div.sor'),op=h('p'),oh=h('button.tool',{html:ART.ui.bulb+'<span>3</span>','aria-label':'İpucu, 3 jeton'}),kz=h('div.skaz'),g1=h('button.sgo',{'aria-label':'Kazandaki ilk malzeme',on:{click(){if(busy||!a)return;a=null;sfx('tap');ui()}}}),g2=h('div.sgo'),pot=h('div.skz',{html:svg(64,64,`<g class="k"><path d="M8 28h48c4 22-6 32-24 32S4 50 8 28z" fill="#2b2036"/><path d="M4 23h56v8H4z" fill="#4b3a62"/><ellipse cx="32" cy="23" rx="24" ry="6" fill="#6fd07c"/><circle cx="22" cy="19" r="4" fill="#a8f0b0"/><circle cx="38" cy="18" r="5" fill="#8fe39a"/></g><g fill="#a8f0b0"><circle cx="26" cy="9" r="3"><animate attributeName="cy" values="16;-4" dur="2.2s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="2.2s" repeatCount="indefinite"/></circle><circle cx="42" cy="9" r="2.4"><animate attributeName="cy" values="16;-2" dur="1.7s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.7s" repeatCount="indefinite"/></circle></g>`)}),son=h('div.sson'),raf=h('div.sraf.scrolly');
  or.append(op,oh);kz.append(g1,pot,g2,son);w.append(or,kz,raf);ctx.stage.append(w);
  const cells={};const cell=id=>{const x=BY[id];if(!cells[id])cells[id]=h('button.sit',{html:`<i>${x.r}</i>${x.ad}`,on:{click(){tap(id)}}});return cells[id]};
  const order=()=>{if(S.o&&!has(S.o))return;const L=can();if(!L.length){S.o=null;return}/* kolaydan başla */L.sort((p,r)=>p.i-r.i);S.o=pick(L.slice(0,4)).id};
  const ui=()=>{order();ctx.hud([['Keşif',S.k.length+'/'+IT.length],['Sipariş',S.oc],['Jeton',OS.db.jeton]]);op.textContent=S.o?'“'+BY[S.o].b+'”':'Keşfedecek bir şey kalmadı. Kazan artık senin.';oh.style.display=S.o?'':'none';oh.disabled=OS.db.jeton<3;
   g1.innerHTML=a?BY[a].r:'';g1.classList.toggle('dol',!!a);g2.innerHTML='';g2.classList.remove('dol');const L=[...S.k].reverse(),bit=new Set(L.filter(id=>!IT.some(x=>!has(x.id)&&x.t.some(t=>t.includes(id)))));L.sort((p,r)=>bit.has(p)-bit.has(r));
   const el=L.map(id=>{const c=cell(id);c.classList.toggle('sec',a===id);c.classList.toggle('den',!!a&&!!S.d[key(a,id)]);c.classList.toggle('bit',bit.has(id));c.classList.toggle('yen',id===S.y);return c});if(el.length!==raf.children.length||el.some((c,i)=>raf.children[i]!==c))raf.replaceChildren(...el);ctx.save(S)};
  const show=(html,ms,cls)=>{son.className='sson ac'+(cls||'');son.innerHTML=`<div>${html}</div>`;ctx.after(ms,()=>{son.className='sson'})};
  const tap=id=>{if(busy||ctx.paused)return;if(id===S.y)S.y=null;if(!a){a=id;sfx('pick');return ui()}const k=key(a,id),r=TAR[k];const old=S.d[k];S.d[k]=1;g2.innerHTML=BY[id].r;g2.classList.add('dol');pot.classList.add('cal');setTimeout(()=>pot.classList.remove('cal'),200);
   if(r&&!has(r)){busy=true;sfx('pour');ctx.after(380,()=>{S.k.push(r);S.y=r;const ord=S.o===r;let t=`<i>${BY[r].r}</i>${BY[r].ad}`;if(ord){S.oc++;ctx.jeton(3);t+='<br><span style="font-size:15px;color:#4f7a35">Müşteri memnun, +3 jeton</span>';S.o=null}sfx(ord?'great':'good');show(t,ord?1300:950);a=null;const n=S.k.length;ctx.best(n);if(n>=30)ctx.star(0);if(n>=70)ctx.star(1);if(r==='felsefe')ctx.star(2);ui();raf.scrollTop=0;ctx.after(ord?1100:750,()=>{busy=false;if(r==='felsefe'||n===IT.length)ctx.end({title:n===IT.length?'Kazan boşaldı':'Felsefe taşı senin',text:n===IT.length?'Bulunacak her şeyi buldun. Sokağın baş simyacısı sensin.':`${n} şey keşfettin, ${IT.length-n} şey daha var.`,jeton:n===IT.length?60:30,again:'Kazana dön',next(){ctx.restart()}})})})}
   else{sfx(r?'tap':'bad');show(r?`Bu ${BY[r].ad} olur, sende var`:old?'Bunu denemiştin, olmuyor':'Bir şey çıkmadı',650,'.yok'.replace('.',' '));ctx.after(260,()=>ui())}};
  oh.addEventListener('click',()=>{if(busy||!S.o||OS.db.jeton<3)return;const t=BY[S.o].t.find(([p,r])=>has(p)&&has(r));OS.db.jeton-=3;a=null;OS.persist();sfx('good');tap(t[0]);OS.toast(`${BY[t[0]].ad} kazanda. Yanına ne gider?`)});
  ui();ctx._S=S;ctx._tap=tap;
 }});
}
