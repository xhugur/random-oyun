'use strict';
{
/* 11x12 hücre. # duvar  S başlangıç  E çıkış  ^ diken  a b c düğme  A B C aynı harfli kapı  K anahtar  L kilitli kapı  = ince platform  o yıldız tozu */
const LV=[
 {n:0,t:'Sağ ve sol düğmelerle yürü, okla zıpla. Kapıya ulaş.',m:['###########','#.........#','#.........#','#.........#','#.........#','#.........#','#.......o.#','#......===#','#...==....#','#........E#','#S..##..###','###########']},
 {n:1,t:'Düğmenin üstüne çık, Yankı’ya bas, sonra kapıya koş.',m:['###########','#.........#','#.........#','#.........#','#.........#','#.........#','#....######','#....#....#','#....#....#','#....A...E#','#S.a.A..o##','###########']},
 {n:1,t:'Yankın senin yaptığını aynen tekrarlar.',m:['###########','#.........#','#.........#','#..o......#','#.===.....#','#a...=....#','####...####','#.....#...#','#..==.#...#','#=....A..E#','#S....A.###','###########']},
 {n:1,t:'Tek başına yetişemezsin. Yankının başına çıkıp zıpla.',m:['###########','#.........#','#.........#','#.........#','#.........#','#.........#','#.........#','#.o......E#','#.....#####','#.....#...#','#S....#...#','###########'],alt:1},
 {n:2,t:'İki düğme, iki yankı.',m:['###########','#.........#','#.a.......#','#===......#','#.....=...#','#.......===','#...=.....#','#.....#####','#==...#...#','#..=..AB.E#','#S.b..AB.##','###########']},
 {n:1,t:'Anahtar kilidi açar. Dikenlere basma.',m:['###########','#K........#','#==.....a.#','#.....====#','#...=.....#','#=........#','#..==.....#','#......=..#','#.......###','#...##A..L#','#S.^##A.LE#','###########']},
 {n:2,t:'Biri yolu açar, biri düğmeye gider, biri çıkar.',m:['###########','#.........#','#.........#','#.........#','#......o..#','###########','#b.A......#','####..#####','#...==.####','#.==...####','#Sa..^.B.E#','###########']},
 {n:2,t:'Hem kapı kapalı hem basamak yüksek.',m:['###########','#.....#...#','#.....#...#','#.....#...#','#.....#...#','#.....#...#','#.....#...#','#.....A..E#','#.....#####','#.....#...#','#Sa...#...#','###########'],alt:2},
 {n:2,t:'Tavandaki kapak ancak biri basarken açık.',m:['###########','#...#.....#','#E..B...b.#','#####..####','#....==...#','#..==.....#','#......==.#','####A######','#.........#','#..===....#','#S......a.#','###########']},
 {n:3,t:'Üç renk, üç yankı ve sen.',m:['###########','#.........#','#c.......b#','###.....###','#...===...#','#.........#','#.==...==.#','#....=....#','#....######','#..==ABC..#','#S.a.ABC.E#','###########']},
];
const W=11,H=12,ST=1/60,G=26,JV=11.2,SP=4.4;
const LG={LV,W,H,
 tile:(L,x,y)=>y<0?'.':y>=H||x<0||x>=W?'#':L.m[y][x],
 mk(L){let s;L.m.forEach((r,y)=>{const x=r.indexOf('S');if(x>=0)s=[x+.5,y+1]});return{x:s[0],y:s[1],vx:0,vy:0,g:true,key:false,f:1}},
 /* katı mı? open: açık kapı harfleri */
 solid(L,x,y,open,key){const c=LG.tile(L,Math.floor(x),Math.floor(y));if(c==='#')return true;if(c>='A'&&c<='C')return!open.has(c);if(c==='L')return!key;return false},
 /* oyuncu ayaktan ölçülür: genişlik .56, boy .8. gh: üstüne çıkılabilen yankılar */
 step(L,p,inp,open,gh){const hw=.28,hh=.8;p.vx=inp.x*SP;if(inp.x)p.f=inp.x;if(inp.j&&p.g){p.vy=-JV;p.g=false;p.jp=1}else p.jp=0;p.vy=Math.min(p.vy+G*ST,13);
  let nx=p.x+p.vx*ST;const sx=nx+Math.sign(p.vx)*hw;if(p.vx&&[.02,.4,hh-.02].some(d=>LG.solid(L,sx,p.y-d,open,p.key)))nx=p.x;p.x=nx;
  let ny=p.y+p.vy*ST;p.g=false;if(p.vy>=0){const y1=Math.floor(ny-1e-6),y0=Math.floor(p.y-1e-6);
    for(let ty=y0+1;ty<=Math.floor(ny);ty++){const land=[p.x-hw+.02,p.x+hw-.02].some(x=>LG.solid(L,x,ty+.01,open,p.key)||(LG.tile(L,Math.floor(x),ty)==='='));if(land&&p.y<=ty+1e-6){ny=ty;p.vy=0;p.g=true;break}}
    if(!p.g)for(const q of gh){const top=q.y-.8;if(Math.abs(q.x-p.x)<.5&&p.y<=top+.14&&ny>=top){ny=top;p.vy=0;p.g=true;break}}}
  else if([p.x-hw+.02,p.x+hw-.02].some(x=>LG.solid(L,x,ny-hh,open,p.key))){ny=p.y;p.vy=0}
  p.y=ny;const c=LG.tile(L,Math.floor(p.x),Math.floor(p.y-.3));if(c==='K')p.key=true;return c},
 press(L,list){const s=new Set();for(const p of list){const c=LG.tile(L,Math.floor(p.x),Math.floor(p.y-.3));if(c>='a'&&c<='c')s.add(c.toUpperCase())}return s}
};
OS._dunku=LG;
ART.icon.dunku=`<g opacity=".4" transform="translate(-10 2)"><circle cx="32" cy="20" r="13" fill="#6fd0c0"/><path d="M18 60V38h28v22z" fill="#6fd0c0"/></g><g transform="translate(8 2)"><circle cx="32" cy="20" r="13" fill="#ffd9a8"/><path d="M19 18c0-20 26-20 26 0z" fill="#d8382f"/><path d="M18 60V38h28v22z" fill="#d8382f"/><circle cx="29" cy="22" r="2" fill="${INK}"/><circle cx="38" cy="22" r="2" fill="${INK}"/></g>`;
OS.add({id:'dunku',name:'Dünkü Ben',cat:'Platform bulmaca',c:'#2d3f6b',d:'#18244a',wall:'#7f8fc4',trim:'#2d3f6b',aw:'#6fd0c0',
 intro:'Az önceki halinle birlikte çalış. Tek başına açamayacağın kapılar var.',
 how:['Sol ve sağ düğmelerle yürü, okla zıpla.','Renkli düğmeye basılı durulduğu sürece aynı renk kapı açık kalır.','Yankı düğmesi seni başa sarar. O ana kadar yaptıklarını dünkü halin tekrarlar ve son yerinde durur.','Olmadıysa Sıfırla, bölümü baştan başlatır.'],
 twist:['Yardımcın başka biri değil, birkaç saniye önceki sensin. Onun başına basıp daha yükseğe zıplayabilirsin.','Her bölümde yankı sayın sınırlı.'],
 goals:['3. bölümü geç','7. bölümü geç',`Bütün bölümleri geç`],redoText:'Bu bölüm baştan başlar.',
 start(ctx){
  const n=(ctx.data.level||1)-1,li=n%LV.length,L=LV[li],C=ctx.canvas(),k=C.k;let ps=LG.mk(L),rec=[],ghosts=[],fr=0,acc=0,open=new Set(),fin=false,die=0,left=L.n;const inp={x:0,j:false};let jb=0,cy=0;
  ctx.css(`.pad{position:absolute;left:0;right:0;bottom:12px;display:flex;justify-content:center;gap:8px;padding:0 10px;z-index:3}.pad button{height:74px;border-radius:18px;background:#18244a;color:#fff;font:400 15px/1.1 var(--disp);touch-action:none;flex:1 1 0;max-width:92px;display:grid;place-items:center}.pad button.dn,.pad button:active{background:#6fd0c0;color:var(--ink)}.pad svg{width:30px;height:30px}.pad .yan{background:#a5355a;flex:1.2 1 0;max-width:110px}.dmsg{position:absolute;left:14px;right:14px;top:4px;text-align:center;font-weight:700;font-size:15px;z-index:2;pointer-events:none}`);
  const ar=(r)=>svg(24,24,`<path transform="rotate(${r} 12 12)" d="M12 4l8 9h-5v7H9v-7H4z" fill="currentColor"/>`);
  const btn=(l,html,dn,up,c='')=>{const b=h('button'+c,{'aria-label':l,html});b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}b.classList.add('dn');dn()});const u=()=>{b.classList.remove('dn');up&&up()};b.addEventListener('pointerup',u);b.addEventListener('pointercancel',u);return b};
  let lf=0,rt=0;const ax=()=>inp.x=rt-lf;
  const by=btn('Yankı','Yankı',()=>echo(),null,'.yan');const pad=h('div.pad',[btn('Sol',ar(-90),()=>{lf=1;ax()},()=>{lf=0;ax()}),btn('Sağ',ar(90),()=>{rt=1;ax()},()=>{rt=0;ax()}),by,btn('Sıfırla',ART.ui.redo,()=>reset()),btn('Zıpla',ar(0),()=>{jb=.13})]);
  ctx.stage.append(h('div.dmsg',L.t),pad);
  const rewind=()=>{ps=LG.mk(L);rec=[];fr=0;die=0};
  const echo=()=>{if(fin||ctx.paused||!left||rec.length<10)return;ghosts.push(rec);left--;sfx('pour');rewind();ui()};const reset=()=>{if(fin)return;ghosts=[];left=L.n;sfx('tap');rewind();ui()};
  const ui=()=>{ctx.hud([['Bölüm',n+1],['Yankı',left],['Süre',(rec.length/60).toFixed(1).replace('.',',')]]);by.disabled=!left;by.style.opacity=left?1:.4};
  const gp=(g,f)=>{const q=g[Math.min(f,g.length-1)];return{x:q[0],y:q[1],f:q[2]}};
  const KY=e=>{const d=e.type==='keydown';if(e.key==='ArrowLeft'){lf=+d;ax()}if(e.key==='ArrowRight'){rt=+d;ax()}if(d&&!e.repeat&&(e.key==='ArrowUp'||e.key===' '))jb=.13;if(d&&e.key==='e')echo()};addEventListener('keydown',KY);addEventListener('keyup',KY);ctx.onhide=()=>{};
  const win=()=>{fin=true;const lv=n+1;ctx.data.level=lv+1;ctx.best(lv);[3,7,LV.length].forEach((g,i)=>lv>=g&&ctx.star(i));OS.persist();ctx.after(500,()=>ctx.end({title:li===LV.length-1?'Hepsi tamam!':`${lv}. bölüm tamam`,text:li===LV.length-1?'Bütün odalardan çıktın. İstersen baştan, daha hızlı dene.':`${(rec.length/60).toFixed(1).replace('.',',')} saniyede, ${L.n-left} yankıyla.`,jeton:8,again:'Sıradaki bölüm'}))};
  ui();let ut=0;
  ctx.loop(dt=>{if(!ctx.alive){return}if(fin)return;if(die>0){die-=dt;if(die<=0)rewind();return}acc+=dt;jb=Math.max(0,jb-dt);while(acc>=ST&&!fin&&die<=0){acc-=ST;fr++;const gs=ghosts.map(g=>gp(g,fr));open=LG.press(L,[...gs,ps]);inp.j=jb>0&&ps.g;const c=LG.step(L,ps,inp,open,gs);if(ps.jp){jb=0;sfx('pop')}rec.push([ps.x,ps.y,ps.f]);if(c==='E'){sfx('great');win()}else if(c==='^'||ps.y>H+1||LG.solid(L,ps.x,ps.y-.4,open,ps.key)){die=.45;sfx('bad')}}
    if((ut+=dt)>.1){ut=0;ui()}},
  ()=>{const top=34,av=C.h-top-100,T=Math.min(C.w/W,av/H),ox=(C.w-T*W)/2,oy=top+(av-T*H)/2;const X=x=>ox+x*T,Y=y=>oy+y*T;k.fillStyle='#2d3f6b';k.fillRect(0,0,C.w,C.h);k.fillStyle='#3a4f85';k.fillRect(ox,oy,T*W,T*H);k.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<5;i++)k.fillRect(ox+T*(1.3+i*2),oy+T*1.4,T,T*1.6);
   const DC={A:'#ff8f5c',B:'#f58bb8',C:'#ffe07a'};L.m.forEach((r,y)=>[...r].forEach((c,x)=>{const px=X(x),py=Y(y);if(c==='#'){k.fillStyle='#18244a';k.fillRect(px,py,T+1,T+1);if(LG.tile(L,x,y-1)!=='#'&&y){k.fillStyle='#6fd0c0';k.fillRect(px,py,T+1,4)}}
     else if(c==='='){k.fillStyle='#c98b4b';k.fillRect(px,py,T+1,T*.24);k.fillStyle='#8a5423';k.fillRect(px,py+T*.24,T+1,3)}else if(c==='^'){k.fillStyle='#d5dae8';for(let i=0;i<3;i++){k.beginPath();k.moveTo(px+T*i/3,py+T);k.lineTo(px+T*(i+.5)/3,py+T*.5);k.lineTo(px+T*(i+1)/3,py+T);k.fill()}}
     else if(DC[c]){const o=open.has(c);k.fillStyle=DC[c];if(o)k.globalAlpha=.22;k.fillRect(px+T*.25,py,T*.5,T+1);k.fillStyle='rgba(43,29,42,.35)';k.fillRect(px+T*.45,py,T*.1,T+1);k.globalAlpha=1}else if(c==='L'&&!ps.key){k.fillStyle='#ffe07a';k.fillRect(px,py,T+1,T+1);k.fillStyle=INK;k.beginPath();k.arc(px+T/2,py+T*.42,T*.13,0,7);k.fill();k.fillRect(px+T*.45,py+T*.45,T*.1,T*.28)}
     else if(DC[c.toUpperCase()]&&c<='c'){const dn=open.has(c.toUpperCase());k.fillStyle=DC[c.toUpperCase()];const hh=dn?.1:.24;k.fillRect(px+T*.1,py+T*(1-hh),T*.8,T*hh)}
     else if(c==='K'&&!ps.key){k.strokeStyle='#ffe07a';k.lineWidth=T*.1;k.beginPath();k.arc(px+T*.35,py+T*.5,T*.16,0,7);k.moveTo(px+T*.5,py+T*.5);k.lineTo(px+T*.88,py+T*.5);k.lineTo(px+T*.88,py+T*.66);k.stroke()}
     else if(c==='E'){k.fillStyle='#ffe07a';k.beginPath();k.arc(px+T/2,py+T*.42,T*.38,Math.PI,0);k.lineTo(px+T*.88,py+T);k.lineTo(px+T*.12,py+T);k.fill();k.fillStyle='#a5355a';k.beginPath();k.arc(px+T/2,py+T*.48,T*.26,Math.PI,0);k.lineTo(px+T*.76,py+T);k.lineTo(px+T*.24,py+T);k.fill()}}));
   const man=(p,g)=>{const x=X(p.x),y=Y(p.y),s=T;k.save();k.translate(x,y);k.scale(p.f||1,1);k.globalAlpha=g?.62:1;k.fillStyle=g?'#6fd0c0':'#d8382f';k.beginPath();k.roundRect?k.roundRect(-s*.24,-s*.46,s*.48,s*.46,s*.1):k.rect(-s*.24,-s*.46,s*.48,s*.46);k.fill();k.fillStyle=g?'#b9efe6':'#ffd9a8';k.beginPath();k.arc(0,-s*.56,s*.24,0,7);k.fill();k.fillStyle=g?'#3fa79a':'#8f1f1a';k.beginPath();k.arc(0,-s*.6,s*.25,Math.PI,0);k.fill();k.fillRect(0,-s*.63,s*.34,s*.06);k.fillStyle=INK;k.beginPath();k.arc(s*.1,-s*.52,s*.035,0,7);k.fill();k.restore()};
   ghosts.forEach(g=>man(gp(g,fr),1));if(!(die>0&&(die*20|0)%2))man(ps)});
  ctx._S={L,get p(){return ps},ghosts,inp,get fin(){return fin}};ctx._echo=echo;ctx._jump=()=>{jb=.13};
 }});
}
