'use strict';
const panelGeo=new THREE.PlaneGeometry(4.3,2.5),labelGeo=new THREE.PlaneGeometry(3.8,1.9);
const gates=[];
for(let i=0;i<16;i++){
const g=new THREE.Group();
const pm=new THREE.MeshBasicMaterial({color:0x22ffaa,transparent:true,opacity:.62,depthWrite:false,side:THREE.DoubleSide});
const fm=lit(0x22ffaa,1.3,.8);
const cv=document.createElement('canvas');cv.width=512;cv.height=256;
const tx=new THREE.CanvasTexture(cv);tx.anisotropy=4;
const panel=new THREE.Mesh(panelGeo,pm);panel.position.y=1.35;
const label=new THREE.Mesh(labelGeo,new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false}));label.position.set(0,1.5,.05);label.renderOrder=3;
g.add(panel,label,new THREE.Mesh(M.gate,fm));g.visible=false;scene.add(g);
gates.push({g,pm,fm,cv,tx,label,panel,on:false,d:0,x:0,op:'+',v:0,hit:0,pair:null});
}
function paintGate(o){
const x=o.cv.getContext('2d');x.clearRect(0,0,512,256);
const C={'+':0x2f9f62,'-':0xb8281c,'*':0xe8781c,'/':0xb8281c,'%':0x2a8a9a,s:0xe0a020,f:0xe8501c,h:0x3f74b0,c:0xe8b020,q:0x7a4a9a,g:0xd84a7a,y:0xe8a812};
o.pm.color.setHex(C[o.op]);o.fm.color.setHex(C[o.op]);
const v=o.v,txt={'+':'+'+v,'-':'−'+v,'*':'×'+v,'/':'÷'+v,'%':'+'+v+'%',s:'⚔️UP',f:'🔥',h:'🛡️',c:'🪙'+v,q:'❓',g:'🎲',y:'👑+'+v}[o.op];
x.font='900 150px system-ui,"Apple SD Gothic Neo","Malgun Gothic",sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=22;x.strokeStyle='#2c1c14';x.strokeText(txt,256,136,480);x.fillStyle='#fff';x.fillText(txt,256,136,480);
o.tx.needsUpdate=true;
}

const emojiTex=new Map();
function etex(ch){let t=emojiTex.get(ch);if(t)return t;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.font='96px system-ui,"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji"';x.textAlign='center';x.textBaseline='middle';x.fillText(ch,64,70);t=new THREE.CanvasTexture(c);emojiTex.set(ch,t);return t}
const bm=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
const glow=(c,o)=>bm(c,{transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false});
const mesh=(g,m,x,y,z)=>{const r=new THREE.Mesh(g,m);r.position.set(x||0,y||0,z||0);return r};
const white=lit(0xffffff,.8,.55),rockM=lit(0xffffff,.5,.15);
const beamGeo=new THREE.CylinderGeometry(.08,.08,4.4,10).rotateZ(Math.PI/2),nodeGeo=new THREE.SphereGeometry(.2,12,9),torGeo=new THREE.TorusGeometry(1,.14,10,40),discGeo=new THREE.CircleGeometry(1.6,36);
for(const g of [torGeo,discGeo])g.setAttribute('vcol',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*4).fill(1),4));
const brickM=lit(0xfff4e4,.4,.3),brickM2=lit(0xffc8cc,.4,.3);
const lavaM=lit(0xd8301a,.5,1),lavaG=bm(0xf0702c),voidG=lit(0x4a2010,.6,1),laserG=bm(0xff3a1c,{transparent:true,opacity:.9});
const BUILD=[
g=>{g.add(mesh(M.sawHandle,white));const spin=new THREE.Group();spin.add(mesh(M.saw,white));spin.rotation.x=Math.PI/2;spin.position.y=.8;g.add(spin)},
g=>{const s=new THREE.Group();s.position.y=4.6;s.add(mesh(M.hammer,white));g.add(s)},
g=>{g.add(mesh(M.plate,white,0,.05,0));const s=new THREE.Group();s.add(mesh(M.spikes,white));g.add(s)},
g=>{g.add(mesh(M.pylon,white,-2.3,.45,0),mesh(M.pylon,white,2.3,.45,0));const s=new THREE.Group();s.add(mesh(beamGeo,laserG,0,.3,0),mesh(beamGeo,laserG,0,.62,0));g.add(s)},
g=>{const s=new THREE.Group();s.add(mesh(M.roller,white));s.position.y=.62;g.add(s)},
g=>{for(let y=0;y<3;y++)for(let x=0;x<3;x++)g.add(mesh(M.block,(x+y)%2?brickM:brickM2,-1+x,.3+y*.58,0))},
g=>{const s=new THREE.Group();for(let i=0;i<3;i++){const t=mesh(torGeo,voidG,0,.15+i*.12,0);t.rotation.x=Math.PI/2;t.scale.setScalar(1.3-i*.4);s.add(t)}g.add(mesh(M.rocks,rockM),s)},
g=>{const d=mesh(discGeo,lavaM,0,.06,0);d.rotation.x=-Math.PI/2;const s=new THREE.Group();for(let i=0;i<6;i++){const b=mesh(nodeGeo,lavaG,Math.cos(i)*1.1*((i%3)/3+.3),.1,Math.sin(i*2.3)*1.1);s.add(b)}g.add(d,mesh(M.rocks,rockM),s)}];
const hz=[];
for(let i=0;i<10;i++){const g=new THREE.Group(),vis=BUILD.map(fn=>{const v=new THREE.Group();fn(v);g.add(v);return v});g.visible=false;scene.add(g);hz.push({g,vis,on:false,type:0,d:0,x:0,amp:0,ph:0,killed:0,cap:0,cx:0,active:true})}
const MOBV=48,NM=6;
const mobGeos=[M.mob0,M.mob1,M.mob2,M.mob3,M.mob4];
const mobMeshes=mobGeos.map(g=>makeInst(g,MOBV*NM,1.2,.4)),mobN=[0,0,0,0,0];
const MOBG=[0,1,2,3,4,4,1,2],MOBC=MOBS.map(m=>hex(m[2]));
const mobs=[];for(let i=0;i<NM;i++)mobs.push({on:false,type:0,d:0,x:0,cx:0,hp:0,max:0,split:0,ph:0});
const items=[];for(let i=0;i<8;i++){const g=new THREE.Group(),h=new THREE.Sprite(new THREE.SpriteMaterial({map:dotT,color:0xffaa33,blending:THREE.AdditiveBlending,depthWrite:false})),s=new THREE.Sprite(new THREE.SpriteMaterial({map:etex('💣'),transparent:true,depthWrite:false}));h.scale.setScalar(2.6);s.scale.setScalar(1.35);s.renderOrder=6;g.add(h,s);g.visible=false;scene.add(g);items.push({g,s,h,on:false,type:0,d:0,x:0})}
const NCO=80;
const coinMesh=makeInst(M.coin,NCO,1.3,1);
const coins=[];for(let i=0;i<NCO;i++){coins.push({on:false,d:0,x:0});setCol(coinMesh,i,1,.8,.18)}
const shardG=[new THREE.SphereGeometry(1,16,12),new THREE.BoxGeometry(1.6,1.6,1.6),new THREE.ConeGeometry(1,2,12),new THREE.CylinderGeometry(1,1,2,28),new THREE.CylinderGeometry(1,1,2,28).rotateX(Math.PI/2)];
for(const g of shardG)g.setAttribute('vcol',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*4).fill(1),4));
const bossM=shardG.map(g=>makeInst(g,48,.8,.5));
const bossGeo=[];
const bossMat=lit(0xffffff,1.1,.5),bossBody=new THREE.Mesh(shardG[0],bossMat),bossShade=new THREE.Mesh(new THREE.CircleGeometry(1,32).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x05010f,transparent:true,opacity:.45,depthWrite:false}));
bossBody.visible=bossShade.visible=false;bossBody.frustumCulled=false;scene.add(bossBody,bossShade);
const W1=[1,1,1],K1=[.08,.04,.16],Y1=[1,.82,.2],R1=[1,.25,.35];
function eyesP(y,z,s,gap){return[[0,-gap,y,z,s,s,s,W1],[0,gap,y,z,s,s,s,W1],[0,-gap,y,z+s*.75,s*.5,s*.5,s*.5,K1],[0,gap,y,z+s*.75,s*.5,s*.5,s*.5,K1]]}
function bossParts(i){
const c=hex(BOSSES[i][2]),d=c.map(v=>v*.65),P=[];const add=(t,x,y,z,sx,sy,sz,col,rz)=>P.push([t,x,y,z,sx,sy,sz,col,rz||0]);
if(i===0){add(0,0,1.9,0,2.6,1.8,2.2,c);for(let k=0;k<10;k++){const a=k/10*TAU;add(0,Math.cos(a)*1.05,3.25,Math.sin(a)*.95,.42,.75,.42,k%2?c:[.94,.84,.68],-Math.cos(a)*.7)}add(2,0,4.25,0,.55,.6,.55,c);P.push(...eyesP(2.2,2,.42,.85));add(0,-1.6,1.6,1.65,.4,.22,.2,[1,.62,.55]);add(0,1.6,1.6,1.65,.4,.22,.2,[1,.62,.55]);add(1,0,1.4,2.05,.5,.08,.1,K1);for(let k=-1;k<=1;k++)add(2,k*.5,5,0,.25,.45,.25,Y1);add(3,0,4.7,0,.8,.16,.8,Y1)}
if(i===1){const B0=[.18,.42,.7];add(3,0,.25,0,1.1,.25,1.1,B0);add(0,0,1.9,0,2.7,1.5,2.3,[.96,.97,.98]);add(3,0,2.25,0,2.75,.2,2.35,B0);for(let k=0;k<22;k++){const a=k*2.4,q=Math.sqrt(k/22);add(0,Math.cos(a)*2.1*q,2.6+1.9*(1-q*q),Math.sin(a)*1.8*q,.62,.55,.62,k%2?W1:[.96,.95,.9])}P.push(...eyesP(1.7,2.05,.34,.7));add(1,0,1.05,2.15,.35,.07,.1,K1);add(1,2.6,3.9,0,.09,1.9,.09,[.75,.5,.25],-.5);add(1,2.95,3.7,0,.09,1.9,.09,[.75,.5,.25],-.5);add(0,0,4.7,.2,.4,.4,.4,R1)}
if(i===2){add(4,0,2.9,0,2.3,2.3,1.1,c);add(4,0,2.9,.12,2.05,2.05,1.05,[.98,.96,.9]);for(let k=0;k<5;k++){const a=k/5*TAU+.3;add(4,Math.cos(a)*.85,2.75+Math.sin(a)*.75,.2,.45,.45,1.05,[[1,.8,.2],[.95,.45,.12],[.3,.6,.22],[.95,.55,.6],[.5,.3,.18]][k])}P.push(...eyesP(3.6,1.35,.3,.75));for(let s=-1;s<=1;s+=2){add(4,s*2.9,2.5,.2,.75,.75,.7,c);add(4,s*2.9,2.5,.3,.6,.6,.68,W1);add(4,s*2.9,2.5,.36,.25,.25,.68,s>0?Y1:R1);add(3,s*.9,.4,0,.5,.5,.6,c)}}
if(i===3){add(0,0,2.8,0,2,2.2,1.8,c);P.push(...eyesP(3,1.55,.45,.7));for(let k=0;k<8;k++){const a=k/8*TAU;for(let j=0;j<3;j++)add(0,Math.cos(a)*(1.5+j*.65),1.2-j*.35,Math.sin(a)*(1.1+j*.45),.55-j*.12,.55-j*.12,.55-j*.12,d)}}
if(i===4){add(4,0,2.8,-.1,2.75,2.75,.28,[.82,.5,.2]);add(4,0,2.8,.02,2.4,2.4,.28,c);for(let k=0;k<7;k++){const a=k/7*TAU+.2;add(4,Math.cos(a)*1.75,2.8+Math.sin(a)*1.75,.1,.42,.42,.3,[.8,.2,.12])}for(let k=0;k<6;k++){const a=k*1.05+.7;add(0,Math.cos(a)*1.15,2.8+Math.sin(a)*1.15,.35,.16,.16,.1,k%2?[.25,.55,.2]:[.2,.15,.15])}P.push(...eyesP(3.1,.45,.36,.55));add(0,0,2.2,.35,.45,.16,.15,R1);for(let k=-2;k<=2;k++)add(2,k*.45,5.75-Math.abs(k)*.1,0,.22,.45,.22,Y1);add(1,0,5.35,0,1.35,.2,.3,Y1)}
if(i===5){add(0,0,1.3,0,2,1,1.6,c);P.push(...eyesP(1.8,1.35,.3,.6));for(let k=0;k<6;k++)add(0,0,1.7+k*.6,-1.4+Math.sin(k*.6)*1.3,.6-k*.05,.6-k*.05,.6-k*.05,k%2?c:d);add(2,0,5.3,-1.1,.35,.6,.35,R1,3.14);for(let s=-1;s<=1;s+=2){add(0,s*2.6,1,1,.8,.6,.8,d);add(2,s*2.9,1.3,1.7,.3,.5,.3,c,-s*.4)}}
if(i===6){add(3,0,2,0,2.1,1.5,1.8,c);add(0,0,3.5,0,2.1,.9,1.8,[.88,.22,.16]);add(3,0,3.45,0,2.2,.12,1.9,[.8,.82,.84]);add(3,0,4.5,0,.35,.2,.35,K1);add(1,0,2.3,1.75,1.15,.6,.12,[.1,.2,.18]);add(0,-.45,2.35,1.9,.17,.22,.08,[.3,1,.8]);add(0,.45,2.35,1.9,.17,.22,.08,[.3,1,.8]);add(0,0,1.15,1.8,.28,.28,.12,Y1);for(let s=-1;s<=1;s+=2){add(3,s*2.6,2.2,0,.16,.9,.16,[.7,.72,.74],s*.5);add(0,s*3.1,3.1,0,.5,.65,.2,W1,-s*.3);add(3,s*.95,.3,0,.5,.3,.5,K1)}}
if(i===7){add(0,0,3.6,0,2.8,1.4,2.2,c);add(1,0,1.4,0,.9,1.2,.8,[.95,.88,.75]);P.push(...eyesP(1.9,.75,.25,.4));for(let k=0;k<9;k++)add(0,-2+k%5,4.3+(k%3)*.25,(k%2?.9:-.6),.3,.2,.3,W1);for(let s=-1;s<=1;s+=2)add(0,s*.55,.9,.8,.5,.22,.2,W1,s*.3)}
if(i===8){add(0,0,2.2,0,3,1.7,2,c);add(0,0,1.5,.35,2.7,1,1.8,[.85,.93,1]);P.push(...eyesP(2.7,1.7,.3,1.5));for(let s=-1;s<=1;s+=2)add(2,s*3.2,1.8,0,.5,.9,.3,d,s*1.7);for(let k=0;k<6;k++)add(0,Math.sin(k)*.8,4.3+k*.35,0,.22,.22,.22,[.7,.95,1])}
if(i===9){const R=[[1,.86,.48],[.98,.78,.36],[1,.86,.48],[1,.92,.62],[.98,.78,.36],[.95,.6,.6]];for(let k=0;k<12;k++)add(0,Math.sin(k*.7)*2.6,1+k*.22,-2.5+k*.2,.8+k*.04,.8+k*.04,.8+k*.04,R[k%6]);add(0,0,4.3,.4,1.6,1.3,1.4,c);P.push(...eyesP(4.7,1.55,.35,.65));for(let s=-1;s<=1;s+=2){add(2,s*1,5.7,.2,.3,.7,.3,Y1,-s*.3);add(2,s*2.7,4,-.5,.8,1.3,.2,d,-s*1.2)}}
return P}
for(let i=0;i<10;i++)bossGeo.push(mcook(bossParts(i).map(p=>[shardG[p[0]],p[7],[p[1],p[2],p[3]],[0,0,p[8]||0],[p[4],p[5],p[6]]])));
const boss={on:false,i:0,parts:null,hp:1,max:1,atk:0,warn:0,n:0,hurt:0,dead:false,base:1};
const bv=new Float32Array(48*6);
function setBoss(i){bossBody.geometry=bossGeo[i];bossMat.color.set(0xffffff);boss.i=i;boss.parts=bossParts(i);boss.dead=false;boss.hurt=0;boss.on=true;const n=[0,0,0,0,0];boss.parts.forEach((p,k)=>{const t=p[0];setCol(bossM[t],n[t],p[7][0],p[7][1],p[7][2]);n[t]++});bossM.forEach((m,t)=>{m.count=n[t];m.geometry.attributes.aCol.needsUpdate=true})}
const bidx=[0,0,0,0,0];
function updBoss(dt,z){
if(!boss.on){for(let t=0;t<5;t++)bossM[t].visible=false;bossBody.visible=bossShade.visible=false;return}
bidx.fill(0);boss.hurt=Math.max(0,boss.hurt-dt*6);
const sq=1+Math.sin(G.t*3)*.04+boss.hurt*.06,P=boss.parts;
for(let k=0;k<P.length;k++){const p=P[k],t=p[0],j=k*6;let x=p[1]/sq,y=p[2]*sq,zz=p[3];
if(boss.dead){bv[j+4]-=14*dt;bv[j]+=bv[j+3]*dt;bv[j+1]+=bv[j+4]*dt;bv[j+2]+=bv[j+5]*dt;if(bv[j+1]<.4){bv[j+1]=.4;bv[j+4]*=-.4}x=bv[j];y=bv[j+1];zz=bv[j+2]}
dum.position.set(x+(boss.dead?0:Math.sin(G.t*1.6)*.5),y,z+zz);dum.rotation.set(boss.dead?G.t*3+k:0,0,p[8]+(boss.dead?G.t*2:0));dum.scale.set(p[4]/sq,p[5]*sq,p[6]);dum.updateMatrix();dum.matrix.toArray(bossM[t].instanceMatrix.array,bidx[t]++*16)}
for(let t=0;t<5;t++){bossM[t].visible=boss.dead;bossM[t].instanceMatrix.needsUpdate=true}
const sx=Math.sin(G.t*1.6)*.5;bossBody.visible=!boss.dead;bossShade.visible=!boss.dead;
bossBody.position.set(sx,0,z);bossBody.scale.set(1/sq,sq,1);bossShade.position.set(sx,.03,z);bossShade.scale.set(3.4,1,2.4);
if(boss.hurt>.6)bossMat.color.setRGB(1.6,1.6,1.6);else if(G.raged)bossMat.color.setRGB(1.25,.55,.55);else bossMat.color.setRGB(1,1,1);
}
function killBoss(){boss.dead=true;const P=boss.parts;for(let k=0;k<P.length;k++){const j=k*6,p=P[k];bv[j]=p[1];bv[j+1]=p[2];bv[j+2]=p[3];bv[j+3]=(Math.random()-.5)*12+p[1]*2;bv[j+4]=3+Math.random()*9;bv[j+5]=(Math.random()-.3)*9}}
const warnG=new THREE.PlaneGeometry(1,9).rotateX(-Math.PI/2);
const warns=[0,1].map(()=>{const m=mesh(warnG,glow(0xff2244,.4),0,.08,0);m.visible=false;scene.add(m);return{m,x:0,w:0,on:false}});
function clearTrack(){
for(let i=0;i<gates.length;i++){gates[i].on=false;gates[i].g.visible=false}
for(let i=0;i<hz.length;i++){hz[i].on=false;hz[i].g.visible=false}
for(let i=0;i<mobs.length;i++)mobs[i].on=false;
for(let i=0;i<items.length;i++){items[i].on=false;items[i].g.visible=false}
for(let i=0;i<coins.length;i++)coins[i].on=false;
for(let i=0;i<mobMeshes.length;i++)mobMeshes[i].count=0;
coinMesh.count=0;boss.on=false;warns[0].on=warns[1].on=false;warns[0].m.visible=warns[1].m.visible=false;
}
