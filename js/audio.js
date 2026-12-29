'use strict';
let ac=null,master=null,voices=[],noiseG=null,noiseF=null,vi=0,beat=0,nextBeat=0;
function initAudio(){
if(ac){if(ac.state==='suspended')ac.resume();return}
const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
ac=new C();const comp=ac.createDynamicsCompressor();comp.connect(ac.destination);master=ac.createGain();master.gain.value=opt.snd?.6:0;master.connect(comp);
for(let i=0;i<14;i++){const o=ac.createOscillator(),g=ac.createGain();g.gain.value=0;o.connect(g);g.connect(master);o.start();voices.push({o,g})}
const buf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
const src=ac.createBufferSource();src.buffer=buf;src.loop=true;noiseF=ac.createBiquadFilter();noiseF.type='lowpass';noiseG=ac.createGain();noiseG.gain.value=0;src.connect(noiseF);noiseF.connect(noiseG);noiseG.connect(master);src.start();
}
function tone(f,dur,type,vol,slide,delay){if(!ac||!opt.snd)return;const v=voices[vi];vi=(vi+1)%voices.length;const t=ac.currentTime+(delay||0);v.o.type=type;v.o.frequency.cancelScheduledValues(t);v.o.frequency.setValueAtTime(f,t);if(slide)v.o.frequency.exponentialRampToValueAtTime(slide,t+dur);v.g.gain.cancelScheduledValues(t);v.g.gain.setValueAtTime(0,t);v.g.gain.linearRampToValueAtTime(vol,t+.008);v.g.gain.exponentialRampToValueAtTime(.001,t+dur);v.g.gain.setValueAtTime(0,t+dur+.01)}
function noise(dur,vol,freq,delay){if(!ac||!opt.snd)return;const t=ac.currentTime+(delay||0);noiseF.frequency.cancelScheduledValues(t);noiseF.frequency.setValueAtTime(freq,t);noiseG.gain.cancelScheduledValues(t);noiseG.gain.setValueAtTime(vol,t);noiseG.gain.exponentialRampToValueAtTime(.001,t+dur);noiseG.gain.setValueAtTime(0,t+dur+.01)}
const sfx={good(){tone(523,.14,'triangle',.22);tone(659,.14,'triangle',.22,0,.06);tone(988,.25,'triangle',.22,0,.12)},bad(){tone(220,.3,'sawtooth',.14,70)},pop(){tone(300+Math.random()*500,.07,'sine',.1,900)},boom(){noise(.8,.7,900);tone(140,.6,'sine',.5,30)},fever(){for(let i=0;i<6;i++)tone(330*Math.pow(1.26,i),.18,'square',.08,0,i*.05)},win(){const n=[523,659,784,1047,784,1047,1319];for(let i=0;i<n.length;i++)tone(n[i],.3,'triangle',.2,0,i*.1)},lose(){tone(330,.2,'triangle',.2,0);tone(247,.4,'triangle',.2,120,.16)}};
const ARP=[1,1.5,2,2.5,3,2.5,2,1.5];
function music(){
if(!ac||!opt.snd||ac.state!=='running')return;
if(nextBeat<ac.currentTime)nextBeat=ac.currentTime+.05;
while(nextBeat<ac.currentTime+.12){
const th=WORLDS[G.world],r=th[9][(beat>>4)%4],s=beat%16,dl=nextBeat-ac.currentTime,fv=G.feverT>0;
if(s%4===0){tone(150,.12,'sine',.28,45,dl);tone(r/2,.22,'triangle',.18,0,dl)}
if(s%4===2)noise(.05,.08,7000,dl);
if(G.state!=='title'||s%2===0)tone(r*ARP[beat%8]*(fv?2:1),.13,fv?'square':th[10],fv?.045:th[10]==='sine'||th[10]==='triangle'?.07:.032,0,dl);
nextBeat+=fv?.11:.14;beat++;
}
}
