'use strict';
let last=performance.now(),manual=false;
function loop(now){
requestAnimationFrame(loop);
const raw=(now-last)/1000;last=now;
if(manual||posting)return;
const dt=Math.min(raw,1/20);
step(dt);render();
if((G.state==='run'||G.state==='boss'||G.state==='title')&&!G.shoot)GFX.tick(raw);
}
goTitle();GFX.bind(l=>{qLv=l;resize();syncN()});
requestAnimationFrame(loop);
