'use strict';
const wrapEl=$('loot'),chestEl=$('chest'),lootText=$('loottext'),lootOk=$('lootok'),wheelEl=$('wheel');
let lootTaps=0,lootDone=null,lootOpen=false,spinning=false,lootAt=0;
function mult(){return 1+(save.reb||0)*.25+Math.min(1,(save.wins||0)*.1)}
function lootShow(title,icon,wheel,done){
lootDone=done;lootTaps=0;lootOpen=false;$('loottitle').textContent=title;chestEl.textContent=icon;chestEl.style.display=wheel?'none':'';$('wheelbox').style.display=wheel?'':'none';lootText.textContent=wheel?'':'세 번 두드려요!';lootOk.style.display=wheel?'':'none';lootOk.textContent=wheel?'🎯 돌리기':'✔ 받기';wrapEl.className='r0 on';
}
function lootClose(){lootOpen=false;wrapEl.className='';const d=lootDone;lootDone=null;if(d)d()}
function reveal(tier,icon,text){
wrapEl.className='on r'+tier;chestEl.style.display='';chestEl.textContent=icon;chestEl.classList.remove('pop');void chestEl.offsetWidth;chestEl.classList.add('pop');$('wheelbox').style.display='none';
lootText.textContent=['일반','✨ 희귀','💜 영웅','🌈 전설'][tier]+' · '+text;lootOk.textContent='✔ 받기';lootOk.style.display='';lootOpen=true;lootAt=performance.now();sfx.win();vib(60+tier*50);persist();
for(let i=0;i<=tier;i++){tone(660*Math.pow(1.3,i),.25,'square',.08,0,.2+i*.1)}
}
function givePet(){const c=[];for(let i=0;i<PETS.length;i++)if((save.pets[i]||0)<5)c.push(i);if(!c.length)return null;const i=c[(Math.random()*c.length)|0];save.pets[i]=(save.pets[i]||0)+1;if(save.pet<0)save.pet=i;setPet(save.pet);return PETS[i][0]+' Lv'+save.pets[i]}
function openChest(){
const first=!save.chests;save.chests=(save.chests||0)+1;const r=Math.random();
const tier=first?2:r<.02?3:r<.12?2:r<.4?1:0;
if(tier===2){const p=givePet();if(p){reveal(2,'🐣','펫 '+p);return}}
if(tier===3){const c=[];for(let i=0;i<SKINS.length;i++)if(!save.own.includes(i))c.push(i);if(c.length){const i=c[(Math.random()*c.length)|0];save.own.push(i);save.coin+=500;reveal(3,'🎨','새 스킨 + 🪙500');return}}
const n=Math.round([40+Math.random()*40,150,350,1000][tier]*mult());save.coin+=n;reveal(tier,'🪙','코인 +'+n);
}
const WHEEL=[['🪙60',60],['🐣펫',-1],['🪙120',120],['🔥+',-2],['🪙200',200],['🪙80',80],['💎800',800],['🪙150',150]];
const WEIGHT=[22,8,18,12,12,20,2,6];
let spinDeg=0;
function spin(){
if(spinning)return;spinning=true;lootOk.style.display='none';
let r=Math.random()*100,k=0;while(k<7&&r>=WEIGHT[k]){r-=WEIGHT[k];k++}
spinDeg+=1440+((360-(k*45+22.5)-spinDeg%360)+360)%360;wheelEl.style.transform='rotate('+spinDeg+'deg)';
for(let i=0;i<18;i++)tone(500+i*30,.05,'square',.05,0,i*i*.0075);
setTimeout(()=>{spinning=false;const w=WHEEL[k];if(w[1]===-1){const p=givePet();if(p){reveal(2,'🐣','펫 '+p);return}}if(w[1]===-2){save.boost=(save.boost||0)+1;reveal(1,'🔥','다음 판 피버 시작');return}const n=w[1]<0?150:w[1];save.coin+=n;reveal(n>=800?3:n>=200?1:0,'🪙','코인 +'+n)},manual?20:2700);
}
function tapChest(){
if(lootOpen||$('wheelbox').style.display!=='none')return;initAudio();lootTaps++;chestEl.classList.remove('shake');void chestEl.offsetWidth;chestEl.classList.add('shake');tone(200+lootTaps*160,.12,'square',.12,600);vib(30);
if(lootTaps>=3)openChest();else lootText.textContent='두드려요! '+(3-lootTaps);
}
chestEl.addEventListener('pointerdown',tapChest);
wrapEl.addEventListener('click',e=>{if(e.target!==lootOk&&lootOpen&&performance.now()-lootAt>700)lootClose()});
document.addEventListener('gesturestart',e=>e.preventDefault());
addEventListener('keydown',e=>{if(!wrapEl.classList.contains('on')||e.code!=='Enter'&&e.code!=='Space')return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;if(lootOk.style.display!=='none')lootOk.click();else tapChest()});
lootOk.onclick=()=>{initAudio();if(!lootOpen&&$('wheelbox').style.display!=='none')spin();else if(lootOpen)lootClose()};
function freeSpin(){if(save.spinDay===today())return;save.spinDay=today();persist();lootShow('🎡 오늘의 무료 뽑기','🎡',true,openHub)}
const ROAD=[['첫 성 함락',s=>s.st.castles>=1,100],['좋은 문 5번',s=>s.st.good>=5,100],['강화 1번',s=>s.up.some(v=>v>0),150],['피버 발동',s=>s.st.fevers>=1,150],['스킬 사용',s=>s.st.skills>=1,150],['3연속 성공',s=>s.st.combos>=1,200],['펫 데려오기',s=>Object.keys(s.pets).length>=1,200],['적 10마리 처치',s=>s.st.mobs>=10,200],['5스테이지 도달',s=>s.stage>=5,300],['첫 보스 처치',s=>s.st.bosses>=1,600]];
function openRoad(){
panel('🚀 새내기 선물 '+(save.road||[]).length+'/10',body=>{
const got=save.road||(save.road=[]);
ROAD.forEach((m,i)=>{const done=!got.includes(i)&&m[1](save);const b=btn('btn sm line'+(done?' go':''),m[0]+'  '+(got.includes(i)?'✔':'🪙'+m[2]),()=>{if(!done)return;got.push(i);save.coin+=m[2];persist();sfx.win();openRoad()});b.style.opacity=got.includes(i)?.45:1;body.appendChild(b)});
const stars=save.st.stars||0,n=save.starBox||0,need=(n+1)*10;
const b=btn('btn line'+(stars>=need?' go':''),'⭐ 별 상자  '+Math.min(stars,need)+'/'+need,()=>{if(stars<need)return;save.starBox=n+1;persist();lootShow('⭐ 별 상자','🎁',false,openRoad)});body.appendChild(b);
});
}
function canRebirth(){return save.stage>30}
function rebirth(){
if(!canRebirth()){toast('31스테이지부터 환생할 수 있어요');return}
if(!confirm('환생하면 스테이지·강화·유물·별 기록이 처음으로 돌아가요.\n대신 코인 +25%, 공격력 +5%가 영구로 붙어요. 환생할까요?'))return;
save.reb=(save.reb||0)+1;save.stage=save.cur=1;save.up=save.up.map(()=>0);save.relics=[];save.stars={};save.diff=0;persist();sfx.fever();toast('👑 '+save.reb+'번째 환생!');openHub();
}
function idleReward(){
const now=Date.now(),gap=save.seenAt?Math.min(8*3600e3,now-save.seenAt):0;save.seenAt=now;
if(gap<30*60e3){persist();return}
const n=Math.round(gap/60e3*(.5+Math.min(100,save.stage)*.05));save.coin+=n;persist();toast('💤 자는 동안 슬라임이 모았어요  🪙+'+n);
}
function addTop(score){if(G.auto||slot<0||!score)return;const t=save.top||(save.top=[]);t.push([score,today()]);t.sort((a,b)=>b[0]-a[0]);if(t.length>10)t.length=10}
function starsPop(stars,got){
const e=$('stars');e.textContent='';
for(let i=0;i<3;i++){const s=el('span','star'+(i<stars?'':' off'),i<stars?'⭐':'☆');s.style.animationDelay=.15+i*.22+'s';e.appendChild(s);if(i<stars&&!manual)tone(700+i*220,.2,'triangle',.18,0,.2+i*.22)}
const c=el('span','got','  🪙+0');e.appendChild(c);
if(manual){c.textContent='  🪙+'+got;return}
const t0=performance.now();const tick=now=>{const p=clamp((now-t0)/900,0,1);c.textContent='  🪙+'+Math.round(got*p);if(p<1&&G.state==='result')requestAnimationFrame(tick)};requestAnimationFrame(tick);
}
function afterResult(){
if(G.auto||posting)return;
if(G.mode==='adv'){const n=save.clears=(save.clears||0)+1;lootShow('🧺 찜통 속 보물','🎁',false,n%3===0?()=>lootShow('🎡 3연속 보너스','🎡',true,null):null)}
}
