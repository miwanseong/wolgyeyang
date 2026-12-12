import test from 'node:test';
import assert from 'node:assert/strict';
import {watcherFrame} from './watcher-art.js';

test('the watcher progresses from its back through four turn poses and holds eye contact',()=>{
 const ghost={x:200};
 const player={x:100,y:220};
 assert.equal(watcherFrame({...ghost,signal:'away',phaseTime:4},player).index,0);
 assert.deepEqual([5,5.25,5.5,5.75].map(phaseTime=>watcherFrame({...ghost,signal:'turn',phaseTime},player).index),[0,1,2,3]);
 assert.equal(watcherFrame({...ghost,signal:'turn',phaseTime:5.5},player).flip,true);
 assert.equal(watcherFrame({...ghost,signal:'watch',phaseTime:8},player).index,12);
});

test('the chase animates from actual travel, selects front or side and mirrors to face left',()=>{
 const ghost={x:200,y:200,punish:3,walking:true,facing:Math.PI};
 assert.deepEqual([0,11,22,33,44].map(walkDistance=>watcherFrame({...ghost,walkDistance}).index),[8,9,10,11,8]);
 assert.equal(watcherFrame({...ghost,walkDistance:12}).flip,true);
 assert.equal(watcherFrame({...ghost,facing:Math.PI/2,walkDistance:12}).index,5);
 assert.equal(watcherFrame({...ghost,facing:-Math.PI/2,walkDistance:12}).index,14);
 assert.equal(watcherFrame({...ghost,walkDistance:12},null,true).index,8);
 assert.equal(watcherFrame({...ghost,walking:false,walkDistance:99},{x:100,y:220}).index,8);
});
