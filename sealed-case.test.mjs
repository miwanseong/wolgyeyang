import {surveyPattern,submitSurvey,surveyLocked} from './survey.js';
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
  assert.equal(nearestObject(map,{...s,x:review.x,y:review.y-25})?.id,review.id);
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
  assert(!fieldCaseAction(s,'stone').note);
  s.flags.surveyViewed=true;
  assert(submitSurvey(s,worldFor(s).objects.find(o=>o.caseAction==='stone'),surveyPattern(s).stone));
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

test('survey puzzles vary with the saved night, never accept the lens image verbatim and preserve progress',()=>{
 const s=initial(),layouts=new Set(),patterns=new Set();
 for(let day=1;day<=28;day++)for(let month=1;month<=12;month++){
  s.lockerDate=String(day).padStart(2,'0')+String(month).padStart(2,'0');
  const {bolts,reflection,stone}=surveyPattern(s);
  layouts.add(bolts.join(''));patterns.add(stone.join(''));
  assert.equal(new Set(bolts).size,4);
  assert.equal(bolts[0]+bolts[1],3);
  assert.equal(bolts[2]+bolts[3],3);
  assert.deepEqual(stone,reflection.map(i=>2-i));
  assert.equal(new Set(stone).size,3);
 }
 assert.equal(layouts.size,8);
 assert(patterns.size>=6);
 for(const map of ['rearCourt',caseMap]){
  const night=initial();night.map=map;
  const door=worldFor(night).objects.find(o=>o.to==='subsidence');
  [night.x,night.y]=(map==='rearCourt'?[26,12]:[13.5,14.6]).map(n=>n*32);
  const clues=surveyPattern(night);
  assert(surveyLocked(night,door));
  assert(!submitSurvey(night,door,clues.bolts));
  assert(!night.flags.surveyDisturbed);
  assert(surveyLocked(night,door));
  const workshop={...night,map:'oldBoiler',x:26*32,y:9*32};
  const desk=nearestObject(worldFor(workshop),workshop);
  assert.equal(desk.id,'shadow-workbench');
  const drawer=fieldCaseAction(workshop,desk.caseAction);
  assert(!drawer.item);
  night.bag.push(fieldCaseAction(workshop,desk.caseAction,drawer.choices[0][1]).item);
  assert(!fieldCaseAction(workshop,desk.caseAction,'take').item);
  assert(!submitSurvey(night,door,[...clues.bolts].reverse()));
  assert(surveyLocked(night,door));
  assert(submitSurvey(night,door,clues.bolts));
  const saved=restore(JSON.stringify(night));
  assert(saved.bag.includes('adjustableWrench'));
  assert(!surveyLocked(saved,door));
  assert(!surveyLocked({...saved,bag:[]},door));
  assert.deepEqual(surveyPattern(saved),clues);
  saved.map='subsidence';[saved.x,saved.y]=door.spawn.map(n=>n*32);
  const rock=worldFor(saved).objects.find(o=>o.caseAction==='stone');
  assert(!submitSurvey(saved,rock,clues.stone));
  saved.flags.surveyViewed=true;
  assert(!submitSurvey(saved,rock,clues.reflection));
  assert(!fieldCaseAction(saved,'nameplate').item);
  assert(submitSurvey(saved,rock,clues.stone));
  assert.equal(fieldCaseAction(restore(JSON.stringify(saved)),'nameplate').item,'caseNameplate');
 }
});

test('the false survey door only appears after looking through the lens and always permits retreat',()=>{
 const s=initial();
 Object.assign(s,{map:'subsidence',x:17.75*32,y:8.3*32});
 const entrance=worldFor(s);
 assert.notEqual(nearestObject(entrance,s)?.id,'reflection-in');
 s.flags.surveyViewed=true;
 const door=nearestObject(entrance,s);
 assert.equal(door.id,'reflection-in');
 s.map=door.to;
 [s.x,s.y]=door.spawn.map(n=>n*32);
 const room=worldFor(s);
 assert(canMove(room,s.x,s.y));
 const exit=nearestObject(room,restore(JSON.stringify(s)));
 assert.equal(exit.id,'reflection-out');
 assert(canMove(entrance,...exit.spawn.map(n=>n*32)));
 for(const o of room.objects.filter(o=>o.surveyCopy)){
   const target={x:o.x,y:o.y+32};
   assert(canMove(room,target.x,target.y),o.id);
   assert(findPath(room,s,target).length,o.id);
   assert.equal(nearestObject(room,{...s,...target})?.id,o.id);
 }
});

test('the handover door blocks both approaches while closed and remains solid after reloading',()=>{
 const s=initial();s.map='oldBoiler';
 const door=worldFor(s).objects.find(o=>o.id==='shadow-inner-door');
 for(const side of [-1,1]){
  s.x=door.x+side*40;s.y=door.y;
  const target={x:door.x-side*40,y:door.y};
  for(const open of [false,true,false]){
   s.flags['open_'+door.id]=open;
   const map=worldFor(restore(JSON.stringify(s)));
   assert.equal(canMove(map,door.x,door.y),open);
   assert.equal(findPath(map,s,target).length>0,open);
   assert.equal(nearestObject(map,s)?.id,door.id);
  }
 }
 s.x=door.x;
 const recovered=restore(JSON.stringify(s));
 assert(canMove(worldFor(recovered),recovered.x,recovered.y));
});
test('return charm requires the notebook, isolation switch, latch and the right key tag',()=>{
 const s=initial();s.map='oldBoiler';
 assert(!worldFor(s).objects.some(o=>o.id==='stair-charm'));
 const take=(action,choice)=>fieldCaseAction(s,action,choice);
 take('keyLatch');assert(!s.flags.keyBoxOpen);
 assert(!take('returnCharm','third').item);
 take('keyPower');take('keyLatch');assert(s.flags.keyBoxOpen);
 assert(!take('returnCharm','third').item);
 s.bag.push(take('stairBook').item);
 assert(!take('returnCharm','second').item);
 assert.equal(take('returnCharm','third').item,'returnCharm');
 s.bag.push('returnCharm');assert(!take('returnCharm','third').item);
 s.bag.pop();s.flags.charmPlaced=true;assert(!take('returnCharm','third').item);
});
