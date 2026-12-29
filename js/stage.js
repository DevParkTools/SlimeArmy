'use strict';
const mod={cd:0,start:0,power:0,plus:0,mul:0,armor:0,bad:0,fdur:0,fgain:0,coin:0,shield:0,slow:0,mob:0,boss:0,bomb:0,luck:0,revive:0};
function calcMods(){
for(const k in mod)mod[k]=0;
const u=save.up;mod.start=u[0]*4;mod.power=u[1]*.1;mod.fgain=u[2]*.08;mod.fdur=u[3]*.4;mod.coin=u[4]*.1;mod.armor=u[5]*.05;mod.boss=u[6]*.1;mod.luck=u[7]*.1;
if(G.mode==='adv')for(let j=0;j<save.relics.length;j++){const r=RELICS[save.relics[j]];if(r)mod[r[3]]+=r[4]}
const pet=PETS[save.pet];if(pet&&save.pets[save.pet])mod[pet[2]]+=pet[3]*save.pets[save.pet];
if(G.mode==='vs')for(const k in mod)mod[k]=0;
mod.armor=Math.min(.75,mod.armor);mod.bad=Math.min(.75,mod.bad);mod.mob=Math.min(.75,mod.mob);mod.slow=Math.min(.3,mod.slow);
}
function setTheme(w){
const t=WORLDS[w];G.world=w;
skyU.uH.value.setHex(t[2]);groundU.uS.value.setHex(t[2]);skyU.uZ.value.setHex(t[3]);groundU.uA.value.setHex(t[4]);groundU.uB.value.setHex(t[5]);groundU.uE.value.setHex(t[6]);
crystals.geometry=crystalGeos[t[7]];crystals.geometry.setAttribute('aCol',crystalCol);
for(let i=0;i<NC;i++){const c=i%3?hex(t[6]):PAL[i%6];setCol(crystals,i,c[0]*.8,c[1]*.8,c[2]*.8)}
crystalCol.needsUpdate=true;
}
let wx=0;
function weather(dt){
const k=WORLDS[G.world][8];wx+=dt*28*Q[qLv].part;
while(wx>=1){wx--;const x=(Math.random()-.5)*18,z=-Math.random()*30+4,y=Math.random()*9;
if(k===1)emit(x,y+3,z,.4,-1.6,2,2.2,.18,1,1,1,0);
else if(k===2)emit(x,.2,z,.3,1.5+Math.random()*2,3,1.6,.2,1,.45,.1,0);
else if(k===3){if(Math.random()<.03){G.flash=Math.max(G.flash,.12)}emit(x,y+5,z,-.5,-14,2,.7,.13,.55,.7,1,0)}
else if(k===4)emit(x,y+2,z,1.6,-.9,2.5,2.4,.24,1,.55,.75,0);
else if(k===5)emit(x,.3,z,0,1.2,3,2.2,.3,.3,.8,1,0);
else if(k===6)emit(-10,y*.4,z,9,0,3,1.8,.14,1,.8,.4,0);
else if(k===7)emit(x,y*.4+.3,z,Math.sin(x)*.6,.3,3,1.8,.22,.8,1,.4,0);
else if(k===8)emit(x,y+2,z-10,-3,-2,8,1.5,.25,.7,.8,1,0);
else{const c=PAL[(Math.random()*6)|0];emit(x,y+4,z,.5,-2,2,2,.22,c[0],c[1],c[2],0)}}
}
function gatePick(){
const w=G.mode==='adv'||G.mode==='vs'?Math.floor((G.stage-1)/10):9;
if(G.mut==='mystery'&&rand()<.5)return['q',0];
const t=rnd(0,Math.min(11,5+w*2+(G.stage>3?1:0)));
return t;
}
function makeGate(kind,best){
const big=Math.max(8,Math.round(best*.5));
switch(kind){
case 0:return['+',big+rnd(3,20)];case 1:return['-',Math.max(3,Math.round(best*.3))];case 2:return['*',rand()<.8?2:3];case 3:return['/',2];
case 4:return['%',rnd(3,9)*10];case 5:return['s',0];case 6:return['f',0];case 7:return['h',0];case 8:return['c',rnd(2,6)*5];case 9:return['q',0];case 10:return['g',0];default:return['y',Math.max(10,Math.round(best*.3))];
}
}
const value=(c,o)=>o[0]==='f'?c*1.7:o[0]==='s'?c*1.3:o[0]==='h'?c*1.15:o[0]==='c'?c*1.02:o[0]==='q'?c*1.4:o[0]==='g'?c*1.35:apply(c,o[0],o[1]);
function spawnRow(d,r){
const best=G.best;let A,B2;
if(r===0){A=['*',2];B2=['+',rnd(22,30)+Math.round(best)]}
else{
const k=gatePick();A=typeof k==='number'?makeGate(k,best):k;
if(A[0]==='*')B2=['+',Math.max(8,Math.round(best*(rand()<.5?.6:A[1]-.5)))];
else if(A[0]==='-'||A[0]==='/')B2=rand()<.5?['+',Math.max(8,Math.round(best*.4))]:['%',rnd(3,6)*10];
else if(A[0]==='+')B2=rand()<.5?['*',2]:['-',Math.max(3,Math.round(best*.3))];
else B2=rand()<.5?['+',Math.max(10,Math.round(best*.6))]:['*',2];
}
const flip=rand()<.5,l=free(gates);if(!l)return;l.on=true;const rr=free(gates);if(!rr){l.on=false;return}
for(let n=0;n<2;n++){const g=n?rr:l,o=(n===0)!==flip?A:B2;g.on=true;g.d=d;g.x=n?2.25:-2.25;g.op=o[0];g.v=o[1];g.hit=0;g.pair=n?l:rr;g.g.visible=true;g.panel.visible=true;paintGate(g)}
const real=o=>o[0]==='q'||o[0]==='g'?best*1.2:apply(best,o[0],o[1]);
G.best=Math.round(soft(Math.max(real(A),real(B2),best)));
}
function spawnMid(d,r){
const lv=G.mode==='adv'||G.mode==='vs'?G.stage:G.mode==='rush'?1:G.mode==='day'?35:Math.floor(G.dist/90)+6;
const w=Math.floor((lv-1)/10);
const count=G.mut==='maze'?2:1+(lv>25&&rand()<.35?1:0);
for(let n=0;n<count;n++){
const dd=d+n*5-(count-1)*2.5;
const side=rand()<.5?-2.2:2.2;
const what=G.mut==='bonus'?3:r===0?2:rnd(0,3);
if(what===0){const h=free(hz);if(h){h.on=true;h.type=rnd(0,Math.min(7,1+w+(lv>4?1:0)));h.d=dd;h.x=h.type===6?side*.5:side;h.amp=h.type===0?Math.min(2.4,.6+lv*.08):h.type===4?1.6:0;h.ph=rand()*6;h.killed=0;h.cap=0;h.g.visible=true;for(let j=0;j<h.vis.length;j++)h.vis[j].visible=j===h.type;see('h',h.type)}}
else if(what===1){const m=free(mobs);if(m){m.on=true;m.type=rnd(0,Math.min(7,w+(lv>2?1:0)));m.d=dd;m.x=m.cx=side*.9;m.ph=rand()*6;m.split=m.type===3?1:0;m.hp=m.max=Math.max(5,Math.round(G.best*.16*(G.mut==='big'?1.8:1)));see('e',m.type)}}
else if(what===2){const it=free(items);if(it){it.on=true;const t=r===0?0:rnd(0,7);it.type=t;it.d=dd;it.x=side;it.s.material.map=etex(ITEMS[t][1]);it.h.material.color.setHex(t===0?0xffaa33:t===1?0x44ddff:t===7?0xff66aa:0xffe066);it.g.visible=true;see('i',t)}}
}
if(mod.luck&&rand()<mod.luck*.5){const it=free(items);if(it){it.on=true;it.type=rnd(1,7);it.d=d+8;it.x=rand()<.5?-2:2;it.s.material.map=etex(ITEMS[it.type][1]);it.g.visible=true}}
const cx=(rand()-.5)*5,num=G.mut==='rich'||G.mut==='bonus'?18:6;
for(let j=0;j<num;j++){const c=free(coins);if(c){c.on=true;c.d=d-9+j*.9;c.x=cx+Math.sin(j*.7)*(G.mut==='rich'||G.mut==='bonus'?1.8:.5)}}
}
function genStage(rows){
clearTrack();G.best=G.count;
const w=G.world,isBoss=G.mode==='rush'||(G.mode==='adv'&&G.stage%10===0);
G.isBoss=isBoss;
if(isBoss)rows=G.mode==='rush'?2:4;
let d=22;
for(let r=0;r<rows;r++){spawnRow(d,r);if(r<rows-1)spawnMid(d+12,r);d+=23;if(r>=6)break}
G.rows=rows;G.made=Math.min(rows,7);G.nextD=d;
G.len=G.mode==='inf'?1e9:23*rows+30;
G.hp=Math.max(12,Math.round(G.best*Math.min(.8,.35+Math.min(G.stage,30)*.015))*(G.mut==='mystery'?.7:1)*(G.mode==='adv'?DIFF[save.diff][1]:1));
}
function extend(){
if(G.made<G.rows&&G.nextD-G.dist<95){spawnRow(G.nextD,G.made);if(G.made<G.rows-1)spawnMid(G.nextD+12,G.made);G.nextD+=23;G.made++}
else if(G.mode==='inf'&&G.nextD-G.dist<95){spawnRow(G.nextD,G.made);spawnMid(G.nextD+12,G.made);G.nextD+=23;G.made++;G.rows=G.made;const w=Math.floor(G.dist/300)%10;if(w!==G.world){setTheme(w);popText(WORLDS[w][1]);G.flash=.5}}
}
