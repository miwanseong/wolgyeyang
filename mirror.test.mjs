import test from 'node:test';
import assert from 'node:assert/strict';
import {mirrorBeat} from './mirror.js';
import {mirrorVisit} from './encounters.js';

test('the first two visits stay ordinary and the third triggers the scare once',()=>{
 const save={flags:{}};
 assert.deepEqual([1,2,3,4].map(()=>mirrorVisit(save)),[false,false,true,false]);
 assert(mirrorBeat(.5,false).closable);
});
test('the ghost stays long enough to register before the aftermath dialogue',()=>{
 assert(!mirrorBeat(.8,true).visible);
 assert(mirrorBeat(1,true).visible);
 assert(mirrorBeat(3.4,true).visible);
 assert.equal(mirrorBeat(2,true).frame,2);
 assert(mirrorBeat(2,true).recoil);
 assert(!mirrorBeat(3.6,true).visible);
 assert(mirrorBeat(3.8,true).finished);
 assert(!mirrorBeat(2,true).closable);
});
