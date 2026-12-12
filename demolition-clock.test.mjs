import test from 'node:test';
import assert from 'node:assert/strict';
import {NIGHT_SECONDS,nightDisplay} from './demolition-clock.js';
import {initial,restore} from './state.js';

test('the demolition clock crosses midnight and reaches 06:00 at expiry',()=>{
 assert.deepEqual(nightDisplay(NIGHT_SECONDS),{clock:'23:41',remaining:'35:00'});
 assert.equal(nightDisplay(1800).clock,'00:35');
 assert.deepEqual(nightDisplay(0),{clock:'06:00',remaining:'00:00'});
});

test('old checkpoints receive the full timer and new saves preserve it',()=>{
 const s=initial();
 delete s.demolitionSeconds;
 assert.equal(restore(JSON.stringify(s)).demolitionSeconds,NIGHT_SECONDS);
 s.demolitionSeconds=76.25;
 assert.equal(restore(JSON.stringify(s)).demolitionSeconds,76.25);
 s.demolitionSeconds=0;
 assert.equal(restore(JSON.stringify(s)).demolitionSeconds,0);
});
