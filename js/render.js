'use strict';
const quadCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),quadScene=new THREE.Scene(),quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));quad.frustumCulled=false;quadScene.add(quad);
const VS=`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const mk=(fs,u)=>new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false});
const brightM=mk(`uniform sampler2D t,p;uniform float damp;varying vec2 v;void main(){vec3 c=texture2D(t,v).rgb;float l=max(c.r,max(c.g,c.b));vec3 b=min(c,vec3(1.2))*smoothstep(.95,1.3,l);gl_FragColor=vec4(max(b,texture2D(p,v).rgb*damp-.004),1.);}`,{t:{value:null},p:{value:null},damp:{value:.7}});
const blurM=mk(`uniform sampler2D t;uniform vec2 d;varying vec2 v;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.23).rgb+texture2D(t,v-d*3.23).rgb)*.07;gl_FragColor=vec4(c,1.);}`,{t:{value:null},d:{value:new THREE.Vector2()}});
const compM=mk(`uniform sampler2D t,a,b;uniform float k,fl,fv,tm;varying vec2 v;void main(){vec2 d=v-.5;vec3 c=texture2D(t,v).rgb;if(fv>0.){c.r=mix(c.r,texture2D(t,v-d*.012).r,fv);c.b=mix(c.b,texture2D(t,v+d*.012).b,fv);}c+=(texture2D(a,v).rgb*.45+texture2D(b,v).rgb*.55)*k;c*=1.16;c=mix(c,.88+.12*(1.-exp(-(c-.88)*4.)),step(.88,c));c*=1.-dot(d,d)*.25;c+=fv*.09*(.5+.5*cos(tm*6.+v.x*5.+v.y*3.+vec3(0,2,4)))*smoothstep(.15,.6,length(d));c=mix(c,vec3(1.,.97,.9),fl);gl_FragColor=vec4(c,1.);}`,{t:{value:null},a:{value:null},b:{value:null},k:{value:1},fl:{value:0},fv:{value:0},tm:{value:0}});
const rtOpt={type:THREE.HalfFloatType,depthBuffer:false};
const sceneRT=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:4});
let trA=new THREE.WebGLRenderTarget(4,4,rtOpt),trB=trA.clone();
const q1=trA.clone(),q2=trA.clone(),e1=trA.clone(),e2=trA.clone();
function pass(m,target){quad.material=m;renderer.setRenderTarget(target);renderer.render(quadScene,quadCam)}
function blur(src,tmp,dst){blurM.uniforms.t.value=src.texture;blurM.uniforms.d.value.set(1/src.width,0);pass(blurM,tmp);blurM.uniforms.t.value=tmp.texture;blurM.uniforms.d.value.set(0,1/src.height);pass(blurM,dst)}
const gfx=GX.attach({renderer,camera,comp:compM,src:'t',uv:'v',ao:.85,aoRadius:.55,aoFar:60,aoColor:0x3a1c10});
sunShade.proxy(slimes);
sunShade.cast(bricks,roofs,crystals,...mobMeshes,bossBody,...bossM,...hz.map(h=>h.g),coinMesh);
for(const g of gates)sunShade.cast(g.g.children[2]);
let blurK=0;
function render(){
const fast=G.state==='run'&&(G.feverT>0||G.rocket>0)?.55:0;blurK+=(fast-blurK)*.1;gfx.blur=blurK;gfx.y=.35;
shade.material.opacity=GX.heavy()?.14:.34;
const cz=G.state==='attack'||G.state==='collapse'||G.state==='result'?-(G.len-G.dist):0;
sunShade.update(G.lead*.5,0,-1.5,0,0,cz-26);
gfx.before(sceneRT);
for(let i=0;i<gates.length;i++)gates[i].label.visible=G.labels;
renderer.setRenderTarget(sceneRT);renderer.render(scene,camera);gfx.after(sceneRT);
if(opt.bloom){
brightM.uniforms.t.value=sceneRT.texture;brightM.uniforms.p.value=trB.texture;brightM.uniforms.damp.value=G.feverT>0||G.state==='collapse'?.5:.4;pass(brightM,trA);
blur(trA,q1,q2);blur(q2,e1,e2);
compM.uniforms.a.value=q2.texture;compM.uniforms.b.value=e2.texture;
const t=trA;trA=trB;trB=t;
}
compM.uniforms.t.value=sceneRT.texture;compM.uniforms.k.value=opt.bloom?.22:0;compM.uniforms.fl.value=opt.flash?Math.min(.07,G.flash*.12):0;compM.uniforms.fv.value=0;compM.uniforms.tm.value=G.t;
pass(compM,null);
}
