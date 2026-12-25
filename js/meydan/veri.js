'use strict';
/* Er Meydanı verisi: karakterler, yetenekler ve kartlar. Denge ayarlarının hepsi bu dosyada. */
const MEYDAN={};
{
/* can, mana (en çok), hiz: bir ilerlemede kare, vur: hasar, men: menzil, yet: yetenek */
MEYDAN.kisi={
 pehlivan:{ad:'Pehlivan',rol:'Tank',can:15,mana:4,hiz:1,vur:3,men:1,yet:'elense'},
 kalkanci:{ad:'Kalkancı',rol:'Tank',can:14,mana:5,hiz:2,vur:2,men:1,yet:'siper'},
 yeniceri:{ad:'Yeniçeri',rol:'Yakın dövüş',can:12,mana:4,hiz:2,vur:4,men:1,yet:'cifte'},
 akinci:{ad:'Akıncı',rol:'Süvari',can:10,mana:4,hiz:3,vur:3,men:1,yet:'baskin'},
 golge:{ad:'Gölge',rol:'Suikastçı',can:8,mana:5,hiz:3,vur:3,men:1,yet:'sondarbe'},
 okcu:{ad:'Okçu',rol:'Uzakçı',can:8,mana:4,hiz:2,vur:3,men:3,yet:'nisan'},
 humbaraci:{ad:'Humbaracı',rol:'Uzakçı',can:9,mana:6,hiz:1,vur:2,men:3,yet:'humbara'},
 cazu:{ad:'Cazu',rol:'Büyücü',can:8,mana:7,hiz:2,vur:2,men:2,yet:'simsek'},
 ayaz:{ad:'Ayaz Ana',rol:'Büyücü',can:8,mana:7,hiz:2,vur:2,men:2,yet:'dondur'},
 yilanci:{ad:'Yılancı',rol:'Zehirci',can:9,mana:6,hiz:2,vur:2,men:2,yet:'zehir'},
 lokman:{ad:'Lokman',rol:'Şifacı',can:9,mana:6,hiz:2,vur:2,men:1,yet:'merhem'},
 dervis:{ad:'Derviş',rol:'Destek',can:11,mana:8,hiz:2,vur:2,men:1,yet:'nefes'}
};
/* hedef: dusman, dost (kendisi dahil), kendi. asar: engelin üstünden geçer. bey: rakip beye de vurur */
MEYDAN.yet={
 elense:{ad:'Elense',mana:2,hedef:'dusman',men:1,acik:'2 hasar verir ve 2 kare iter. Bir yere çarparsa 2 hasar daha alır.',
  et(M,S,u,h,ev){M.hasar(S,h,2,ev);M.it(S,h,Math.sign(h.x-u.x),Math.sign(h.y-u.y),2,ev)}},
 siper:{ad:'Siper',mana:2,hedef:'kendi',men:0,acik:'Kendisi ve yanındaki dostlar 3 kalkan kazanır.',
  et(M,S,u,h,ev){for(const d of M.canli(S,u.s))if(M.uzak(d,u)<=1)M.kalkan(S,d,3,ev)}},
 cifte:{ad:'Çifte Kılıç',mana:3,hedef:'dusman',men:1,bey:1,acik:'Yanındaki rakibe 7 hasar verir.',et(M,S,u,h,ev){M.hasar(S,h,7,ev)}},
 baskin:{ad:'Baskın',mana:2,hedef:'dusman',men:4,sicra:1,acik:'4 kare içindeki bir rakibin yanına sıçrar ve 3 hasar verir.',
  et(M,S,u,h,ev){const k=M.yani(S,u,h);if(k){ev.push({t:'git',u:u.i,yol:[[u.x,u.y],k],sicra:1});u.x=k[0];u.y=k[1]}M.hasar(S,h,3,ev)}},
 sondarbe:{ad:'Son Darbe',mana:3,hedef:'dusman',men:1,acik:'4 hasar verir. Canı yarının altındaysa 9 hasar verir.',
  et(M,S,u,h,ev){M.hasar(S,h,h.can*2<h.max?9:4,ev)}},
 nisan:{ad:'Keskin Nişan',mana:3,hedef:'dusman',men:5,asar:1,ok:1,acik:'5 kare öteden, engel tanımadan 5 hasar verir.',et(M,S,u,h,ev){M.hasar(S,h,5,ev)}},
 humbara:{ad:'Humbara',mana:3,hedef:'dusman',men:4,asar:1,ok:1,acik:'Hedefe ve yanındaki rakiplere 3 hasar verir. Engelleri aşar.',
  et(M,S,u,h,ev){M.alan(S,h,3,ev)}},
 simsek:{ad:'Şimşek',mana:3,hedef:'dusman',men:3,ok:1,acik:'4 hasar verir, 2 kare içindeki bir rakibe daha sekip 2 hasar verir.',
  et(M,S,u,h,ev){const o=M.canli(S,h.s).filter(d=>d!==h&&M.uzak(d,h)<=2).sort((a,b)=>M.uzak(a,h)-M.uzak(b,h)||a.can-b.can)[0];M.hasar(S,h,4,ev);if(o)M.hasar(S,o,2,ev)}},
 dondur:{ad:'Ayaz',mana:3,hedef:'dusman',men:3,ok:1,acik:'2 hasar verir ve dondurur. Donan karakter sıradaki turunda bir şey yapamaz.',
  et(M,S,u,h,ev){M.hasar(S,h,2,ev);M.don(h,ev)}},
 zehir:{ad:'Zehir',mana:2,hedef:'dusman',men:3,ok:1,acik:'Zehirler: 3 tur boyunca her tur başında 2 can götürür.',et(M,S,u,h,ev){M.zehirle(h,3,ev)}},
 merhem:{ad:'Merhem',mana:2,hedef:'dost',men:3,asar:1,acik:'3 kare içindeki bir dosta 5 can verir, zehri temizler.',et(M,S,u,h,ev){h.zeh=0;M.sifa(S,h,5,ev)}},
 nefes:{ad:'Nefes',mana:1,hedef:'dost',men:3,asar:1,acik:'3 kare içindeki bir dosta 2 can ve 3 mana verir.',baska:1,et(M,S,u,h,ev){M.sifa(S,h,2,ev);M.mana(h,3,ev)}}
};
MEYDAN.sinif=[{ad:'Çırak',adet:3,c:'#b07a4a'},{ad:'Kalfa',adet:2,c:'#8fa3b3'},{ad:'Usta',adet:1,c:'#e0a92c'},{ad:'Efsane',adet:0,c:'#9a4fd0'}];
MEYDAN.tip={sifa:{ad:'Şifa',c:'#3f9a5a'},guc:{ad:'Güçlendirme',c:'#d9772b'},buyu:{ad:'Büyü',c:'#7a55c7'},silah:{ad:'Silah',c:'#b23a3a'},savunma:{ad:'Savunma',c:'#3673b5'},hile:{ad:'Hile',c:'#2c8a8a'}};
/* hedef: dost, dusman, olu (düşen dost, sonra yer), isin (dost, sonra yer), yok */
const K=(ad,sinif,tip,hedef,acik,et)=>({ad,sinif,tip,hedef,acik,et});
MEYDAN.kart={
 sargi:K('Sargı Bezi',0,'sifa','dost','Bir karakterine 5 can verir.',(M,S,s,u,ev)=>M.sifa(S,u,5,ev)),
 sise:K('Mana Şişesi',0,'buyu','dost','Bir karakterine 4 mana verir.',(M,S,s,u,ev)=>M.mana(u,4,ev)),
 bileme:K('Bileme Taşı',0,'guc','dost','Bir karakterinin vuruşu bu tur 3 hasar artar.',(M,S,s,u,ev)=>M.guc(u,3,ev)),
 tahta:K('Tahta Kalkan',0,'savunma','dost','Bir karakterine 4 kalkan verir.',(M,S,s,u,ev)=>M.kalkan(S,u,4,ev)),
 cizme:K('Yedi Fersah Çizmesi',0,'hile','dost','Bir karakterin bu tur her ilerlemede 2 kare fazla gider.',(M,S,s,u,ev)=>{u.ht+=2;ev.push({t:'yazi',u:u.i,m:'Hız +2'})}),
 sapan:K('Sapan',0,'silah','dusman','Tahtadaki bir rakibe 3 hasar verir.',(M,S,s,u,ev)=>M.hasar(S,u,3,ev)),
 kilic:K('Çelik Kılıç',1,'silah','dost','Bir karakterinin vuruşu kalıcı olarak 2 hasar artar.',(M,S,s,u,ev)=>{u.gk+=2;ev.push({t:'yazi',u:u.i,m:'Hasar +2'})}),
 yay:K('Uzun Yay',1,'silah','dost','Bir karakterinin vuruş menzili kalıcı olarak 1 artar.',(M,S,s,u,ev)=>{u.mk+=1;ev.push({t:'yazi',u:u.i,m:'Menzil +1'})}),
 zirh:K('Zincir Zırh',1,'savunma','dost','Bir karakterin kalıcı olarak her darbeden 1 az hasar alır.',(M,S,s,u,ev)=>{u.zir+=1;ev.push({t:'yazi',u:u.i,m:'Zırh +1'})}),
 sofra:K('Toy Sofrası',1,'sifa','yok','Bütün karakterlerine 3 can verir.',(M,S,s,u,ev)=>M.canli(S,s).forEach(d=>M.sifa(S,d,3,ev))),
 serbet:K('Lohusa Şerbeti',1,'sifa','dost','Bir karakterine 6 can verir. Zehri, donmayı ve kösteği temizler.',(M,S,s,u,ev)=>{u.zeh=u.don=u.kos=0;M.sifa(S,u,6,ev)}),
 ates:K('Ateş Topu',1,'buyu','dusman','Tahtadaki bir rakibe 4 hasar verir, kalkanını yakar.',(M,S,s,u,ev)=>{u.kal=0;M.hasar(S,u,4,ev)}),
 poyraz:K('Poyraz',1,'buyu','dusman','Bir rakibi kendi beyine doğru 3 kare savurur, çarparsa 2 hasar alır.',(M,S,s,u,ev)=>M.it(S,u,0,s?1:-1,3,ev)),
 kostek:K('Köstek',1,'hile','dusman','Bir rakip sıradaki turunda ilerleyemez ve 2 mana kaybeder.',(M,S,s,u,ev)=>{u.kos=1;u.mn=Math.max(0,u.mn-2);ev.push({t:'yazi',u:u.i,m:'Köstek'})}),
 engerek:K('Engerek Zehri',1,'hile','dusman','Bir rakibi zehirler: 3 tur, her tur 2 can.',(M,S,s,u,ev)=>M.zehirle(u,3,ev)),
 davul:K('Mehter Davulu',1,'guc','yok','Bu tur 1 aksiyon daha kazanırsın.',(M,S,s,u,ev)=>{S.aks++;ev.push({t:'aks'})}),
 ikinci:K('İkinci Nefes',1,'guc','dost','Bir karakterin bu tur bir kez daha vurabilir ya da yeteneğini kullanabilir.',(M,S,s,u,ev)=>{u.vd=0;u.yd=[];u.bv=0;ev.push({t:'yazi',u:u.i,m:'Bir daha!'})}),
 hayat:K('Hayat Suyu',2,'sifa','olu','Düşen bir karakterini yarı canla kendi bölgene geri getirir.',(M,S,s,u,ev,a)=>M.dirilt(S,u,a.x,a.y,.5,ev)),
 hancer:K('Şahmeran Hançeri',2,'silah','dost','Bir karakterinin vuruşu kalıcı olarak 3 hasar artar.',(M,S,s,u,ev)=>{u.gk+=3;ev.push({t:'yazi',u:u.i,m:'Hasar +3'})}),
 ejder:K('Ejder Nefesi',2,'buyu','dusman','Bir rakibe ve yanındakilere 5 hasar verir.',(M,S,s,u,ev)=>M.alan(S,u,5,ev)),
 kaftan:K('Tılsımlı Kaftan',2,'savunma','dost','Bir karakterine 6 kalkan ve kalıcı 1 zırh verir.',(M,S,s,u,ev)=>{u.zir+=1;M.kalkan(S,u,6,ev)}),
 sancak:K('Bey Sancağı',2,'savunma','yok','Beyine gelecek ilk darbe boşa gider.',(M,S,s,u,ev)=>{S.P[s].bk++;ev.push({t:'beykalkan',s})}),
 yigit:K('Kırk Yiğit',2,'guc','yok','Bütün karakterlerinin vuruşu bu tur 2 hasar artar.',(M,S,s,u,ev)=>M.canli(S,s).forEach(d=>M.guc(d,2,ev))),
 turna:K('Turna Kanadı',2,'hile','isin','Bir karakterin 4 kare içinde istediğin boş kareye uçar.',(M,S,s,u,ev,a)=>{ev.push({t:'git',u:u.i,yol:[[u.x,u.y],[a.x,a.y]],sicra:1});u.x=a.x;u.y=a.y}),
 mussifa:K('Şifa Muskası',2,'buyu','dost','Bir karakterin Merhem yeteneğini de öğrenir ve 2 mana kazanır.',(M,S,s,u,ev)=>M.ogret(u,'merhem',ev)),
 mussim:K('Şimşek Muskası',2,'buyu','dost','Bir karakterin Şimşek yeteneğini de öğrenir ve 2 mana kazanır.',(M,S,s,u,ev)=>M.ogret(u,'simsek',ev)),
 anka:K('Anka Tüyü',3,'sifa','olu','Düşen bir karakterini tam can ve manayla geri getirir.',(M,S,s,u,ev,a)=>M.dirilt(S,u,a.x,a.y,1,ev)),
 kum:K('Zaman Kumu',3,'guc','yok','Bu tur 2 aksiyon daha kazanırsın.',(M,S,s,u,ev)=>{S.aks+=2;ev.push({t:'aks'})}),
 dev:K('Dev Kanı',3,'guc','dost','Bir karakterin kalıcı olarak 6 can ve 2 hasar kazanır.',(M,S,s,u,ev)=>{u.max+=6;u.gk+=2;M.sifa(S,u,6,ev)}),
 yuzuk:K('Bey Yüzüğü',3,'savunma','yok','Beyin 1 can kazanır ve sıradaki ilk darbe ona işlemez.',(M,S,s,u,ev)=>{S.P[s].bey=Math.min(M.BC,S.P[s].bey+1);S.P[s].bk++;ev.push({t:'beykalkan',s})}),
 zelzele:K('Zelzele',3,'buyu','yok','Bütün rakip karakterlere 3 hasar verir.',(M,S,s,u,ev)=>{ev.push({t:'sars'});M.canli(S,1-s).forEach(d=>M.hasar(S,d,3,ev))}),
 pelerin:K('Görünmezlik Pelerini',3,'hile','dost','Bir karakterin rakibin 2 turu boyunca hedef alınamaz.',(M,S,s,u,ev)=>{u.giz=2;ev.push({t:'yazi',u:u.i,m:'Görünmez'})}),
 yankesici:K('Yankesici',3,'hile','yok','Rakibin elinden rastgele 2 kart çalarsın.',(M,S,s,u,ev,a,sim)=>{if(sim)return;const r=S.P[1-s].el;for(let i=0;i<2;i++){const L=r.map((k,j)=>j).filter(j=>MEYDAN.kart[r[j]].sinif<3);if(!L.length)break;S.P[s].el.push(r.splice(L[Math.floor(Math.random()*L.length)],1)[0])}ev.push({t:'calindi',s})}),
 semender:K('Semender Kılıcı',3,'silah','dost','Bir karakterinin vuruşu kalıcı olarak 2 hasar, menzili 1 kare artar.',(M,S,s,u,ev)=>{u.gk+=2;u.mk+=1;ev.push({t:'yazi',u:u.i,m:'Semender!'})})
};
}
