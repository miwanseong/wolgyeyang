import test from 'node:test';
import assert from 'node:assert/strict';
import {CASES,confront} from './reasoning.js';
import {canChallenge,testimony} from './testimony.js';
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
