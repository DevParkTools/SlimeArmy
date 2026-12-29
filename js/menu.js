'use strict';
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
function btn(cls,text,fn){const b=el('button',cls,text);b.onclick=()=>{initAudio();tone(660,.06,'sine',.12,880);fn()};return b}
function panel(title,build,back){
const h=$('ptitle');if(pageKey!==title){pageKey=title;pageAt=0}h.textContent=title;const body=$('pbody');body.textContent='';build(body);
const f=$('pfoot');f.textContent='';f.appendChild(btn('btn sm','↩ 뒤로',back||openHub));
show('panel');
queueMicrotask(paginate);
}
const fitList=[...document.querySelectorAll('.screen,#loot,#help')].map(c=>({c,b:c.querySelector(':scope>.box')})).filter(o=>o.b);
function room(c){const st=getComputedStyle(c);return[c.clientWidth-parseFloat(st.paddingLeft)-parseFloat(st.paddingRight),c.clientHeight-parseFloat(st.paddingTop)-parseFloat(st.paddingBottom)]}
function fit(o){
if(!o.c.clientHeight||!o.b.offsetHeight)return;
const [w,h]=room(o.c),bh=o.b.offsetHeight,big=innerWidth>=1100&&innerHeight>=760&&o.c.id!=='title'?1.3:1,k=Math.min(big,h/bh,w/o.b.offsetWidth);
o.b.style.transformOrigin=bh>h?'50% 0':'50% 50%';o.b.style.transform=Math.abs(k-1)<.005?'':'scale('+k+')';
}
const fitRO=new ResizeObserver(es=>{for(const e of es){const o=fitList.find(f=>f.b===e.target||f.c===e.target);if(o)fit(o)}});
for(const o of fitList){fitRO.observe(o.b);fitRO.observe(o.c)}
let pageAt=0,pageKey='',pageUnits=[],pageList=[];
const pageNav=el('div','row'),pagePrev=btn('btn sm','◀',()=>showPage(pageAt-1)),pageNum=el('b',''),pageNext=btn('btn sm','▶',()=>showPage(pageAt+1));
pageNav.append(pagePrev,pageNum,pageNext);
function showUnits(set){
for(const u of pageUnits)u.style.display=set.has(u)?'':'none';
for(const g of $('pbody').querySelectorAll(':scope>.grid2,:scope>.grid3,:scope>.grid5'))g.style.display=[...g.children].some(c=>set.has(c))?'':'none';
}
function showPage(n){
if(!pageList.length)return;pageAt=(n+pageList.length)%pageList.length;showUnits(new Set(pageList[pageAt]));pageNum.textContent=(pageAt+1)+' / '+pageList.length;
const o=fitList.find(f=>f.c.id==='panel');fit(o);
}
function paginate(){
const o=fitList.find(f=>f.c.id==='panel'),body=$('pbody');if(!o.c.clientHeight)return;
pageNav.remove();pageUnits=[];
for(const ch of body.children){if(ch.matches('.grid2,.grid3,.grid5'))pageUnits.push(...ch.children);else if(!ch.matches('.row'))pageUnits.push(ch)}
showUnits(new Set(pageUnits));pageList=[];
const limit=room(o.c)[1]/.8;
if(o.b.offsetHeight<=limit){fit(o);return}
$('pfoot').appendChild(pageNav);
let cur=new Set();showUnits(cur);
for(const u of pageUnits){cur.add(u);showUnits(cur);if(o.b.offsetHeight>limit&&cur.size>1){cur.delete(u);pageList.push([...cur]);cur=new Set([u]);showUnits(cur)}}
if(cur.size)pageList.push([...cur]);
showPage(Math.min(pageAt,pageList.length-1));
}
addEventListener('resize',()=>requestAnimationFrame(()=>{if($('panel').classList.contains('on'))paginate();for(const o of fitList)fit(o)}));
function openHub(){
G.auto=false;if(G.state!=='title')goTitle();
dayQuests();idleReward();
panel('🥟 '+(slot+1)+'번 · 🪙 '+save.coin,body=>{
const g=el('div','grid2');
g.appendChild(btn('btn go','🗺 모험 '+Math.min(100,save.stage)+'/100',openMap));
g.appendChild(btn('btn','♾ 무한 '+(save.st.far||0)+'m',()=>startMode('inf')));
g.appendChild(btn('btn','👾 보스 러시',()=>startMode('rush')));
g.appendChild(btn('btn','📅 오늘의 도전'+(save.day===today()?' ✔':''),()=>startMode('day')));
g.appendChild(btn('btn','🛒 강화',openShop));
g.appendChild(btn('btn','🎨 스킨 '+save.own.length+'/30',openSkins));
g.appendChild(btn('btn','🏆 업적',openAch));
g.appendChild(btn('btn','📖 도감',()=>openBook(0)));
g.appendChild(btn('btn','🐣 펫 '+Object.keys(save.pets).length+'/12',openPets));
g.appendChild(btn('btn','✨ 스킬 '+SKILLS[save.skill][0],openSkills));
g.appendChild(btn('btn'+(save.att===today()?'':' go'),'📋 미션·출석',openQuests));
g.appendChild(btn('btn','🎖 Lv'+rank()+' 기록',openRecords));
g.appendChild(btn('btn'+((save.road||[]).length<10?' go':''),'🚀 선물 '+(save.road||[]).length+'/10',openRoad));
g.appendChild(btn('btn'+(save.spinDay===today()?'':' go'),'🎡 무료 뽑기'+(save.spinDay===today()?' ✔':''),freeSpin));
g.appendChild(btn('btn','👑 환생 '+(save.reb||0),rebirth));
g.appendChild(btn('btn','❓ 방법',openHelp));
body.appendChild(g);
},()=>show('title'));
}
let mapW=0;
function openMap(){mapW=Math.floor((Math.min(100,save.stage)-1)/10);drawMap()}
function drawMap(){
const t=WORLDS[mapW];
panel(t[1]+' '+t[0],body=>{
const nav=el('div','row');nav.appendChild(btn('btn sm','◀',()=>{mapW=(mapW+9)%10;drawMap()}));nav.appendChild(el('b','',(mapW+1)+' / 10'));nav.appendChild(btn('btn sm','▶',()=>{mapW=(mapW+1)%10;drawMap()}));body.appendChild(nav);
const g=el('div','grid5');
const dr=el('div','row');DIFF.forEach((d,k)=>{const ok=!k||save.stage>10*k;const b=btn('btn sm'+(save.diff===k?' go':''),ok?d[0]:'🔒 '+(10*k+1),()=>{if(ok){save.diff=k;persist();drawMap()}});b.style.opacity=ok?1:.45;dr.appendChild(b)});body.insertBefore(dr,nav);
for(let i=1;i<=10;i++){const st=mapW*10+i,open=st<=save.stage,s=save.stars[st+save.diff*1000]||0;
const b=btn('btn sm'+(st===save.stage?' go':''),(i===10?BOSSES[mapW][1]:i===5?'✨':open?st:'🔒')+'\n'+(s?'★'.repeat(s):'·'),()=>{if(open)startStage(st)});b.style.opacity=open?1:.45;g.appendChild(b)}
body.appendChild(g);
});
}
function openShop(){
panel('🛒 강화 · 🪙 '+save.coin,body=>{
for(let i=0;i<UPG.length;i++){const u=UPG[i],lv=save.up[i],cost=u[3]+u[4]*lv,max=lv>=10;
const b=btn('btn sm line',u[0]+' '+u[1]+' '+u[2]+'  Lv'+lv+(max?'  MAX':'  🪙'+cost),()=>{if(!max&&save.coin>=cost){save.coin-=cost;save.up[i]++;persist();sfx.good();openShop()}});b.style.opacity=max||save.coin>=cost?1:.45;body.appendChild(b)}
});
}
const skinCost=i=>i<6?60+i*20:i<24?150+(i-6)*30:800+(i-24)*200;
function openSkins(){
panel('🎨 스킨 · 🪙 '+save.coin,body=>{
const g=el('div','grid3');
for(let i=0;i<SKINS.length;i++){const s=SKINS[i],own=save.own.includes(i),cost=skinCost(i);
const b=el('button','skin'+(save.skin===i?' sel':''));
const dot=el('i','dot');const cs=s[1]===2?['#f55','#fd3','#3e8','#3bf','#a6f']:s[2].map(v=>'#'+v.toString(16).padStart(6,'0'));dot.style.background=cs.length>1?'linear-gradient(135deg,'+cs.join(',')+')':cs[0];dot.textContent=ACCI[s[3]];
b.append(dot,el('span','',s[0]),el('small','',own?(save.skin===i?'✔ 착용':'보유'):'🪙'+cost));b.style.opacity=own||save.coin>=cost?1:.5;
b.onclick=()=>{initAudio();if(own)save.skin=i;else if(save.coin>=cost){save.coin-=cost;save.own.push(i);save.skin=i;stat('skins',save.own.length,true);checkAch();sfx.win()}else{sfx.bad();return}setSkin(save.skin);persist();openSkins()};
g.appendChild(b)}
body.appendChild(g);
});
}
function openAch(){
panel('🏆 업적 '+Object.values(save.ach).reduce((a,b)=>a+b,0)+'/60',body=>{
for(let i=0;i<STATS.length;i++){const s=STATS[i],lv=save.ach[s[0]]||0,v=save.st[s[0]]||0,goal=s[3][Math.min(4,lv)];
const r=el('div','ach');const bar=el('i','bar'),fill=el('i');fill.style.width=Math.min(100,v/goal*100)+'%';bar.appendChild(fill);
r.append(el('span','',s[1]+' '+s[2]+'  '+'★'.repeat(lv)+'☆'.repeat(5-lv)),el('small','',v+' / '+goal),bar);body.appendChild(r)}
});
}
const BOOK=[['👾',BOSSES.map(b=>[b[1],b[0],'월드 보스']),'b'],['🔴',MOBS.map(m=>[m[1],m[0],m[4]]),'e'],['⚙️',HAZ.map(h=>[h[1],h[0],'닿으면 터져요']),'h'],['🎁',ITEMS.map(i=>[i[1],i[0],i[2]]),'i'],['🚪',GATEK.map(g=>[g[1],g[2],'문 종류']),'g'],['🔮',RELICS.map(r=>[r[0],r[1],r[2]]),'r']];
function openBook(tab){
panel('📖 도감',body=>{
const nav=el('div','row');BOOK.forEach((b,i)=>nav.appendChild(btn('btn sm'+(i===tab?' go':''),b[0],()=>openBook(i))));body.appendChild(nav);
const g=el('div','grid3'),list=BOOK[tab][1],seen=save.seen[BOOK[tab][2]]||{};
list.forEach((x,i)=>{const c=el('div','card');if(seen[i])c.append(el('b','',x[0]),el('span','',x[1]),el('small','',x[2]));else c.append(el('b','','❔'),el('span','','???'),el('small','','아직 못 만남'));g.appendChild(c)});
body.appendChild(g);
});
}
function offerRelics(){
const box=$('relics');box.textContent='';box.style.display='none';G.offer=null;
if(G.mode!=='adv'||G.stage%10===0||G.auto)return;
const pool=[];for(let i=0;i<RELICS.length;i++)if(!save.relics.includes(i))pool.push(i);
const pick=[];while(pick.length<3&&pool.length)pick.push(pool.splice((Math.random()*pool.length)|0,1)[0]);
if(!pick.length)return;
box.style.display='grid';G.offer=pick;
pick.forEach(i=>{const r=RELICS[i],b=btn('skin','',()=>{if(!G.offer)return;G.offer=null;save.relics.push(i);see('r',i);persist();[...box.children].forEach(c=>{c.disabled=true;c.style.opacity=c===b?1:.25});b.classList.add('sel')});b.append(el('b','',r[0]),el('span','',r[1]),el('small','',r[2]));box.appendChild(b)});
}
const today=()=>{const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()+''};
function startStage(st){G.mode='adv';G.auto=false;G.reel=0;if(worldOf(st)!==worldOf(save.cur))save.relics=[];save.cur=st;G.stage=st;startRun()}
function startMode(m){
G.mode=m;G.auto=false;G.reel=0;G.rush=0;
G.stage=m==='day'?35:m==='rush'?10:1;
startRun();
}
