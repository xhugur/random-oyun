'use strict';
{
/* Harita: # ağaç  ~ su  ^ kaya  H ev duvarı  R çatı  : yol  . çimen  , çiçek  o buğday  x mağara zemini  X mağara duvarı
   S sur  s taş zemin  = iskele  harfler: kişiler ve eşyalar (aşağıdaki E tablosu) */
const MAP=[
'##############################',
'#..,...##~~~~~~~~~~~~~~~~~~~~#',
'#.RRR..##~~~~~~~~~~~~~~~~~~~~#',
'#.HDH.*.##~~~~~~~~....~~~~~~~#',
'#..::..,.##~~~~~~..3K..~~~~~~#',
'#ooo:.....##~~~~~..,*..~~~~~~#',
'#ooo:..#...##~~~~~..j..~~~~~~#',
'#oWo:..##...###~~~~~~~~~~~~~##',
'#ooo:...,#....###~~=~~~~~~~###',
'##..:.*..##......##=.*...#####',
'###.:.....##..,...J:......####',
'##..::::........:::::...,..###',
'#.,....:...*..:::...:..#....##',
'#..##..::::::::.....:..##.*..#',
'#.####..,..:...RRR..:........#',
'####*#.....:...HNH..::::..#..#',
'###..##....:....::.....:..##.#',
'#XXXXX#.#..:.....:,....:...#.#',
'#XxxxX##...::::Q::::::::.....#',
'#X1xxX#..,....::...,...:..,..#',
'#XxxxXX...*....:.......:.....#',
'#XxYxxX....,...::..#...:..*..#',
'#XxxxxxC:::::::::..##..::....#',
'#XxYxxX.......::..,.#...:..###',
'#XXxxXX..#....:.........:.####',
'##XXXX#.###...:..*....SSGSSSS#',
'#####..#####..::......SsssssS#',
'###*....####...:..,...SsZssZS#',
'##..,.O........::.....SssssrS#',
'##......#####...::..*.Ss2sssS#',
'###..#.*.#####...:....SsssZsS#',
'##############################'];
const HH=MAP.length,WW=30;
const WALL='#~^HRXSD';
const P={ // kişiler ve sabit eşyalar
 N:{t:'npc',n:'Nine',a:'nine'},D:{t:'npc',n:'Değirmenci',a:'degir'},J:{t:'npc',n:'Kayıkçı',a:'kayik'},j:{t:'npc',n:'Kayıkçı',a:'kayik'},Q:{t:'npc',n:'Kuyu Perisi',a:'kuyu'},G:{t:'npc',n:'Dev',a:'dev'},C:{t:'npc',n:'Karanlık mağara',a:'karanlik'},K:{t:'npc',n:'Ejderha',a:'ejder'},
 W:{t:'item',a:'bugday'},O:{t:'item',a:'kurek'},1:{t:'item',a:'ay1'},2:{t:'item',a:'ay2'},3:{t:'item',a:'ay3'},r:{t:'item',a:'altin5'},'*':{t:'gold'},Y:{t:'foe',a:'yilan'},Z:{t:'foe',a:'cuce'}};
const FLOOR={D:'.',C:'x',Y:'x',1:'x',G:'s',Z:'s',2:'s',r:'s',Q:':',W:'o',N:':',J:':',K:'.',3:'.',j:'.',O:'.','*':'.'};
const NAMES={bugday:'Buğday',un:'Un',borek:'Börek',fener:'Fener',kurek:'Kürek',ay1:'Ay parçası',ay2:'Ay parçası',ay3:'Ay parçası'};
const BIL=[['Çarşıdan aldım bir tane, eve geldim bin tane. Nedir?',['Nar','Yumurta','Mum']],['Ben giderim o gider, arkamdan tin tin eder. Nedir?',['Gölge','Kedi','Rüzgâr']],['Dağdan gelir taştan gelir, kudurmuş aslan gelir. Nedir?',['Sel','Kurt','Çoban']],['Uzaktan baktım hiç yok, yakından baktım pek çok. Nedir?',['Karınca','Yıldız','Bulut']],['Bir küçücük fıçıcık, içi dolu turşucuk. Nedir?',['Limon','Küp','Ceviz']],['Altı mermer üstü mermer, içinde bir gelin oynar. Nedir?',['Dil','Kuş','Saat']]];
const A={
 kel:`<path d="M20 38h24l5 22H15z" fill="#3a78c9"/><path d="M29 38h6v22h-6z" fill="#fff3d6"/><path d="M15 58h34v4H15z" fill="#6b4327"/><circle cx="32" cy="24" r="17" fill="#f2c08d"/><circle cx="15" cy="26" r="4" fill="#f2c08d"/><circle cx="49" cy="26" r="4" fill="#f2c08d"/><path d="M23 10c5-4 12-4 17 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/><circle cx="26" cy="25" r="2.6" fill="${INK}"/><circle cx="38" cy="25" r="2.6" fill="${INK}"/><path d="M26 32c4 4 8 4 12 0" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><path d="M17 42h30" stroke="#d8382f" stroke-width="5"/>`,
 nine:`<path d="M14 60c0-18 8-24 18-24s18 6 18 24z" fill="#a8456a"/><circle cx="32" cy="24" r="14" fill="#f2c9a0"/><path d="M14 28C12 10 22 5 32 5s20 5 18 23c-4-8-8-13-18-13s-14 5-18 13z" fill="#fff3d6"/><circle cx="27" cy="25" r="4.5" fill="none" stroke="${INK}" stroke-width="2"/><circle cx="37" cy="25" r="4.5" fill="none" stroke="${INK}" stroke-width="2"/><path d="M28 33h8" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`,
 degir:`<path d="M16 60c0-16 6-22 16-22s16 6 16 22z" fill="#f4efe2"/><circle cx="32" cy="26" r="14" fill="#eab78a"/><path d="M18 18h28l-3-11H21z" fill="#fff"/><path d="M22 30c4 6 16 6 20 0-2 8-18 8-20 0z" fill="#6b4327"/><circle cx="27" cy="24" r="2.4" fill="${INK}"/><circle cx="37" cy="24" r="2.4" fill="${INK}"/>`,
 kayik:`<path d="M16 60c0-16 6-22 16-22s16 6 16 22z" fill="#2f6f8f"/><circle cx="32" cy="26" r="14" fill="#d99a6a"/><path d="M17 20c2-12 28-12 30 0z" fill="#22405e"/><path d="M20 30c0 14 24 14 24 0-6 4-18 4-24 0z" fill="#e8e2d6"/><circle cx="27" cy="25" r="2.4" fill="${INK}"/><circle cx="37" cy="25" r="2.4" fill="${INK}"/>`,
 kuyu:`<ellipse cx="32" cy="50" rx="24" ry="11" fill="#8d8798"/><ellipse cx="32" cy="46" rx="18" ry="7" fill="#2b3a5e"/><path d="M32 10c8 0 10 8 10 14s-2 20-10 20-10-14-10-20 2-14 10-14z" fill="#9fe3dc" opacity=".92"/><path d="M22 24c-10-8-14 0-10 6s8 2 10 0M42 24c10-8 14 0 10 6s-8 2-10 0" fill="#d5f7f2"/><circle cx="28" cy="21" r="2" fill="${INK}"/><circle cx="36" cy="21" r="2" fill="${INK}"/><path d="M29 27h6" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`,
 dev:`<path d="M6 62c0-22 10-30 26-30s26 8 26 30z" fill="#6f8f3a"/><circle cx="32" cy="22" r="18" fill="#9fbf5a"/><path d="M14 12L8 2l12 6zM50 12l6-10-12 6z" fill="#fff3d6"/><path d="M22 17l8 3M42 17l-8 3" stroke="${INK}" stroke-width="3"/><circle cx="26" cy="23" r="3" fill="${INK}"/><circle cx="38" cy="23" r="3" fill="${INK}"/><path d="M23 32h18v3H23z" fill="${INK}"/><path d="M25 32l2-5 2 5zM35 32l2-5 2 5z" fill="#fff"/>`,
 karanlik:`<path d="M4 62V30C4 12 18 4 32 4s28 8 28 26v32z" fill="#5d5566"/><path d="M14 62V34c0-12 8-18 18-18s18 6 18 18v28z" fill="#17121f"/><circle cx="27" cy="38" r="2.5" fill="#ffe07a"/><circle cx="37" cy="38" r="2.5" fill="#ffe07a"/>`,
 ejder:`<path d="M8 60c0-20 8-28 24-28s24 8 24 28z" fill="#c0392f"/><path d="M20 60c0-14 4-20 12-20s12 6 12 20z" fill="#f3c04a"/><path d="M16 26C14 10 24 6 32 6s18 4 16 20c-2 10-8 14-16 14s-14-4-16-14z" fill="#d8453a"/><path d="M20 10L14 0l12 6zM44 10l6-10-12 6z" fill="#f3c04a"/><circle cx="25" cy="21" r="4.5" fill="#fff"/><circle cx="39" cy="21" r="4.5" fill="#fff"/><circle cx="26" cy="21" r="2" fill="${INK}"/><circle cx="38" cy="21" r="2" fill="${INK}"/><circle cx="28" cy="31" r="1.8" fill="${INK}"/><circle cx="36" cy="31" r="1.8" fill="${INK}"/>`,
 yilan:`<path d="M10 52c0-10 44-4 44-14S20 34 20 24s14-12 20-8" fill="none" stroke="#5d9c45" stroke-width="9" stroke-linecap="round"/><circle cx="42" cy="16" r="8" fill="#6fb34f"/><circle cx="44" cy="14" r="2" fill="${INK}"/><path d="M50 18l8 2-5 2" stroke="#d8382f" stroke-width="2" fill="none"/>`,
 cuce:`<path d="M18 60c0-14 4-20 14-20s14 6 14 20z" fill="#5a3350"/><circle cx="32" cy="34" r="12" fill="#e0a878"/><path d="M18 30L32 2l14 28z" fill="#8f3fa0"/><path d="M22 38c0 16 20 16 20 0-6 4-14 4-20 0z" fill="#fff"/><path d="M25 31l5 2M39 31l-5 2" stroke="${INK}" stroke-width="2.4"/><circle cx="28" cy="35" r="1.8" fill="${INK}"/><circle cx="36" cy="35" r="1.8" fill="${INK}"/>`,
 bugday:`<path d="M32 60V20M22 60c0-16 2-24 6-34M42 60c0-16-2-24-6-34" stroke="#a87408" stroke-width="3" fill="none"/><g fill="#f0c03a"><ellipse cx="32" cy="14" rx="5" ry="11"/><ellipse cx="22" cy="24" rx="5" ry="10" transform="rotate(-18 22 24)"/><ellipse cx="42" cy="24" rx="5" ry="10" transform="rotate(18 42 24)"/></g><path d="M20 44h24v6H20z" fill="#d8382f"/>`,
 un:`<path d="M14 22c4 4 32 4 36 0 4 12 6 36-2 38H16c-8-2-6-26-2-38z" fill="#f4efe2"/><path d="M18 14c6 5 22 5 28 0l4 9c-8 4-28 4-36 0z" fill="#dcd2bb"/><text x="32" y="48" text-anchor="middle" font-size="18" font-weight="900" font-family="sans-serif" fill="#6b4327">UN</text>`,
 borek:`<ellipse cx="32" cy="46" rx="28" ry="10" fill="#d8dfe6"/><path d="M10 42c0-14 10-22 22-22s22 8 22 22z" fill="#e0a04a"/><path d="M16 38c4-10 10-14 16-14M26 40c2-8 6-12 12-13M38 40c2-6 4-8 8-9" stroke="#a8641e" stroke-width="3" fill="none" stroke-linecap="round"/>`,
 fener:`<path d="M22 16c0-14 20-14 20 0" fill="none" stroke="${INK}" stroke-width="3"/><path d="M18 16h28v7H18zM18 52h28v7H18z" fill="#8a5423"/><path d="M21 23h22v29H21z" fill="#ffe07a"/><path d="M32 28c6 8 7 18 0 20-7-2-6-12 0-20z" fill="#f48a1d"/>`,
 kurek:`<g transform="rotate(35 32 32)"><path d="M29 2h6v40h-6z" fill="#b9793a"/><path d="M24 38h16l-2 24H26z" fill="#d69a55"/></g>`,
 ay:`<path d="M40 6A28 28 0 1 0 58 44 24 24 0 0 1 40 6z" fill="#ffe9a0"/><circle cx="24" cy="34" r="4" fill="#ecc85c"/><circle cx="34" cy="48" r="3" fill="#ecc85c"/>`,
 altin5:`<circle cx="24" cy="42" r="14" fill="#f3b51f" stroke="#a87408" stroke-width="3"/><circle cx="42" cy="44" r="13" fill="#f3b51f" stroke="#a87408" stroke-width="3"/><circle cx="33" cy="26" r="14" fill="#ffd34d" stroke="#a87408" stroke-width="3"/>`,
 gold:`<circle cx="32" cy="32" r="18" fill="#ffd34d" stroke="#a87408" stroke-width="4"/><circle cx="32" cy="32" r="10" fill="none" stroke="#a87408" stroke-width="3"/>`,
 kalp:SVGHEART()};
function SVGHEART(){return'<path d="M32 56C14 42 6 32 8 20c2-10 16-13 24-1 8-12 22-9 24 1 2 12-6 22-24 36z" fill="#e23a55"/>'}
ART.icon.masal=`<path d="M46 2A18 18 0 1 0 62 26 15 15 0 0 1 46 2z" fill="#ffe07a"/><g transform="translate(-2 6) scale(.92)">${A.kel}</g>`;
OS._masal={MAP,WALL,P,FLOOR,WW,HH};
OS.add({id:'masal',name:'Kayıp Ay',cat:'Macera',c:'#3f7a4a',d:'#1f4a35',wall:'#4f8f6a',trim:'#1f3f35',aw:'#8f3fa0',
 intro:'Ay gökten düşüp üçe bölünmüş. Keloğlan parçaları bulup geceyi aydınlatacak.',
 how:['Parmağını ekrana koy ve gitmek istediğin yöne sürükle.','Birine ya da bir şeye yaklaşınca sağ alttaki düğme değişir: konuşur, alır ya da sopa sallarsın.','Köylülerin bir derdi var. Birinin istediği şey genellikle bir başkasındadır.','Oyun kendiliğinden kaydedilir, kaldığın yerden sürer.'],
 twist:['Dövüşten çok takas: böreksiz dev geçilmez, fenersiz mağaraya girilmez, bilmecesiz ejderha konuşmaz.','Harita gece başlar. Bulduğun her ay parçası bütün dünyayı biraz daha aydınlatır.'],
 goals:['İlk ay parçasını bul','Ayı tamamla','Ayı tamamla ve 15 altın topla'],redoText:'Masal baştan başlar.',
 start(ctx){
  const S=ctx.saved||{x:16.5,y:16.6,hp:3,gold:0,tot:0,inv:[],got:{},f:{},ay:0,t:0};
  const C=ctx.canvas(),k=C.k;let T=40,cx=0,cy=0,face=1,step=0,atk=0,inv=0,talk=null,near=null,fin=false,pf=[];
  const I=n=>img('ms-'+n,A[n]);Object.keys(A).forEach(I);
  const tile=(x,y)=>y<0||y>=HH||x<0||x>=WW?'#':MAP[y][x];
  const fl=(x,y)=>{const c=tile(x,y);return FLOOR[c]||c};
  const E=[];MAP.forEach((r,y)=>[...r].forEach((c,x)=>{const p=P[c];if(!p)return;const id=c+x+'_'+y;if(S.got[id])return;E.push({...p,id,x:x+.5,y:y+.5,hx:x+.5,hy:y+.5,hp:2,dx:0,dy:0,tt:Math.random()*2,c})}));
  const has=i=>S.inv.includes(i),give=i=>{S.inv.push(i);sfx('great');OS.toast(`<span>${NAMES[i]} aldın</span>`)},take=i=>S.inv.splice(S.inv.indexOf(i),1);
  const solid=(x,y)=>{const tx=Math.floor(x),ty=Math.floor(y),c=tile(tx,ty);if(c==='G')return!S.f.dev;if(c==='C')return!has('fener');if(c==='Q'||c==='D')return true;return WALL.includes(c)};
  const free=(x,y,r=.28)=>!solid(x-r,y-r*.4)&&!solid(x+r,y-r*.4)&&!solid(x-r,y+r)&&!solid(x+r,y+r);
  /* konuşma kutusu */
  const box=h('div.mbox',{hidden:true}),act=h('button.mact',{hidden:true}),bag=h('div.mbag');ctx.css(`.mbox{position:absolute;left:12px;right:12px;bottom:12px;background:var(--paper);color:var(--ink);border-radius:18px;padding:14px 16px;z-index:6;max-width:520px;margin:0 auto;box-shadow:0 6px 0 rgba(43,29,42,.4)}.mbox b{font:400 18px/1.2 var(--disp);color:#a5355a;display:block;margin-bottom:4px}.mbox p{font-size:16px;line-height:1.4}.mbox .o{display:grid;gap:8px;margin-top:10px}.mbox button{min-height:46px;border-radius:12px;background:#f0dbb2;font-weight:800;width:100%}.mact{position:absolute;right:16px;bottom:22px;width:84px;height:84px;border-radius:42px;background:#d8382f;color:#fff;font:400 16px/1 var(--disp);z-index:5;box-shadow:0 5px 0 rgba(43,29,42,.5);touch-action:none}.mact:active{transform:translateY(3px)}.mbag{position:absolute;left:10px;top:8px;display:flex;gap:6px;z-index:4;pointer-events:none}.mbag span{width:42px;height:42px;border-radius:12px;background:rgba(43,29,42,.7);padding:5px}.mbag svg{width:100%;height:100%}`);
  ctx.stage.append(bag,act,box);
  const say=(n,lines,opts)=>new Promise(res=>{let i=0;const t0=performance.now(),ok=()=>performance.now()-t0>280;talk=1;act.hidden=true;box.hidden=false;const show=()=>{const last=i===lines.length-1;box.replaceChildren(h('b',n),h('p',lines[i]),h('div.o',last&&opts?opts.map((o,j)=>h('button',{on:{click(){if(!ok())return;sfx('tap');close(j)}}},o)):h('button',{on:{click(){if(!ok())return;sfx('tap');if(last)close(0);else{i++;show()}}}},last?'Tamam':'Devam')))};const close=j=>{talk=null;box.hidden=true;res(j)};show()});
  const save=()=>ctx.save(S);const bagUi=()=>{bag.innerHTML=S.inv.map(i=>`<span>${svg(64,64,A[i.startsWith('ay')?'ay':i])}</span>`).join('')};
  const moon=async()=>{S.ay++;ctx.star(0);if(S.ay<3)await say('Keloğlan',[S.ay===1?'Bir parça buldum! Gece biraz aydınlandı. İki parça daha var.':'İkinci parça! Bir tane kaldı.']);else await say('Keloğlan',['Üç parça tamam! Nine’ye götüreyim, ayı yerine o asar.']);save()};
  const TALK={
   async nine(){if(S.ay>=3){await say('Nine',['Aferin benim keleş oğluma! Üfle bakalım parçalara...','Bir, iki, üç... Bak, ay yerine çıktı! Gökten üç elma düştü: biri sana, biri bana, biri de bu masalı oynayana.']);return end()}
     if(has('un')){take('un');give('borek');bagUi();await say('Nine',['Unu bulmuşsun! Dur, elim çabuktur...','Al sana sıcacık börek. Sakın hepsini kendin yeme. Güneydoğudaki dev böreğe dayanamaz.']);return save()}
     if(!S.f.nine){S.f.nine=1;await say('Nine',['Ah Keloğlan, geldin mi? Ay gökten düştü, üçe bölündü! Ortalık zifiri karanlık.','Bir parça batıdaki mağarada, biri devin surlarının içinde, biri de gölün ortasındaki adada.','Dev böreği sever ama evde un kalmadı. Kuzeybatıdaki değirmenciye bir sor.']);return save()}
     await say('Nine',[has('borek')?'Börek soğumadan deve götür. Surlar güneydoğuda.':S.f.dev?(S.ay?'Az kaldı oğlum. Kuyu perisi ile kayıkçıya da uğradın mı?':'Dev geçirdi demek! Parçayı bulmadan dönme.'):'Un bulursan böreği ben yaparım. Değirmenci kuzeybatıda oturur.'])},
   async degir(){if(has('bugday')){take('bugday');give('un');bagUi();await say('Değirmenci',['Ohoo, altın gibi buğday! Taş dönsün, un olsun.','Al bakalım unun. Nineye selam söyle.']);return save()}
     await say('Değirmenci',[S.f.un||has('un')||S.f.dev||has('borek')?'Değirmen döner, dünya döner. Kolay gelsin Keloğlan.':'Un mu? Olur ama karanlıkta tarladaki demeti bulamadım. Evin güneyindeki buğdayı getirirsen öğütürüm.'])},
   async kuyu(){if(has('fener')||S.f.fener)return say('Kuyu Perisi',['Fenerin sönmesin. Batıdaki mağara seni bekliyor.']);
     if(S.gold>=5){const c=await say('Kuyu Perisi',['Kuyuma 5 altın atarsan sana sönmeyen bir fener veririm.'],['5 altın at','Vazgeç']);if(c===0){S.gold-=5;S.f.fener=1;give('fener');bagUi();sfx('coin');save()}return}
     await say('Kuyu Perisi',['Ben bu kuyunun perisiyim. Dileğin karanlığı yenmekse bana 5 altın getir.',`Altınlar çimenlerin arasında parlar. Şimdilik ${S.gold} altının var.`])},
   async karanlik(){await say('Keloğlan',['İçerisi kapkaranlık, burnumun ucunu göremiyorum. Bir fener olmadan girmem.'])},
   async dev(){if(S.f.dev)return;if(has('borek')){take('borek');S.f.dev=1;bagUi();sfx('great');await say('Dev',['Hımm... Bu koku... BÖREK Mİ O?','Ham hum şaralop! Sen iyi çocuksun kel kafa. Geç içeri. Ama cücelerime dikkat et, onlar börek almadı.']);return save()}
     await say('Dev',['BUM! Kimse geçemez! Hele aç karnına hiç kimse geçemez.','Karnım öyle aç ki... Sıcak bir şey olsa...'])},
   async kayik(e){const isl=e.c==='j';if(isl){const c=await say('Kayıkçı',['Karşı kıyıya dönelim mi?'],['Dönelim','Biraz daha kalayım']);if(c===0){S.x=19.5;S.y=11.4;sfx('pour');save()}return}
     if(has('kurek')){take('kurek');S.f.kurek=1;bagUi();await say('Kayıkçı',['Küreğim! Ormanda düşürmüştüm. Sağ ol evlat.'])}
     if(S.f.kurek){const c=await say('Kayıkçı',['Adaya geçelim mi? Orada bir ejderha yaşar. Isırmaz ama çok konuşur.'],['Geçelim','Sonra']);if(c===0){S.x=19.5;S.y=5.7;sfx('pour');save()}return}
     await say('Kayıkçı',['Seni adaya götürürdüm ama küreğimi güneybatıdaki ormanda düşürdüm.','Küreksiz kayık, sapsız kepçe gibidir.'])},
   async ejder(){if(S.f.ejder)return say('Ejderha',['Bilmeceleri bildin, parça senin. Yine gel, konuşuruz.']);const c=await say('Ejderha',['Yüz yıldır kimse gelmedi! Ay parçasını sana veririm ama önce üç bilmece.'],['Sor bakalım','Sonra']);if(c)return;
     const Q=shuffle(BIL.slice()).slice(0,3);for(const q of Q){const o=shuffle(q[1].slice());const r=await say('Ejderha',[q[0]],o);if(o[r]!==q[1][0]){sfx('bad');await say('Ejderha',['Hah hah, bilemedin! Biraz düşün, sonra yine gel.']);return}sfx('good')}
     S.f.ejder=1;await say('Ejderha',['Üçünü de bildin! Parça yanımda, al senin olsun.']);save()}};
  const end=()=>{fin=true;ctx.star(1);if(S.tot>=15)ctx.star(2);ctx.clear();const m=Math.floor(S.t/60);ctx.after(300,()=>ctx.end({title:'Ay yerine çıktı!',text:`Masalı ${m} dakika ${Math.floor(S.t%60)} saniyede bitirdin, ${S.tot} altın topladın.`,jeton:60,again:'Masala baştan başla'}))};
  const hurt=(fx,fy)=>{if(inv>0||talk)return;S.hp--;inv=1.4;sfx('bad');const d=Math.hypot(S.x-fx,S.y-fy)||1;for(let i=0;i<8;i++){const nx=S.x+(S.x-fx)/d*.09,ny=S.y+(S.y-fy)/d*.09;if(free(nx,ny)){S.x=nx;S.y=ny}}if(S.hp<=0){S.hp=3;S.x=16.5;S.y=16.6;save();say('Nine',['Seni baygın buldum oğlum, eve taşıdım. Dinlendin, hadi bakalım. Eşyaların duruyor.'])}};
  const doAct=()=>{if(talk||fin||ctx.paused)return;if(near){if(near.t==='npc')TALK[near.a](near);else if(near.a==='ay3'&&!S.f.ejder)say('Ejderha',['Hop! Önce bilmeceler. Benimle konuş.']);else pickup(near);return}
    atk=.28;sfx('card');for(const e of E)if(e.t==='foe'&&Math.hypot(e.x-S.x,e.y-S.y)<1.35){e.hp--;const d=Math.hypot(e.x-S.x,e.y-S.y)||1;const nx=e.x+(e.x-S.x)/d*.7,ny=e.y+(e.y-S.y)/d*.7;if(free(nx,ny)){e.x=nx;e.y=ny}e.st=.5;sfx('hit');if(e.hp<=0){E.splice(E.indexOf(e),1);S.got[e.id]=1;S.gold++;S.tot++;sfx('coin');puff(e.x,e.y,'#ffe07a');save();break}}};
  const puff=(x,y,c)=>{for(let i=0;i<8;i++){const a=i*.785;pf.push({x,y,vx:Math.cos(a)*2,vy:Math.sin(a)*2,t:.5,c})}};
  const pickup=e=>{S.got[e.id]=1;E.splice(E.indexOf(e),1);if(e.a==='altin5'){S.gold+=5;S.tot+=5;sfx('great');OS.toast('Bir kese altın: +5')}else{give(e.a);bagUi();if(e.a.startsWith('ay')){puff(e.x,e.y,'#ffe9a0');moon()}}save()};
  act.addEventListener('pointerdown',e=>{e.stopPropagation();doAct()});
  const J=ctx.stick(C.c,{tap(){doAct()}});
  C.onsize=()=>{T=clamp(Math.min(C.w/9.5,C.h/11),34,64)};C.onsize();
  const HUD=()=>ctx.hud([['Can','♥'.repeat(S.hp)||'0'],['Altın',S.gold],['Ay',S.ay+'/3']]);
  cx=S.x;cy=S.y;let ht=0;ctx.onhide=()=>{if(!fin)save()};
  ctx.loop(dt=>{if(fin)return;if(!talk){S.t+=dt;inv=Math.max(0,inv-dt);atk=Math.max(0,atk-dt);const sp=3.6*dt;if(J.x||J.y){const nx=S.x+J.x*sp,ny=S.y+J.y*sp;if(free(nx,S.y))S.x=nx;if(free(S.x,ny))S.y=ny;step+=dt*9;if(Math.abs(J.x)>.15)face=J.x<0?-1:1}else step=0;
     near=null;let nd=1.35;for(const e of[...E]){const d=Math.hypot(e.x-S.x,e.y-S.y);if(e.t==='gold'){if(d<.6){S.got[e.id]=1;E.splice(E.indexOf(e),1);S.gold++;S.tot++;sfx('coin');puff(e.x,e.y,'#ffe07a')}}
       else if(e.t==='foe'){e.st=Math.max(0,(e.st||0)-dt);if(e.st>0)continue;let vx,vy;if(d<3.4){vx=(S.x-e.x)/d;vy=(S.y-e.y)/d}else{if((e.tt-=dt)<0){e.tt=1+Math.random()*2;const a=Math.random()*6.283;e.dx=Math.cos(a);e.dy=Math.sin(a);if(Math.hypot(e.hx-e.x,e.hy-e.y)>2.5){e.dx=(e.hx-e.x)/3;e.dy=(e.hy-e.y)/3}}vx=e.dx*.5;vy=e.dy*.5}const s=(e.a==='cuce'?2.1:1.7)*dt;if(free(e.x+vx*s,e.y,.25))e.x+=vx*s;if(free(e.x,e.y+vy*s,.25))e.y+=vy*s;if(d<.62)hurt(e.x,e.y)}
       else{if(e.a==='dev'&&S.f.dev)continue;if(e.a==='karanlik'&&has('fener'))continue;if(d<nd){nd=d;near=e}}}
     act.hidden=false;act.textContent=near?(near.t==='npc'?(near.a==='karanlik'?'Bak':'Konuş'):'Al'):'Sopa'}
    pf=pf.filter(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;return(p.t-=dt)>0});if((ht+=dt)>.15){ht=0;HUD()}},
  ()=>{const vw=C.w/T,vh=C.h/T;cx+=(S.x-cx)*.14;cy+=(S.y-cy)*.14;const ox=clamp(cx-vw/2,0,Math.max(0,WW-vw)),oy=clamp(cy-vh/2,0,Math.max(0,HH-vh));const X=x=>Math.round((x-ox)*T),Y=y=>Math.round((y-oy)*T);
   const x0=Math.floor(ox),x1=Math.min(WW-1,Math.ceil(ox+vw)),y0=Math.floor(oy),y1=Math.min(HH-1,Math.ceil(oy+vh));const now=performance.now()/1000;
   for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const c=fl(x,y),px=X(x),py=Y(y),q=T+1;k.fillStyle=c==='~'||c==='='?'#3f8fae':c===':'?'#d9b77c':c==='o'?'#c9a53a':c==='x'?'#6b6078':c==='X'?'#443b52':c==='S'?'#8d8798':c==='s'?'#b8b0a0':(x+y)%2?'#6ba84f':'#66a24b';k.fillRect(px,py,q,q);
     if(c==='~'){k.strokeStyle='rgba(255,255,255,.35)';k.lineWidth=2;const w=Math.sin(now*1.5+x*1.7+y)*T*.08;k.beginPath();k.moveTo(px+T*.2+w,py+T*.5);k.quadraticCurveTo(px+T*.35+w,py+T*.4,px+T*.5+w,py+T*.5);k.stroke()}
     else if(c==='='){k.fillStyle='#a9713a';k.fillRect(px+T*.12,py,T*.76,q);k.fillStyle='#7a4a22';for(let i=0;i<3;i++)k.fillRect(px+T*.12,py+i*T/3,T*.76,2)}
     else if(c==='o'){k.strokeStyle='#8a6a10';k.lineWidth=2;for(let i=0;i<4;i++){k.beginPath();k.moveTo(px+T*(.2+i*.2),py+T*.9);k.lineTo(px+T*(.22+i*.2),py+T*.3);k.stroke()}}
     else if(c===','){[['#fff',.3,.35],['#ffd04a',.65,.6],['#f58bb8',.35,.75]].forEach(f=>{k.fillStyle=f[0];k.beginPath();k.arc(px+T*f[1],py+T*f[2],T*.09,0,7);k.fill()})}
     else if(c==='X'||c==='S'){k.fillStyle=c==='X'?'#5d5270':'#a7a1b0';k.fillRect(px+2,py+2,q-4,T*.55);k.fillStyle='rgba(43,29,42,.25)';k.fillRect(px+T*.5,py+2,2,T*.55)}}
   /* uzun nesneler y sırasıyla */
   const L=[];for(let y=y0;y<=Math.min(HH-1,y1+1);y++)for(let x=x0;x<=x1;x++){const c=tile(x,y);if(c==='#')L.push([y+.9,()=>{const px=X(x+.5),py=Y(y+.5),v=(x*7+y*13)%3;k.fillStyle='rgba(43,29,42,.22)';k.beginPath();k.ellipse(px,py+T*.4,T*.42,T*.16,0,0,7);k.fill();k.fillStyle='#6b4327';k.fillRect(px-T*.08,py,T*.16,T*.42);k.fillStyle=['#2f6b3c','#397a42','#2b5f45'][v];k.beginPath();k.arc(px,py-T*.18,T*.5,0,7);k.fill();k.fillStyle=['#3f8f4b','#4a9a50','#3a7a58'][v];k.beginPath();k.arc(px-T*.12,py-T*.32,T*.3,0,7);k.fill()}]);
     else if(c==='R'&&tile(x-1,y)!=='R')L.push([y+1.5,()=>{const px=X(x),py=Y(y);k.fillStyle='#f3e2bd';k.fillRect(px+T*.1,py+T*.7,T*2.8,T*1.3);k.fillStyle='#b5492f';k.beginPath();k.moveTo(px-T*.15,py+T*.95);k.lineTo(px+T*.6,py-T*.1);k.lineTo(px+T*2.4,py-T*.1);k.lineTo(px+T*3.15,py+T*.95);k.fill();k.fillStyle='#ffe07a';k.fillRect(px+T*.35,py+T*1.2,T*.45,T*.4);k.fillRect(px+T*2.2,py+T*1.2,T*.45,T*.4);k.fillStyle='#7a4a22';k.fillRect(px+T*1.2,py+T*1.15,T*.6,T*.85)}])}
   const sp=(n,x,y,s,f=1)=>{const m=I(n);if(!m.complete)return;k.save();k.translate(X(x),Y(y));k.fillStyle='rgba(43,29,42,.25)';k.beginPath();k.ellipse(0,T*.36,T*.3*s,T*.1,0,0,7);k.fill();k.scale(f,1);k.drawImage(m,-T*s/2,T*.42-T*s,T*s,T*s);k.restore()};
   for(const e of E){if(e.x<ox-1||e.x>ox+vw+1||e.y<oy-1||e.y>oy+vh+2)continue;const b=Math.sin(now*3+e.x)*.05;L.push([e.y+.3,()=>{if(e.t==='npc'){if(e.a==='karanlik'&&has('fener'))return;sp(e.a,e.x+(e.a==='dev'&&S.f.dev?1.1:0),e.y,e.a==='dev'?1.9:e.a==='ejder'?1.6:1.15)}else if(e.t==='foe'){if(e.st>0&&(now*20|0)%2)return;sp(e.a,e.x,e.y+b,.95,e.x>S.x?-1:1)}else sp(e.t==='gold'?'gold':e.a.startsWith('ay')?'ay':e.a,e.x,e.y+b*2-.05,e.t==='gold'?.6:.85)}])}
   L.push([S.y+.3,()=>{if(inv>0&&(now*14|0)%2)return;sp('kel',S.x,S.y-Math.abs(Math.sin(step))*.09,1.15,face);if(atk>0){k.save();k.translate(X(S.x),Y(S.y));k.strokeStyle='#7a4a22';k.lineWidth=T*.13;k.lineCap='round';const a=(1-atk/.28)*6.283;k.beginPath();k.moveTo(Math.cos(a)*T*.3,Math.sin(a)*T*.3);k.lineTo(Math.cos(a)*T*1.05,Math.sin(a)*T*1.05);k.stroke();k.strokeStyle='rgba(255,255,255,.6)';k.lineWidth=4;k.beginPath();k.arc(0,0,T*1.05,a-1.4,a);k.stroke();k.restore()}}]);
   L.sort((a,b)=>a[0]-b[0]).forEach(l=>l[1]());pf.forEach(p=>{k.fillStyle=p.c;k.beginPath();k.arc(X(p.x),Y(p.y),T*.09,0,7);k.fill()});
   /* gece: her ay parçası karanlığı azaltır */
   const dark=[.62,.42,.22,0][S.ay];if(dark){const lx=X(S.x),ly=Y(S.y),R=T*(has('fener')?6:4.4),g=k.createRadialGradient(lx,ly,T*1.4,lx,ly,R);g.addColorStop(0,'rgba(24,20,54,0)');g.addColorStop(1,`rgba(24,20,54,${dark})`);k.fillStyle=g;k.fillRect(0,0,C.w,C.h)}
   if(near&&!talk){const b=Math.sin(now*6)*4;k.fillStyle='#ffe07a';k.beginPath();const x=X(near.x),y=Y(near.y)-T*(near.a==='dev'?1.7:1.05)+b;k.moveTo(x-9,y-12);k.lineTo(x+9,y-12);k.lineTo(x,y);k.fill();k.font='800 14px Figtree,sans-serif';k.textAlign='center';k.lineWidth=4;k.strokeStyle='rgba(43,29,42,.8)';const n=near.n||NAMES[near.a]||'Altın kesesi';k.strokeText(n,x,y-18);k.fillStyle='#fff';k.fillText(n,x,y-18)}
   J.draw(k)});
  bagUi();HUD();if(!S.f.hi){S.f.hi=1;S.f.first=1;ctx.after(200,()=>say('Keloğlan',['Bu ne karanlık! Akşam yatarken ay yerindeydi. Hemen evdeki nineme sorayım.']))}
  ctx._S=S;ctx._E=E;ctx._free=free;ctx._act=doAct;ctx._near=()=>near;ctx._talk=()=>talk;
 }});
}
