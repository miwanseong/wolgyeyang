import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Pursuer} from './mechanics.js';
import {MAPS,worldFor} from './world.js';

test('the rolling head catches on the first contact frame even with a previous grace value',()=>{
 const s={map:'laundry',flags:{},x:9*32,y:20*32};
 const map=worldFor(s),enemy=new Pursuer();
 Object.assign(enemy,{x:s.x+25,y:s.y,active:true,kind:'washer',grace:1.6});
 assert.equal(enemy.update(map,s,.016),'caught');
});

test('a closed door prevents contact across it',()=>{
 const grid=Array.from({length:8},()=>Array(8).fill(1));
 const s={flags:{},x:96,y:96};
 const door={id:'gate',x:108,y:96,internalDoor:true,solid:true,w:4,h:26,kind:'door'};
 const map={id:MAPS.laundry.id,grid,objects:[door],openDoors:new Set()};
 const enemy=new Pursuer();
 Object.assign(enemy,{x:120,y:96,active:true,kind:'washer'});
 assert.notEqual(enemy.update(map,s,.016),'caught');
});

const floor={id:'hall',w:12,h:12,grid:Array.from({length:12},()=>Array(12).fill(1)),objects:[]};
for(const kind of ['jeongwoo','hollow','listener','usher','threshold','washer']){
 test(kind+' catches before or immediately after movement despite spawn grace',()=>{
  const s={x:144,y:144,flags:{},map:'hall'};
  const e=Object.assign(new Pursuer(),{active:true,kind,x:169,y:144,grace:4,hollowTime:20});
  assert.equal(e.update(floor,s,.016),'caught');
  e.x=190;e.mode='chase';e.target=s;e.navigate=()=>{e.x=169;};
  assert.equal(e.update(floor,s,.016),'caught');
  e.stunned=1;
  assert.equal(e.update(floor,s,.016),null);
  e.stunned=0;s.hidden=true;
  assert.notEqual(e.update(floor,s,.016),'caught');
  s.hidden=false;
  const gate={id:'gate',x:156,y:144,internalDoor:true,solid:true,w:3,h:26,kind:'door'};
  assert.notEqual(e.update({...floor,objects:[gate],openDoors:new Set()},s,.016),'caught');
 });
}
