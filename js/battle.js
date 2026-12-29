'use strict';
let shotAcc=0;
function updFight(dt){
const i=boss.i;
if(G.auto){G.px+=clamp((boss.warn>0?safeSpot():0)-G.px,-dt*9,dt*9);if(G.fever>=1)startFever()}
G.fever=Math.min(1,G.fever+dt*.07*(1+mod.fgain));
const dmg=G.count*G.power*(1+mod.boss)*(G.feverT>0?2:1)*(G.auto?1.3:1)*dt;
boss.hp-=dmg;
shotAcc+=dt*26*Q[qLv].part;
while(shotAcc>=1&&G.n){shotAcc--;const j=(Math.random()*G.n)|0,t=.55,c=PAL[G.feverT>0?(Math.random()*6)|0:0];emit(SX[j],.4,SZ[j],(-SX[j]*.8)/t,(2.5+7*t*t)/t,(-13-SZ[j])/t,t,.6,c[0],c[1],c[2],14);if(Math.random()<.18){boss.hurt=1;burst((Math.random()-.5)*3,1.5+Math.random()*3,-11.5,5,6,.45,-1,8);if(Math.random()<.4)sfx.pop()}}
if(G.freeze<=0)boss.atk-=dt*(G.raged?1.6:1)*(G.mode==='adv'?DIFF[save.diff][2]:1);
if(!G.raged&&boss.hp<boss.max*.5){G.raged=true;popText('💢 분노');sfx.bad();G.shake=1;G.flash=.4;for(let k=0;k<boss.parts.length;k++){const t=boss.parts[k][0];let n=0;for(let j=0;j<k;j++)if(boss.parts[j][0]===t)n++;const c=boss.parts[k][7];setCol(bossM[t],n,Math.min(1,c[0]*1.35+.15),c[1]*.7,c[2]*.7);bossM[t].geometry.attributes.aCol.needsUpdate=true}}
if(boss.warn<=0&&boss.atk<=0){warns[0].on=warns[1].on=false;aim();boss.warn=Math.max(.7,1.15-i*.04);sfx.bad()}
if(boss.warn>0&&G.freeze<=0){boss.warn-=dt;for(let n=0;n<2;n++){const q=warns[n];if(q.on)q.m.material.opacity=.22+.3*Math.abs(Math.sin(G.t*14))}
if(boss.warn<=0){let hit=false;for(let n=0;n<2;n++){const q=warns[n];if(!q.on)continue;burst(q.x,.3,-.5,50,10,.5,2,9);burst(q.x,.3,-3,30,8,.5,5,9);if(Math.abs(G.lead-q.x)<q.w)hit=true;q.on=false;q.m.visible=false}
G.shake=Math.max(G.shake,.55);noise(.35,.5,700);
if(hit&&G.shield<=0&&G.feverT<=0&&G.giant<=0&&!G.auto){vib(90);G.combo=0;hurtArmy(Math.max(5,boss.base*.3*(1-mod.armor)));G.flash=Math.max(G.flash,.25);popText('💢')}
boss.atk=Math.max(.35,1.1-i*.07)}}
if(boss.hp<=0){boss.hp=0;stat('bosses',1);warns[0].m.visible=warns[1].m.visible=false;warns[0].on=warns[1].on=false;killBoss();win();return}
if(G.count<.5){G.count=0;syncN();failAt=performance.now();fail('👾 만두가 먼저 떨어졌습니다')}
}
function startRun(rows){
G.state='run';G.stateT=0;G.dist=0;
const d=today();
G.mut=G.mode==='day'?MUT[Number(d)%8][0]:(G.mode==='adv'||G.mode==='vs')&&G.stage%10===5?MUT[(G.stage/10|0)%8][0]:G.mode==='adv'&&G.stage%10===7?'bonus':'';
if(G.auto||G.reel)G.mut='';
seed=MP.on?MP.match.seed%2147483646+1:G.mode==='day'?Number(d):G.mode==='vs'?G.vs.seed:1+((Math.random()*2e9)|0);G.seed0=seed;
calcMods();
dayQuests();
setTheme(G.mode==='day'?Number(d)%10:G.mode==='rush'?G.rush:G.mode==='inf'?0:worldOf(G.stage));
G.count=G.mut==='tiny'?5:10+mod.start;G.power=(G.mut==='tiny'?2:1)+mod.power;
if(G.mode==='rush')G.count+=G.rush*12+30;
if(G.mode==='vs'){G.count=G.vs.count;G.power=G.vs.power}
if(G.mode!=='vs'){G.power*=1+(save.reb||0)*.05;if(save.boost>0&&!G.auto){save.boost--;G.fever=1}}
G.count0=G.count;G.power0=G.power;G.intro=G.auto||posting?0:1;G.wave=0;
if(!G.auto)setTimeout(()=>{if(G.state==='run')banner(MP.on?'🥟 물량 대결':G.mode==='inf'?'♾ 무한':G.mode==='rush'?'👾 러시':G.mode==='day'?'📅 오늘의 도전':'STAGE '+G.stage,WORLDS[G.world][0]||'','#1d6a4c')},0);G.scd=4;G.giant=0;G.combo=0;G.raged=false;
coachT=!G.auto&&!posting&&!(save.st.gates>0)?4:0;$('coach').classList.toggle('on',coachT>0);
G.px=G.lead=0;G.fever=0;G.feverT=0;G.feverWait=0;G.dmg=0;G.hitstop=0;G.slow=0;G.shake=0;G.flash=0;G.zoom=0;G.launched=G.landed=0;G.n=0;
G.shield=mod.shield;G.freeze=G.magnet=G.twice=G.rocket=0;G.got=0;G.revived=false;G.picks=G.right=G.mulN=G.addN=0;
clearParts();genStage(rows||Math.min(7,5+(G.stage>>2)));
if(G.isBoss)bricks.visible=roofs.visible=false;
buildCastle();setSkin(save.skin);setPet(save.pet);syncN();
show(null);$('hud').classList.add('on');$('hp').style.display='none';
snapCam=true;elCap.style.top='27%';
if(G.reel!==2)caption(0);
const mt=G.mut==='bonus'?['bonus','🪙','보너스']:MUT.find(m=>m[0]===G.mut);
if(mt)popText(mt[1]+' '+mt[2]);else if(!G.auto&&G.mode==='adv'&&(G.stage-1)%10===0&&G.stage>1)popText(WORLDS[G.world][1]+' '+WORLDS[G.world][0]);
}
function startGame(){
G.auto=false;G.reel=0;G.mode='adv';
if(save.stage<=1&&!(save.st.gates>0)){G.stage=1;startRun()}else openHub();
}
function startAuto(){initAudio();G.auto=true;G.reel=0;G.mode='adv';G.stage=3;save=newSave();save.up=[6,4,0,0,0,0,0,0];save.stage=100;slot=-1;startRun()}
function startReel(){startAuto();G.reel=1;reelCap('만두 <b>600개</b> 투입',2.2);clearTrack();G.count=600;syncN();G.len=13;G.hp=420;buildCastle();for(let i=0;i<G.n;i++){SB[i]=-9;SX[i]=(Math.random()-.5)*7;SZ[i]=Math.random()*4-1}startFever();startAttack();G.launched=0;G.stateT=.5;G.shake=.6;G.flash=.5;burst(0,3,-13,200,14,.7,-1,8)}

function startFever(){stat('fevers',1);G.fever=0;G.feverWait=0;G.feverT=5+mod.fdur;sfx.fever();popText('🔥 FEVER');G.flash=Math.max(G.flash,.5);G.shake=Math.max(G.shake,.4);burst(G.lead,1,0,120,10,.5,-1,6)}
function addFever(v){if(G.feverT>0)return;G.fever=Math.min(1,G.fever+v*(1+mod.fgain)*(G.mut==='hot'?2:1))}

function killSlime(i){
const x=SX[i],z=SZ[i];burst(x,.3,z,8,5,.35,0,14);
const last=G.n-1;SX[i]=SX[last];SZ[i]=SZ[last];SY[i]=SY[last];SB[i]=SB[last];G.n=last;
}
function explode(x,z,size){
burst(x,.8,z,60*size,13,.55,5,10);burst(x,.8,z,30*size,9,.7,1,4);G.shake=Math.max(G.shake,.6*size);G.flash=Math.max(G.flash,.35*size);G.hitstop=Math.max(G.hitstop,.07);sfx.boom();
}

function startAttack(){
G.state='attack';G.stateT=0;G.launched=0;G.landed=0;$('hp').style.display=G.auto?'none':'block';
const cz=-(G.len-G.dist);
for(let i=0;i<G.n;i++){SS[i]=1;SL[i]=(i*.618034)%1*(G.reel===1?.8:2.2);TX[i]=(Math.random()-.5)*8;TY[i]=.4+Math.random()*3.2;TZ[i]=cz+.5}
sfx.fever();
}
function win(){
G.state='collapse';G.stateT=0;vib(200);if(!G.isBoss){collapse();stat('castles',1)}G.hitstop=.16;G.slow=1.3;G.shake=1.2;G.flash=.9;sfx.boom();sfx.win();popText('💥💥💥');
const z=G.isBoss?-13:-(G.len-G.dist);for(let i=0;i<5;i++)burst((i-2)*2,2+Math.random()*3,z,36,15,.6,-1,7);
$('hp').style.display='none';
}
function fail(msg){
if(MP.on){versusRegroup();return}
G.state='fail';sfx.lose();$('ft').textContent=msg;
if(G.auto){startRun();return}
if(G.mode==='inf'){endInf();return}
save.wins=0;persist();show('fail');
}
