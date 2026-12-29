'use strict';
let last=performance.now(),manual=false;
function loop(now){
requestAnimationFrame(loop);
const raw=(now-last)/1000;last=now;
if(manual||posting)return;
const dt=Math.min(raw,1/20);
step(dt);render();
if(raw<.2&&(G.state==='run'||G.state==='boss'||G.state==='title')&&!G.shoot){frameAcc+=raw;frameN++;if(frameN>=90){if(frameAcc/frameN>1/48&&qLv<Q.length-1){qLv++;resize();syncN()}frameAcc=0;frameN=0}}
}
goTitle();resize();refreshSet();
requestAnimationFrame(loop);
