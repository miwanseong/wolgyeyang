import test from 'node:test';
import assert from 'node:assert/strict';
import {chooseLockerDate,lockerDate} from './locker-date.js';
import {initial,restore,unlock} from './state.js';

test('fresh runs use a different marked date and preserve it in the save',()=>{
 const first=chooseLockerDate(undefined,()=>0);
 const next=chooseLockerDate(first,()=>0);
 assert.notEqual(first,next);
 const state=initial();
 state.lockerDate=next;
 state.flags.power=true;
 const loaded=restore(JSON.stringify(state));
 assert.equal(lockerDate(loaded).code,next);
 assert.equal(unlock(loaded,first),'wrong');
 assert.equal(unlock(loaded,next),'ok');
});

test('older notes with November 4 still match the old locker code',()=>{
 const state=initial();
 delete state.lockerDate;
 state.flags.power=true;
 const loaded=restore(JSON.stringify(state));
 assert.deepEqual(lockerDate(loaded),{code:'0411',day:4,month:11});
 assert.equal(unlock(loaded,'0411'),'ok');
});
