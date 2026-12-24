'use strict';
{
const COL=['#e23a55','#f3b51f','#2f9e8f','#6f45ad','#f48a1d','#3a78c9','#f39ac0','#7fb535','#7a4a2a','#dfe6e8'];
const CAP=4;
const cfg=l=>({n:Math.min(3+Math.floor((l+1)/3),10),hide:l>=4,cork:l>=8&&l%2===0});
const top=b=>b[b.length-1];
const doneB=b=>b.length===CAP&&b.every(c=>c===b[0]);
const runLen=b=>{let k=0;for(let i=b.length-1;i>=0&&b[i]===top(b);i--)k++;return k};
const can=(a,b)=>a.length&&b.length<CAP&&!doneB(a)&&(!b.length||top(b)===top(a));
const solved=B=>B.every(b=>!b.length||doneB(b));
/* derinlik öncelikli çözücü: bölümün çözülebildiğini kanıtlar */
function solve(B,cork,limit=30000){const seen=new Set();let n=0;const st=[[B,cork]];
 while(st.length){const[b,ck]=st.pop();if(solved(b))return true;if(++n>limit)return false;
  const open=ck>=0&&!b.some(doneB)?ck:-1;const key=b.map(x=>x.join('')).sort().join('|')+(open>=0);if(seen.has(key))continue;seen.add(key);
  const mv=[];for(let i=0;i<b.length;i++){if(i===open)continue;const a=b[i];if(!a.length||doneB(a))continue;const r=runLen(a);let emptyDone=false;for(let j=0;j<b.length;j++){if(i===j||j===open||!can(a,b[j]))continue;
    if(!b[j].length){if(emptyDone||r===a.length)continue;emptyDone=true}const k=Math.min(r,CAP-b[j].length);const nb=b.map(x=>x);nb[i]=a.slice(0,a.length-k);nb[j]=b[j].concat(Array(k).fill(top(a)));mv.push([(b[j].length?2:0)+(k===r?1:0),nb])}}
  mv.sort((x,y)=>x[0]-y[0]);for(const m of mv)st.push([m[1],open])}
 return false}
function gen(l){const c=cfg(l);for(let s=0;;s++){const r=seeded(l*7919+s*104729+13);const p=[];for(let i=0;i<c.n;i++)for(let k=0;k<CAP;k++)p.push(i);shuffle(p,r);
  const B=[];for(let i=0;i<c.n;i++)B.push(p.slice(i*CAP,i*CAP+CAP));B.push([],[]);if(B.some(doneB))continue;const cork=c.cork?B.length-1:-1;
  if(solve(B,cork))return{lv:l,B,cork,hid:B.map(b=>c.hide?Math.max(0,b.length-1):0),mv:0,extra:1,un:[]}}}
OS._serbet={gen,solve,cfg};
OS.add({id:'serbet',name:'Şerbet Sırası',cat:'Bulmaca',c:'#b83763',d:'#7a1c40',wall:'#f2b9b0',trim:'#a5355a',aw:'#c2385f',
 intro:'Her şişede tek renk şerbet kalsın.',
 how:['Bir şişeye, sonra dökeceğin şişeye dokun.','Yalnızca aynı rengin üstüne ya da boş şişeye dökebilirsin.','Takılırsan geri al ya da bölüm başına bir kez boş şişe iste.'],
 twist:['4. bölümden sonra alttaki katlar gizli: rengi ancak üstü boşalınca görürsün.','Bazı bölümlerde şişelerden biri tıpalı. İlk rengi tamamlayınca açılır.'],
 goals:['5 bölüm geç','15 bölüm geç','30 bölüm geç'],redoText:'Bu bölüm baştan kurulur, bölüm numaran değişmez.',
 start(ctx){
  const lv=ctx.data.level||1;let S=ctx.saved&&ctx.saved.lv===lv?ctx.saved:gen(lv);
  const col=h('div.col'),msg=h('div.msg'),rack=h('div.rack'),tools=h('div.tools');col.append(msg,rack,tools);ctx.stage.append(col);
  let sel=-1,busy=false;
  const bu=h('button.tool',{html:ART.ui.undo+'Geri al',on:{click(){if(busy||!S.un.length)return;const u=JSON.parse(S.un.pop());S.B=u.B;S.hid=u.hid;S.cork=u.cork;sel=-1;sfx('tap');draw();ctx.save(S)}}});
  const be=h('button.tool',{html:ART.ui.plus+'Boş şişe',on:{click(){if(busy||!S.extra)return;S.extra=0;S.B.push([]);S.hid.push(0);S.un=[];sel=-1;sfx('place');layout();draw();ctx.save(S)}}});tools.append(bu,be);
  let W=0,H=0,els=[];
  const layout=()=>{const n=S.B.length;let best=null;for(let r=1;r<=3;r++){const c=Math.ceil(n/r);const w=Math.min((W-(c-1)*12)/c,(H/r-26)/3.5,62);if(!best||w>best.w)best={w,c}}
    rack.style.gridTemplateColumns=`repeat(${best.c},${best.w}px)`;rack.style.setProperty('--w',best.w+'px');rack.replaceChildren();
    els=S.B.map((b,i)=>{const e=h('button.bot',{'aria-label':(i+1)+'. şişe',on:{pointerdown(){tap(i)}}},[h('div.liq'),h('div.cork')]);rack.append(e);return e})};
  const draw=()=>{S.B.forEach((b,i)=>{const e=els[i],q=e.firstChild;while(q.children.length<CAP)q.append(h('i'));
     for(let k=0;k<CAP;k++){const c=q.children[k],on=k<b.length,hd=on&&k<S.hid[i];c.style.height=on?'25%':'0';if(on){c.style.background=hd?'#6d5a6b':COL[b[k]];c.textContent=hd?'?':'';c.dataset.c=hd?'x':b[k]}}
     e.classList.toggle('sel',sel===i);e.classList.toggle('full',doneB(b)&&!S.hid[i]);e.classList.toggle('corked',S.cork===i)});
    bu.disabled=!S.un.length;be.disabled=!S.extra;ctx.hud([['Bölüm',S.lv],['Hamle',S.mv],['Tamam',S.B.filter(doneB).length+'/'+cfg(S.lv).n]])};
  const tap=i=>{if(busy||ctx.paused)return;if(S.cork===i){msg.textContent='Tıpa, ilk renk tamamlanınca açılır.';sfx('bad');return}
    if(sel<0){if(S.B[i].length&&!doneB(S.B[i])){sel=i;sfx('pick')}return draw()}
    if(sel===i){sel=-1;return draw()}
    const a=S.B[sel],b=S.B[i];if(!can(a,b)){sel=S.B[i].length&&!doneB(S.B[i])?i:-1;sfx('pick');return draw()}
    S.un.push(JSON.stringify({B:S.B,hid:S.hid,cork:S.cork}));if(S.un.length>60)S.un.shift();
    const c=top(a);let k=0;while(a.length&&top(a)===c&&b.length<CAP&&(k===0||a.length>S.hid[sel])){b.push(a.pop());k++}
    if(S.hid[sel]>=a.length&&a.length)S.hid[sel]=a.length-1;if(!a.length)S.hid[sel]=0;
    S.mv++;sfx('pour');const from=els[sel],to=els[i];const dx=to.offsetLeft-from.offsetLeft;from.style.setProperty('--tilt',dx>=0?'24deg':'-24deg');from.classList.add('pour');setTimeout(()=>from.classList.remove('pour'),260);
    sel=-1;msg.textContent='';if(doneB(b)){sfx('good');if(S.cork>=0){S.cork=-1;msg.textContent='Tıpa açıldı!'}}draw();
    if(solved(S.B))win();else{ctx.save(S);if(!S.B.some((x,p)=>p!==S.cork&&S.B.some((y,q)=>p!==q&&q!==S.cork&&can(x,y)&&!(runLen(x)===x.length&&!y.length))))msg.textContent=S.extra?'Hamle kalmadı. Boş şişe isteyebilirsin.':'Hamle kalmadı. Geri al ya da baştan başla.'}};
  const win=()=>{busy=true;ctx.clear();ctx.data.level=S.lv+1;ctx.best(S.lv);[5,15,30].forEach((g,i)=>S.lv>=g&&ctx.star(i));OS.persist();
    ctx.after(600,()=>ctx.end({title:`${S.lv}. bölüm tamam`,text:`${S.mv} hamlede dizdin.`,jeton:3+Math.min(S.lv/4,8),again:'Sıradaki bölüm'}))};
  ctx.fit((w,hh)=>{W=Math.min(w,560)-32;H=hh-130;layout();draw()});
  msg.textContent=lv===1?'Bir şişeye dokun, sonra dökeceğin yere.':cfg(lv).cork?'Bir şişe tıpalı. Önce bir rengi tamamla.':lv===4?'Artık alttaki katlar gizli.':'';
  ctx._S=S;ctx._tap=tap;
 }});
}
