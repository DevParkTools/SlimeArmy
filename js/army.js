'use strict';
const LIGHT=`uniform float uRim;uniform float uGloss;varying vec3 vC;varying vec3 vN;varying vec3 vV;void main(){vec3 n=normalize(vN),v=normalize(vV),l=normalize(vec3(.45,.85,.55)),l2=normalize(vec3(-.6,.3,-.7));float d=dot(n,l);float wrap=max((d+.35)/1.35,0.);vec3 hemi=mix(vec3(.62,.5,.44),vec3(.82,.82,.8),n.y*.5+.5);vec3 c=vC*(hemi*.8+vec3(1.,.93,.82)*wrap*wrap*.44);float f=pow(1.-max(dot(n,v),0.),3.);c+=(vC*.5+vec3(.2,.16,.1))*f*uRim*.4;vec3 h=normalize(l+v);float sp=max(dot(n,h),0.);c+=vec3(pow(sp,70.)*uGloss+pow(sp,14.)*uGloss*.14);gl_FragColor=vec4(min(c,vec3(1.15)),1.);}`;
const solidVS=`attribute vec3 aCol;attribute vec4 vcol;varying vec3 vC;varying vec3 vN;varying vec3 vV;void main(){vC=vcol.rgb*mix(vec3(1.),aCol,vcol.a);mat4 m=modelMatrix*instanceMatrix;vec4 w=m*vec4(position,1.);vN=normalize(mat3(m)*(normal/max(vec3(dot(m[0].xyz,m[0].xyz),dot(m[1].xyz,m[1].xyz),dot(m[2].xyz,m[2].xyz)),vec3(1e-6))));vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const litVS=`attribute vec4 vcol;uniform vec3 uCol;varying vec3 vC;varying vec3 vN;varying vec3 vV;void main(){vC=vcol.rgb*mix(vec3(1.),uCol,vcol.a);vec4 w=modelMatrix*vec4(position,1.);vN=normalize(mat3(modelMatrix)*normal);vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
function lit(hexc,rim,gloss){const col=new THREE.Color(hexc),m=new THREE.ShaderMaterial({vertexShader:litVS,fragmentShader:LIGHT,uniforms:{uCol:{value:col},uRim:{value:rim===undefined?.8:rim},uGloss:{value:gloss===undefined?.45:gloss}}});m.color=col;return m}
function makeInst(geo,max,rim,gloss){
const g=geo.clone();
const col=new THREE.InstancedBufferAttribute(new Float32Array(max*3),3);
col.setUsage(THREE.DynamicDrawUsage);
g.setAttribute('aCol',col);
const m=new THREE.InstancedMesh(g,new THREE.ShaderMaterial({vertexShader:solidVS,fragmentShader:LIGHT,uniforms:{uRim:{value:rim},uGloss:{value:gloss}}}),max);
m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
m.frustumCulled=false;m.count=0;scene.add(m);return m;
}
function setCol(m,i,r,g,b){const a=m.geometry.attributes.aCol.array,k=i*3;a[k]=r;a[k+1]=g;a[k+2]=b}
function flag(m){m.instanceMatrix.needsUpdate=true;const c=m.geometry.attributes.aCol;if(c)c.needsUpdate=true}
function setTS(a,i,x,y,z,sx,sy,sz){const k=i*16;a[k]=sx;a[k+1]=0;a[k+2]=0;a[k+3]=0;a[k+4]=0;a[k+5]=sy;a[k+6]=0;a[k+7]=0;a[k+8]=0;a[k+9]=0;a[k+10]=sz;a[k+11]=0;a[k+12]=x;a[k+13]=y;a[k+14]=z;a[k+15]=1}
const dum=new THREE.Object3D();
function setTR(m,i,x,y,z,s,rx,ry,rz){dum.position.set(x,y,z);dum.scale.set(s,s,s);dum.rotation.set(rx,ry,rz);dum.updateMatrix();dum.matrix.toArray(m.instanceMatrix.array,i*16)}

const slimeGeo=M.slime;
const MAXS=600;
const slimes=makeInst(slimeGeo,MAXS,.55,.35);
const shade=new THREE.InstancedMesh(new THREE.CircleGeometry(.34,14).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x05010f,transparent:true,opacity:.34,depthWrite:false}),MAXS);
shade.instanceMatrix.setUsage(THREE.DynamicDrawUsage);shade.frustumCulled=false;shade.count=0;shade.renderOrder=1;scene.add(shade);
const SX=new Float32Array(MAXS),SY=new Float32Array(MAXS),SZ=new Float32Array(MAXS),SB=new Float32Array(MAXS),SL=new Float32Array(MAXS),TX=new Float32Array(MAXS),TY=new Float32Array(MAXS),TZ=new Float32Array(MAXS),FX=new Float32Array(MAXS),FZ=new Float32Array(MAXS),SS=new Uint8Array(MAXS);

const ACCI=['','👑','🎉','😈','😇','📡','🌼','🎩'];
const accM=[null,1,2,3,4,5,6,7].map(k=>{if(!k)return null;const m=makeInst(M['acc'+k],MAXS,.7,.6);m.instanceMatrix=slimes.instanceMatrix;const a=m.geometry.attributes.aCol.array;a.fill(1);m.visible=false;return m});
let skinI=0,skinC=[[1,.89,.7]];
function setSkin(i){skinI=SKINS[i]?i:0;const s=SKINS[skinI];skinC=s[2].map(hex);for(let k=1;k<accM.length;k++)accM[k].visible=k===s[3]}
