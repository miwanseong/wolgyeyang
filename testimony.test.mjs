import test from 'node:test';
import assert from 'node:assert/strict';
import {CASES,confront} from './reasoning.js';
import {canChallenge,testimony,reviewState} from './testimony.js';
import {initial} from './state.js';
import {RESIDENTS} from './residents.js';

for(const [id,c] of Object.entries(CASES)){
 test(id+' has one visible focus phrase on every selectable statement',()=>{
  assert(RESIDENTS.some(n=>n.id===id));
  assert.equal(c.lines.length,testimony[id].marks.length);
  c.lines.forEach((text,i)=>assert.equal(text.split(testimony[id].marks[i]).length,2));
 });
 test(id+' requires the source, evidence and meeting, then records a single deduction',()=>{
  const s=initial();
  s.flags.chapter2=true;
  const source={mijeong:'relayDuty',haerin:'relayRegistered',dohyun:'relayPressure'}[id];
  s.flags[source]=true;
  assert(!canChallenge(s,id));
  s.flags['talked_'+id]=true;
  if(id!=='mijeong')assert(!canChallenge(s,id));
  s.bag.push('auditMemo','pumpLog');
  assert(canChallenge(s,id));
  assert(!confront(s,id,(c.target+1)%3,c.evidence).ok);
  assert(canChallenge(s,id));
  assert(confront(s,id,c.target,c.evidence).ok);
  assert(!canChallenge(s,id));
  assert.equal(s.notes.filter(n=>n.id==='deduction_'+id).length,1);
 });
}

test('replaying a completed interview requires a fresh proof and leaves the save untouched',()=>{
 const s=initial();
 Object.assign(s.flags,{talked_haerin:true,relayRegistered:true,relayErasure:true});
 assert.equal(reviewState(s,'haerin'),s);
 assert(confront(s,'haerin',1,'callback').ok);
 const before=JSON.stringify(s),replay=reviewState(s,'haerin');
 assert(canChallenge(replay,'haerin'));
 assert(!confront(replay,'haerin',0,'callback').ok);
 assert(confront(replay,'haerin',1,'callback').ok);
 assert.equal(JSON.stringify(s),before);
});

test('each speaker has a question leading into each line, a rebuttal and an answer',()=>{
 for(const [id,c] of Object.entries(CASES)){
  const {prompts,reply,rebuttal}=testimony[id];
  assert.equal(prompts.length,c.lines.length);
  assert(prompts.every(q=>q.endsWith('?')));
  assert(reply&&rebuttal);
 }
});

import {AudioDirector} from './audio.js';
test('pin silences the room, exit restores rain and preserves independent music fades',()=>{
 const a=new AudioDirector(),gain={setTargetAtTime(v){this.value=v;}};
 a.ctx={currentTime:0};a.musicBus={gain:{...gain}};a.rainGain={gain:{...gain}};
 a.rainTarget=.27;a.ducks.set('other',.4);
 a.testimonyMix('hold');
 assert.equal(a.musicBus.gain.value,0);
 assert.equal(a.rainGain.gain.value,0);
 a.testimonyMix('off');
 assert.equal(a.musicBus.gain.value,a.musicLevel*.4);
 assert.equal(a.rainGain.gain.value,.27);
 assert(!a.ducks.has('testimony'));
});
