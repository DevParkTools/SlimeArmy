'use strict';
let popEl=$('pop');
function popText(t){popEl.textContent=t;popEl.classList.remove('on');void popEl.offsetWidth;popEl.classList.add('on')}
let capT=0;
const CAP='';
function caption(s){capT=s;$('cap').innerHTML=CAP;$('cap').style.display='block'}
function reelCap(html,sec){caption(sec);$('cap').innerHTML=html}

let spawnStat=0;
function spawnSlime(i){const a=Math.random()*TAU,r=Math.random()*.6;SX[i]=G.lead+Math.cos(a)*r;SZ[i]=Math.sin(a)*r;SY[i]=.2;SB[i]=G.t+Math.random()*.25;SS[i]=0}
function syncN(){const n=Math.min(Math.max(0,Math.ceil(G.count)),Q[qLv].vis,MAXS);for(let i=G.n;i<n;i++)spawnSlime(i);G.n=n}
const soft=c=>c>3000?Math.min(20000,3000+(c-3000)*.2):c;
const free=a=>{for(let i=0;i<a.length;i++)if(!a[i].on)return a[i];return null};
let seed=1;
function rand(){seed=(seed*16807)%2147483647;return(seed-1)/2147483646}
function rnd(a,b){return a+Math.floor(rand()*(b-a+1))}
function apply(c,op,v){return op==='+'?c+v:op==='-'?Math.max(0,c-v):op==='*'?c*v:op==='/'?Math.ceil(c/v):op==='%'?Math.ceil(c*(1+v/100)):op==='y'?c+v:c}
const worldOf=st=>(Math.floor((st-1)/10))%10;
function see(cat,i){const a=save.seen[cat]||(save.seen[cat]={});a[i]=1}
function stat(k,v,max){const s=save.st;s[k]=max?Math.max(s[k]||0,v):(s[k]||0)+v}
let toastQ=0;
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toastQ);toastQ=setTimeout(()=>e.classList.remove('on'),1800)}
function checkAch(){
if(G.auto||slot<0)return;
for(let i=0;i<STATS.length;i++){const s=STATS[i],v=save.st[s[0]]||0;let lv=save.ach[s[0]]||0;while(lv<5&&v>=s[3][lv]){lv++;save.ach[s[0]]=lv;save.coin+=lv*40;toast('🏆 '+s[2]+' '+lv+'단계  🪙+'+lv*40)}}
}
