import test from 'node:test';
import assert from 'node:assert/strict';
import {ArrivalScene} from './chapter1-route.js';
import {redLightUpdate} from './encounters.js';
import {HollowPressure} from './hollow-pressure.js';

const hall={id:'hall',h:18,w:18,grid:Array.from({length:18},()=>Array(18).fill(1)),objects:[]};

test('first watcher reveal stays rooted in the away pose',()=>{
 const scene=new ArrivalScene(),enemy={kind:'redlight',x:310,y:190,grace:0,age:0};
 const player={x:100,y:190};
 scene.start(enemy);
 for(let i=0;i<180;i++)scene.update(enemy,hall,player,1/60);
 assert.deepEqual([enemy.x,enemy.y,enemy.phaseTime,enemy.signal,enemy.walking],[310,190,0,'away',false]);
 assert.equal(scene.active,false);
});

test('watcher never steps while away, and ends the pursuit before turning its back',()=>{
 const enemy={active:true,x:310,y:190,phaseTime:0,hollowTime:30,grace:0,target:null,navigate(){this.steps=(this.steps||0)+1;}};
 const player={map:'hall',x:145,y:190};
 for(let i=0;i<80;i++){player.x+=.2;redLightUpdate(enemy,hall,player,.05,()=>true);}
 assert.equal(enemy.signal,'away');
 assert(!enemy.steps);
 enemy.phaseTime=8.9;player.x++;
 redLightUpdate(enemy,hall,player,.05,()=>true);
 assert(enemy.punish>0&&enemy.steps);
 for(let i=0;i<62;i++){player.x+=.2;redLightUpdate(enemy,hall,player,.05,()=>true);}
 assert.equal(enemy.signal,'away');
 assert.equal(enemy.punish,0);
 const steps=enemy.steps;
 redLightUpdate(enemy,hall,player,.05,()=>true);
 assert.equal(enemy.steps,steps);
});

test('eye chase pulses only nearby and puts a brief apparition on a reachable route',()=>{
 const fx=new HollowPressure();
 const player={x:160,y:160};
 const enemy={kind:'hollow',active:true,mode:'chase',age:4,x:160,y:80};
 let figure;
 for(let frame=0;frame<60;frame++)figure=fx.update(hall,player,enemy,0,1,.05,true)||figure;
 assert(figure.y>player.y&&figure.y<player.y+100);
 assert.equal(fx.count,1);
 assert.deepEqual(fx.offset(375,true),{x:0,y:0});
 assert(Math.hypot(fx.offset(375,false).x,fx.offset(375,false).y)>0.1);
 assert.deepEqual(player,{x:160,y:160});
 enemy.active=false;fx.update(hall,player,enemy,0,1,.05,true);
 assert.equal(fx.figure,null);
 assert.equal(fx.intensity,0);
});

import {Pursuer} from './mechanics.js';
test('the first moving frame under direct watch starts a charge faster than sprinting even with injuries',()=>{
 for(const body of [{},{leg:true,legs:2}]){
  const enemy=new Pursuer(),s={map:'hall',x:110,y:180,body};
  Object.assign(enemy,{kind:'redlight',active:true,x:340,y:180,hollowTime:20,grace:0,phaseTime:5.99,lastPlayer:{x:111,y:180}});
  enemy.update(hall,s,1/60);
  assert(enemy.x<=332&&enemy.punish>0);
  let caught=false;
  for(let i=0;i<30;i++)if(enemy.update(hall,s,1/60)==='caught'){caught=true;break;}
  assert(caught);
 }
});

test('watcher contact is safe until movement under a full gaze',()=>{
 const s={map:'hall',x:145,y:190,flags:{}};
 const e=Object.assign(new Pursuer(),{active:true,kind:'redlight',x:165,y:190,hollowTime:30,phaseTime:5.2,grace:4,lastPlayer:{x:144,y:190}});
 assert.equal(e.update(hall,s,.016),null);
 assert.equal(e.signal,'turn');
 e.phaseTime=6;
 assert.equal(e.update(hall,s,.016),null);
 assert.equal(e.signal,'watch');
 assert.equal(e.punish,0);
 s.x++;
 assert.equal(e.update(hall,s,.016),'caught');
});
