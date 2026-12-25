'use strict';
/* Er Meydanı kuralları. Ekrandan bağımsızdır: durum düz veri, uygula() durumu değiştirir ve olay listesi döndürür. */
{
const W=7,H=9,N4=[[0,-1],[1,0],[0,1],[-1,0]];
const BEY=[[3,H-1],[3,0]]; // 0 altta (Mavi), 1 üstte (Kızıl)
const SECIM=[0,1,1,0,0,1,1,0,0,1];
const kar=(a,r=Math.random)=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const M=Object.assign(MEYDAN,{W,H,BEY,SECIM,BC:5,ELMAX:5,
 uzak:(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y),
 ic:(x,y)=>x>=0&&y>=0&&x<W&&y<H,
 canli:(S,s)=>S.U.filter(u=>u.s===s&&!u.olu),
 bolge:(s,y)=>s?y<=1:y>=H-2,
 kimde:(S,x,y)=>S.U.find(u=>!u.olu&&u.x===x&&u.y===y),
 beyde:(x,y)=>x===3&&(y===0||y===H-1),
 bos:(S,x,y)=>M.ic(x,y)&&!S.eng[y*W+x]&&!M.beyde(x,y)&&!M.kimde(S,x,y)&&!(S.ces&&S.ces.x===x&&S.ces.y===y),
 vur:(S,u)=>M.kisi[u.id].vur+u.gk+u.gt,
 men:u=>M.kisi[u.id].men+u.mk,
 hiz:u=>M.kisi[u.id].hiz+u.ht,
 yetler:u=>[M.kisi[u.id].yet,...u.ek],

 /* ---- kurulum ---- */
 yeni(o={}){const S={v:1,mod:o.mod||'ai',zor:o.zor||0,faz:'sec',n:0,havuz:Object.keys(M.kisi),U:[],eng:M.harita(),P:[0,1].map(()=>({bey:M.BC,bk:0,el:[]})),ozel:kar(Object.keys(M.kart).filter(k=>M.kart[k].sinif===3)).slice(0,5),deste:[],atik:[],tur:0,sira:0,aks:0,kh:0,ces:null,cesT:3,kaz:null};
  for(const k in M.kart)for(let i=0;i<M.sinif[M.kart[k].sinif].adet;i++)S.deste.push(k);kar(S.deste);return S},
 /* engeller ortaya göre simetrik, iki bey arasında yol hep açık */
 harita(){for(;;){const e=Array(W*H).fill(0);let n=0;while(n<4){const x=Math.floor(Math.random()*W),y=2+Math.floor(Math.random()*3),k=1+Math.floor(Math.random()*3),i=y*W+x,j=W*H-1-i;if(e[i]||i===j)continue;e[i]=e[j]=k;n++}
   const q=[[3,1]],g=new Set(['3,1']);for(const[x,y]of q)for(const[a,b]of N4){const c=x+a,d=y+b;if(M.ic(c,d)&&!e[d*W+c]&&!g.has(c+','+d)){g.add(c+','+d);q.push([c,d])}}
   if(g.size===W*H-8)return e}},
 /* sıradaki: kurulum aşamasında kim seçer. Efsane kartı önce ikinci oyuncu seçer. */
 kim:S=>S.faz==='sec'?SECIM[S.n]:S.faz==='ozel'?1-S.n:S.faz==='diz'?S.n%2:S.sira,
 sec(S,id){const s=M.kim(S),i=S.havuz.indexOf(id);if(S.faz!=='sec'||i<0)return false;S.havuz.splice(i,1);const k=M.kisi[id];
  S.U.push({i:S.U.length,id,s,x:-1,y:-1,olu:1,can:k.can,max:k.can,mn:Math.ceil(k.mana/2),mm:k.mana,gk:0,gt:0,mk:0,ht:0,zir:0,kal:0,zeh:0,don:0,bag:0,kos:0,giz:0,vd:0,bv:0,yd:[],ek:[]});
  if(++S.n===10){S.faz='ozel';S.n=0}return true},
 ozelSec(S,k){const s=M.kim(S),i=S.ozel.indexOf(k);if(S.faz!=='ozel'||i<0)return false;S.ozel.splice(i,1);S.P[s].el.push(k);
  if(++S.n===2){S.faz='diz';S.n=0;S.ozel=[]}return true},
 dizilecek:(S,s)=>S.U.filter(u=>u.s===s&&u.x<0),
 diz(S,u,x,y){const s=M.kim(S);if(S.faz!=='diz'||u.s!==s||u.x>=0||!M.bolge(s,y)||!M.bos(S,x,y))return false;u.x=x;u.y=y;u.olu=0;
  if(++S.n===10){S.faz='oyna';for(let i=0;i<3;i++)for(const p of S.P)p.el.push(S.deste.pop());M.basla(S,0,[])}return true},

 /* ---- tur ---- */
 basla(S,s,ev,sim){S.tur++;S.sira=s;S.aks=S.tur===1?2:3;S.kh=1;
  if(!S.ces&&S.tur>=S.cesT&&!sim)M.cesme(S,ev);
  for(const u of S.U){if(u.s!==s||u.olu)continue;u.vd=u.bv=u.gt=u.ht=0;u.yd=[];if(u.mn<u.mm)u.mn++;if(u.giz)u.giz--;if(u.zeh){u.zeh--;ev.push({t:'zehir',u:u.i});M.yara(S,u,2,ev)}}
  const p=S.P[s];if(!sim&&p.el.filter(k=>M.kart[k].sinif<3).length<M.ELMAX){if(!S.deste.length){S.deste=kar(S.atik);S.atik=[]}if(S.deste.length){const k=S.deste.pop();p.el.push(k);ev.push({t:'cek',s,k})}}},
 cesme(S,ev){const L=[];for(let y=3;y<=5;y++)for(let x=0;x<W;x++)if(M.bos(S,x,y)&&!(S.cesE===y*W+x))L.push([x,y]);const uzak=L.filter(([x,y])=>!S.U.some(u=>!u.olu&&M.uzak(u,{x,y})<=1));const c=(uzak.length?uzak:L);if(!c.length)return;const[x,y]=c[Math.floor(Math.random()*c.length)];S.ces={x,y};ev.push({t:'cesme'})},
 bitir(S,ev,sim){for(const u of S.U)if(u.s===S.sira){u.bag=u.don?1:0;u.don=u.kos=0;u.gt=0;u.ht=0}
  if(!M.canli(S,S.sira).length){M.kazan(S,1-S.sira,'saha',ev);return}
  M.basla(S,1-S.sira,ev,sim)},
 kazan(S,s,neden,ev){if(S.kaz!==null)return;S.kaz=s;S.neden=neden;S.faz='bitti';ev.push({t:'son',s})},

 /* ---- etkiler ---- */
 yara(S,u,n,ev){u.can=Math.max(0,u.can-n);ev.push({t:'hasar',u:u.i,n});if(!u.can){u.olu=1;ev.push({t:'oldu',u:u.i,x:u.x,y:u.y});u.x=u.y=-9;u.zeh=u.don=u.kos=u.kal=u.giz=0}},
 hasar(S,u,n,ev){if(u.olu)return;n=Math.max(1,n-u.zir);const k=Math.min(u.kal,n);if(k){u.kal-=k;n-=k;ev.push({t:'blok',u:u.i,n:k})}if(n)M.yara(S,u,n,ev)},
 alan(S,h,n,ev){const L=M.canli(S,h.s).filter(d=>M.uzak(d,h)<=1);ev.push({t:'patla',x:h.x,y:h.y});L.forEach(d=>M.hasar(S,d,n,ev))},
 sifa(S,u,n,ev){const e=Math.min(n,u.max-u.can);u.can+=e;ev.push({t:'sifa',u:u.i,n:e})},
 mana(u,n,ev){const e=Math.min(n,u.mm-u.mn);u.mn+=e;ev.push({t:'mana',u:u.i,n:e})},
 kalkan(S,u,n,ev){u.kal+=n;ev.push({t:'kalkan',u:u.i,n})},
 guc(u,n,ev){u.gt+=n;ev.push({t:'yazi',u:u.i,m:'Hasar +'+n})},
 don(u,ev){if(u.olu)return;if(u.bag||u.don){ev.push({t:'yazi',u:u.i,m:'Donmadı'});return}u.don=1;ev.push({t:'don',u:u.i})},
 zehirle(u,n,ev){if(u.olu)return;u.zeh=Math.max(u.zeh,n);ev.push({t:'yazi',u:u.i,m:'Zehirlendi',c:'#7fd05a'})},
 ogret(u,y,ev){if(!M.yetler(u).includes(y))u.ek.push(y);u.mm=Math.max(u.mm,4);u.mn=Math.min(u.mm,u.mn+2);ev.push({t:'yazi',u:u.i,m:M.yet[y].ad+' öğrendi'})},
 it(S,u,dx,dy,n,ev){if(u.olu)return;const y=[[u.x,u.y]];let c=0;while(n-->0){if(!M.bos(S,u.x+dx,u.y+dy)){c=1;break}u.x+=dx;u.y+=dy;y.push([u.x,u.y])}if(y.length>1)ev.push({t:'git',u:u.i,yol:y,it:1});if(c)M.hasar(S,u,2,ev)},
 dirilt(S,u,x,y,o,ev){const k=M.kisi[u.id];Object.assign(u,{olu:0,x,y,can:Math.ceil(u.max*o),mn:o===1?u.mm:Math.ceil(u.mm/2),zeh:0,don:0,bag:0,kos:0,kal:0,giz:0,vd:0,bv:0,yd:[],gt:0,ht:0});ev.push({t:'dirildi',u:u.i})},
 beyVur(S,s,ev){const p=S.P[s];if(p.bk){p.bk--;ev.push({t:'beyblok',s});return}p.bey--;ev.push({t:'bey',s});if(p.bey<=0)M.kazan(S,1-s,'bey',ev)},

 /* ---- hareket ve hedefler ---- */
 /* ulaşılan kareler: Map(i -> önceki kare). Dostların arasından geçilir, üstünde durulmaz. */
 yollar(S,u){const o=new Map();if(u.don||u.kos)return o;const g=new Map([[u.y*W+u.x,-1]]);let q=[[u.x,u.y]];const occ={};for(const d of S.U)if(!d.olu)occ[d.y*W+d.x]=d.s;
  for(let n=M.hiz(u);n>0&&q.length;n--){const z=[];for(const[x,y]of q)for(const[a,b]of N4){const c=x+a,d=y+b,i=d*W+c;if(!M.ic(c,d)||g.has(i)||S.eng[i]||M.beyde(c,d)||(S.ces&&S.ces.x===c&&S.ces.y===d)||occ[i]===1-u.s)continue;g.set(i,y*W+x);z.push([c,d]);if(occ[i]===undefined)o.set(i,g)}q=z}return o},
 yol(S,u,x,y){const m=M.yollar(S,u).get(y*W+x);if(!m)return null;const p=[];let i=y*W+x;while(i>=0){p.unshift([i%W,Math.floor(i/W)]);i=m.get(i)}return p},
 /* arada engel var mı: çizgi bir engelin içinden geçiyorsa göremez, köşesini sıyırabilir */
 gor(S,a,b){const d=Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));if(d<2&&M.uzak(a,b)<2)return true;const n=d*10;for(let i=1;i<n;i++){const x=a.x+(b.x-a.x)*i/n,y=a.y+(b.y-a.y)*i/n,c=Math.round(x),e=Math.round(y);if(S.eng[e*W+c]&&Math.abs(x-c)<.4&&Math.abs(y-e)<.4)return false}return true},
 yani(S,u,h){let b=null,bd=99;for(const[a,c]of N4){const x=h.x+a,y=h.y+c;if(x===u.x&&y===u.y)return[x,y];if(M.bos(S,x,y)){const d=Math.abs(u.x-x)+Math.abs(u.y-y);if(d<bd){bd=d;b=[x,y]}}}return b},
 /* hedef listesi: karakter sırası ya da 'b' (rakip bey) */
 hedefler(S,u,y){const o=[];if(u.don)return o;const D=y?M.yet[y]:{hedef:'dusman',men:M.men(u),bey:1};
  if(y?(u.yd.includes(y)||u.mn<D.mana):u.vd)return o;if(D.hedef==='kendi')return[u.i];
  const s=D.hedef==='dost'?u.s:1-u.s;for(const d of S.U){if(d.olu||d.s!==s||M.uzak(u,d)>D.men)continue;if(s!==u.s&&d.giz)continue;if(D.baska&&d===u)continue;if(D.sicra&&!M.yani(S,u,d))continue;if(D.men>1&&!D.asar&&!D.sicra&&!M.gor(S,u,d))continue;o.push(d.i)}
  if(D.bey&&!u.bv){const b={x:BEY[1-u.s][0],y:BEY[1-u.s][1]};if(M.uzak(u,b)<=D.men&&(D.asar||M.gor(S,u,b)))o.push('b')}return o},
 cesmede:(S,u)=>!!S.ces&&!u.don&&M.uzak(u,S.ces)===1,
 kartHedef(S,s,k){const K=M.kart[k];if(K.hedef==='yok')return null;return S.U.filter(u=>K.hedef==='olu'?u.s===s&&u.olu:!u.olu&&(K.hedef==='dusman'?u.s!==s&&!u.giz:u.s===s)).map(u=>u.i)},
 kartYer(S,s,k,u){const o=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(M.bos(S,x,y)&&(M.kart[k].hedef==='olu'?M.bolge(s,y):M.uzak(u,{x,y})<=4))o.push([x,y]);return o},

 /* ---- hamle ----  a.t: yuru, vur, yet, cesme, kart, bitir */
 uygula(S,a,sim){const ev=[],s=S.sira;if(S.faz!=='oyna')return ev;if(a.t==='bitir'){M.bitir(S,ev,sim);return ev}
  if(a.t==='kart'){const p=S.P[s],k=p.el[a.c],K=M.kart[k];if(!K||!S.kh)return ev;const u=a.h!=null?S.U[a.h]:null;const L=M.kartHedef(S,s,k);if(L&&!L.includes(a.h))return ev;
   if((K.hedef==='olu'||K.hedef==='isin')&&!M.kartYer(S,s,k,u).some(q=>q[0]===a.x&&q[1]===a.y))return ev;
   S.kh--;p.el.splice(a.c,1);if(K.sinif<3)S.atik.push(k);ev.push({t:'kart',s,k,u:a.h});K.et(M,S,s,u,ev,a,sim);return ev}
  const u=S.U[a.u];if(S.aks<1||!u||u.olu||u.s!==s||u.don)return ev;
  if(a.t==='yuru'){const y=M.yol(S,u,a.x,a.y);if(!y)return ev;ev.push({t:'git',u:u.i,yol:y});u.x=a.x;u.y=a.y}
  else if(a.t==='cesme'){if(!M.cesmede(S,u))return ev;ev.push({t:'icti',u:u.i});S.cesE=S.ces.y*W+S.ces.x;S.ces=null;S.cesT=S.tur+3;u.zeh=0;M.sifa(S,u,M.CESCAN,ev)}
  else{const y=a.t==='yet'?a.k:null;if(!M.hedefler(S,u,y).includes(a.h))return ev;const D=y&&M.yet[y];const hu=a.h==='b'?null:S.U[a.h];
   ev.push({t:'vur',u:u.i,k:y,x:hu?hu.x:BEY[1-s][0],y:hu?hu.y:BEY[1-s][1],ok:D?D.ok:M.men(u)>1&&M.uzak(u,hu||{x:BEY[1-s][0],y:BEY[1-s][1]})>1,dost:D&&D.hedef!=='dusman'});
   if(D){u.mn-=D.mana;u.yd.push(y)}else u.vd=1;
   if(!hu){u.bv=1;M.beyVur(S,1-s,ev)}else if(D)D.et(M,S,u,hu,ev);else M.hasar(S,hu,M.vur(S,u),ev)}
  S.aks--;return ev},
 CESCAN:7,
 kopya:S=>({...S,U:S.U.map(u=>({...u,yd:u.yd.slice(),ek:u.ek.slice()})),P:S.P.map(p=>({...p,el:p.el.slice()})),atik:S.atik.slice(),deste:S.deste})
});
}
