'use strict';
const dotC=document.createElement('canvas');dotC.width=dotC.height=64;
{const x=dotC.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.8)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}
const dotT=new THREE.CanvasTexture(dotC);
const MAXP=1800;
const parts=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:dotT,transparent:true,opacity:.85,depthWrite:false}),MAXP);
parts.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(MAXP*3),3);
parts.instanceMatrix.setUsage(THREE.DynamicDrawUsage);parts.instanceColor.setUsage(THREE.DynamicDrawUsage);
parts.frustumCulled=false;parts.renderOrder=5;scene.add(parts);
const P=new Float32Array(MAXP*12);let pHead=0;
function emit(x,y,z,vx,vy,vz,life,size,r,g,b,grav){const k=pHead*12;pHead=(pHead+1)%MAXP;P[k]=x;P[k+1]=y;P[k+2]=z;P[k+3]=vx;P[k+4]=vy;P[k+5]=vz;P[k+6]=life;P[k+7]=life;P[k+8]=size;P[k+9]=grav;P[k+10]=0;const c=parts.instanceColor.array,j=k/4;c[j]=r*.4;c[j+1]=g*.4;c[j+2]=b*.4}
const PAL=[[1,.95,.84],[.95,.74,.3],[.86,.27,.17],[.36,.62,.3],[1,.98,.92],[.95,.52,.2]];
function burst(x,y,z,n,spd,size,ci,grav){n=Math.ceil(n*Q[qLv].part*.35);for(let i=0;i<n;i++){const a=Math.random()*TAU,u=Math.random()*2-1,q=Math.sqrt(1-u*u),s=spd*(.3+Math.random()*.7),c=PAL[ci<0?i%6:ci];emit(x,y,z,Math.cos(a)*q*s,Math.abs(u)*s+1,Math.sin(a)*q*s,.4+Math.random()*.6,size*(.5+Math.random()),c[0],c[1],c[2],grav)}}
function updParts(dt){const a=parts.instanceMatrix.array,cq=camera.quaternion;
const x=cq.x,y=cq.y,z=cq.z,w=cq.w,x2=x+x,y2=y+y,z2=z+z,xx=x*x2,xy=x*y2,xz=x*z2,yy=y*y2,yz=y*z2,zz=z*z2,wx=w*x2,wy=w*y2,wz=w*z2;
const r0=1-yy-zz,r1=xy+wz,r2=xz-wy,u0=xy-wz,u1=1-xx-zz,u2=yz+wx;
for(let i=0;i<MAXP;i++){const k=i*12,m=i*16;let l=P[k+6];if(l<=0){a[m]=a[m+1]=a[m+2]=a[m+4]=a[m+5]=a[m+6]=0;continue}
l-=dt;P[k+6]=l;P[k+4]-=P[k+9]*dt;P[k]+=P[k+3]*dt;P[k+1]+=P[k+4]*dt;P[k+2]+=P[k+5]*dt;if(P[k+1]<.05&&P[k+9]>0){P[k+1]=.05;P[k+4]*=-.4}
const s=l>0?P[k+8]*Math.min(1,l/P[k+7]*1.6):0;
a[m]=r0*s;a[m+1]=r1*s;a[m+2]=r2*s;a[m+3]=0;a[m+4]=u0*s;a[m+5]=u1*s;a[m+6]=u2*s;a[m+7]=0;a[m+8]=0;a[m+9]=0;a[m+10]=1;a[m+11]=0;a[m+12]=P[k];a[m+13]=P[k+1];a[m+14]=P[k+2];a[m+15]=1}
parts.instanceMatrix.needsUpdate=true;parts.instanceColor.needsUpdate=true}
function clearParts(){for(let i=0;i<MAXP;i++)P[i*12+6]=0}

const sunShade=GX.shadows({renderer,scene,dir:new THREE.Vector3(.6,.85,-.32),sizes:[9,48],depth:160,strength:1});
const groundU={...sunShade.uniforms,uD:{value:0},uF:{value:0},uT:{value:0},uA:{value:new THREE.Color(0x21125a)},uB:{value:new THREE.Color(0x2b1966)},uE:{value:new THREE.Color(0x2f8f63)},uS:{value:new THREE.Color(0xf6dfae)}};
const ground=new THREE.Mesh(new THREE.PlaneGeometry(90,240),new THREE.ShaderMaterial({uniforms:groundU,
vertexShader:`varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
fragmentShader:`uniform float uD,uF,uT;uniform vec3 uA,uB,uE,uS;varying vec3 w;${GX.SHADOW}float h1(float n){return fract(sin(n*12.98)*43758.5);}void main(){float z=w.z-uD,ax=abs(w.x);float k=z/.42,s=fract(k)-.5,id=floor(k);vec3 mat=mix(uA,uB,h1(id)*.8+.1)*(1.06-.5*s*s-.34*smoothstep(.4,.5,abs(s)));mat*=1.-.05*step(.6,fract(w.x*1.7+h1(id)*9.));float st=smoothstep(.05,.03,abs(ax-2.4))+smoothstep(.05,.03,ax);mat=mix(mat,uE*.8,st*(.35+.4*step(.0,s)));float e=smoothstep(4.5,4.52,ax);vec3 band=mix(vec3(1.,.96,.88),uE,step(.5,fract(z/2.4)));band=mix(band,.75+.25*cos(uT*4.+z*.3+vec3(0,2,4)),uF*.7);float pl=ax/1.6,pf=abs(fract(pl)-.5);vec3 tb=mix(vec3(.6,.36,.2),uB*.72,.45)*(.88+.18*h1(floor(pl)+step(0.,w.x)*9.))*(1.-.4*smoothstep(.47,.5,pf))*(.97+.05*sin(z*1.3+sin(ax*7.)*2.));vec3 c=mix(mat,band,e);c=mix(c,tb,smoothstep(4.98,5.,ax));c*=1.-.35*(1.-smoothstep(5.,5.7,ax))*step(5.,ax);c*=mix(vec3(.56,.47,.46),vec3(1.),gxShadow(w));float fog=smoothstep(30.,95.,-w.z);c=mix(c,uS,fog);gl_FragColor=vec4(c,1.);}`}));
ground.rotation.x=-Math.PI/2;ground.position.z=-100;scene.add(ground);
const skyU={uT:{value:0},uF:{value:0},uH:{value:new THREE.Color(0x3b1a6b)},uZ:{value:new THREE.Color(0x0a0524)}};
const sky=new THREE.Mesh(new THREE.SphereGeometry(180,32,16),new THREE.ShaderMaterial({uniforms:skyU,side:THREE.BackSide,depthWrite:false,
vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader:`uniform float uT,uF;uniform vec3 uH,uZ;varying vec3 d;void main(){vec3 n=normalize(d);float h=n.y,a=atan(n.x,-n.z);vec3 c=mix(uH,uZ,smoothstep(.0,.55,h));float s=sin(a*9.+uT*.3)+sin(a*17.-uT*.2+h*20.)+sin(a*5.+h*30.-uT*.8);c=mix(c,vec3(1.,.98,.94),.3*smoothstep(.2,2.4,s)*smoothstep(-.02,.08,h)*(1.-smoothstep(.12,.45,h)));c=mix(c,c+.12*(.5+.5*cos(uT*5.+a*4.+vec3(0,2,4))),uF*.6);gl_FragColor=vec4(c,1.);}`}));
sky.renderOrder=-1;scene.add(sky);
const NC=48;
const crystals=makeInst(M.deco0,NC,.5,.35);crystals.count=NC;
const crystalCol=crystals.geometry.attributes.aCol;
const crystalGeos=[crystals.geometry,M.deco1,M.deco2,M.deco3];
function updCrystals(){for(let i=0;i<NC;i++){const side=i%2?1:-1,z=((i*4.3+G.dist)%104)-88,s=.6+((i*7)%5)*.14;setTR(crystals,i,side*(6.4+((i*13)%7)*.75),0,z,s*1.25,0,i*1.7,0)}flag(crystals)}
