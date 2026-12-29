'use strict';
const SKILLS=[['☄️','왕만두 투하','화면의 적·장애물 제거, 보스 큰 피해',1,22],['🧊','급속 냉동','장애물·적·보스 6초 정지',5,24],['🥢','한 판 더 추가','만두 35% 증가',12,30],['👑','왕만두 변신','6초 거대·무적',20,28],['🛡️','찜기 뚜껑','9초 방패',35,22],['🪙','황금비','코인 40개와 피버 충전',50,30]];
const PETS=[['꼬마 만두',0xffe2b4,'start',4,120],['고추씨',0xf0502a,'power',.05,200],['육즙이',0xe8b070,'fgain',.08,260],['누룽지',0xc89058,'armor',.05,320],['꿀떡',0xffd23d,'coin',.1,380],['번개콩',0xfff36b,'cd',.06,450],
['팽이',0xf4e8d0,'mob',.08,520],['깨돌이',0xd8c49a,'luck',.12,600],['딸기떡',0xff9eb8,'plus',.08,700],['팝핑캔디',0xff4d6a,'bomb',.06,800],['콩가루',0xe8b56a,'fdur',.3,900],['아기 라면용',0xe8602c,'boss',.1,1200]];
const PETSTAT={start:'시작 만두',power:'공격력',fgain:'피버 충전',armor:'장애물 방어',coin:'코인',cd:'스킬 대기시간',mob:'적 방어',luck:'아이템 운',plus:'+문 효과',bomb:'폭발',fdur:'피버 시간',boss:'보스 피해'};
const DIFF=[['★ 보통',1,1,.35,1],['🔥 어려움',1.25,1.15,.45,1.6],['💀 지옥',1.45,1.3,.55,2.4]];
const QUESTS=[['gates','문 통과',20],['good','좋은 선택',15],['mobs','적 처치',8],['castles','찜통 함락',3],['items','아이템 획득',6],['fevers','피버 발동',3],['coins','코인 획득',150],['bosses','보스 처치',1],['skills','스킬 사용',4],['combos','3연속 성공',3]];
const TITLES=['설거지 막내','만두피 담당','만두소 담당','찜기 관리자','주방 이모님','만두집 점장','프랜차이즈 사장','만두 회장님','3대째 만두 명인','만두의 신'];
const vib=ms=>{if(opt.vib&&navigator.vibrate&&!G.auto&&!posting){try{navigator.vibrate(ms)}catch(e){}}};
const xp=()=>(save.st.castles||0)*10+(save.st.bosses||0)*50+(save.st.gates||0);
const rank=()=>Math.min(99,Math.floor(Math.sqrt(xp()/25))+1);
const rankName=l=>TITLES[Math.min(9,Math.floor((l-1)/5))];
function checkRank(){const l=rank();if(l>(save.lv||1)){const n=(l-(save.lv||1))*50;save.lv=l;save.coin+=n;toast('🎖 Lv'+l+' '+rankName(l)+'  🪙+'+n)}}
function dayQuests(){
const d=Number(today());
if(!save.quest||save.quest.d!==d){const ids=[];let k=d;while(ids.length<3){k=(k*48271)%2147483647;const i=k%QUESTS.length;if(!ids.includes(i))ids.push(i)}save.quest={d,ids,base:ids.map(i=>save.st[QUESTS[i][0]]||0),got:[0,0,0]};persist()}
return save.quest;
}
function claimDaily(){
const d=today();if(save.att===d)return;
save.streak=((save.streak||0)%7)+1;save.att=d;const n=[50,80,120,160,220,300,600][save.streak-1];save.coin+=n;persist();sfx.win();toast('📆 '+save.streak+'일차 출석  🪙+'+n);openHub();
}
function openQuests(){
const q=dayQuests();
panel('📋 오늘의 미션',body=>{
const a=btn('btn'+(save.att===today()?' sm':' go'),save.att===today()?'📆 출석 완료 '+save.streak+'/7':'📆 출석 보상 받기',()=>{claimDaily();openQuests()});body.appendChild(a);
q.ids.forEach((id,n)=>{const m=QUESTS[id],v=Math.min(m[2],(save.st[m[0]]||0)-q.base[n]),done=v>=m[2];
const b=btn('btn sm line'+(done&&!q.got[n]?' go':''),m[1]+'  '+v+'/'+m[2]+(q.got[n]?'  ✔':'  🪙150'),()=>{if(done&&!q.got[n]){q.got[n]=1;save.coin+=150;persist();sfx.win();openQuests()}});body.appendChild(b)});
});
}
function openPets(){
panel('🐣 펫 · 🪙 '+save.coin,body=>{
const g=el('div','grid3');
PETS.forEach((p,i)=>{const lv=save.pets[i]||0,cost=lv?p[4]*lv:p[4],max=lv>=5,on=save.pet===i;
const b=el('button','skin'+(on?' sel':''));const dot=el('i','dot');dot.style.background='#'+p[1].toString(16).padStart(6,'0');dot.textContent='••';
const val=p[2]==='start'?'+'+p[3]*Math.max(1,lv):p[2]==='fdur'?'+'+(p[3]*Math.max(1,lv)).toFixed(1)+'초':Math.round(p[3]*Math.max(1,lv)*100)+'%';
b.append(dot,el('span','',p[0]+(lv?' Lv'+lv:'')),el('small','',PETSTAT[p[2]]+' '+val),el('small','',!lv?'🪙'+cost:!on?'데려가기':max?'MAX':'강화 🪙'+cost));
b.style.opacity=lv||save.coin>=cost?1:.5;
b.onclick=()=>{initAudio();if(lv&&!on)save.pet=i;else if(!max&&save.coin>=cost){save.coin-=cost;save.pets[i]=lv+1;save.pet=i;sfx.win()}else{sfx.bad();return}setPet(save.pet);persist();openPets()};
g.appendChild(b)});
body.appendChild(g);
});
}
function openSkills(){
panel('✨ 스킬 (하나 착용)',body=>{
SKILLS.forEach((s,i)=>{const open=(save.stage>=s[3]);const b=btn('btn sm line'+(save.skill===i?' go':''),s[0]+' '+s[1]+' · '+(open?s[2]:'🔒 '+s[3]+'스테이지'),()=>{if(open){save.skill=i;persist();openSkills()}});b.style.opacity=open?1:.45;body.appendChild(b)});
});
}
function openRecords(){
panel('🎖 Lv'+rank()+' '+rankName(rank()),body=>{
const g=el('div','grid2');
[['최고 점수',save.best.toLocaleString()],['무한 거리',(save.st.far||0)+'m'],['최대 만두',save.st.army||0],['찜통 함락',save.st.castles||0],['보스 처치',save.st.bosses||0],['적 처치',save.st.mobs||0],['최대 콤보',save.st.combo||0],['모은 별',save.st.stars||0],['스킬 사용',save.st.skills||0],['친구 도전 승리',save.st.wins||0]].forEach(r=>{const c=el('div','card');c.append(el('small','',r[0]),el('b','',String(r[1])));g.appendChild(c)});
body.appendChild(g);
(save.top||[]).forEach((t,i)=>body.appendChild(el('div','card',['🥇','🥈','🥉'][i]||String(i+1)+'위')).appendChild(el('b','',t[0].toLocaleString())));
});
}
function exportSave(){const code=btoa(unescape(encodeURIComponent(JSON.stringify(save))));if(navigator.clipboard)navigator.clipboard.writeText(code).then(()=>toast('📋 백업 코드를 복사했어요'),()=>prompt('백업 코드',code));else prompt('백업 코드',code)}
function importSave(){
if(slot<0){toast('세이브 슬롯을 먼저 골라주세요');return}
const code=prompt('백업 코드 붙여넣기');if(!code)return;
try{const o=JSON.parse(decodeURIComponent(escape(atob(code.trim()))));if(!o||typeof o.coin!=='number'||!Array.isArray(o.up))throw 0;save=loadSave(o);persist();toast('✔ 불러왔어요');closeSet()}catch(e){toast('코드를 읽지 못했어요')}
}
const petBody=makeInst(M.pet,8,.9,.8),petEar=makeInst(M.ear,2,.8,.3);
sunShade.cast(petBody,petEar);
let petI=-1,petX=2,petC=null;
function setPet(i){petI=PETS[i]&&save.pets[i]?i:-1;if(petI<0){petBody.count=petEar.count=0;return}const c=petC=hex(PETS[i][1]);const cols=[c,[1,1,1],[1,1,1],[.08,.04,.16],[.08,.04,.16],c];for(let k=0;k<6;k++)setCol(petBody,k,cols[k][0],cols[k][1],cols[k][2]);setCol(petEar,0,c[0]*.8,c[1]*.8,c[2]*.8);setCol(petEar,1,c[0]*.8,c[1]*.8,c[2]*.8);petBody.count=6;petEar.count=2;flag(petBody);flag(petEar)}
const PP=[[0,0,0,.55],[-.2,.12,.42,.17],[.2,.12,.42,.17],[-.2,.12,.56,.08],[.2,.12,.56,.08],[0,-.05,-.55,.2]];
function updPet(dt){
if(petI<0||G.state==='title'){petBody.visible=petEar.visible=false;return}
petBody.visible=petEar.visible=true;petX+=(clamp(G.lead+(G.lead>0?-2.3:2.3),-4.2,4.2)-petX)*(1-Math.exp(-dt*3));
const y=1.5+Math.sin(G.t*4)*.22,z=.6;
for(let k=0;k<6;k++){const p=PP[k];setTR(petBody,k,petX+p[0],y+p[1],z-p[2],p[3],0,0,0)}
setTR(petEar,0,petX-.3,y+.55,z,.18,0,0,.45);setTR(petEar,1,petX+.3,y+.55,z,.18,0,0,-.45);
petBody.instanceMatrix.needsUpdate=petEar.instanceMatrix.needsUpdate=true;
if(Math.random()<.25)emit(petX,y-.4,z,0,-.5,1,.5,.25,petC[0],petC[1],petC[2],0);
}
const skillEl=$('skill'),skillIc=skillEl.firstElementChild;
let hudSkill=-1,hudSkillI=-1;
function skillCd(){return SKILLS[save.skill][4]*(1-Math.min(.5,mod.cd))}
function useSkill(){
if(G.scd>0||(G.state!=='run'&&G.state!=='boss'))return;
const i=save.skill;G.scd=skillCd();stat('skills',1);sfx.fever();vib(40);popText(SKILLS[i][0]);G.flash=.45;G.shake=.5;ring(G.lead,.2,0,13,(i+1)%6,.7);ring(G.lead,.2,0,8,i%6,.6,.1);edge('#7dffd8');G.wave=1;
if(i===0){
for(let j=0;j<mobs.length;j++){const o=mobs[j];if(o.on&&o.d-G.dist<40){explodeAt(o.cx,G.dist-o.d,.7);o.on=false;stat('mobs',1)}}
for(let j=0;j<hz.length;j++){const s=hz[j];if(s.on&&s.d-G.dist<40){explodeAt(s.cx,G.dist-s.d,.6);s.on=false;s.g.visible=false}}
for(let j=0;j<6;j++){const x=(Math.random()-.5)*8,z=-4-j*3;burst(x,4,z,30,8,.6,5,14);burst(x,.5,z,30,9,.5,1,6)}
if(G.state==='boss'){boss.hp-=boss.max*.18;boss.hurt=2;burst(0,3,-13,120,12,.8,5,8)}
noise(.7,.6,800)}
if(i===1){G.freeze=6;for(let j=0;j<60;j++)emit((Math.random()-.5)*10,Math.random()*6,-Math.random()*20,0,-2,4,1.2,.3,.6,.9,1,0)}
if(i===2){G.count=Math.round(soft(Math.ceil(G.count*1.35)+5));stat('army',G.count,true);syncN()}
if(i===3){G.giant=6}
if(i===4){G.shield=9}
if(i===5){let n=40;for(let j=0;j<coins.length&&n;j++){const c=coins[j];if(!c.on){c.on=true;c.d=G.dist+4+n*.45;c.x=Math.sin(n*.6)*2.8;n--}}G.magnet=Math.max(G.magnet,4);addFever(.4)}
}
function updSkill(dt){
if(G.scd>0&&(G.state==='run'||G.state==='boss'))G.scd=Math.max(0,G.scd-dt);
if(G.giant>0)G.giant=Math.max(0,G.giant-dt);
if(G.auto&&G.scd<=0&&Math.random()<.02)useSkill();
const f=Math.round((1-G.scd/skillCd())*40);
if(f!==hudSkill||save.skill!==hudSkillI){skillEl.style.setProperty('--f',f/40);skillEl.classList.toggle('ready',G.scd<=0);skillIc.textContent=SKILLS[save.skill][0];hudSkill=f;hudSkillI=save.skill}
}
let coachT=0;
function coach(dt){if(coachT<=0)return;coachT-=dt;if(coachT<=0||drag!==null&&coachT<3)$('coach').classList.remove('on'),coachT=0}
let fwT=0;
function fireworks(dt){if(G.state!=='result')return;fwT-=dt;if(fwT>0)return;fwT=.35+Math.random()*.4;const x=(Math.random()-.5)*12,y=4+Math.random()*5,z=-6-Math.random()*14;burst(x,y,z,50,7,.45,(Math.random()*6)|0,4);noise(.2,.12,2000)}
let incoming=null;
try{const q=new URLSearchParams(location.search),n=k=>Math.floor(Number(q.get(k)));const s=n('s'),k=n('k'),c=n('n'),p=n('p'),v=n('v');if(s>=1&&s<=100&&s%10!==0&&k>0&&k<2147483647&&c>=5&&c<=200&&p>=10&&p<=60&&v>=0&&v<1e9)incoming={stage:s,seed:k,count:c,power:p/10,score:v}}catch(e){}
function startChallenge(){
if(!incoming)return;initAudio();
if(slot<0){save=newSave()}
G.vs=incoming;G.mode='vs';G.auto=false;G.reel=0;G.stage=incoming.stage;startRun();popText('⚔️ '+incoming.score.toLocaleString());
}
function shareLink(){
const base=location.origin+location.pathname;
if(G.mode==='vs'&&G.vs)return base+'?s='+G.vs.stage+'&k='+G.vs.seed+'&n='+G.vs.count+'&p='+Math.round(G.vs.power*10)+'&v='+G.score;
if(G.mode==='adv'&&!G.isBoss&&save.diff===0)return base+'?s='+G.stage+'&k='+G.seed0+'&n='+Math.min(200,G.count0)+'&p='+Math.min(60,Math.round(G.power0*10))+'&v='+G.score;
return base;
}
const QZ=[[10,'*',2,'+',30],[50,'+',80,'*',3],[200,'*',2,'+',150],[40,'+',30,'%',50],[12,'*',5,'+',40],[300,'+',500,'*',3]];
const qEl=[$('qa'),$('qb')],qText=(op,v)=>op==='*'?'×'+v:op==='%'?'+'+v+'%':'+'+v;
let qi=0,qDone=false,qTimer=0;
function setQuiz(){const q=QZ[qi%QZ.length];qDone=false;$('qq').innerHTML='만두 <b>'+q[0]+'개</b> 보유 중';for(let i=0;i<2;i++){qEl[i].textContent=qText(q[1+i*2],q[2+i*2]);qEl[i].classList.remove('win','lose')}$('qr').textContent='더 많아지는 쪽으로'}
function pickQuiz(n){
if(qDone)return;qDone=true;initAudio();
const q=QZ[qi%QZ.length],res=[apply(q[0],q[1],q[2]),apply(q[0],q[3],q[4])],best=res[0]>=res[1]?0:1,ok=n===best;
for(let i=0;i<2;i++){qEl[i].textContent=qText(q[1+i*2],q[2+i*2])+' = '+res[i];qEl[i].classList.add(i===best?'win':'lose')}
$('qr').textContent=ok?'👑 정답. 만두집 차려도 됩니다':'🧾 계산 실수. '+qText(q[1+best*2],q[2+best*2])+' 쪽이 더 많습니다';
if(ok){sfx.good();G.count=Math.min(420,G.count+60);syncN()}else{sfx.bad();G.shake=.4}
burst(0,1.4,0,ok?120:40,9,.45,ok?-1:2,8);G.flash=ok?.35:.15;
clearTimeout(qTimer);qTimer=setTimeout(()=>{qi++;setQuiz()},2600);
}
$('qa').onclick=()=>pickQuiz(0);$('qb').onclick=()=>pickQuiz(1);
setQuiz();
if(incoming){const b=$('bvs');b.style.display='';b.textContent='⚔️ 친구 기록 '+incoming.score.toLocaleString()+'점 도전';}
