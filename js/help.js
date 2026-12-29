'use strict';
let wake=null;
async function keepAwake(){try{if(navigator.wakeLock&&!wake&&!document.hidden){wake=await navigator.wakeLock.request('screen');wake.addEventListener('release',()=>wake=null)}}catch(e){wake=null}}
addEventListener('pointerdown',keepAwake);
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();persist();toast('화면을 다시 불러와요');setTimeout(()=>location.reload(),1200)});
if(matchMedia('(prefers-reduced-motion: reduce)').matches&&!localStorage.getItem(KEY)){opt.shake=false;opt.flash=false}
function openHelp(){$('help').classList.add('on')}
$('help').onclick=()=>$('help').classList.remove('on');
