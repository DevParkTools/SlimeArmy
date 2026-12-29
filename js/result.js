'use strict';
let cardBlob=null;
function cmdType(){const a=G.picks?G.right/G.picks:0;return !G.picks?'🚀 일단 찌고 보는 사장님':a===1?'🧠 계산기 없는 사장님':a<.4?'🎲 감으로 빚는 사장님':G.mulN>G.addN?'✖️ 곱빼기 신봉자':G.addN>G.mulN?'➕ 서비스 만두 장인':'😎 느낌파 군단장'}
function showResult(){
G.state='result';
const ratio=G.isBoss?G.count/boss.base:G.count/Math.max(1,G.best),stars=ratio>.75?3:ratio>.4?2:1;
G.score=Math.round(G.count*G.power*10+G.stage*500);
const cleared=G.stage;let title='🧺💥 왕찜통 함락!',label='🧺 '+cleared,prize=10+Math.min(G.stage,60)*2+stars*5;
if(G.isBoss)title=BOSSES[boss.i][1]+' 보스 처치!';
if(G.mode==='vs'){const win=G.score>G.vs.score;title=win?'🏆 친구 기록 돌파!':G.score===G.vs.score?'🤝 동점!':'⚔️ '+(G.vs.score-G.score).toLocaleString()+'점 모자라요';label='⚔️ '+cleared;prize=win?80:10;if(win)stat('wins',1)}
if(G.mode==='adv'){const sk=cleared+save.diff*1000,old=save.stars[sk]||0;if(stars>old){stat('stars',stars-old);save.stars[sk]=stars}save.stage=Math.max(save.stage,Math.min(100,cleared+1));if(cleared%10===0)prize+=150}
if(G.mode==='rush'){title='👾 러시 '+(G.rush+1)+'/10';label='👾 '+(G.rush+1);prize=60+G.rush*30;G.score=(G.rush+1)*5000+Math.round(G.count*10)}
if(G.mode==='day'){label='📅';if(save.day!==today()){save.day=today();prize=300}else prize=20}
if(!G.auto)save.wins=Math.min(10,(save.wins||0)+1);gain(prize);save.best=Math.max(save.best,G.score);addTop(G.score);checkRank();checkAch();persist();
$('rt').textContent=title;starsPop(stars,G.got);$('streak').textContent=save.wins>1?'🔥 '+save.wins+'연승 · 코인 ×'+mult().toFixed(2):'';
$('bnext').textContent=G.mode==='day'||G.mode==='rush'&&G.rush>=9||G.mode==='vs'||G.mode==='adv'&&cleared>=100?'🏠 메뉴':'▶ 다음';
$('ctype').textContent=cmdType()+(G.picks?' · 좋은 문 '+G.right+'/'+G.picks:'');offerRelics();refreshUp();makeCard(label,stars);show('result');afterResult();
}
function endInf(){
G.state='result';const far=Math.round(G.dist);stat('far',far,true);G.score=far*10+G.got*5;addTop(G.score);$('streak').textContent='';$('ctype').textContent=cmdType();save.best=Math.max(save.best,G.score);checkAch();persist();
$('rt').textContent='♾ '+far+'m';$('stars').textContent='🪙+'+G.got;$('bnext').textContent='🔁 다시';$('relics').style.display='none';refreshUp();makeCard('♾ '+far+'m',0);show('result');
}
function next(){
if(G.mode==='adv'){if(G.offer){save.relics.push(G.offer[0]);see('r',G.offer[0]);G.offer=null;persist()}if(G.stage>=100){openHub();return}startStage(G.stage+1)}
else if(G.mode==='inf')startMode('inf');
else if(G.mode==='rush'&&G.rush<9){G.rush++;startRun()}
else if(G.mode==='vs'&&slot<0)goTitle();
else openHub();
}
function makeCard(st,stars){
render();
const c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d');
const s=Math.max(1080/canvas.width,1350/canvas.height),w=canvas.width*s,h=canvas.height*s;
x.drawImage(canvas,(1080-w)/2,(1350-h)/2,w,h);
const g=x.createLinearGradient(0,0,0,1350);g.addColorStop(0,'rgba(20,72,50,.9)');g.addColorStop(.35,'rgba(20,72,50,.1)');g.addColorStop(.65,'rgba(20,72,50,.25)');g.addColorStop(1,'rgba(20,72,50,.96)');x.fillStyle=g;x.fillRect(0,0,1080,1350);
x.textAlign='center';x.fillStyle='#fff';const F=' system-ui,"Apple SD Gothic Neo","Malgun Gothic",sans-serif';
x.font='900 110px'+F;x.fillText('만두 인해전술',540,170);
x.font='800 54px'+F;x.fillText(st+'  '+'⭐'.repeat(stars),540,260);
x.fillStyle='#ffd98a';x.font='900 60px'+F;x.fillText($('ctype').textContent.split(' · ')[0],540,350,1000);x.fillStyle='#fff';
x.font='900 220px'+F;x.fillStyle='#ffe35c';x.fillText(G.score.toLocaleString(),540,1040,1000);
x.fillStyle='#fff';x.font='800 58px'+F;x.fillText('작전명: 그냥 많이 빚기',540,1180,1000);
x.font='700 38px'+F;x.fillStyle='#ffd98a';
$('card').src=c.toDataURL('image/png');
cardBlob=null;c.toBlob(b=>cardBlob=b,'image/png');
}
function download(href,name){const a=document.createElement('a');a.href=href;a.download=name;document.body.appendChild(a);a.click();a.remove()}
async function share(){
if(cardBlob&&navigator.canShare){const f=new File([cardBlob],'mandu-army.png',{type:'image/png'});if(navigator.canShare({files:[f]})){try{await navigator.share({files:[f],text:'만두 인해전술 '+cmdType()+' '+G.score+'점 🥟 '+shareLink()})}catch(e){}return}}
download($('card').src,'mandu-army.png');
if(navigator.clipboard)navigator.clipboard.writeText(shareLink()).then(()=>toast('🔗 도전 링크도 복사했어요'),()=>{});
}
