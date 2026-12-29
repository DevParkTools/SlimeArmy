'use strict';
const canvas=$('c');
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});
renderer.outputColorSpace=THREE.LinearSRGBColorSpace;
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(55,1,.5,300);

const KEY='slimearmy.v1';
let data={slots:[null,null,null],opt:{snd:true,bloom:true,shake:true,flash:true,vib:true}};
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&Array.isArray(s.slots))data={slots:s.slots,opt:Object.assign(data.opt,s.opt)}}catch(e){}
const opt=data.opt;
let slot=-1;
let save=newSave();
function persist(){if(MP.on)return;if(slot>=0&&!G.auto)data.slots[slot]=save;try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){}}

const Q=[{pr:2,vis:600,part:1,msaa:4},{pr:1.5,vis:420,part:.7,msaa:2},{pr:1.2,vis:300,part:.5,msaa:0},{pr:1,vis:200,part:.35,msaa:0}];
let qLv=0,frameAcc=0,frameN=0;

const G={state:'title',prev:'run',stage:1,dist:0,len:200,count:10,power:1,px:0,lead:0,fever:0,feverT:0,feverWait:0,t:0,stateT:0,hitstop:0,slow:0,shake:0,flash:0,zoom:0,dmg:0,hp:100,best:100,auto:false,reel:0,shoot:0,score:0,labels:true,close:1,shot:0,mode:'adv',world:0,mut:'',isBoss:false,rows:5,made:0,nextD:0,rush:0,shield:0,freeze:0,magnet:0,twice:0,rocket:0,got:0,revived:false,offer:null,scd:0,giant:0,wave:0,intro:0,combo:0,seed0:1,count0:10,power0:1,vs:null,raged:false,launched:0,landed:0,n:10};
