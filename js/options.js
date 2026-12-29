'use strict';
CTRL.wrap('tone',3);CTRL.wrap('noise',1);CTRL.music('music');
CTRL.seedAudio(false,false);
CTRL.ping=()=>{initAudio();tone(880,.2,'triangle',.2)};
CTRL.attach('stick','fever','skill');
DPSettings.setup({
theme:{bg:'#fff6e0',text:'#173c2c',accent:'#d8402a',accentText:'#ffffff',line:'#173c2c',off:'#b9c4ae'},
onOpen(){kl=kr=false;joy=0;drag=null},
rows:[
...CTRL.sound(()=>opt.snd,v=>{opt.snd=v;persist();initAudio();if(master)master.gain.value=v?.6:0}),
optFlag('screen','화면 흔들림',opt,'shake',persist),
optFlag('screen','번쩍임',opt,'flash',persist),
optFlag('screen','빛 번짐',opt,'bloom',persist),
optFlag('screen','특수 효과',GX,'on',GX.save,'그림자, 구름, 속도감 효과입니다. 화면이 끊기면 꺼 주세요'),
...CTRL.rows({sens:'드래그 감도'}),
optFlag('control','진동',opt,'vib',persist),
{tab:'control',type:'note',label:'조작 방법',hint:'화면을 좌우로 끌거나 조이스틱으로 움직입니다. 🔥이 차면 피버, ☄️는 기술입니다. PC는 ←→, Space, E입니다.'},
{tab:'game',type:'button',label:'게임 방법',text:'보기',run:openHelp,close:true},
optGo('저장 백업','코드 복사',exportSave,()=>slot>=0,{close:false}),
optGo('저장 불러오기','붙여넣기',importSave,()=>slot>=0&&G.state!=='pause')
]
});
