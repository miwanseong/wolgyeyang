import assert from 'node:assert/strict';
import test from 'node:test';
import {initial, restore} from './state.js';
import {canMove, findPath, nearestObject, worldFor} from './world.js';
import {caseEntry, caseMap, caseObjective, caseStage, fieldCaseAction, followsDoor, nearShadowDoor} from './field-case.js';
import {phases} from './sealed-case-data.js';

test('the shadow can be followed by walking toward it and walking away preserves the main route', () => {
  const s=initial();
  s.map='serviceHall';
  const door=worldFor(s).objects.find(o=>o.shadowEntry);
  Object.assign(s,{x:door.x+40,y:door.y});
  assert(nearShadowDoor(s,door,190));
  assert(!followsDoor(s,door,-1,0));
  s.flags.shadowTrailSeen=true;
  assert(!followsDoor(s,door,0,0));
  assert(!followsDoor(s,door,1,0));
  assert(followsDoor(s,door,-1,0));
  s.flags.fieldCaseDelivered=true;
  assert(!followsDoor(s,door,-1,0));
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
  const exit=map.objects.find(o=>o.to==='serviceHall');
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
  assert(fieldCaseAction(s,'file','seal').closed);
  s.map='serviceHall';
  assert(fieldCaseAction(s,'handover').completed);
  assert(restore(JSON.stringify(s)).flags.fieldCaseDelivered);
  assert(restore(JSON.stringify(s)).flags.fieldCaseClosed);
  assert.equal(s.ending,null);
});
