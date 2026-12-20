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
  assert.equal(entrance.exploreGate,undefined);
  assert.equal(worldFor({...s,map:'rearCourt'}).objects.find(o=>o.id==='court-shadow-stair').exploreGate,undefined);
  assert.equal(worldFor({...s,map:caseMap}).objects.find(o=>o.id==='case-hall-return').to,'serviceHall');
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

test('physical evidence advances the story without a quiz and leads to a persisted case ending', () => {
  let s=initial();
  assert.equal(fieldCaseAction(s,'report'),null);
  s.map=caseMap;
  s.bag.push(fieldCaseAction(s,'cassette').item);
  assert.match(fieldCaseAction(s,'review').line,/확인하지 못했다/);
  assert.match(fieldCaseAction(s,'deletion').line,/봉인/);
  for(const [index,phase] of phases.entries()){
    for(const exhibit of phase.evidence){
      if(exhibit==='audio'){
        assert(!fieldCaseAction(s,'audio').replay);
        assert(fieldCaseAction(s,'switch').sound);
        assert(!fieldCaseAction(s,'audio').replay);
        fieldCaseAction(s,'chair');
        assert(fieldCaseAction(s,'audio').replay);
        assert(!s.flags.fieldCaseRead_audio);
        s.flags.fieldCasePlayed=true;
      }
      assert(fieldCaseAction(s,exhibit).note);
    }
    assert.equal(fieldCaseAction(s,'review').choices,undefined);
    assert.equal(caseStage(s.flags),index+1);
    s=restore(JSON.stringify(s));
  }
  assert.match(caseObjective(s),/집터/);
  assert(fieldCaseAction(s,'oldSite').note);
  assert.match(caseObjective(s),/당직실/);
  assert(!fieldCaseAction(s,'threshold','answer').release);
  assert(fieldCaseAction(s,'chair').note);
  assert.match(caseObjective(s),/문턱/);
  assert(!fieldCaseAction(s,'threshold','answer').release);
  s.map='subsidence';
  assert(!fieldCaseAction(s,'nameplate').item);
  assert(fieldCaseAction(s,'stone').note);
  s.bag.push(fieldCaseAction(s,'nameplate').item);
  s.map=caseMap;
  s.bag.push(fieldCaseAction(s,'whiteThread').item);
  assert(!fieldCaseAction(s,'threshold','answer').release);
  fieldCaseAction(s,'threshold','hang');
  assert(!fieldCaseAction(s,'threshold','answer').release);
  fieldCaseAction(s,'threshold','tie');
  assert(fieldCaseAction(s,'threshold','answer').enterHouse);
  s.flags.shadowHouseEscaped=true;
  assert(fieldCaseAction(s,'threshold','answer').release);
  s.flags.shadowReleased=true; // Set by the completed in-game sequence.
  assert.match(caseObjective(s),/복도/);
  assert(fieldCaseAction(s,'dispatch').note);
  assert(!worldFor(s).objects.some(o=>o.caseAction==='file'));
  assert.equal(s.ending,null);
});

test('the ghost route can close with the house record and R-24 before reading the incident dossier',()=>{
 const s=initial();
 s.map=caseMap;
 s.bag.push('caseCassette','caseNameplate','caseWhiteThread');
 assert(fieldCaseAction(s,'oldSite').note);
 assert(fieldCaseAction(s,'switch').sound);
 assert(!fieldCaseAction(s,'audio').replay);
 fieldCaseAction(s,'chair');
 assert(fieldCaseAction(s,'audio').replay);
 s.flags.fieldCasePlayed=true;
 assert(fieldCaseAction(s,'chair').note);
 fieldCaseAction(s,'threshold','hang');
 fieldCaseAction(s,'threshold','tie');
 assert(fieldCaseAction(s,'threshold','answer').enterHouse);
 s.flags.shadowHouseEscaped=true;
 assert(fieldCaseAction(s,'threshold','answer').release);
 s.flags.shadowReleased=true;
 assert.match(caseObjective(s),/복도/);
 assert.equal(caseStage(s.flags),0);
 assert.equal(s.ending,null);
});

test('a save from a removed archive room moves to the current corridor with story progress intact',()=>{
 const s=initial();
 Object.assign(s,{map:caseMap,x:7*32,y:6*32});
 s.flags.shadowSiteRead=true;
 const loaded=restore(JSON.stringify(s));
 assert(canMove(worldFor(loaded),loaded.x,loaded.y));
 assert(loaded.flags.relocated);
 assert(loaded.flags.shadowSiteRead);
});

test('survey entrances connect both ways and all fixtures respond at their working face',()=>{
 const s=initial();
 for(const origin of ['rearCourt',caseMap]){
  s.map=origin;
  const entry=worldFor(s).objects.find(o=>o.to==='subsidence');
  [s.x,s.y]=entry.spawn.map(v=>v*32);
  s.map=entry.to;
  const map=worldFor(s);
  assert(canMove(map,s.x,s.y));
  assert.deepEqual(restore(JSON.stringify(s)).map,'subsidence');
  const back=map.objects.find(o=>o.to===origin);
  assert(canMove(worldFor({...s,map:origin}),...back.spawn.map(v=>v*32)));
  for(const o of map.objects.filter(o=>o.caseAction)){
   const point={x:o.x,y:o.y+32};
   assert(findPath(map,s,point).length,o.id);
   assert.equal(nearestObject(map,{...s,...point})?.id,o.id);
   assert(fieldCaseAction(s,o.caseAction)?.line,o.id);
  }
 }
 for(const id of ['serviceHall',caseMap]){
  const map=worldFor({...s,map:id});
  for(const o of map.objects.filter(o=>o.caseAction)){
   const point=o.caseFacing==='west'?{x:o.x-32,y:o.y}:{x:o.x,y:o.y+32};
   assert(canMove(map,point.x,point.y),o.id);
   assert.equal(nearestObject(map,{...s,...point})?.id,o.id);
   const result=fieldCaseAction({...initial(),map:id},o.caseAction);
   assert(result?.line,o.id);
  }
 }
});
