'use strict';
const costS=()=>UPG[0][3]+UPG[0][4]*save.up[0],costP=()=>UPG[1][3]+UPG[1][4]*save.up[1];
function refreshUp(){$('upS').textContent='🥟+4  🪙'+costS();$('upS').style.display=save.up[0]>=10?'none':'';$('upP').style.display=save.up[1]>=10?'none':'';$('upP').textContent='⚔️+10%  🪙'+costP();$('upS').style.opacity=save.coin>=costS()?1:.45;$('upP').style.opacity=save.coin>=costP()?1:.45;$('coin').textContent=save.coin}

let kx=0,kl=false,kr=false,joy=0,drag=null,dragX=0,dragP=0,lastTap=0;
canvas.addEventListener('pointerdown',e=>{
initAudio();
const now=performance.now();
if(G.shoot&&now-lastTap<320)cycleShoot();
lastTap=now;
if(drag===null){drag=e.pointerId;dragX=e.clientX;dragP=G.px;try{canvas.setPointerCapture(e.pointerId)}catch(err){}}
});
canvas.addEventListener('pointermove',e=>{if(e.pointerId!==drag)return;G.px=clamp(dragP+(e.clientX-dragX)/Math.min(innerWidth,innerHeight*.8)*10*(G.mut==='mirror'?-1:1),-3.2,3.2)});
const endDrag=e=>{if(e.pointerId===drag)drag=null};
canvas.addEventListener('pointerup',endDrag);canvas.addEventListener('pointercancel',endDrag);
const stick=$('stick'),knob=$('knob');let joyId=null;
function joyMove(e){const r=stick.getBoundingClientRect();const dx=clamp((e.clientX-r.left-r.width/2)/42,-1,1),dy=clamp((e.clientY-r.top-r.height/2)/42,-1,1);joy=Math.abs(dx)<.12?0:dx;knob.style.transform='translate('+dx*34+'px,'+dy*34+'px)'}
stick.addEventListener('pointerdown',e=>{initAudio();joyId=e.pointerId;try{stick.setPointerCapture(e.pointerId)}catch(err){}joyMove(e)});
stick.addEventListener('pointermove',e=>{if(e.pointerId===joyId)joyMove(e)});
const joyEnd=e=>{if(e.pointerId===joyId){joyId=null;joy=0;knob.style.transform=''}};
stick.addEventListener('pointerup',joyEnd);stick.addEventListener('pointercancel',joyEnd);
$('skill').addEventListener('pointerdown',()=>{initAudio();useSkill()});
$('fever').addEventListener('pointerdown',()=>{if((G.state==='run'||G.state==='boss')&&G.fever>=1)startFever()});
addEventListener('keydown',e=>{
const k=e.code;
if(k==='ArrowLeft'||k==='KeyA'){kl=true;e.preventDefault()}
if(k==='ArrowRight'||k==='KeyD'){kr=true;e.preventDefault()}
if(e.repeat)return;
initAudio();
if(k==='Space'){e.preventDefault();if((G.state==='run'||G.state==='boss')&&G.fever>=1)startFever()}
if(k==='KeyC')cycleShoot();
if(k==='KeyE'||k==='ShiftLeft')useSkill();
if(k==='Escape'){if(G.shoot)exitShoot();else if($('settings').classList.contains('on'))closeSet();else if(G.state==='pause')resume();else pauseGame()}
if((k==='KeyR'||k==='Enter'||k==='Space')&&G.state==='fail'){e.preventDefault();startRun()}
});
addEventListener('keyup',e=>{if(e.code==='ArrowLeft'||e.code==='KeyA')kl=false;if(e.code==='ArrowRight'||e.code==='KeyD')kr=false});
function releaseAll(){kl=kr=false;joy=0;joyId=null;drag=null;knob.style.transform=''}
addEventListener('blur',releaseAll);
document.addEventListener('visibilitychange',()=>{if(document.hidden){releaseAll();if(!G.auto)pauseGame();if(ac)ac.suspend()}else if(ac)ac.resume()});
document.addEventListener('contextmenu',e=>e.preventDefault());
if(matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0&&matchMedia('(hover:none)').matches)document.body.classList.add('touch');
addEventListener('touchstart',()=>document.body.classList.add('touch'),{once:true,passive:true});

let curScreen=null,setFrom=null;
function show(id){if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();if(curScreen)$(curScreen).classList.remove('on');curScreen=id;if(id){$(id).classList.add('on');$(id).scrollTop=0}}
function goTitle(){
$('coach').classList.remove('on');coachT=0;G.scd=0;G.giant=0;
G.state='title';G.auto=false;G.reel=0;G.mode='adv';G.mut='';G.count=70;G.n=0;G.dist=0;G.len=999;G.lead=G.px=0;G.feverT=0;G.stage=1;G.shake=G.flash=G.zoom=0;G.shield=G.freeze=G.magnet=G.rocket=0;
clearTrack();setTheme(0);setSkin(save.skin);setPet(save.pet);updBoss(0,0);bricks.visible=roofs.visible=false;
clearParts();syncN();show('title');$('hud').classList.remove('on');
}
function pauseGame(){if(MP.on)return;if(G.state==='run'||G.state==='attack'||G.state==='boss'){G.prev=G.state;G.state='pause';show('pause')}}
function resume(){G.state=G.prev;show(null)}
function openSet(){setFrom=curScreen;show('settings');refreshSet()}
function closeSet(){show(setFrom)}
function refreshSet(){document.querySelectorAll('[data-o]').forEach(b=>{const v=opt[b.dataset.o];b.textContent=v?'ON':'OFF';b.classList.toggle('v',v)})}
document.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const k=b.dataset.o;opt[k]=!opt[k];if(k==='snd'&&master)master.gain.value=opt.snd?.6:0;refreshSet();persist()});
function loadSave(o){const n=Object.assign(newSave(),o);if(o&&!o.up){n.up[0]=Math.min(10,o.sLv||0);n.up[1]=Math.min(10,o.pLv||0);n.stage=Math.min(100,n.stage);n.cur=n.stage}delete n.sLv;delete n.pLv;return n}
function renderSlots(){
const l=$('slotlist');l.textContent='';
for(let i=0;i<3;i++){
const s=data.slots[i],row=document.createElement('div');row.className='slot';
const b=document.createElement('button');b.className='btn main';b.textContent=s?'📁 '+(i+1)+'   🧺 '+(s.stage||1)+'   🪙 '+(s.coin||0):'➕ '+(i+1)+'   새 게임';
b.onclick=()=>{slot=i;save=loadSave(data.slots[i]);G.auto=false;persist();refreshUp();startGame()};
row.appendChild(b);
if(s){const d=document.createElement('button');d.className='btn sm';d.textContent='🗑';let armed=false;d.onclick=()=>{if(!armed){armed=true;d.textContent='❓';return}data.slots[i]=null;slot=-1;persist();renderSlots()};row.appendChild(d)}
l.appendChild(row);
}
}
const tap=(id,fn)=>$(id).addEventListener('click',()=>{initAudio();tone(660,.06,'sine',.12,880);fn()});
tap('bstart',()=>{renderSlots();show('slots')});
document.querySelector('[data-back]').onclick=()=>show('title');
tap('bset',openSet);tap('bset2',openSet);tap('bclose',closeSet);
tap('bauto',startAuto);tap('breel',startReel);
tap('bpost',makePosts);
tap('bshoot',cycleShoot);tap('bshoot2',()=>{startAuto();cycleShoot()});tap('bshoot3',()=>{resume();cycleShoot()});
tap('bpause',()=>{if(G.auto)goTitle();else pauseGame()});
tap('bresume',resume);tap('bre2',()=>startRun());
const home=()=>{if(G.auto||slot<0)goTitle();else{persist();goTitle();openHub()}};tap('bhome',home);tap('bhome2',home);tap('bhome3',home);tap('bpclose',goTitle);
tap('bnext',next);
tap('bshare',share);tap('bhelp',openHelp);tap('bvs',startChallenge);tap('bexp',exportSave);tap('bimp',importSave);
tap('upS',()=>{if(save.coin>=costS()){save.coin-=costS();save.up[0]++;persist();refreshUp();sfx.good()}});
tap('upP',()=>{if(save.coin>=costP()){save.coin-=costP();save.up[1]++;persist();refreshUp();sfx.good()}});
let failAt=0;
$('fail').addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;if(performance.now()-failAt>150)startRun()});
tap('bretry',()=>startRun());
