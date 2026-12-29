'use strict';
const MAXB=640;
const bricks=makeInst(M.brick,MAXB,.45,.18);
const roofs=makeInst(M.roof,3,.9,.45);
const B=new Float32Array(MAXB*10),BL=new Uint8Array(MAXB),R=new Float32Array(3*10);
let nb=0;
function addBrick(x,y,z,r,g,b){if(nb>=MAXB)return;const k=nb*10;B[k]=x;B[k+1]=y;B[k+2]=z;B[k+3]=B[k+4]=B[k+5]=B[k+6]=B[k+7]=B[k+8]=0;BL[nb]=0;setCol(bricks,nb,r,g,b);nb++}
function buildCastle(){
nb=0;
const kind=(G.stage-1)%10,h=(G.world*7+G.stage)%6,c=hex(WORLDS[G.world][6]),w=[.8+c[0]*.12,.6+c[1]*.14,.34+c[2]*.14],ac=PAL[(h+2)%6];
const tone=i=>((i*31)%5)*.025-.05;
const put=(x,y,z,col,i)=>{const t=tone(i);addBrick(x,.27+y*.55,z,col[0]+t,col[1]+t,col[2]+t)};
const box=(x0,y0,z0,nx,ny,nz,col,hollow)=>{for(let y=0;y<ny;y++)for(let x=0;x<nx;x++)for(let z=0;z<nz;z++){if(hollow&&x>0&&x<nx-1&&z>0&&z<nz-1)continue;put(x0+x*.8,y0+y,z0-z*.8,col,x+y*7+z*3)}};
let rp=[[-4.1,5.9,-.4],[4.1,5.9,-.4],[0,6.95,-1.6]];
if(kind===0){box(-3.6,0,0,10,6,2,w);for(let s=-1;s<=1;s+=2)box(s*4.1-.8,0,.4,3,9,3,w,true);box(-1.2,6,-1.2,4,5,2,w);for(let x=0;x<10;x+=2)put(-3.6+x*.8,6,0,ac,x)}
else if(kind===1){for(let s=-1;s<=1;s+=2){box(s*3-1.2,0,0,4,13,3,w,true);put(s*3,13,-.8,ac,1)}box(-2,0,-.4,6,4,1,w);box(-2,8,-.4,6,1,1,ac);rp=[[-3,8.6,-.8],[3,8.6,-.8],[0,-9,0]]}
else if(kind===2){for(let k=0;k<7;k++){const n=12-k*2+1;box(-(n-1)*.4,k,-k*.4,n,1,Math.max(1,7-k),k%2?w:ac,true)}rp=[[0,5,-2.6],[0,-9,0],[0,-9,0]]}
else if(kind===3){for(let s=-1;s<=1;s+=2)box(s*3-.8,0,0,3,9,3,w,true);box(-3.8,9,0,11,3,3,w,true);box(-3.8,12,0,11,1,1,ac);rp=[[-3,7.8,-.8],[3,7.8,-.8],[0,7.8,-.8]]}
else if(kind===4){for(let y=0;y<7;y++)for(let k=0;k<30;k++){if(y===6&&k%2)continue;const a=k/30*TAU;put(Math.cos(a)*3.8,y,Math.sin(a)*2.2-1.8,y===6?ac:w,k+y)}box(-.8,0,-1,3,10,3,w,true);rp=[[0,6.4,-1.8],[-9,-9,0],[9,-9,0]]}
else if(kind===5){for(let k=0;k<5;k++){const n=11-k*2;box(-(n-1)*.4,k*2,-k*.3,n,2,2,k%2?w:ac)}for(let s=-1;s<=1;s+=2)box(s*4.8-.4,0,0,2,6,2,w);rp=[[0,6.5,-1.6],[-4.8,4.2,-.4],[4.8,4.2,-.4]]}
else if(kind===6){const hs=[7,10,6,13,6,10,7];for(let k=0;k<7;k++)box(-4.6+k*1.45,0,-(k%2)*.8,1,hs[k],2,k%2?ac:w);box(-4.4,0,.8,12,3,1,w);rp=[[-.25,8.1,-1.2],[-3.15,6.4,-1.2],[2.65,6.4,-1.2]]}
else if(kind===7){const M=['..XXXXXXX..','.XXXXXXXXX.','XXXXXXXXXXX','XX..XXX..XX','XX..XXX..XX','XXXXX.XXXXX','.XXXX.XXXX.','..XXXXXXX..','..X.X.X.X..'];for(let r=0;r<9;r++)for(let k=0;k<11;k++)if(M[r][k]==='X'){put(-4+k*.8,8-r,0,[.96,.88,.7],k+r);put(-4+k*.8,8-r,-.8,w,k)}for(let s=-1;s<=1;s+=2)box(s*5.2-.4,0,0,2,8,2,w);rp=[[-5.2,5.4,-.4],[5.2,5.4,-.4],[0,-9,0]]}
else if(kind===8){const wood=[.55,.33,.18];for(let y=0;y<4;y++)box(-2.8-y*.5,y,0,8+Math.round(y*1.25),1,3,wood,true);for(let s=-1;s<=1;s+=2){box(s*2,4,-.8,1,8,1,wood);for(let y=0;y<4;y++)box(s*2-1.6,6+y,-.4,5,1,1,y%2?ac:[.92,.92,.95])}rp=[[-2,7,-.8],[2,7,-.8],[0,-9,0]]}
else{const cream=[.98,.93,.85],berry=[.95,.35,.5];box(-4,0,.4,11,3,4,[.62,.4,.28],true);box(-4,3,.4,11,1,4,cream);box(-2.8,4,0,8,2,3,berry,true);box(-2.8,6,0,8,1,3,cream);box(-1.2,7,-.4,4,2,2,[.62,.4,.28]);box(-1.2,9,-.4,4,1,2,cream);for(let x=0;x<4;x+=1)put(-1.2+x*.8,10,-.8,berry,x);rp=[[0,7,-.8],[-3.2,3.6,0],[3.2,3.6,0]]}
for(let y=0;y<3;y++)for(let x=0;x<2;x++)addBrick(-.4+x*.8,.27+y*.55,.75,.45,.25,.15);
for(let i=0;i<3;i++){const k=i*10;R[k]=rp[i][0];R[k+1]=rp[i][1];R[k+2]=rp[i][2];for(let j=3;j<9;j++)R[k+j]=0;R[k+9]=0;const p=PAL[(h+i*2)%6];setCol(roofs,i,p[0],p[1],p[2])}
bricks.count=nb;roofs.count=3;bricks.geometry.attributes.aCol.needsUpdate=true;roofs.geometry.attributes.aCol.needsUpdate=true;
}
function knock(A,k,power){A[k+3]=(Math.random()-.5)*6+A[k]*power*.25;A[k+4]=2+Math.random()*7*power;A[k+5]=(Math.random()-.35)*7*power;A[k+9]=1}
function knockSome(n){for(let j=0;j<n;j++){const i=Math.random()*nb|0;if(!BL[i]&&B[i*10+1]>1.3){BL[i]=1;knock(B,i*10,.7)}}}
function collapse(){for(let i=0;i<nb;i++){BL[i]=1;knock(B,i*10,1.2)}for(let i=0;i<3;i++)knock(R,i*10,1.1)}
function updBody(A,i,dt,z0,mesh,floor){
const k=i*10;
if(A===B?BL[i]:A[k+9]){A[k+4]-=18*dt;A[k]+=A[k+3]*dt;A[k+1]+=A[k+4]*dt;A[k+2]+=A[k+5]*dt;A[k+6]+=A[k+5]*dt;A[k+8]+=A[k+3]*dt;if(A[k+1]<floor){A[k+1]=floor;A[k+4]*=-.35;A[k+3]*=.7;A[k+5]*=.7;A[k+6]*=.8;A[k+8]*=.8}}
setTR(mesh,i,A[k],A[k+1],A[k+2]+z0,1,A[k+6],A===B?0:G.t*.2,A[k+8]);
}
function updCastle(dt){const z=-(G.len-G.dist),vis=z>-110;bricks.visible=roofs.visible=vis;if(!vis)return;for(let i=0;i<nb;i++)updBody(B,i,dt,z,bricks,.27);for(let i=0;i<3;i++)updBody(R,i,dt,z,roofs,.9);bricks.instanceMatrix.needsUpdate=true;roofs.instanceMatrix.needsUpdate=true}
