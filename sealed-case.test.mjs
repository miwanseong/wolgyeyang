import assert from 'node:assert/strict';
import test from 'node:test';
import {initial, restore} from './state.js';
import {canMove, findPath, nearestObject, worldFor} from './world.js';
import {caseEntry, caseMap, caseObjective, caseStage, fieldCaseAction, canFollowShadow, nearShadowDoor} from './field-case.js';
import {phases} from './sealed-case-data.js';

test('the shadow points to the laundry and the stairs lead to the archive through the boiler room', () => {
  const s=initial();
  s.map='serviceHall';
  const blocked=worldFor(s).objects.find(o=>o.shadowEntry);
  Object.assign(s,{x:blocked.x+40,y:blocked.y});
  assert(nearShadowDoor(s,blocked,190));
  assert(!blocked.to);
  assert(!canFollowShadow(s,blocked));
  s.flags.shadowTrailSeen=true;
  assert(canFollowShadow(s,blocked));
  assert.equal(worldFor({...s,map:'rearCourt'}).objects.find(o=>o.id==='court-shadow-stair').to,'oldBoiler');
  const entrance=worldFor({...s,map:'oldBoiler'}).objects.find(o=>o.id==='shadow-archive-access');
  assert.equal(entrance.to,caseMap);
  assert.equal(entrance.exploreGate,'caseArchiveKey');
});

test('all archive exhibits and the return passage are reachable from the route entrance', () => {
  const s=initial();
  s.map=caseMap;
  [s.x,s.y]=caseEntry.map(v=>v*32);
  const map=worldFor(s);
  assert(canMove(map,s.x,s.y));
  for(const o of map.objects.filter(o=>!o.decorativeOnly)){
    let reachable=false;
    for(let y=o.y-60;y<=o.y+60&&!reachable;y+=6){
      for(let x=o.x-60;x<=o.x+60&&!reachable;x+=6){
        if(canMove(map,x,y)&&nearestObject(map,{...s,x,y})?.id===o.id&&findPath(map,s,{x,y}).length)reachable=true;
      }
    }
    assert(reachable,o.id);
  }
  const exit=map.objects.find(o=>o.to==='oldBoiler');
  const main=worldFor({...s,map:exit.to});
  assert(canMove(main,...exit.spawn.map(v=>v*32)));
});

test('archive controls can be used from their working side and legacy coordinates recover', () => {
  const s=initial();
  s.map=caseMap;
  const map=worldFor(s);
  const review=map.objects.find(o=>o.id==='case-review');
  const control=map.objects.find(o=>o.id==='case-switch');
  assert.equal(nearestObject(map,{...s,x:review.x,y:review.y+26})?.id,review.id);
  assert.notEqual(nearestObject(map,{...s,x:review.x,y:review.y-25})?.id,review.id);
  assert.equal(nearestObject(map,{...s,x:control.x-27,y:control.y})?.id,control.id);
  assert.notEqual(nearestObject(map,{...s,x:control.x+10,y:control.y})?.id,control.id);
  const restored=restore(JSON.stringify({...s,x:11.5*32,y:11.5*32,flags:{fieldCaseSolved0:true}}));
  assert(canMove(worldFor(restored),restored.x,restored.y));
  assert(restored.flags.fieldCaseSolved0);
});

test('the three deductions require their exhibits and advance to a persisted case ending', () => {
  let s=initial();
  assert.equal(fieldCaseAction(s,'report'),null);
  s.map='oldBoiler';
  assert(!fieldCaseAction(s,'cassette').item);
  s.bag.push(fieldCaseAction(s,'archiveKey').item);
  s.bag.push(fieldCaseAction(s,'cassette').item);
  s.map=caseMap;
  assert.match(fieldCaseAction(s,'review').line,/아직 읽지/);
  assert.match(fieldCaseAction(s,'deletion').line,/봉인/);
  for(const [index,phase] of phases.entries()){
    for(const exhibit of phase.evidence){
      if(exhibit==='audio'){
        assert(!fieldCaseAction(s,'audio').replay);
        assert(fieldCaseAction(s,'switch').choices);
        assert(!fieldCaseAction(s,'switch','public').sound);
        assert(fieldCaseAction(s,'switch','archive').sound);
        assert(fieldCaseAction(s,'audio').replay);
        assert(!s.flags.fieldCaseRead_audio);
        s.flags.fieldCasePlayed=true;
      }
      assert(fieldCaseAction(s,exhibit).note);
    }
    assert.equal(fieldCaseAction(s,'review').choices.length,3);
    const [claim,proof]=phase.answer;
    assert(fieldCaseAction(s,'review',{claim}).choices.some(([,choice])=>choice.proof===proof));
    assert(fieldCaseAction(s,'review',{claim,proof:'report'}).choices);
    assert.equal(caseStage(s.flags),index);
    assert(fieldCaseAction(s,'review',{claim,proof}).note);
    s=restore(JSON.stringify(s));
  }
  assert.match(caseObjective(s),/인수표/);
  assert(!fieldCaseAction(s,'file').closed);
  assert(!fieldCaseAction(s,'file','seal').closed);
  assert(fieldCaseAction(s,'dispatch').note);
  const sealed=fieldCaseAction(s,'file','seal');
  assert(sealed.closed);
  assert.equal(sealed.item,'casePacket');
  s.bag=s.bag.filter(id=>id!==sealed.remove);
  s.bag.push(sealed.item);
  s.map='serviceHall';
  const handover=fieldCaseAction(s,'handover');
  assert(handover.completed);
  assert.equal(handover.item,'caseReceipt');
  assert.equal(handover.remove,'casePacket');
  assert(restore(JSON.stringify(s)).flags.fieldCaseDelivered);
  assert(restore(JSON.stringify(s)).flags.fieldCaseClosed);
  assert.equal(s.ending,null);
});
