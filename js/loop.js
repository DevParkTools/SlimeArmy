'use strict';
function updSlimes(dt){
const sk=SKINS[skinI],sm=sk[1],c0=skinC[0],c1=skinC[skinC.length-1];
const n=G.n,R2=.21*Math.sqrt(n)+.01,wx=Math.min(1,(G.state==='title'?3:1.9)/R2),wz=Math.min(1,(aspect<1?2.7:3.4)/R2),sc=(1.3-Math.min(1,n/300)*.5)*(G.giant>0?1.7:1);
const m=slimes.instanceMatrix.array,fv=G.feverT>0,col=slimes.geometry.attributes.aCol.array;
let w=0;
for(let i=0;i<n;i++){
const rr=.21*Math.sqrt(i+.5),a=i*2.39996;
let x,y,z,sx,sy;
const born=clamp((G.t-SB[i])*4,0,1),pop=born<1?born*(1+Math.sin(born*Math.PI)*.9):1;
if(SS[i]===0){
const k=1-Math.exp(-dt*(5+(i%7)*1.3+(1-rr/R2)*4));
SX[i]+=(clamp(G.lead+Math.cos(a)*rr*wx,-4.6,4.6)-SX[i])*k;SZ[i]+=(Math.sin(a)*rr*wz-SZ[i])*k;
const ph=G.t*(fv?13:9)+i*1.7,h=Math.sin(ph),hop=h>0?h:0;
x=SX[i];z=SZ[i];const sq=h>0?hop*.28:h*.3;sy=1+sq;sx=1-sq*.6;y=.15*sc*sy+hop*(G.state==='result'||G.state==='collapse'?.9:.28);
if(G.wave>0){const wp=(1-G.wave)*1.8-rr/R2*.8;if(wp>0&&wp<1){const up=Math.sin(wp*Math.PI);y+=up*1.1;sy+=up*.25}}
}else if(SS[i]===1){
const u=G.stateT-SL[i];
if(u<0){x=SX[i];z=SZ[i];const sq=Math.min(.35,(u+.3>0?(u+.3):0));sy=1-sq;sx=1+sq*.7;y=.15*sc*sy}
else{
if(u<=dt*1.5){FX[i]=SX[i];FZ[i]=SZ[i]}
const p=Math.min(1,u/.55);x=lerp(SX[i],TX[i],p);z=lerp(SZ[i],TZ[i],p);y=lerp(.15,TY[i],p)+Math.sin(p*Math.PI)*3.5;sy=1.35;sx=.82;
if(i%6===0&&Math.random()<.5*Q[qLv].part){const c=PAL[fv?i%6:0];emit(x,y,z,0,0,0,.25,.45,c[0],c[1],c[2],0)}
if(p>=1){SS[i]=2;hitCastle(x,y,z,i)}
}
}else continue;
const s=sc*pop;
setTS(m,w,x,y,z,s*sx,s*sy,s*sx);
{const sh=SS[i]===0?s*Math.max(.35,1-y*.35):0;setTS(shade.instanceMatrix.array,w,x,.015,z,sh,1,sh*.85)}
const k=w*3;
if(fv||sm===2){const h=(G.t*(fv?.25:.1)+SZ[i]*.08+SX[i]*.04+8)%1*TAU;col[k]=.55+.2*Math.cos(h);col[k+1]=.62+.2*Math.cos(h-2.09);col[k+2]=.6+.2*Math.cos(h+2.09)}
else if(i%23===0){col[k]=1;col[k+1]=.82;col[k+2]=.25}
else{const v=(i%5)*.035-.05,c=sm===1&&i%2?c1:c0;col[k]=c[0]+v;col[k+1]=c[1]+v;col[k+2]=c[2]+v}
w++;
}
slimes.count=shade.count=w;flag(slimes);shade.instanceMatrix.needsUpdate=true;if(SKINS[skinI][3])accM[SKINS[skinI][3]].count=w;
}
function hitCastle(x,y,z,i){
if(G.state!=='attack')return;
G.landed++;G.dmg+=G.count/Math.max(1,G.n)*G.power*(G.feverT>0?1.5:1);
if(i%3===0){burst(x,y,z,3,7,.34,i%6,12);knockSome(1);G.shake=Math.max(G.shake,.18);if(i%9===0)sfx.pop()}
if(G.dmg>=G.hp)win();
}

const elHud=$('hud');let hudBuff='',hudPlay=null,hudCount=-1,hudCoin=-1,hudStage=-1,hudProg=-1,hudF=-1,hudHp=-1;
const elCnt=$('cnt'),elProg=$('progf'),elFever=$('fever'),elHpf=$('hpf'),elHpt=$('hpt'),elStg=$('stg'),elCoin=$('coin'),elCap=$('cap');
function updHud(){
const c=Math.ceil(G.count);
if(c!==hudCount){elCnt.textContent='🥟 '+c;elCnt.style.scale='1.3';hudCount=c}else if(elCnt.style.scale!=='1')elCnt.style.scale='1';
const stg=G.mode==='inf'?Math.round(G.dist/5)*5:G.mode==='rush'?G.rush+1:G.mode==='day'?0:G.stage;if(stg!==hudStage){elStg.textContent=G.mode==='inf'?stg+'m':G.mode==='day'?'📅':stg;hudStage=stg}
const bf=(G.shield>0?'🛡️':'')+(G.freeze>0?'🧊':'')+(G.magnet>0?'🧲':'')+(G.twice?'✖️':'')+(G.rocket>0?'🚀':'');if(bf!==hudBuff){$('buff').textContent=bf;hudBuff=bf}
if(save.coin!==hudCoin){elCoin.textContent=save.coin;hudCoin=save.coin}
const p=Math.round(clamp(G.mode==='inf'?(G.dist%300)/300:G.dist/(G.len-11),0,1)*200);if(p!==hudProg){elProg.style.transform='scaleX('+p/200+')';hudProg=p}
const f=Math.round((G.feverT>0?G.feverT/5:G.fever)*50);if(f!==hudF){elFever.style.setProperty('--f',f/50);elFever.classList.toggle('ready',G.fever>=1);hudF=f}
if(G.state==='attack'||G.state==='boss'){const b=G.state==='boss',max=b?boss.max:G.hp,h=Math.max(0,Math.ceil(b?boss.hp:G.hp-G.dmg));if(h!==hudHp){elHpt.textContent=(b?BOSSES[boss.i][1]+' '+BOSSES[boss.i][0]:'🧺')+' '+h;elHpf.style.transform='scaleX('+h/max+')';hudHp=h}}
}

function step(rdt){
if(G.state==='pause'||MP.hold)return;
let dt=rdt;
if(G.hitstop>0){G.hitstop-=rdt;dt=rdt*.05}
else if(G.slow>0){G.slow-=rdt;dt=rdt*.35}
G.t+=dt;G.stateT+=dt;
G.shake=Math.max(0,G.shake-rdt*2.2);G.flash=Math.max(0,G.flash-rdt*2.5);G.zoom=Math.max(0,G.zoom-rdt*3);
if(capT>0){capT-=rdt;if(capT<=0)elCap.style.display='none'}
if(capT<=0)elCap.style.display='none';
if(G.shield>0)G.shield=Math.max(0,G.shield-dt);if(G.freeze>0)G.freeze=Math.max(0,G.freeze-dt);if(G.magnet>0)G.magnet=Math.max(0,G.magnet-dt);if(G.rocket>0)G.rocket=Math.max(0,G.rocket-dt);
if(G.shield>0&&G.state!=='title'&&Math.random()<.6){const a=Math.random()*TAU;emit(G.lead+Math.cos(a)*2,.4+Math.random(),Math.sin(a)*2,0,1,0,.4,.3,.4,.8,1,0)}
if(G.feverT>0){G.feverT-=dt;if(Math.random()<.8)emit((Math.random()-.5)*9,.1,-Math.random()*18,0,3+Math.random()*4,8,.7,.35,1,.6+Math.random()*.4,.3,0)}
if(G.state==='run'||G.state==='boss'){
const ax=((kr?1:0)-(kl?1:0)+joy)*(G.mut==='mirror'?-1:1);
if(ax){G.px=clamp(G.px+ax*9*dt,-3.2,3.2);dragP=G.px;if(drag!==null)drag=null}
if(G.fever>=1){G.feverWait+=dt;if(G.feverWait>1.6)startFever()}
}
G.lead+=(G.px-G.lead)*(1-Math.exp(-dt*12));
if(G.state==='run')updWorld(dt);
else if(G.state==='boss')updFight(dt);
else if(G.state==='attack'){
if(G.landed>=G.n&&G.stateT>.5&&G.dmg<G.hp){failAt=performance.now();fail('🧺 딱 '+Math.max(1,Math.ceil((1-G.dmg/G.hp)*100))+'% 모자랐어요')}
}else if(G.state==='collapse'){
const z=G.isBoss?-13:-(G.len-G.dist);
if(Math.random()<.2){const x=(Math.random()-.5)*11,y=2+Math.random()*6;burst(x,y,z+Math.random()*4,24,10,.45,Math.random()*6|0,5);if(Math.random()<.3){G.shake=Math.max(G.shake,.3);noise(.3,.25,1500)}}
if(G.stateT>(G.auto?2.2:2.4)){
if(G.auto){if(G.reel===1){G.reel=2;startRun(4);G.count=60;syncN();G.fever=.7;G.flash=.6;reelCap('처음엔 <b>10개</b>였습니다',2.2)}else{G.stage=G.stage%100+1;startRun(G.reel?4:0)}}
else showResult();
}
}else if(G.state==='title'){
if(Math.random()<.12)burst((Math.random()-.5)*9,.5+Math.random()*4,-3-Math.random()*6,10,3,.35,Math.random()*6|0,1);
}
if(G.state!=='fail'){updSlimes(dt);if(G.state!=='title'){if(G.isBoss){bricks.visible=roofs.visible=false}else updCastle(dt);updBoss(dt,G.state==='run'?-30-Math.max(0,G.len-11-G.dist):-13)}weather(dt)}
groundU.uD.value=G.dist;groundU.uF.value=skyU.uF.value=G.feverT>0?1:0;groundU.uT.value=skyU.uT.value=G.t;
updPet(dt);updSkill(dt);coach(rdt);fireworks(rdt);updFx(rdt,dt);
updCrystals();updCamera(rdt);updParts(dt);
if(G.state!=='title')updHud();
const play=G.state==='run'||G.state==='boss'||G.state==='attack'||G.state==='collapse';if(play!==hudPlay){elHud.classList.toggle('play',play);hudPlay=play}
music();
}
