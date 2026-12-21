import test from 'node:test';import assert from 'node:assert/strict';
import{initial,restore,finish}from'./state.js';import{MAPS,worldFor,canMove,nearestObject,findPath}from'./world.js';
import{fullExportReady,completeRelayClosure,relayEndingId}from'./shadow-route.js';
import{enterChapterTwo,relayAction,relayObjective}from'./chapter.js';import{nextStoryBeat}from'./story-flow.js';import{chooseRecordRoute,routeFilm}from'./route-events.js';import{CINEMATICS}from'./story.js';
import{contactRequirements,verifyContacts}from'./contact-test.js';import{conversationBeat}from'./conversation-flow.js';import{dialogueMode,dialoguePages}from'./dialogue.js';
function visit(s,map,id){s.map=map;const m=MAPS[map];for(const o of m.objects.filter(o=>o.internalDoor))s.flags['open_'+o.id]=true;const w=worldFor(s),o=m.objects.find(o=>o.id===id);assert(o,id);for(let y=o.y-60;y<=o.y+60;y+=8)for(let x=o.x-60;x<=o.x+60;x+=8){const q={...s,x,y};if(canMove(w,x,y)&&nearestObject(w,q)?.id===id){s.x=x;s.y=y;return o;}}throw Error('No physical approach '+id);}
function action(s,map,id,choice){return relayAction(s,visit(s,map,id),choice);}
function fullState(){const s=initial();s.flags={...s.flags,chapter2:true,relayIncoming:true,relayCancel:true,relayOverride:true,relayErasure:true,relayLastVoice:true,relayPower:true,storyVoiceReaction:true,storyAcceptedCall:true};s.bag=['flashlight','relayBadge','relayCopy','receipt','evidence','tape','inspectionPhotos'];return s;}
test('the wall stays solid and the courtyard staircase has a traversable return route',()=>{const s=initial();s.map='oldBoiler';const m=MAPS.oldBoiler;for(const o of m.objects.filter(o=>o.internalDoor))s.flags['open_'+o.id]=true;let p={x:27*32,y:23*32};for(const id of ['shadow-circuit','shadow-latch','shadow-carbon-cabinet','shadow-court-back']){const o=visit(s,'oldBoiler',id);assert(findPath(worldFor(s),p,s).length,id);p={x:s.x,y:s.y};}const wall=MAPS.serviceHall.objects.find(o=>o.shadowEntry);assert(!wall.to);assert.equal(MAPS.rearCourt.objects.find(o=>o.to==='oldBoiler').exploreGate,undefined);});
test('physical chapter-two quests export the whole case and reach the resolved shadow ending',()=>{const s=initial();s.bag=['flashlight','tape','evidence','receipt','inspectionPhotos'];Object.assign(s.flags,{listened:true,shutterOpen:true});assert(finish(s,'return'));assert(enterChapterTwo(s));action(s,'relayEntry','relay-register');action(s,'relayEntry','relay-duty-note');assert(s.bag.includes('serviceCarbon'));assert(!s.flags.shadowCaseClosed);for(const id of ['relay-incoming','relay-cancel','relay-override'])action(s,'relayArchive',id);assert.equal(action(s,'relayArchive','relay-compare').puzzle,'slide');s.flags.relaySlide=true;
 assert(action(s,'relayArchive','relay-compare').choices);
 action(s,'relayArchive','relay-compare','listed');assert(!s.bag.includes('relayCopy'));
 action(s,'relayArchive','relay-compare','gap');
 assert.notEqual(nextStoryBeat(s),'archiveAlarm');
 assert(s.bag.includes('relayCopy'));action(s,'relayArchive','relay-erasure');assert(s.flags.shadowRecordMatched);s.flags.relayLogic=true;action(s,'relayPlant','relay-handwheel');s.flags.relayPipes=true;action(s,'relayPlant','relay-cooling');action(s,'relayPlant','relay-isolator');action(s,'relayPlant','relay-transfer');assert(s.flags.relayPower);assert.equal(action(s,'relaySignal','relay-last-voice').puzzle,'sync');s.flags.relaySync=true;action(s,'relaySignal','relay-last-voice');assert(!s.bag.includes('relayExport'));assert(!fullExportReady(s));Object.assign(s.flags,{storyVoiceReaction:true,storyVoiceReviewed:true});assert(fullExportReady(s));assert(chooseRecordRoute(s,'A'));
 const submit=key=>action(s,'relaySignal','relay-transmitter',key);
 assert(submit('send').choices);assert(!s.bag.includes('relayExport'));
 assert(submit('wrong-door').choices);assert(!s.flags.relayProofTimeline);
 assert(submit('proof-time').choices);assert(s.flags.relayProofTimeline);
 assert(submit('wrong-call').choices);assert(!s.flags.relayProofAccount);
 assert(submit('proof-account').choices);assert(s.flags.relayProofAccount);
 action(s,'relaySignal','relay-transmitter','send');assert(s.bag.includes('relayExport'));assert.equal(nextStoryBeat({...s,map:'relaySignal'}),'finalCall');assert(!action(s,'relayYard','relay-yard-bus').cinematic);assert(completeRelayClosure(s,'accept'));const r=action(s,'relayYard','relay-yard-bus');assert.equal(r.cinematic,'answered');assert(s.flags.relayComplete);assert.equal(restore(JSON.stringify(s)).ending,'answered');assert(CINEMATICS.answered.beats.length>=6);});
test('voice collection cannot bypass erasure, response, export and the final phone answer',()=>{const s=fullState();s.flags.relayErasure=false;const r=action(s,'relaySignal','relay-last-voice','collectOriginal');assert(!s.bag.includes('relayExport'));assert.match(r.text,/콘솔/);assert.match(relayObjective(s),/수정 이력/);assert(!completeRelayClosure(s,'accept'));action(s,'relaySignal','relay-transmitter','send');assert(!s.bag.includes('relayExport'));s.flags.relayErasure=true;s.flags.storyAcceptedCall=false;action(s,'relaySignal','relay-transmitter','send');assert(!s.bag.includes('relayExport'));});
test('partial export, full testimony and accepted shadow route produce different endings',()=>{const s=fullState();s.bag.push('relayExport');assert(completeRelayClosure(s,'refuse'));assert.equal(relayEndingId(s,true),'unanswered');const refusal=routeFilm(s,'unanswered',CINEMATICS.unanswered);assert(refusal.beats.some(b=>b[0]==='남아 있는 수신음'));assert(!refusal.beats.some(b=>b[0]==='처음 끝난 통화'));s.flags.relayRedacted=true;assert.equal(relayEndingId(s,true),'silence');assert(!completeRelayClosure(s,'accept'));});
test('blind ABC entry cannot unlock the tester; facts and briefing are required and failure changes the inspection task',()=>{const s=initial();s.flags.chapter2=true;Object.assign(s.flags,{contactA:true,contactB:false,contactC:true});assert(verifyContacts(s).blocked);s.bag.push('relayCopy');assert.match(contactRequirements(s),/도현/);s.flags.contactBriefed=true;s.flags.contactDiagramSeen=true;assert(verifyContacts(s).blocked);s.flags.contactFaultSeen=true;s.flags.contactB=true;assert.equal(verifyContacts(s).success,false);assert(!s.flags.contactFaultSeen);assert(!s.flags.relayTesterUnlocked);s.flags.contactFaultSeen=true;s.flags.contactB=false;assert(verifyContacts(s).success);assert(s.flags.relayTesterUnlocked);});
test('a real valve and its specification are needed before the handle puzzle is available',()=>{const s=fullState();s.flags.relayCooling=false;s.flags.relayLogic=false;assert(!action(s,'relayPlant','relay-handwheel').puzzle);action(s,'relayPlant','relay-cooling');assert(s.flags.handleSocketSeen);assert(!action(s,'relayPlant','relay-handwheel').puzzle);s.flags.handleSpecSeen=true;assert.equal(action(s,'relayPlant','relay-handwheel').puzzle,'logic');});
test('NPC handoffs follow the evidence actually found and retain their context after saving',()=>{const s=initial();s.flags.chapter2=true;let beat=conversationBeat(s,'haerin');assert.equal(beat.flag,'conversation_haerin_arrival');s.flags[beat.flag]=true;assert.equal(conversationBeat(s,'haerin'),null);s.bag.push('relayCopy');beat=conversationBeat(s,'haerin');assert.equal(beat.flag,'conversation_haerin_missing');s.flags[beat.flag]=true;s.flags.relayErasure=true;assert.equal(conversationBeat(s,'haerin').flag,'conversation_haerin_erasure');s.bag.push('serviceCarbon');s.flags.conversation_mijeong_arrival=true;assert.equal(conversationBeat(s,'mijeong').flag,'conversation_mijeong_carbon');s.flags.relayErasure=true;delete s.flags.conversation_haerin_arrival;assert.equal(conversationBeat(s,'haerin').flag,'conversation_haerin_erasure');});
test('ordinary single continuations page by click, real choices and locked cinematic dialogue stay distinct',()=>{assert.equal(dialogueMode([['답변을 듣는다',()=>{}]]),'advance');assert.equal(dialogueMode([['그래',()=>{}],['아니',()=>{}]]),'choice');assert.equal(dialogueMode([]),'locked');const text=['가'.repeat(120),'나'.repeat(120),'마지막 말'].join('\n');const pages=dialoguePages(text);assert.equal(pages.length,2);assert.equal(pages.join('\n'),text);});

import{MEMENTOS,claimMementoRewards}from'./mementos.js';import{secretDiscovery,checkGoals,discoveryEnding}from'./discoveries.js';import{itemGroup}from'./play-tools.js';
test('optional memories occupy their own fixtures, never tool/equipment/key pickup containers',()=>{for(const [id,m]of Object.entries(MEMENTOS)){const o=MAPS[m.map].objects.find(o=>o.id===m.object);assert(o,id);for(const key of['equipment','exploreAction','recoveryItem','collectible','storySupply','chapterAction','hiddenClue','lostbox'])assert(!o[key],id+' shares '+key);assert.equal(itemGroup(id),'collectible');}assert.equal(itemGroup('knotThreadMemoryFirst'),'usable');assert.equal(itemGroup('serviceCarbon'),'quest');});
test('optional discoveries persist once, reveal no mandatory path, and reward memories without duplicating stock',()=>{const s=initial();s.bag=['memoryMeal','memoryOrange','memoryStitch'];assert.equal(checkGoals(s).length,1);assert.equal(checkGoals(s).length,0);assert.equal(claimMementoRewards(s).length,1);assert.equal(claimMementoRewards(s).length,0);const frame=MAPS.apartment.objects.find(o=>o.id==='bedroom-frame');s.flashlight=true;assert.equal(secretDiscovery(s,frame),null);s.flashlight=false;assert(secretDiscovery(s,frame));assert(!s.bag.includes('memoryLetter'));assert(secretDiscovery(s,frame));assert(s.bag.includes('memoryLetter'));assert.equal(discoveryEnding(s),null);s.bag.push('memoryRoomTone');assert(discoveryEnding(s));assert.equal(s.ending,null);assert(!s.flags.relayLastVoice);assert.equal(itemGroup('memoryLetter'),'collectible');});

import{chooseStormResponse,storyAction,storyExitBlocked}from'./story-flow.js';
test('both archive emergency choices have an actual basement route and require pressure relief before the gate',()=>{for(const choice of['witness','record']){const s=fullState();s.flags.storyArchiveAlarm=true;s.flags.storyDrainEscaped=false;assert(chooseStormResponse(s,choice));assert(!chooseStormResponse(s,choice==='witness'?'record':'witness'));assert(storyExitBlocked(s,{id:'relay-archive-back'}));const route=choice==='witness'?MAPS.relayArchive.objects.find(o=>o.storyDescent):MAPS.relayArchive.objects.find(o=>o.storyFloorHatch);assert(route);s.map='relayDrain';s.x=9*32;s.y=8*32;const w=worldFor(s),exit=visit(s,'relayDrain','story-drain-exit'),destination={x:s.x,y:s.y};s.flags['open_story-drain-gate']=false;s.x=9*32;s.y=8*32;assert.equal(findPath(worldFor(s),s,destination).length,0);assert(!storyAction(s,'gate').pursuit);assert(!s.flags.storyDrainReleased);storyAction(s,'bypass');assert(storyAction(s,'gate').pursuit);assert(findPath(worldFor(s),s,destination).length>0);assert.equal(exit.storyEscape,true);}});

import{AchievementLedger}from'./achievements.js';
test('achievement unlocks persist independently from saves and old saves do not repeat notifications',()=>{const data=new Map(),storage={getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v)},a=new AchievementLedger(storage);assert(a.record('homeMemory',12345));assert(!a.record('homeMemory',99999));const b=new AchievementLedger(storage);assert(b.has('homeMemory'));assert.equal(b.unlocked.homeMemory,12345);assert(!b.record('homeMemory'));b.importState({flags:{goal_quietRoom:true}},[{id:'quietRoom'}]);assert(b.has('quietRoom'));assert(!b.record('quietRoom'));const c=new AchievementLedger({getItem(){throw Error('disabled');},setItem(){throw Error('quota');}});assert(c.record('measured'));assert(!c.record('measured'));});

import {casebook,confront,CASES} from './reasoning.js';
import {resolveCheck} from './investigation.js';
test('the missing file never reveals its speakers before playback, even with the repair slip',()=>{
 const s=initial();s.flags.chapter2=true;s.bag=['tape','evidence'];
 const row=()=>casebook(s).rows.find(r=>r.source.startsWith('318'));
 assert(!row());
 s.bag.push('relayCopy');assert.equal(row().time,'—');
 s.flags.relayErasure=true;assert.equal(row().time,'23:44');assert(!row().fact.includes('서윤'));
 s.flags.relayLastVoice=true;assert(row().fact.includes('서윤'));
 assert.equal(casebook(s).rows.at(-1).time,'00:03');
});
test('storm waits for the drawer or a deliberate shortcut and does not force a second answer',()=>{
 const s=fullState(),f=s.flags;
 s.map='relayArchive';Object.assign(f,{storyFlowV1:true,storyIntakeSeen:true,storyVerifierSeen:true,relayErasure:false});
 assert.equal(nextStoryBeat(s),null);
 f.routeB=true;assert.equal(nextStoryBeat(s),'archiveAlarm');
 f.routeB=false;f.relayErasure=true;assert.equal(nextStoryBeat(s),'archiveAlarm');
 s.map='relaySignal';f.storyAcceptedCall=false;
 assert.equal(nextStoryBeat(s),'voiceReaction');
 f.storyVoiceReviewed=true;assert.equal(nextStoryBeat(s),null);
 s.bag.push('relayExport');assert.equal(nextStoryBeat(s),'finalCall');
 assert(completeRelayClosure(s,'accept'));assert(!completeRelayClosure(s,'refuse'));
});
test('a successful persuasion roll backs a contradiction without revealing the missing conversation',()=>{
 const s=initial();Object.assign(s.flags,{chapter2:true,relayRegistered:true,talked_haerin:true});
 assert(!confront(s,'haerin',1,'callback').ok);
 assert(resolveCheck(s,'request',false,()=>.99).success);
 assert(s.bag.includes('auditMemo'));assert(!s.flags.relayLastVoice);
 assert(!confront(s,'haerin',0,'callback').ok);
 assert(confront(s,'haerin',1,'callback').ok);
 assert(confront(s,'haerin',1,'callback').already);
 assert.equal(s.notes.filter(n=>n.id==='deduction_haerin').length,1);
});
test('each witness requires a distinct source and contributes to the submitted file only when solved',()=>{
 const s=fullState();
 Object.assign(s.flags,{talked_mijeong:true,talked_dohyun:true,relayDuty:true,relayPressure:true});
 assert(!confront(s,'dohyun',2,'pump').ok);
 s.bag.push('pumpLog');
 for(const id of ['mijeong','dohyun']){
  assert(!confront(s,id,CASES[id].target,'ack').ok);
  assert(confront(s,id,CASES[id].target,CASES[id].evidence).ok);
 }
 for(const id of ['answered','fragment','signal','unanswered','silence']){
  const beats=routeFilm(s,id,CINEMATICS[id]).beats;
  assert.equal(beats.some(b=>b[0]==='수첩에서 찾아낸 모순'),id!=='silence');
  assert.equal(beats.at(-1)[0],CINEMATICS[id].beats.at(-1)[0]);
 }
});
