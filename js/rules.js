'use strict';
function hurtArmy(k){G.count=Math.max(0,Math.round(G.count-k));syncN()}
function explodeAt(x,z,size){vib(30);ring(x,.2,z,4+size*3,5,.5);explode(x,z,size*(1+mod.bomb))}
function takeItem(t,x,z){
stat('items',1);G.shake=Math.max(G.shake,.2);
if(t===0){explodeAt(x,z,1);addFever(.45);G.count=Math.min(99999,G.count+Math.ceil(G.count*(.1+mod.bomb))+5);
for(let j=0;j<mobs.length;j++){const o=mobs[j];if(o.on&&Math.abs(o.d-G.dist)<30){explodeAt(o.cx,G.dist-o.d,.5);o.on=false;stat('mobs',1)}}
for(let j=0;j<hz.length;j++){const s=hz[j];if(s.on&&Math.abs(s.d-G.dist)<30){explodeAt(s.cx,G.dist-s.d,.5);s.on=false;s.g.visible=false}}}
else{sfx.good();burst(x,1,z,50,9,.45,-1,6)}
if(t===1)G.shield=7;if(t===2)G.freeze=5;if(t===3)G.magnet=8;if(t===4)G.twice=1;if(t===5)G.rocket=3;if(t===6)G.power+=.2;if(t===7)G.count=Math.min(99999,Math.ceil(G.count*1.2)+3);
syncN();popText(ITEMS[t][1]);
}
function hitGate(g){
if(g.hit)return;g.hit=1;g.pair.hit=1;g.panel.visible=false;
const before=G.count;let op=g.op,v=g.v,tw=G.twice?2:1;G.twice=0;
G.picks++;if(value(before,[op,v])>=value(before,[g.pair.op,g.pair.v]))G.right++;if(op==='*')G.mulN++;else if(op==='+')G.addN++;
stat('gates',1);see('g',GATEK.findIndex(k=>k[0]===op));
if(op==='q'){const r=Math.random();op=r<.35?'+':r<.6?'*':r<.75?'f':r<.9?'%':'-';v=op==='+'?Math.ceil(before*.8)+10:op==='*'?2:op==='%'?60:Math.ceil(before*.2)}
if(op==='g'){if(Math.random()<.65){op='*';v=3}else{op='/';v=2}}
if(op==='s'){G.power+=.25*tw;popText('⚔️ UP');sfx.good();addFever(.3)}
else if(op==='f'){startFever()}
else if(op==='h'){G.shield=8*tw;popText('🛡️');sfx.good()}
else if(op==='c'){gain(v*tw);popText('🪙 +'+v*tw);sfx.good()}
else{
if(op==='+'||op==='y')v=Math.round(v*tw*(1+mod.plus));
if(op==='*')v=v+mod.mul+(tw-1);
if(op==='%')v=v*tw;
let after=Math.round(apply(before,op,v));
if(op==='y')G.power+=.1;
if(after<before)after=Math.round(before-(before-after)*(1-mod.bad));
G.count=Math.round(soft(after));
if(G.count>=before){G.combo++;stat('combo',G.combo,true);if(G.combo===3)stat('combos',1);popText('+'+Math.round(G.count-before)+(G.combo>1?'  🔗'+G.combo:''));sfx.good();if(G.combo>1){tone(440*Math.pow(1.122,Math.min(12,G.combo)),.2,'square',.09,0,.1);gain(G.combo*2)}stat('good',1);addFever(.2+Math.min(.2,G.combo*.04))}
else{G.combo=0;popText('−'+Math.round(before-G.count));sfx.bad();vib(60);G.shake=Math.max(G.shake,.35)}
}
stat('army',G.count,true);syncN();G.zoom=1;
burst(g.x,1.6,0,60,9,.42,G.count>=before?-1:2,9);
gateFx(g,G.count>=before);
}
function gain(n){n=Math.round(n*(1+mod.coin)*(G.mode==='adv'?DIFF[save.diff][4]:1)*(G.auto?1:mult()));save.coin+=n;G.got+=n;stat('coins',n)}
function hazHit(s,x,z,j){
const dx=SX[j]-x,dz=SZ[j]-z,ax=Math.abs(dx),az=Math.abs(dz);
switch(s.type){case 0:return dx*dx+dz*dz<1.3;case 1:return ax<1.1&&az<.7;case 2:return ax<1.8&&az<.6;case 3:return ax<2.2&&az<.35;case 4:return ax<1.5&&az<.6;case 5:return ax<1.5&&az<.4;case 6:return dx*dx+dz*dz<.9;default:return dx*dx+dz*dz<2.4}
}
function updHaz(dt){
const safe=G.auto||G.feverT>0||G.rocket>0||G.shield>0||G.giant>0;
for(let i=0;i<hz.length;i++){const s=hz[i];if(!s.on)continue;
const z=G.dist-s.d,T=G.freeze>0?0:G.t,v=s.vis[s.type];let x=s.x;
s.active=true;
if(s.type===0){x=clamp(s.x+Math.sin(T*2+s.ph)*s.amp,-3.8,3.8);if(!G.freeze)v.children[0].rotation.y+=dt*11}
else if(s.type===1){const a=Math.sin(T*2.2+s.ph)*.85;x=Math.sin(a)*4;v.children[0].rotation.z=a;s.active=Math.abs(Math.cos(a))>.6}
else if(s.type===2){s.active=Math.sin(T*4+s.ph)>-.1;v.children[1].position.y=s.active?0:-.75}
else if(s.type===3){s.active=Math.sin(T*3+s.ph)>-.2;v.children[2].visible=s.active}
else if(s.type===4){x=clamp(s.x*.5+Math.sin(T*1.7+s.ph)*s.amp,-2.6,2.6);v.children[0].rotation.x=T*7}
else if(s.type===6){v.children[0].rotation.y=T*5;if(z>-10&&z<1&&!safe)G.px+=clamp(x-G.px,-dt*3.2,dt*3.2)}
else if(s.type===7){v.children[1].position.y=Math.sin(T*5)*.12}
s.cx=x;s.g.position.set(s.type===1?0:x,0,z);s.g.visible=z>-90&&z<9;
if(s.active&&z>-4&&z<6&&!safe){
if(!s.cap)s.cap=Math.ceil(G.count*(G.mode==='adv'?DIFF[save.diff][3]:.35)*(1-mod.armor));
const per=G.count/Math.max(1,G.n);
for(let j=G.n-1;j>=0&&s.killed<s.cap;j--)if(hazHit(s,x,z,j)){const k=Math.min(per,s.cap-s.killed);s.killed+=k;G.count=Math.max(0,G.count-k);killSlime(j);G.shake=Math.max(G.shake,.25);if(j%4===0)sfx.pop()}
if(s.killed>=s.cap)G.count=Math.round(G.count);
}
if(z>9){s.on=false;s.g.visible=false}}
}
function updMobs(dt){
mobN[0]=mobN[1]=mobN[2]=mobN[3]=mobN[4]=0;
for(let i=0;i<mobs.length;i++){const o=mobs[i];if(!o.on)continue;
const beh=MOBS[o.type][3];
let z=G.dist-o.d,x=o.x,y=0,solid=true;
if(beh===1)x=clamp(o.x+Math.sin(G.t*2.4+o.ph)*1.6,-3.5,3.5);
if(beh===2&&z>-22&&G.freeze<=0){o.d-=5*dt;o.x+=clamp(G.lead-o.x,-dt,dt);x=o.x}
if(beh===6){y=Math.abs(Math.sin(G.t*3+o.ph))*2.4;solid=y<1}
if(beh===7)solid=Math.sin(G.t*3.2+o.ph)>-.15;
o.cx=x;z=G.dist-o.d;
if(solid&&G.freeze<=0&&z>-2.6&&z<2&&Math.abs(G.lead-x)<2.6){
if(G.feverT>0||G.rocket>0||G.giant>0||G.auto){explodeAt(x,z,.6);o.on=false;stat('mobs',1);gain(3);continue}
const armor=beh===4?2:1,take=Math.min(o.hp*armor,G.count,Math.max(20,o.max*3)*dt);
o.hp-=take/armor;G.count=Math.max(0,G.count-(G.shield>0?0:take*(1-mod.mob)));
if(beh===5&&Math.random()<dt*14&&save.coin>0&&G.shield<=0){save.coin--;emit(x,1,z,0,4,0,.6,.5,1,.8,.1,6)}
if(Math.random()<.6){burst(x+(Math.random()-.5)*2,.5,z,4,6,.4,2,10);burst(G.lead,.4,z+.5,3,5,.3,0,10)}
G.shake=Math.max(G.shake,.15);syncN();
if(o.hp<=.01){G.count=Math.round(G.count);explodeAt(x,z,.4);addFever(.2);stat('mobs',1);gain(3);
if(o.split){o.split=0;o.hp=o.max=Math.ceil(o.max*.5);o.d+=11;o.x=-o.x}else o.on=false;continue}}
if(z>9){o.on=false;continue}
if(z>-90){const gi=MOBG[o.type],m=mobMeshes[gi],c=MOBC[o.type],vis=Math.min(MOBV,Math.ceil(o.hp)),sc=(G.mut==='big'?1.35:1)*(beh===7&&!solid?.35:1);
for(let j=0;j<vis;j++){const rr=.24*Math.sqrt(j+.5),a=j*2.39996,w=mobN[gi]++;setTR(m,w,x+Math.cos(a)*rr,.35+y+Math.abs(Math.sin(G.t*6+j))*.2,z+Math.sin(a)*rr,sc,gi===2?0:G.t*3+j,G.t*2,0);setCol(m,w,c[0],c[1],c[2])}}
}
for(let i=0;i<mobMeshes.length;i++){mobMeshes[i].count=mobN[i];flag(mobMeshes[i])}
}
function updPickups(dt){
for(let i=0;i<items.length;i++){const b=items[i];if(!b.on)continue;const z=G.dist-b.d;b.g.position.set(b.x,1+Math.sin(G.t*5+i)*.15,z);b.g.visible=G.labels&&z>-90;b.h.scale.setScalar(2.4+Math.sin(G.t*12)*.3);
if(z>-1.2&&z<1.5&&Math.abs(G.lead-b.x)<2.2){b.on=false;b.g.visible=false;takeItem(b.type,b.x,z)}
if(z>9){b.on=false;b.g.visible=false}}
let w=0;
for(let i=0;i<coins.length;i++){const c=coins[i];if(!c.on)continue;let z=G.dist-c.d;
if(G.magnet>0&&z>-16){c.x+=(G.lead-c.x)*Math.min(1,dt*7);c.d+=(G.dist-c.d)*Math.min(1,dt*5);z=G.dist-c.d}
if(z>-.9&&Math.abs(G.lead-c.x)<1.7){c.on=false;gain(1);emit(c.x,.8,z,0,4,0,.35,.8,1,.85,.2,0);tone(1200+(save.coin%8)*90,.06,'sine',.07);continue}
if(z>9){c.on=false;continue}
if(z>-90){setTR(coinMesh,w,c.x,.6,z,1,0,G.t*5+i*.4,0);w++}}
coinMesh.count=w;coinMesh.instanceMatrix.needsUpdate=true;
}
function autoSteer(dt){
let target=0,near=1e9;
for(let i=0;i<gates.length;i++){const g=gates[i];if(!g.on||g.hit||g.d<G.dist)continue;const a=value(G.count,[g.op,g.v]),b=value(G.count,[g.pair.op,g.pair.v]);if(a>=b&&g.d<near){near=g.d;target=g.x*1.05}}
for(let i=0;i<items.length;i++){const b=items[i];if(b.on&&b.d>G.dist&&b.d<near){near=b.d;target=b.x}}
G.px+=clamp(target-G.px,-dt*8,dt*8);
if(G.fever>=1)startFever();
}
function updWorld(dt){
let spd=(G.feverT>0||G.rocket>0?14.5:10.5)*(1-mod.slow)*(G.mut==='fast'?1.4:1)*(G.mode==='adv'?DIFF[save.diff][2]:1);
if(G.mode==='inf')spd*=1+Math.min(.6,G.dist/5000);
G.dist=Math.min(G.dist+spd*dt,G.len-11);
extend();
if(posting)G.px=G.lead=0;else if(G.auto)autoSteer(dt);
for(let i=0;i<gates.length;i++){const g=gates[i];if(!g.on)continue;const z=G.dist-g.d;g.g.position.set(g.x,0,z);g.g.visible=z>-90&&z<8;if(!g.hit&&z>=0&&(G.lead<0?g.x<0:g.x>0))hitGate(g);if(z>9){g.on=false;g.g.visible=false}}
updHaz(dt);updMobs(dt);updPickups(dt);
if(G.count<.5){
if(mod.revive&&!G.revived){G.revived=true;G.count=Math.ceil(G.best*.2*mod.revive)+10;G.shield=4;syncN();popText('🪽');G.flash=.6}
else{G.count=0;syncN();failAt=performance.now();fail('🥟 만두 완판. 재고 0개');return}}
if(G.mode!=='inf'&&G.dist>=G.len-11){if(G.isBoss)startBoss();else startAttack()}
}
function bossIndex(){return G.mode==='rush'?G.rush:G.world}
function startBoss(){
G.state='boss';G.stateT=0;const i=bossIndex();setBoss(i);see('b',i);
boss.base=Math.max(20,G.count);boss.max=boss.hp=Math.round(boss.base*G.power*(11+i*.35)*(G.mode==='adv'?DIFF[save.diff][1]:1));G.raged=false;boss.atk=1.6;boss.warn=0;boss.n=0;
$('hp').style.display=G.auto?'none':'block';hudHp=-1;popText(BOSSES[i][1]);caption(0);sfx.fever();G.flash=.6;G.shake=.8;
}
function setWarn(n,x,w){const q=warns[n];q.on=true;q.x=x;q.w=w;q.m.visible=true;q.m.position.set(x,.08,-.5);q.m.scale.set(w*2,1,1)}
function aim(){
const i=boss.i,n=boss.n++;let p=i===9?n%9:i;
if(p===0)setWarn(0,n%2?2.2:-2.2,2.6);
else if(p===1)setWarn(0,0,1.7);
else if(p===2){setWarn(0,-3,1.4);setWarn(1,3,1.4)}
else if(p===3||p===7)setWarn(0,G.lead,1.5);
else if(p===4)setWarn(0,(rnd(0,2)-1)*2.8,1.5);
else if(p===5){const s=rnd(0,2)-1;setWarn(0,s===-1?0:-2.9,1.4);setWarn(1,s===1?0:2.9,1.4)}
else if(p===6)setWarn(0,(n%3-1)*2.8,1.6);
else setWarn(0,rand()<.5?2.2:-2.2,2.6);
}
function safeSpot(){for(let k=0;k<7;k++){const x=[0,-3.2,3.2,-1.6,1.6,-2.4,2.4][k];let ok=true;for(let n=0;n<2;n++){const q=warns[n];if(q.on&&Math.abs(x-q.x)<q.w+.2)ok=false}if(ok)return x}return 0}
