import test from 'node:test';
import assert from 'node:assert/strict';
import {chooseLockerDate,lockerDate,seoyunLockerNote,seoyunBedNote,seoyunBedsideNote,seoyunLetterNote} from './locker-date.js';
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

test('older copies of the bedroom notes get the same swap instruction as the current run',()=>{
 const s=initial();
 s.lockerDate='1708';
 s.bag.push('notice');
 s.notes=['home-desk','bed','bedside','notice','calendar'].map(id=>({id,text:'이전 기록'}));
 const loaded=restore(JSON.stringify(s));
 assert.deepEqual(loaded.notes.slice(0,4).map(n=>n.text),[seoyunLockerNote,seoyunBedNote,seoyunBedsideNote,seoyunLetterNote]);
 for(const n of loaded.notes.slice(0,4))assert.match(n.text,/월이랑 일의 자리를 바꿔/);
 assert.match(loaded.notes[4].text,/8월 달력.*17일/);
 assert.match(loaded.notes[4].text,/달력 모서리에 붙은 서윤의 메모/);
});
