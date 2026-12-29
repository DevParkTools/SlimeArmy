'use strict';
function versusRegroup(){G.state='run';G.count=8;G.shield=3;G.feverT=0;syncN();popText('🥟 다시 8개');sfx.lose();G.shake=.6}
const versus=DPMulti.setup({
game:'SlimeArmy',title:'만두 물량 대결',desc:'45초 뒤 만두가 더 많은 쪽이 이깁니다. 같은 길을 달리고, 600개마다 상대 만두를 간장에 빠뜨립니다.',
rule:'score',time:45,unit:'개',aiScore:[700,1700,3000],attackEvery:600,attackText:'상대가 간장을 쏟았습니다',
theme:{accent:'#d8432a',accentInk:'#ffffff',bg:'#fff8e8',ink:'#173d2d',line:'#1d6a4c'},
onPrepare(m){versusOn(m);initAudio();slot=-1;save=newSave();G.auto=false;G.reel=0;G.mode='inf';G.stage=1;if(G.shoot)exitShoot();startRun()},
onStart(){MP.hold=false},
getScore:()=>Math.ceil(G.count),
onAttack(n){hurtArmy(G.count*Math.min(.4,.15*n));explodeAt(G.lead,0,.8);popText('🥢 간장 웅덩이')},
onEnd(r,m){aiTune.end(r,m);MP.hold=true;releaseAll()},
onExit(){versusOff();save=newSave();goTitle()}
});
$('bVersus').onclick=()=>versus.open();
