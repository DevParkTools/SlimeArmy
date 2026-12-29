'use strict';
let shootToast=0;
function cycleShoot(){
initAudio();
G.shoot=(G.shoot+1)%3;
if(G.shoot===0){exitShoot();return}
if(G.state==='title')startAuto();
if(G.state==='pause')resume();
document.body.classList.add('shoot');releaseAll();resize();
}
function exitShoot(){G.shoot=0;document.body.classList.remove('shoot');resize()}
