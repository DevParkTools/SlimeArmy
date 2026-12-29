'use strict';
let W=1,H=1,aspect=1,force=null;
function resize(){
const vw=innerWidth,vh=innerHeight;
let cw=vw,ch=vh,bw,bh,l=0,t=0;
if(force){bw=force[0];bh=force[1];const s=Math.min(vw/bw,vh/bh);cw=bw*s;ch=bh*s}
else if(G.shoot){bw=1080;bh=G.shoot===1?1920:1080;const s=Math.min(vw/bw,vh/bh);cw=bw*s;ch=bh*s;l=(vw-cw)/2;t=(vh-ch)/2}
else{const pr=Math.min(devicePixelRatio||1,Q[qLv].pr);bw=Math.round(vw*pr);bh=Math.round(vh*pr)}
W=Math.max(2,bw);H=Math.max(2,bh);aspect=W/H;
canvas.style.width=cw+'px';canvas.style.height=ch+'px';canvas.style.left=l+'px';canvas.style.top=t+'px';
renderer.setPixelRatio(1);renderer.setSize(W,H,false);
if(sceneRT.samples!==Q[qLv].msaa){sceneRT.samples=Q[qLv].msaa;sceneRT.dispose()}
sceneRT.setSize(W,H);const a=Math.max(2,W>>2),b=Math.max(2,H>>2);trA.setSize(a,b);trB.setSize(a,b);q1.setSize(a,b);q2.setSize(a,b);e1.setSize(Math.max(2,W>>3),Math.max(2,H>>3));e2.setSize(Math.max(2,W>>3),Math.max(2,H>>3));
camera.aspect=aspect;camera.updateProjectionMatrix();snapCam=true;
}
addEventListener('resize',resize);addEventListener('orientationchange',()=>setTimeout(resize,250));
if(window.visualViewport)visualViewport.addEventListener('resize',resize);
let snapCam=true;
const camPos=new THREE.Vector3(),camAt=new THREE.Vector3(),wantPos=new THREE.Vector3(),wantAt=new THREE.Vector3(),dir=new THREE.Vector3();
function updCamera(dt){
const port=aspect<1;
const fov=port?60:48;
const th=Math.tan(fov*Math.PI/360),hh=th*aspect;
let halfW=5,halfH=port?11:7,pitch=port?.78:.64;
wantAt.set(G.lead*.15,0,port?-5.6:-5.2);
if(G.state==='boss'||G.isBoss&&(G.state==='collapse'||G.state==='result')){halfW=5.6;halfH=port?10:8;pitch=.55;wantAt.set(0,1.5,port?-7:-6)}
else if(G.state==='attack'||G.state==='collapse'||G.state==='result'){const cz=-(G.len-G.dist);halfW=6;halfH=port?10:8;pitch=.5;wantAt.set(0,2,cz*(port?.62:.7))}
if(G.state==='title'){halfW=port?3.8:5;halfH=port?8:5;pitch=.5;wantAt.set(0,port?1:1.2,0)}
if(posting&&G.state==='run'){wantAt.set(0,0,G.shot===3?-4:G.shot===4?-4.5:-.8);halfW=5;halfH=7;pitch=G.shot===0?.62:.72}
let dist=Math.max(halfW/hh,halfH/th);
if(!port)dist=Math.max(dist,15);
dist*=(1-G.zoom*.06)*G.close*(1+G.intro*G.intro*.7);
if(G.state==='collapse')dist*=1-Math.max(0,.18-G.stateT*.09);
if(G.state==='title'){dir.set(Math.sin(G.t*.25)*.25,Math.sin(pitch),Math.cos(pitch))}else dir.set(0,Math.sin(pitch),Math.cos(pitch));
dir.normalize();wantPos.copy(dir).multiplyScalar(dist).add(wantAt);
const k=snapCam?1:1-Math.exp(-dt*5);snapCam=false;
camPos.lerp(wantPos,k);camAt.lerp(wantAt,k);
camera.position.copy(camPos);
if(opt.shake&&G.shake>0){const s=G.shake*.09;camera.position.x+=(Math.random()-.5)*s;camera.position.y+=(Math.random()-.5)*s}
camera.lookAt(camAt);
if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix()}
}
