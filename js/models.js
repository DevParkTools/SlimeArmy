'use strict';
function bin(t,T){const b=atob(t),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer)}
function model(name){
const a=ASSET[name],k=a[0]/32767,q=bin(a[1],Int16Array),p=new Float32Array(q.length);for(let i=0;i<q.length;i++)p[i]=q[i]*k;
const g=new THREE.BufferGeometry();
g.setAttribute('position',new THREE.BufferAttribute(p,3));
g.setAttribute('normal',new THREE.BufferAttribute(bin(a[2],Int8Array),3,true));
g.setAttribute('vcol',new THREE.BufferAttribute(bin(a[3],Uint8Array),4,true));
g.setIndex(new THREE.BufferAttribute(bin(a[4],Uint16Array),1));
return g;
}
const M={};for(const k in ASSET)M[k]=model(k);
const cBox=(x,y,z)=>new THREE.BoxGeometry(x,y,z),cBall=(r,a=12,b=8)=>new THREE.SphereGeometry(r,a,b),cCyl=(a,b,h,n=16,o=false)=>new THREE.CylinderGeometry(a,b,h,n,1,o),cRing=(r,t,n=24)=>new THREE.TorusGeometry(r,t,8,n),cCone=(r,h,n=12)=>new THREE.ConeGeometry(r,h,n);
const mtmp=new THREE.Object3D(),mcol=new THREE.Color();
function mcook(parts){
const P=[],N=[],C=[],I=[];let base=0;
for(const [geo,color,pos,rot,scl,tint] of parts){
const g=geo.clone();mtmp.position.set(...(pos||[0,0,0]));mtmp.rotation.set(...(rot||[0,0,0]));
if(typeof scl==='number')mtmp.scale.setScalar(scl);else mtmp.scale.set(...(scl||[1,1,1]));
mtmp.updateMatrix();g.applyMatrix4(mtmp.matrix);
if(Array.isArray(color))mcol.setRGB(...color);else mcol.set(color);
const p=g.attributes.position,n=g.attributes.normal,x=g.index;
for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));C.push(mcol.r,mcol.g,mcol.b,tint?1:0)}
if(x)for(let i=0;i<x.count;i++)I.push(x.getX(i)+base);else for(let i=0;i<p.count;i++)I.push(i+base);
base+=p.count;
}
const o=new THREE.BufferGeometry();
o.setAttribute('position',new THREE.Float32BufferAttribute(P,3));o.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));o.setAttribute('vcol',new THREE.Float32BufferAttribute(C,4));o.setIndex(I);
return o;
}
function dough(a,b){
const g=new THREE.SphereGeometry(1,a,b),p=g.attributes.position;
for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),t=Math.max(0,y),s=1+.13*Math.sin(Math.atan2(z,x)*8+t*3)*Math.min(1,t*1.6);p.setXYZ(i,x*s,y<0?Math.max(-.5,y*.7):y*.72+.34*Math.pow(t,7),z*s)}
g.computeVertexNormals();return g;
}
const BAM=0xdcae66,BAMD=0xa9762f,INK=0x2c1c14,WD=0xffffff;
const steamer=(y,s=1)=>[[cCyl(1,1,.62,20),BAM,[0,y,0],0,s],[cCyl(1.05,1.05,.14,20),BAMD,[0,y+.26*s,0],0,s],[cCyl(1.05,1.05,.14,20),BAMD,[0,y-.26*s,0],0,s]];
const bun=(x,y,z,s,c=0xfff0d8)=>[dough(14,8),c,[x,y,z],0,s];
M.slime=mcook([[cBall(1,18,10),WD,[0,-.01,0],0,[.31,.185,.215],1],...[...Array(11)].map((_,i)=>{const a=.22+i*.27;return[cBall(1,7,5),i%2?0xfff4e4:0xe6cfae,[Math.cos(a)*.3,.02+Math.sin(a)*.205,0],[0,0,a],[.062,.05,.05],1]}),[cBall(.036,8,6),INK,[-.085,.02,.205]],[cBall(.036,8,6),INK,[.085,.02,.205]],[cBall(.045,8,5),0xf59a8a,[-.16,-.035,.178],0,[1,.6,.5]],[cBall(.045,8,5),0xf59a8a,[.16,-.035,.178],0,[1,.6,.5]]]);
M.brick=mcook([[cBox(.79,.4,.79),WD,[0,0,0],0,1,1],[cBox(.82,.09,.82),0xb88a58,[0,.23,0],0,1,1],[cBox(.82,.09,.82),0xb88a58,[0,-.23,0],0,1,1],[cBox(.06,.4,.81),0xd0a878,[-.2,0,0],0,1,1],[cBox(.06,.4,.81),0xd0a878,[.2,0,0],0,1,1]]);
M.roof=mcook([[cCyl(1.9,1.9,.5,28),BAM,[0,-.6,0]],[cCyl(1.96,1.96,.14,28),BAMD,[0,-.4,0]],[cBall(1.82,24,12),0xe8c07a,[0,-.45,0],0,[1,.55,1]],...[0,1,2,3].map(i=>[cRing(1.83,.05,32),BAMD,[0,-.45,0],[0,i*Math.PI/4,0],[1,.55,1]]),[cBall(.32),WD,[0,.68,0],0,1,1]]);
M.mob0=mcook([[cCone(.3,.85,10),WD,[0,0,0],[Math.PI,0,.25],1,1],[cBall(.3,10,8),WD,[.1,.4,0],0,[1,.6,1],1],[cCyl(.05,.09,.25,8),0x3f8a30,[.13,.66,0]],[cBall(.07,8,6),WD,[-.05,.32,.25]],[cBall(.07,8,6),WD,[.2,.32,.25]],[cBall(.04,6,5),INK,[-.05,.32,.31]],[cBall(.04,6,5),INK,[.2,.32,.31]]]);
M.mob1=mcook([[cCone(.32,.95,12),WD,[0,-.05,0],[Math.PI,0,0],1,1],[cRing(.22,.03,12),0xc85a14,[0,.02,0],[Math.PI/2,0,0]],...[-1,0,1].map(i=>[cCone(.09,.45,6),0x4a9a34,[i*.12,.6,0],[0,0,-i*.4]]),[cBall(.05,6,5),INK,[-.1,.26,.26]],[cBall(.05,6,5),INK,[.1,.26,.26]]]);
M.mob2=mcook([[cBall(.34,14,10),WD,[0,-.05,0],0,[1,1.35,1],1],[cCyl(.12,.28,.16,8),0x4a8a3a,[0,.4,0]],[cCyl(.05,.05,.2,6),0x4a8a3a,[0,.52,0]],[cBall(.08,8,6),WD,[-.12,.12,.28]],[cBall(.08,8,6),WD,[.12,.12,.28]],[cBall(.045,6,5),INK,[-.12,.12,.35]],[cBall(.045,6,5),INK,[.12,.12,.35]]]);
M.mob3=mcook([[cBall(.24,12,8),WD,[-.24,0,.08],0,1,1],[cBall(.24,12,8),WD,[.24,0,.08],0,1,1],[cBall(.5,14,8),0x3f8a24,[0,-.08,-.06],0,[1.1,.52,.5]],[cBall(.04,6,5),INK,[-.3,.05,.3]],[cBall(.04,6,5),INK,[-.17,.05,.3]],[cBall(.04,6,5),INK,[.17,.05,.3]],[cBall(.04,6,5),INK,[.3,.05,.3]]]);
M.mob4=mcook([...[0,1,2,3,4].map(i=>[cBall(.2,8,8),WD,[Math.cos(i*1.257)*.15,-.02,Math.sin(i*1.257)*.15],0,[1,1.4,1],1]),[cCyl(.05,.12,.3,8),0xd8c8a0,[0,.34,0]],[cBall(.045,6,5),INK,[-.09,.02,.32]],[cBall(.045,6,5),INK,[.09,.02,.32]]]);
M.deco0=mcook([...steamer(.35),...steamer(1),...[0,1,2].map(i=>bun(Math.cos(i*2.1)*.45,1.55,Math.sin(i*2.1)*.45,.42))]);
M.deco1=mcook([...[0,1,2].flatMap(i=>[[cCyl(.13,.16,1.5,8),0xf4f4e4,[i*.36-.36,.75,0]],[cCyl(.09,.13,1.3,8),0x4a9a3a,[i*.36-.36,2.1,0],[0,0,(1-i)*.14]]]),[cCyl(.6,.6,.2,12),0xd8402a,[0,.7,0],0,[1,1,.36]]]);
M.deco2=mcook([[cCyl(.62,.62,1.5,16),0x3a1c12,[0,.75,0]],[cCyl(.2,.5,.6,14),0x3a1c12,[0,1.8,0]],[cCyl(.24,.24,.3,12),0xd8402a,[0,2.2,0]],[cCyl(.64,.64,.8,16),0xfff0d0,[0,.75,0]],[cCyl(.65,.65,.2,16),0xd8402a,[0,.8,0]]]);
M.deco3=mcook([[cCyl(1.1,.7,.2,24),0xf4f8f4,[0,.1,0]],[cCyl(1.12,1.12,.05,24),0x2f6fa8,[0,.2,0]],...[0,1,2,3].map(i=>bun(Math.cos(i*1.57)*.52,.42,Math.sin(i*1.57)*.52,.42,0xf0b868)),bun(0,.82,0,.42,0xf0b868)]);
M.gate=mcook([[cCyl(.13,.13,3.2,10),BAM,[-2.1,1.6,0]],[cCyl(.13,.13,3.2,10),BAM,[2.1,1.6,0]],[cCyl(.12,.12,4.7,10),BAMD,[0,3.05,0],[0,0,Math.PI/2]],...[0,1,2,3,4].map(i=>[cBox(.78,.52,.05),WD,[(i-2)*.82,2.76,.02],0,1,1]),...[-1,1].flatMap(s=>[[cCyl(.34,.34,.3,14),BAM,[s*2.1,.15,0]],[cCyl(.36,.36,.07,14),BAMD,[s*2.1,.3,0]],[cBall(.26,12,8),0xd8402a,[s*2.35,2.6,.1],0,[1,1.15,1]],[cCyl(.12,.12,.08,8),0xffd23a,[s*2.35,2.9,.1]]])]);
M.saw=mcook([[cCyl(1.15,1.15,.06,36),0xdfe6ea],[cCyl(.95,.95,.09,30),0xc2ccd2],[cCyl(.28,.28,.3,16),0xd8402a],...[0,1,2,3].map(i=>[cBox(.16,.1,.5),0x8c989e,[Math.cos(i*1.57)*.62,0,Math.sin(i*1.57)*.62],[0,-i*1.57,0]])]);
M.sawHandle=mcook([[cCyl(.09,.09,1.1,8),0x8c989e,[0,1.45,-.12]],[cCyl(.2,.24,1.3,12),0xd8402a,[0,2.5,-.12]]]);
M.hammer=mcook([[cCyl(.09,.09,3.7,10),0xc8d0d4,[0,-1.9,0]],[cCyl(.17,.17,.9,10),0x5a3420,[0,-.3,0]],[cBall(.85,20,12),0xd4dce0,[0,-3.95,0],0,[1,.72,1]],[cCyl(.7,.7,.1,20),0xe8641c,[0,-3.5,0]]]);
M.plate=mcook([[cBox(3.7,.12,1.3),0xc88a4a],[cBox(3.5,.04,1.1),0x8a5a2c,[0,.07,0]]]);
M.spikes=mcook([-1.3,-.45,.45,1.3].flatMap(x=>[[cBox(.5,.16,.12),0xd4dce0,[x,.35,0]],[cCyl(.06,.06,.4,6),0xd4dce0,[x,.15,0]],...[-1,0,1].map(i=>[cCone(.06,.62,6),0xe4eaee,[x+i*.2,.72,0]])]));
M.pylon=mcook([[cCyl(.3,.34,.75,14),0xd8281c],[cCyl(.12,.3,.25,12),0xd8281c,[0,.48,0]],[cCyl(.1,.12,.22,10),0x3f8a30,[0,.7,0]],[cCyl(.32,.34,.3,14),0xfff0d0,[0,-.02,0]]]);
M.roller=mcook([[cCyl(.6,.6,2.4,20),0xe0ac68,[0,0,0],[0,0,Math.PI/2]],...[-1,1].map(s=>[cCyl(.2,.24,.75,12),0xa8602c,[s*1.55,0,0],[0,0,Math.PI/2]]),...[-.7,.1,.8].map(x=>[cBox(.35,.1,.5),0xfff4e0,[x,.56,0]])]);
M.block=mcook([[cCyl(.3,.3,.9,14),WD,[0,0,0],[0,0,Math.PI/2],[1,1,1],1],[cCyl(.24,.24,.94,12),0xe8dccc,[0,0,0],[0,0,Math.PI/2],1,1]]);
M.rocks=mcook([[cRing(1.65,.13,32),0xf4f8f4,[0,.1,0],[Math.PI/2,0,0]],[cRing(1.72,.05,32),0x2f6fa8,[0,.17,0],[Math.PI/2,0,0]]]);
