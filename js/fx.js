'use strict';
const RN=14,rings=[],ringG=new THREE.RingGeometry(.86,1,48).rotateX(-Math.PI/2);
for(let i=0;i<RN;i++){const m=new THREE.Mesh(ringG,new THREE.MeshBasicMaterial({transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.visible=false;m.frustumCulled=false;scene.add(m);rings.push({m,t:0,d:1,r:1})}
let ringI=0;
function ring(x,y,z,r,ci,d,delay){const o=rings[ringI];ringI=(ringI+1)%RN;const c=PAL[ci];o.m.material.color.setRGB(c[0],c[1],c[2]);o.m.position.set(x,y,z);o.t=-(delay||0);o.d=d||.6;o.r=r;o.m.visible=false}
function updRings(dt){for(let i=0;i<RN;i++){const o=rings[i];if(o.t>=o.d){o.m.visible=false;continue}o.t+=dt;if(o.t<0||o.t>=o.d)continue;const p=o.t/o.d,s=o.r*(1-(1-p)*(1-p));o.m.visible=true;o.m.scale.set(s,1,s);o.m.material.opacity=(1-p)*.25}}
const edgeEl=$('edge'),bannerEl=$('banner'),floats=[...document.querySelectorAll('.fl')];
let flI=0,edgeT=0;
function edge(col){if(!opt.flash||posting)return;edgeEl.style.setProperty('--e',col);edgeEl.style.opacity=.25;edgeT=.35}
function floatText(t,col){if(posting)return;const e=floats[flI];flI=(flI+1)%floats.length;e.textContent=t;e.style.color=col;e.style.left=28+Math.random()*44+'%';e.style.top=42+Math.random()*12+'%';e.classList.remove('on');void e.offsetWidth;e.classList.add('on')}
function banner(a,b,col){if(posting||G.reel||capT>0)return;bannerEl.firstElementChild.textContent=a;bannerEl.lastElementChild.textContent=b;bannerEl.style.setProperty('--b',col);bannerEl.classList.remove('on');void bannerEl.offsetWidth;bannerEl.classList.add('on')}
const fx={seqT:0,hpT:0,last:0,state:'',fever:false,idle:0,wave:0};
function updFx(rdt,dt){
updRings(dt);
if(edgeT>0){edgeT-=rdt;if(edgeT<=0)edgeEl.style.opacity=0}
G.wave=Math.max(0,G.wave-dt);G.intro=Math.max(0,G.intro-rdt*1.1);
const st=G.state;
if(st!==fx.state){
if(st==='boss'){banner('⚠️ '+BOSSES[boss.i][0],'BOSS','#ff4d6a');fx.last=boss.hp;fx.hpT=1.3;ring(0,.2,-13,14,2,.9);ring(0,.2,-13,9,5,.9,.15);edge('#ff3355')}
if(st==='attack'&&G.reel===2)reelCap('<b>너라면</b> 몇 마리?',2);
if(st==='attack'){banner('총공격!',G.count.toLocaleString()+' 🥟','#ffb03a');G.wave=1}
if(st==='collapse'){fx.seqT=0;const z=G.isBoss?-13:-(G.len-G.dist);for(let i=0;i<5;i++)ring(0,.2+i*.7,z,9+i*3,i%6,1.1,i*.14);edge('#ffe35c')}
fx.state=st;
}
if(st==='collapse'){
fx.seqT+=rdt;const z=G.isBoss?-13:-(G.len-G.dist);
if(Math.random()<.6)emit(G.lead*.3,3,z+2,(Math.random()-.5)*7,7+Math.random()*7,2+Math.random()*5,1.2,.55,1,.85,.3,14);
for(let k=0;k<3;k++){const c=PAL[(Math.random()*6)|0];emit((Math.random()-.5)*14,9+Math.random()*3,z+Math.random()*12,(Math.random()-.5)*2,-2,0,2,.34,c[0],c[1],c[2],3)}
}
if(st==='boss'){fx.hpT-=rdt;if(fx.hpT<=0){const d=Math.round(fx.last-boss.hp);if(d>0){floatText('-'+d.toLocaleString(),d>boss.max*.08?'#ffe35c':'#fff')}fx.last=boss.hp;fx.hpT=.28}}
const fv=G.feverT>0;
if(fv!==fx.fever){if(fv){ring(G.lead,.2,0,12,1,.8);ring(G.lead,.2,0,8,2,.8,.12);edge('#ffb03a');G.wave=1}fx.fever=fv}
if((fv||G.rocket>0)&&st==='run'){const s=Math.random()<.5?-1:1;emit(s*(3.6+Math.random()*1.6),.4+Math.random()*4,-16-Math.random()*8,0,0,34,.6,.22,1,.95,.8,0)}
if((st==='run'||st==='boss')&&G.combo>=3){const c=PAL[G.combo>=5?(Math.random()*6)|0:1];for(let k=0;k<2;k++)emit(G.lead+(Math.random()-.5)*2,.3,1+Math.random(),(Math.random()-.5),1.5+Math.random()*2,5,.6,.4,c[0],c[1],c[2],0)}
if(st==='title'||st==='result'){fx.idle-=rdt;if(fx.idle<=0){fx.idle=1.6+Math.random();G.wave=1;ring((Math.random()-.5)*4,.15,0,4,(Math.random()*6)|0,.8)}}
}
function gateFx(g,up){
const col=up?0:2;ring(g.x,.2,0,7,col,.55);ring(g.x,1.4,0,4,up?3:5,.45,.06);edge(up?'#1d6a4c':'#ff3355');
if(!up)return;G.wave=1;
if(G.mode!=='vs'&&!G.auto&&Math.random()<.09){const add=Math.ceil(G.count*.5);G.count=Math.round(soft(G.count+add));syncN();floatText('💥 크리티컬 +'+add,'#ffe35c');ring(g.x,.3,0,11,1,.8);burst(g.x,2,0,90,12,.55,1,9);G.hitstop=.09;G.shake=Math.max(G.shake,.6);sfx.fever()}
if(G.combo===5&&G.feverT<=0){startFever();floatText('🔗5 콤보 피버!','#fff')}
}
