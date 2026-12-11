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
