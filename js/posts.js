'use strict';
const clean=()=>{clearTrack()};
const put=(st,n)=>{G.stage=st;startRun();G.count=n;syncN()};
const SCENES=[
()=>{put(1,420);clean();sim(1.6)},
()=>{put(41,120);sim(1.5)},
()=>{put(31,520);startFever();G.flash=0;sim(1.2)},
()=>{put(21,200);sim(.6);explode(-2.2,-3,2.4);explode(2.4,-6,2);explode(-.5,-9,1.8);sim(.16)},
()=>{put(62,150);clean();const s=hz[0];s.on=true;s.type=1;s.d=15;s.x=0;s.ph=.9;s.g.visible=true;s.vis.forEach((v,j)=>v.visible=j===1);const m=mobs[0];m.on=true;m.type=2;m.d=24;m.x=m.cx=-2;m.hp=m.max=50;sim(.9)},
()=>{put(80,300);clean();G.dist=G.len-11;startBoss();boss.hp=boss.max=1e12;sim(1.4)},
()=>{put(12,450);clean();G.dist=G.len-11;sim(.1);G.hp=1e9;sim(1.3)},
()=>{put(94,380);clean();G.len=14;buildCastle();startAttack();G.hp=1;startFever();G.flash=0;sim(2.1)}
];
function sim(sec){const n=Math.round(sec*60);for(let i=0;i<n;i++)step(1/60)}
let posting=false;
function makePosts(){
initAudio();posting=true;
const keep=save,ks=slot,snd=opt.snd,fl=opt.flash,sh=opt.shake;
opt.snd=false;opt.flash=false;opt.shake=false;slot=-1;save=newSave();save.up=[5,3,0,0,0,0,0,0];G.mode='adv';
force=[1080,1080];resize();G.labels=false;
const out=$('shots');out.textContent='';const urls=[];
for(let i=0;i<SCENES.length;i++){G.auto=true;G.reel=0;G.shot=i;G.close=i===0?.55:i===1||i===2?.8:i<5?1:.9;SCENES[i]();G.flash=0;snapCam=true;updCamera(1);updParts(0);G.flash=0;renderer.setRenderTarget(trB);renderer.clear();render();const u=canvas.toDataURL('image/png');urls.push(u);const im=document.createElement('img');im.src=u;im.alt='slime-'+(i+1);im.onclick=()=>download(u,'mandu-army-'+(i+1)+'.png');out.appendChild(im)}
force=null;G.labels=true;G.close=1;opt.snd=snd;opt.flash=fl;opt.shake=sh;save=keep;slot=ks;posting=false;
resize();goTitle();show('posts');
$('bsaveall').onclick=()=>urls.forEach((u,i)=>setTimeout(()=>download(u,'mandu-army-'+(i+1)+'.png'),i*350));
return urls;
}
