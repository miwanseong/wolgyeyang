import {lastRoomFrame,floodLine,floodCues} from './last-room.js?v=ebbcdc20dfbf';
import {demolition} from './demolition.js?v=ebbcdc20dfbf';
import {inspectSurvey,surveyLocked} from './survey.js?v=ebbcdc20dfbf';
import {nightDisplay,nightSeconds} from './demolition-clock.js?v=ebbcdc20dfbf';
import {lockerDate,lockerMemo,calendarClue} from './locker-date.js?v=ebbcdc20dfbf';
import {spokenVoice} from './spoken-dialogue.js?v=ebbcdc20dfbf';
import {crowdLine} from './crowd.js?v=ebbcdc20dfbf';
import {caseMap,caseHallEntry,caseHallReturn,houseMap,houseEntry,nearShadowDoor,canFollowShadow,boilerObjective,caseObjective,shadowJournal,fieldCaseAction} from './field-case.js?v=ebbcdc20dfbf';
import {rememberTitle,mountTitle} from './title-memory.js?v=ebbcdc20dfbf';
import {shadowEntryPose,shadowReleasePose,shadowDoorAnchor,SHADOW_ENTRY_DURATION} from './shadow-entry.js?v=ebbcdc20dfbf';
import {clearGhostOverlays} from './ghost-visual.js?v=ebbcdc20dfbf';
import {AchievementNotifications} from './achievements.js?v=ebbcdc20dfbf';
import {checkGoals,secretDiscovery,renderDiscoveries,GOALS} from './discoveries.js?v=ebbcdc20dfbf';
import {conversationBeat} from './conversation-flow.js?v=ebbcdc20dfbf';
import {dialoguePages,dialogueMode} from './dialogue.js?v=ebbcdc20dfbf';
import {ContactPanel,contactRequirements} from './contact-test.js?v=ebbcdc20dfbf';
import {verifyShadowRecord,completeRelayClosure,relayClosureReady} from './shadow-route.js?v=ebbcdc20dfbf';
import {planWasherRecoil,recoilPoint,washerLanding} from './washer-reaction.js?v=ebbcdc20dfbf';
import {ThreadWrap,threadCount,dialogGlyphs} from './play-tools.js?v=ebbcdc20dfbf';
import {callFor} from './phone-calls.js?v=ebbcdc20dfbf';
import {assistResident} from './npc-threat.js?v=ebbcdc20dfbf';
import {prepareExploration,explorationGate,explorationAction,explorationBeat,explorationObjective,tickWasher,canReleaseWasher} from './exploration.js?v=ebbcdc20dfbf';
import {learnFamilyBinding,noteManifestation} from './haunt-causality.js?v=ebbcdc20dfbf';
import {prepareStoryFlow,nextStoryBeat,chooseStormResponse,storyExitBlocked,storyAction,replaceWetLight,useEmergencyLight} from './story-flow.js?v=ebbcdc20dfbf';
import {ensureRun,recordDeathReturn} from './return-memory.js?v=ebbcdc20dfbf';
import {ThresholdHorror} from './threshold-horror.js?v=ebbcdc20dfbf';
import {MEMENTOS,MEMENTO_MONOLOGUES,collectMemento,collectedMementos,claimMementoRewards} from './mementos.js?v=ebbcdc20dfbf';
import {chooseRecordRoute,beginLockEvent,tickLockEvent,releaseLock,TRAP_DOORS,routeFilm} from './route-events.js?v=ebbcdc20dfbf';
import {acquireRelayMap} from './chapter.js?v=ebbcdc20dfbf';
import {npcCorruption,startNpcScream,FEAR_LINES,protagonistReaction,noticeNpc} from './resident-corruption.js?v=ebbcdc20dfbf';
import {advanceDistortion} from './distortion.js?v=ebbcdc20dfbf';
import {hollowStage} from './hollow-art.js?v=ebbcdc20dfbf';
import {isRelayGhost} from './relay-ghosts.js?v=ebbcdc20dfbf';
import {collectRecovery,discoverThread} from './body.js?v=ebbcdc20dfbf';
import {ArrivalScene,ROSTER,ROSTER_FOOT,routeGate,canPreserve,firstListening} from './chapter1-route.js?v=ebbcdc20dfbf';
import {MirrorView,MIRROR_REACTION} from './mirror.js?v=ebbcdc20dfbf';
import {mirrorVisit,canUnseal104,followsThroughExit} from './encounters.js?v=ebbcdc20dfbf';
import {bodyState,bodyDescription,captureConsequence,recoverLimb,canHoldLight,lowerLightForPickup,isRecoveryItem,pickupBlocked,stowLight,toggleLightPower} from './body.js?v=ebbcdc20dfbf';
import {RandomHunt} from './random-hunt.js?v=ebbcdc20dfbf';
import {RoomHaunts,rememberHide} from './haunting.js?v=ebbcdc20dfbf';
import {travelSound} from './audio.js?v=ebbcdc20dfbf';
import {footContacts} from './gait.js?v=ebbcdc20dfbf';
import {Inventory,itemIcon,itemDescription} from './inventory.js?v=ebbcdc20dfbf';
import {Testimony,testimony,canChallenge} from './testimony.js?v=ebbcdc20dfbf';
import {ReasoningPanel,CASES} from './reasoning.js?v=ebbcdc20dfbf';
import {inPuddle,witnessesEntry} from './facility.js?v=ebbcdc20dfbf';
import {sanity,strain,Hallucinations} from './mental.js?v=ebbcdc20dfbf';
import {Atmosphere} from './atmosphere.js?v=ebbcdc20dfbf';
import {CHARACTER,EQUIPMENT,equip,CHECKS,checkPreview,checkRewards,resolveCheck,checkText,investigationState} from './investigation.js?v=ebbcdc20dfbf';
import {Crowd} from './crowd.js?v=ebbcdc20dfbf';
import {FOLLOW_UP,RESIDENT_QUESTIONS,residentQuestions,residentActions,Residents,residentDialogue,residentExpression} from './residents.js?v=ebbcdc20dfbf';
import { PuzzlePanel } from './puzzles.js?v=ebbcdc20dfbf';
import { CaptureAnimation, checkpoints } from './capture.js?v=ebbcdc20dfbf';
import { STORY, CINEMATICS, ORIGINALS, canSurrender,canSeekOriginal } from "./story.js?v=ebbcdc20dfbf";
import { Scene, facingDirection,wallFacing,portalAnchor,doorGeometry } from "./scene.js?v=ebbcdc20dfbf";
import { MAPS, sight, canMove, clearSegment, worldFor, nearestObject, ECHO_ZONES, findPath } from "./world.js?v=ebbcdc20dfbf";
import { locomotion, Pursuer, StillnessHaunt, ProgressHaunt } from "./mechanics.js?v=ebbcdc20dfbf";
import { enterChapterTwo,arrivalBodyLine, relayObjective, relayAction, migrateStorySave } from "./chapter.js?v=ebbcdc20dfbf";
import { AudioDirector, TRACKS } from "./audio.js?v=ebbcdc20dfbf";
import {
  initial,
  ITEMS,
  take,
  note,
  restore,
  unlock,
  repair,
  canRepair,
  collectFuse,
  finish,
} from "./state.js?v=ebbcdc20dfbf";
const $ = (id) => document.getElementById(id),
  canvas = $("world");
let state = initial(),
  started = false,
  dialog = false,
  eventActive = false,
  phone = false,
  phoneApp = null,
  pursuerTrail = null,
  keys = new Set(),
  last = 0,
  nearest = null,
  toastTimer,
  traveling = false,
  stepClock = 0,
  heartClock = 0,
  ghostStepClock = 0,
  lastGhostMotion = null,
  huntDelay = 0,
  huntCooldown = 0,
  forcedCue = null;
const captureAnimation = new CaptureAnimation($("capture-animation"));
const injuryAnimation=new CaptureAnimation($("injury-animation")),randomHunt=new RandomHunt();
let injuryFinished=false;
const mirrorView=new MirrorView($('mirror-view'),$('portrait'));
let inspectedMirror=null;
function openMirror(mirror){
 closeDialog();
 inspectedMirror=mirror;
 eventActive=true;keys.clear();state.running=false;
 mirrorView.open(mirrorVisit(state));
 $('mirror-modal').hidden=false;
 $('mirror-close').disabled=true;
 $('mirror-modal').tabIndex=-1;
 $('mirror-modal').focus();
}
function closeMirror(react=false){
 mirrorView.active=false;
 $('mirror-modal').hidden=true;
 eventActive=false;
 if(react&&inspectedMirror){
  const angle=Math.atan2(state.y-inspectedMirror.y,state.x-inspectedMirror.x);
  const back={x:state.x+Math.cos(angle)*15,y:state.y+Math.sin(angle)*15};
  if(clearSegment(worldFor(state),state,back))Object.assign(state,back);
  scene.impact();
  canvas.focus();
  say('서하',MIRROR_REACTION);
 }else canvas.focus();
 inspectedMirror=null;
}
$('mirror-close').onclick=()=>{if(!$('mirror-close').disabled)closeMirror();};
const arrivalScene=new ArrivalScene();
function introduceEnemy(){
 if(!enemy.active||enemy.kind==='threshold')return false;const flag=enemy.kind==='redlight'?'met_redlight':state.flags.chapter2&&enemy.kind==='hollow'?'met_relay_hollow_'+hollowStage(state)+'_'+state.map:state.flags.chapter2?'met_relay_'+enemy.kind+'_'+state.map:'met_'+enemy.kind;if(state.flags[flag])return false;
 if(enemy.kind==='jeongwoo'){
  const map=worldFor(state),candidates=[];for(const o of map.objects.filter(o=>o.kind==='stairs'||o.to||o.internalDoor))for(const [dx,dy]of [[0,48],[0,-48],[48,0],[-48,0],[0,80],[0,-80]]){const p={x:o.x+dx,y:o.y+dy},d=Math.hypot(p.x-state.x,p.y-state.y);if(d>190&&d<650&&canMove(map,p.x,p.y)&&findPath(map,p,state).length)candidates.push({...p,score:(o.kind==='stairs'?0:o.to?500:1000)+Math.hypot(p.x-enemy.x,p.y-enemy.y)});}
  candidates.sort((a,b)=>a.score-b.score);if(candidates[0]){enemy.x=candidates[0].x;enemy.y=candidates[0].y;enemy.path=[];enemy.repath=0;}
 }
 state.flags[flag]=true;noteManifestation(state,enemy.kind);keys.clear();
 const firstLine={
  jeongwoo:'…정우 씨? 잠깐, 거기서 더 오지 마요.',
  hollow:'저기… 눈이야? 불을 비췄는데도 안 사라져.',
  redlight:'저기 누가 서 있어… 이쪽을 안 보고 있어. 지금 지나가야 하나?',
  listener:'방금 내 발소리 듣고 고개 든 거야?',
  usher:'저 열쇠 소리… 직원인 줄 알았는데. 얼굴이 왜 저래?',
  washer:'저거… 머리만 굴러오고 있잖아!',
 };
 const relayEyes=['아파트에서 봤던 눈이야… 여기까지 따라왔어?','방금 눈이 하나 더 뜬 거야?','눈 사이에 뭐가 움직여. 저게 다 날 보고 있는 거야?','눈을 감아도… 아직 저게 보여.'];
 const local={
  relayYard:'빗물이 저 발을 그냥 통과했어…',
  relayEntry:'접수 번호를 부른 것도 아닌데, 왜 저것만 일어서는 거야?',
  relayArchive:'서가 뒤에 눈이 더 있어. 종이를 넘길 때마다 가까워져.',
  relayPlant:'펌프가 멎었는데, 저건 아직 진동을 쫓고 있어.',
  relaySignal:'송출등이 켜질 때마다 한 걸음씩 다가와.',
  relayQuiet:'여기엔 나 말고 아무도 안 들어왔잖아…',
  relayDrain:'물에 비친 건 보이는데, 발이 물을 가르지 않아.',
  relayService:'점검문 뒤에서도 같은 간격으로 발소리가 나.',
  relayWorkshop:'공구가 떨어지자 저게 바로 이쪽으로 돌아섰어.',
  relayStore:'선반 끝에 누가 서 있어. 방금 불을 껐는데도 보여.',
 
 };
 const relayKindKey='met_relay_species_'+enemy.kind;
 const reaction=enemy.kind==='hollow'?relayEyes[hollowStage(state)]:firstLine[enemy.kind];
 const text=state.flags.chapter2?(state.flags[relayKindKey]&&local[state.map]?local[state.map]:[local[state.map],reaction].filter(Boolean).join('\n')):firstLine[enemy.kind];
 if(state.flags.chapter2)state.flags[relayKindKey]=true;
 if(!text)return false;
 scene.focus=enemy;
 const startArrival=()=>{
  eventActive=true;state.facing=Math.atan2(enemy.y-state.y,enemy.x-state.x);
  arrivalScene.start(enemy);scene.cinematicFocus=enemy;forcedCue='hunt';sound.effect('scrape',.4);
 };
 pendingEvent=enemy.kind==='jeongwoo'?()=>{
  scene.focus=enemy;
  pendingEvent=startArrival;
  say('정우','서하 씨. 열렸다고 했잖아요.',[['정우를 바라본다',closeDialog]]);
 }:startArrival;
 say('서하',text,[['소리가 난 쪽을 본다',closeDialog]],enemy.kind==='jeongwoo'?'jeongwoo-intro-seoha':null);
 return true;
}
let deathCheckpoint=null, captureFinished=false;
let lastDoorAction=-Infinity;let lockCinematic=0;
const hallucinations=new Hallucinations();
let checkTimer=null,checkTicker=null,checkEpoch=0;
const puzzlePanel=new PuzzlePanel($("puzzle-modal"),{
 sound:name=>sound.effect(name),wrong:()=>{strain(state,12);sound.effect('checkFailure');scene.impact();},
 close:()=>{$("puzzle-modal").hidden=true;eventActive=false;keys.clear();canvas.focus();}
});
const scene = new Scene(canvas, MAPS.lobby),
  stillness = new StillnessHaunt(),
  progressHaunt = new ProgressHaunt(),
  residents = new Residents(),
  crowd = new Crowd(),
  enemy = new Pursuer(),
  sound = new AudioDirector((message) => toast(message));
function toast(text) {
  clearTimeout(toastTimer);
  $("toast").textContent = text;
  $("toast").hidden = false;
  toastTimer = setTimeout(() => ($("toast").hidden = true), 3200);
}
function cue() {
  if(!$("death-screen").hidden||!$("injury-screen").hidden)return "hunt";
  if(state.map==='surveyMirror')return eventActive?'shadowStill':'shadowWrong';
  if(state.map==='subsidence')return 'shadowStill';
  if(state.map===houseMap)return state.flags.shadowHouseLooped?'shadowWrong':'shadowRain';
  if(state.map===caseMap&&!enemy.active)return state.flags.fieldCasePlayed?'shadowStill':'basement';
  if(!$('story-sequence').hidden&&forcedCue)return forcedCue;
  return enemy.active
    ? enemy.mode === "chase" ? "chase" : "hunt"
    : pursuerTrail || stillness.active || progressHaunt.warned ? "hunt" : state.ending
      ? ["witness","surrender","signal","fragment","preserve","answered"].includes(state.ending)
        ? "aftermath"
        : "reliefAlt"
      : forcedCue ||
        {
          lobby: "lobby",
          management: state.flags.locker ? "evidence" : "deduction",
          apartment: state.flags.seen_home_desk ? "warm" : "home",
          basement: state.flags.power ? "motif" : "basement",
          upper: state.flags.listened ? "panic" : "upper",
          relayYard: "missing",
          relayEntry: "missing",
          relayArchive: "deduction",
          relayPlant: "basement",
          relayDrain: "basement",
          shadowArchive:"shadowArchive",shadowHouse:"shadowArchive",
          serviceHall:"lobby",laundry:"basement",rearCourt:"missing",relayService:"basement",relayWorkshop:"motif",relayStore:"deduction",
          relaySignal: "motif",
        }[state.map];
}
const volumeBar=$('sound'),volumeValue=$('sound-value');
function showVolume(){
  volumeBar.value=Math.round(sound.volume*100);
  volumeValue.textContent=volumeBar.value+'%';
}
try{
  const savedVolume=localStorage.getItem('janryu-volume');
  if(savedVolume!==null&&Number.isFinite(+savedVolume))sound.volume=Math.max(0,Math.min(1,+savedVolume));
}catch{}
showVolume();
function setVolume(value){
  sound.volume=value;
  try{localStorage.setItem('janryu-volume',String(value));}catch{}
  showVolume();
  sound.apply();
}
function updateSound() {
  sound.play(cue());
}
let dialogAdvance=null,dialogPageIndex=0,dialogPageList=[],dialogFinalActions=[];
let typing = false,
  typingTimer,
  dialogReturn = null;
function finishTyping() {
  const was = typing;
  clearTimeout(typingTimer);
  typing = false;
  $("dialog-text").classList.add("revealed");
  return was;
}
function typeText(text) {
  clearTimeout(typingTimer);
  const p = $("dialog-text");
  p.classList.remove("revealed");
  const glyphs=dialogGlyphs(text);p.setAttribute("aria-label", glyphs.map(g=>g.char).join(""));
  p.replaceChildren();
  glyphs.forEach(({char,strong}, i) => {
    const span = document.createElement("span");
    span.className = strong?"glyph clue-emphasis":"glyph";
    span.setAttribute("aria-hidden", "true");
    span.textContent = char;
    span.style.animationDelay = `${i * 17}ms`;
    p.append(span);
  });
  typing = !scene.reduced;
  typingTimer = setTimeout(() => (typing = false), text.length * 17 + 100);
  if (scene.reduced) finishTyping();
}
function playFirstTape() {
  const [spoken, notes] = STORY.firstTape.split('\n\n');
  const clips = ['tape-seoyun','tape-jeongwoo','tape-seoha'];
  const lines = spoken.split('\n');
  const next = i => {
    if (i === lines.length) {
      say('녹음 기록',notes);
      return;
    }
    const [,speaker,line] = lines[i].match(/^(.+): 「(.+)」$/);
    say(speaker,line,[['다음 대사',()=>next(i+1)]],clips[i]);
  };
  next(0);
}
function closeDialog() {
  $('survey-panel')?.remove();
  sound.stopVoice();
  dialogAdvance=null;dialogPageList=[];dialogFinalActions=[];
  $('dialog').classList.remove('cinematic-reaction');
  clearTimeout(checkTimer);clearInterval(checkTicker);checkEpoch++;$("check-die").hidden=true;
  finishTyping();
  scene.focus = null;
  dialog = false;
  forcedCue = null;
  $("dialog").hidden = true;
  keys.clear();
  (dialogReturn || canvas).focus?.();
  dialogReturn = null;
  updateSound();
  if (pendingEvent) { const next = pendingEvent; pendingEvent = null; next(); }
}
function say(speaker, text, actions = [["계속", closeDialog]], voice = null) {
  sound.playVoice(state.flags.chapter2 ? null : voice ?? spokenVoice(speaker,text));
  $("check-die").hidden=true;
  if(!dialog)dialogReturn = document.activeElement;
  dialog = true;
  keys.clear();
  $("speaker").textContent = speaker;
  $('speaker').nextElementSibling.textContent=state.flags.chapter2?'산북 시설중계소':'기억의 조각';
  const person=scene.npcs.find(n=>!n.ambient&&n.name===speaker),face=$("npc-portrait");
  $("portrait").hidden = speaker !== "서하";face.hidden=!person;
  if(person){const corruption=npcCorruption(state),expression=corruption||residentExpression(state,person);face.style.backgroundImage=corruption?"url('assets/resident-corruption.png?v=ebbcdc20dfbf')":"url('assets/resident-portraits.png?v=ebbcdc20dfbf')";face.dataset.corruption=corruption;face.style.backgroundSize='400% 300%';face.style.backgroundPosition=`${expression*100/3}% ${person.column*50}%`;face.setAttribute('aria-label',person.name+' · '+(corruption?['','비명과 불안','얼굴 번짐','괴수화'][corruption]:['평상','경계','불안','후회'][expression]));face.dataset.expression=expression;face.dataset.person=person.id;}
  dialogPageList=actions.length===0?[text]:dialoguePages(text);dialogPageIndex=0;dialogFinalActions=actions;
  $('dialog').hidden=false;showDialoguePage();
  updateSound();
}
function showDialoguePage(){
 typeText(dialogPageList[dialogPageIndex]);const lastPage=dialogPageIndex===dialogPageList.length-1,mode=lastPage?dialogueMode(dialogFinalActions):'advance';
 $('dialog').dataset.advance=mode;const box=$('dialog').querySelector('.dialog-box');box.tabIndex=0;$('dialog-actions').replaceChildren();
 const hint=$('dialog').querySelector('.dialog-hint');hint.textContent=mode==='locked'?'':mode==='choice'?'대답을 고른다':'클릭 · E · Enter 다음 ▾';
 dialogAdvance=mode==='advance'?()=>{if(!lastPage){dialogPageIndex++;showDialoguePage();}else{const next=dialogFinalActions[0]?.[1];dialogAdvance=null;next?.();}}:null;
 if(mode==='choice')for(const [label,fn]of dialogFinalActions){const b=document.createElement('button');b.textContent=label;if(label.startsWith('진술 검토'))b.className='challenge-action';b.onclick=e=>{e.stopPropagation();if(typing)finishTyping();fn();};$('dialog-actions').append(b);}
 if(mode==='choice')$('dialog-actions').querySelector('button')?.focus();else box.focus();
}
function advanceDialogue(){if(!dialog)return;if(finishTyping())return;dialogAdvance?.();}
$('dialog').querySelector('.dialog-box').addEventListener('click',e=>{if(e.target.closest('button,input,a'))return;advanceDialogue();});
function addNote(id, text) {
  note(state, id, text);
}
const achievementPanel=document.createElement('aside');document.body.append(achievementPanel);const achievementNotifications=new AchievementNotifications(achievementPanel);
const acquiredPanel=document.createElement('aside');acquiredPanel.id='item-acquisition';acquiredPanel.hidden=true;acquiredPanel.setAttribute('aria-live','polite');document.body.append(acquiredPanel);
let observedState=null,observedItems=new Set(),acquisitionQueue=[],acquisitionUntil=0;
function observeAcquisitions(t){
 for(const g of checkGoals(state))achievementNotifications.notify(g);
 if(phone){acquiredPanel.hidden=true;return;}
 const ids=()=>[...state.bag,...(state.investigation?.gear||[])];
 if(observedState!==state){if(state.flags.chapter2)investigationState(state);observedState=state;achievementNotifications.ledger.importState(state,GOALS);observedItems=new Set(ids());acquisitionQueue=[];acquiredPanel.hidden=true;acquisitionUntil=0;}
 claimMementoRewards(state);
 for(const id of ids())if(!observedItems.has(id)){observedItems.add(id);acquisitionQueue.push(id);}
 // Removed items may be found again, but loading never re-announces the saved bag.
 for(const id of observedItems)if(!ids().includes(id))observedItems.delete(id);
 if(t<acquisitionUntil)return;
 const id=acquisitionQueue.shift();if(!id){acquiredPanel.hidden=true;return;}
 acquiredPanel.dataset.item=id;acquiredPanel.replaceChildren(itemIcon(id));const text=document.createElement('div'),heading=document.createElement('strong'),description=document.createElement('p');heading.textContent=(ITEMS[id]||EQUIPMENT[id]?.name||id)+(EQUIPMENT[id]?' · 이제 장착할 수 있습니다!':' 획득');description.textContent=MEMENTO_MONOLOGUES[id]||EQUIPMENT[id]?.description||itemDescription(id);text.append(heading,description);acquiredPanel.append(text);acquiredPanel.hidden=false;acquisitionUntil=t+3400;
}
function mementoText(memory){
 claimMementoRewards(state);
 return MEMENTO_MONOLOGUES[Object.keys(MEMENTOS).find(id=>MEMENTOS[id]===memory)]||memory.text;
}
function pickup(key) {
  if(pickupBlocked(state)){toast('남은 손이 비지 않는다. R로 손전등을 내려놓아야 해.');return false;}
  if (!state.bag.includes(key)) {
    take(state, key);
    sound.effect("item");
    scene.burst(nearest?.x||state.x,nearest?.y||state.y,"spark");
    toast(`${ITEMS[key]} 획득 · 기록 앱에서 단서 확인`);
  }
  return true;
}
function canHunt(mapId=state.map){
 if(state.flags.relayTrapActive||thresholdHorror.active)return false;
 if(state.ending||state.bag.includes('relayExport'))return false;
 return state.flags.chapter2?state.flags.relayPower&&['relayArchive','relayPlant','relaySignal'].includes(mapId):state.flags.power&&['basement','upper'].includes(mapId);
}
function openRelayAction(o,choice=null){
 if(o.chapterAction==='lastVoice'&&state.bag.includes('relayExport')&&!state.flags.relayRedacted&&!state.flags.relayClosure){openFinalAnswer();return;}
 if(pickupBlocked(state)&&['incoming','register','compare','lastVoice','wheel','transmit'].includes(o.chapterAction)){say('서하','남은 손으로 수화기나 매체를 집을 수 없어. R로 손전등부터 내려놓자.');return;}
 prepareExploration(state);
 if(o.chapterAction==='lastVoice'&&!state.flags.relayErasure&&!state.flags.relayLastVoice){say('원본 재생기','먼저 기록동에서 재생할 녹음의 번호와 시각을 확인하자. 색인 단말 왼쪽에 수정 이력 서랍이 있다.');return;}
 if(o.chapterAction==='lastVoice'&&state.flags.relayPower&&!state.flags.relayLastVoice&&!state.flags.deckCouplerInstalled){
  state.flags.deckCouplerNeeded=true;
  say('서하','데크는 켜졌는데 회선 접점이 부식됐어. 잡음이 아니라 단자 문제야.\n도현 씨가 말했던 같은 모델의 밀봉 어댑터… 설비층 서쪽 정비동에서 찾아야 해.'+(state.bag.includes('partsKey')?'\n부품실 열쇠는 받았어. 작업실에 들르지 않고 정비 복도 동쪽 보관실로 가면 돼.':''),[...(state.bag.includes('deckCoupler')?[['같은 모델의 회선 어댑터로 교체한다',()=>{state.bag=state.bag.filter(k=>k!=='deckCoupler');state.flags.deckCouplerInstalled=true;sound.effect('drawer');closeDialog();openRelayAction(o,choice);}]]:[]),['데크에서 손을 뗀다',closeDialog]]);return;
 }

 const r=relayAction(state,o,choice);if(!r)return;
 if(o.chapterAction==='erasure'&&verifyShadowRecord(state)&&!state.flags.shadowMatchReacted){state.flags.shadowMatchReacted=true;r.text+='\n\n미정의 수첩과 시각도 좌석 번호도 같다. 두 곳에 남은 기록이 일치한다.';}
 if(r.trap&&!state.flags.relayTrapSeen)state.flags.relayTrapPending=true;
 if(r.sound)sound.effect(r.sound);
 if(r.haunt)scene.haunt(r.haunt);
 if(r.hunt)huntDelay=r.hunt;
 if(r.exported){enemy.reset();pursuerTrail=null;huntDelay=0;stillness.reset();}
 if(r.travel){closeDialog();transition(r.travel.map,r.travel.spawn,{kind:'door'});return;}
 if(r.cinematic){playCinematic(r.cinematic);return;}
 if(r.puzzle){closeDialog();eventActive=true;keys.clear();puzzlePanel.open(state,r.puzzle,()=>openRelayAction(o));return;}
 let actions=r.choices?[...r.choices.map(([label,key])=>[label,()=>openRelayAction(o,key)]),['돌아가기',closeDialog]]:undefined;
 if(r.mistake)strain(state,10);
 if(r.record&&!actions&&o.chapterAction!=='lastVoice'){
   actions=[['조사를 계속한다',closeDialog],['사건 수첩 보기',()=>openReasoning()]];
 }
 if(o.chapterAction==='register'){const n=scene.npcs.find(n=>n.id==='haerin');actions=[[state.flags.relayMap?'받아 둔 시설 배치도를 다시 본다':'데스크의 시설 배치도를 조사한다',()=>{if(!acquireRelayMap(state)){say('서하','이미 받은 배치도야. 휴대폰에 찍어 뒀어. 우측 상단 지도에서도 길과 기억해 둔 은신처를 확인할 수 있어.');return;}addNote('relay-map','안내 데스크에서 시설 전체 배치도를 받았다. 접수동 북쪽은 기록동, 당직실 안 계단 아래는 설비동, 설비동 동쪽 계단 위는 송출층이다.');sound.effect('paper');toast('시설 배치도를 챙겼다 · 우측 상단 지도');say('서하','접수동, 기록동, 지하 설비동, 송출층. 건물 연결이 이렇게 되는구나. 접수동의 당직실 안에 지하 계단이 표시돼 있다.');}],['사건 수첩 보기',()=>openReasoning()],['계속',closeDialog]];if(n)actions.push(['카운터 뒤 해린에게 묻는다',()=>talkResident(n)]);}

 const witness={register:'haerin',dutyNote:'mijeong',pressure:'dohyun',erasure:'haerin'}[o.chapterAction];
 if(r.record&&witness)actions=[...challengeActions(witness),...actions];
 const keyFacts={register:'이후 지하에서 걸려 온 전화는 없음',incoming:'사람 좀 불러 줘',cancel:'문이 열림 — 신호 없음',override:'잠금 유지',erasure:'시험 방송',pressure:'23:45',dutyNote:'두 손으로 밀어도 꼼짝을 안 했다',lastVoice:'관리실 01번 좌석에서 통화 종료',compare:'317번과 319번 사이'};
 const fact=r.record&&keyFacts[o.chapterAction];
 say(r.title,fact?r.text.replace(fact,'[['+fact+']]'):r.text,actions);
 if(r.record)$('speaker').nextElementSibling.textContent='사건 수첩에 기록됨';
}
function talkResident(o,afterExchange=false){
 const b=bodyState(state),loss=b.leg?'leg':b.arm?'arm':null,lossKey='noticedPlayer_'+o.id+'_'+loss;
 if(loss&&!state.flags[lossKey]){state.flags[lossKey]=true;const concern=loss==='leg'?({haerin:'잠깐… 다리가…! 여기까지 기어오신 거예요? 움직이지 마세요. 어디 잡을 곳이 필요하세요?',mijeong:'서하야, 다리가 왜…! 잠깐만, 내 손 잡아. 여기까지 어떻게 온 거야?',dohyun:'바닥을 짚지 마세요. 젖은 선이 있습니다. 다리가… 도움이 필요하십니까? 우선 마른 쪽으로 오세요.'})[o.id]:({haerin:'소매가 비었어요… 다치신 거예요? 남은 손까지 떨리는데 제가 봉투를 받아 드릴까요?',mijeong:'팔이… 언제 이렇게 된 거야. 혼자 버티지 마. 남은 손 잡아 줄게.',dohyun:'팔을 다치셨군요. 장비는 제가 맡겠습니다. 힘줘서 스위치를 누르지 마세요.'})[o.id];say(o.name,concern,[['내민 손을 잡는다',()=>{o.wait=5;say('서하','고마워요. 잠깐만… 손을 놓지 말아 주세요.',[["숨을 고르고 기록 이야기를 이어 간다",()=>talkResident(o)]]);}],['아직 움직일 수 있어요. 가져온 기록을 봐 주세요',()=>talkResident(o)]]);return;}
 const shock=noticeNpc(state,o);if(shock){state.running=false;state.facing=Math.atan2(o.y-state.y,o.x-state.x);say('서하',shock,[['대답을 기다린다',()=>talkResident(o)]]);scene.focus=o;return;}
 const beat=!afterExchange&&!canChallenge(state,o.id)&&conversationBeat(state,o.id);if(beat){const line=i=>{const [speaker,text]=beat.lines[i];say(speaker,text,[["다음 대사",()=>{if(i+1<beat.lines.length)line(i+1);else{state.flags[beat.flag]=true;state.flags['talked_'+o.id]=true;addNote(beat.flag,beat.lines.map(([who,text])=>who+': '+text).join('\n'));talkResident(o,true);}}]]);};line(0);return;}
 const dx=state.x-o.x,dy=state.y-o.y;o.direction=Math.abs(dx)>Math.abs(dy)?(dx>0?2:1):(dy<0?3:0);
 state.flags['talked_'+o.id]=true;
 const text=residentDialogue(state,o);

 const options=residentActions(state,o.id);
 const help=[];
 if(state.flags['npcInjured_'+o.id]){
  if(state.bag.some(isRecoveryItem))help.push(['매듭실을 감아 잃은 윤곽을 되찾아 준다',()=>{if(assistResident(state,o.id,'thread',isRecoveryItem)){o.injury=null;sound.effect('item');say('서하','실이 빈 자리로 감겼다. 사라졌던 윤곽이 조금씩 돌아온다.\n손 잡아요. 이번에는 두고 가지 않을게요.');}}]);
  if(!state.flags['npcRescued_'+o.id])help.push(['다친 몸을 부축해 함께 나가겠다고 약속한다',()=>{if(assistResident(state,o.id,'escort',isRecoveryItem)){sound.effect('clothHide');say('서하','내 어깨에 기대요. 없는 자리를 억지로 딛지 말아요.\n문을 확인하고 같이 나갈게요.');}}]);
 }
 const questions=residentQuestions(state,o.id).map(({label,line,index:i})=>[label,()=>{state.flags['question_'+o.id+'_'+i]=true;addNote('question_'+o.id+'_'+i,o.name+' · '+line);const [reply,answer]=FOLLOW_UP[o.id][i];const back=[['다른 이야기를 묻는다',()=>talkResident(o)],['대화를 마친다',closeDialog]];
 say('서하',label,[['말을 듣는다',()=>say(o.name,line,[[reply,()=>say('서하',reply,[['답변을 듣는다',()=>{if(o.id==='dohyun'&&i===1)state.flags.contactBriefed=true;say(o.name,answer,back);}]])],...back])]]);}]);
 const challengeLine=canChallenge(state,o.id)&&({
  haerin:'그날 정리한 보고서예요. 어디가 이상하다는 거죠?',
  mijeong:'정우가 적은 인수표 좀 봐. 내가 본 거랑 다른 데가 있어.',
  dohyun:'제가 이튿날 다시 쓴 보고서입니다. 무슨 문제가 있습니까?'
 })[o.id];
 addNote('person_'+o.id+'_'+o.phase,o.name+' · '+(challengeLine||text));
 say(o.name,challengeLine||(afterExchange?(o.id==='mijeong'?'더 확인할 게 있으면 지금 물어봐.':'더 확인할 게 있으세요?'):text),[...challengeActions(o.id,true),...help,...questions,...(options.power?[["원본 데크의 전원 복구를 부탁한다",()=>{if(!state.bag.includes('relayCopy')){say('도현','먼저 기록동 원본 색인에서 누락된 파일 번호를 찾아 주세요. 어떤 데크를 살려야 하는지 확인되면 제가 설비를 맡겠습니다.');return;}for(const key of ['relayLogic','relayPipes','relayCooling','relayIsolated','relayPower','relayTechnicianRestored'])state.flags[key]=true;state.bag=state.bag.filter(k=>k!=='relayWheel');sound.effect('flashlightOn');say('도현','냉각과 절체는 제가 맡겠습니다. 점검표에 원본 데크 회선 어댑터의 접점 부식이 남아 있어요. 전원을 올리는 것만으로는 재생이 안 됩니다. 정비 복도 동쪽 부품실에서 같은 모델의 밀봉 어댑터를 가져오세요. 열쇠를 아직 못 받으셨다면 정비 작업대 비품 봉투에 있습니다. 그걸 송출층 원본 데크에 연결한 뒤 두 신호를 맞추면 됩니다.');}]]:[]),...(options.check?[[CHECKS[o.id].label+(state.investigation?.rolls[o.id]?'':' · 판정'),()=>say('서하',({haerin:'취소 뒤에 다시 온 전화가 빠져 있어요. 해린 씨가 숨긴 건가요?',mijeong:'열쇠가 돌아갔는데 문은 안 열렸어요. 빗장이 따로 있었던 거죠?',dohyun:'냉각 확인 뒤에 기존 입력을 분리하고 비상 회선을 투입하는 거죠?'})[o.id],[['답변을 듣는다',()=>openCheck(o.id,o.name)]])]]:[]),...(options.request?[['잘린 통화를 찾기 위해 수정 전 목록을 요청한다 · 설득',()=>say('서하','제가 가져온 녹음에는 잘린 구간이 있어요. 인계 목록에서 빠진 파일이 원본에는 남았는지 확인하고 싶어요. 수정 전 목록의 사본을 주세요.',[['사본 제공을 설득한다',()=>openCheck('request','해린')],['말을 거둔다',closeDialog]])]]:[]),['대화를 마친다',closeDialog]]);
}
function openCheck(key,speaker='서하'){
 if(pickupBlocked(state)){say('서하','손을 비워야 꺼낼 수 있어. R로 손전등을 내려놓자.');return;}
 if(key==='request'&&!state.flags.relayCompared&&!state.flags.relayErasure&&!state.bag.includes('relayCopy')&&!state.bag.includes('auditMemo')){say('해린','어떤 기록이 빠졌다는 건지 먼저 확인해 주세요. 기록동의 접수와 취소 녹음, 잠금 회신에는 각각 원본 파일 번호가 있어요. 제 인계 목록과 번호가 다르면… 수정 전 사본을 내드릴지 이야기하죠.');return;}
 const c=checkPreview(state,key);if(!c)return;
 const respond=r=>{
   const id=({request:'haerin',theft:'haerin',haerin:'haerin',mijeong:'mijeong'})[key];
   const actions=r.success?challengeActions(id,key!=='theft'):[];
   say(speaker,r.success?c.success:c.failure,actions.length?[...actions,['계속',closeDialog]]:undefined);
 };
 const recorded=state.investigation?.rolls[key];if(recorded?.success){checkRewards(state,key,recorded);respond(recorded);return;}closeDialog();eventActive=true;keys.clear();
 const panel=$('roll-panel');panel.hidden=false;
 const title=$('roll-title'),die=$('roll-face'),score=$('roll-score'),result=$('roll-result'),button=$('roll-button');
 title.textContent=c.label;die.textContent='◇';score.textContent=`1d6 + ${c.skill} ${c.stat} + 증거 ${c.bonus} + 장비 ${c.gear} / 난도 ${c.dc}`;
 result.textContent=c.equipment;button.disabled=false;button.textContent=recorded?'다시 시도한다 · 실패 시 정신력 −12':'주사위 굴리기';
 const finish=r=>{die.textContent=['⚀','⚁','⚂','⚃','⚄','⚅'][r.die-1];score.textContent=`${r.die} + ${c.stat} + ${r.bonus} + ${r.gear??r.spent*2} = ${r.total} / 난도 ${c.dc}`;result.textContent=r.success?'성공':'실패';panel.dataset.result=r.success?'success':'failure';button.disabled=false;button.textContent='조사로 돌아가기';button.onclick=()=>{panel.hidden=true;eventActive=false;canvas.focus();respond(r);};button.focus();};
  panel.dataset.result='pending';button.onclick=()=>{panel.dataset.result='rolling';button.disabled=true;const r=resolveCheck(state,key);if(!r)return;if(!r.success)strain(state,12);sound.effect('dice');state.notes=state.notes.filter(n=>n.id!=='check_'+key);addNote('check_'+key,checkText(state,key,r));let f=0;
 const timer=setInterval(()=>{die.textContent=['⚀','⚁','⚂','⚃','⚄','⚅'][f++%6];},65);
 setTimeout(()=>{clearInterval(timer);sound.effect(r.success?'checkSuccess':'checkFailure',.6);finish(r);},scene.reduced?0:900);};button.focus();
}
function startChapterTwo(){
 if(!enterChapterTwo(state))return;
 try{rememberTitle(localStorage,"relay");}catch{}
 closeDialog();enemy.reset();pursuerTrail=null;huntDelay=0;huntCooldown=45;stillness.reset();
 scene.begin(state,worldFor(state));revealRoom('제2장 · 외부 진입 마당');
 say('서하',arrivalBodyLine(state)+'\n\n서윤아, 네가 마지막으로 한 말이 뭐였지? 그날 내가 시설팀을 돌려보낸 다음에… 너랑 또 통화했었나?',[['아파트에서 가져온 테이프를 확인한다',()=>{
   say('월계아파트 · 화재 당일 녹음','23:43  서하 “문 열렸어요. 안 오셔도 돼요.”\n23:47  정우의 목소리로 넘어간다.\n\n3년 전 동생 서윤이 지하 화재로 숨진 밤이다. 아파트 관리실 전화는 이곳에도 녹음된다. 사라진 4분을 확인하려면 접수동에서 해린을 만나야 한다.',[['사건 수첩 열기',()=>openReasoning()],['조사 시작',closeDialog]]);
 }]]);
}
const inventory=new Inventory({sound:name=>sound.effect(name),sanity,recover:useThread});
const testimonyScene=new Testimony($('testimony'),name=>sound.effect(name));
function challengeActions(id,live=false){
 if(!id||!canChallenge(state,id))return [];
 return [['진술 검토  ·  '+CASES[id].title,()=>challenge(id,live)]];
}
function challenge(id,live=false){
 if(!canChallenge(state,id))return;
 const book=!$('reasoning-panel').hidden;
 if(book)$('reasoning-panel').hidden=true;
 if(dialog)closeDialog();
 keys.clear();eventActive=true;
 $('dialog').hidden=false;
 const resume=finished=>{
  $('dialog').hidden=true;eventActive=false;keys.clear();
  if(book){openReasoning(id);return;}
  if(finished&&live){say(CASES[id].person,testimony[id].reply);return;}
  if(finished){say('사건 수첩',CASES[id].conclusion);return;}
  const person=live&&scene.npcs.find(n=>n.id===id);
  if(person)talkResident(person,true);
  else canvas.focus();
 };
 testimonyScene.open(state,id,{live,reduced:scene.reduced,back:()=>resume(false),done:()=>resume(true)});
}
const reasoning=new ReasoningPanel($('reasoning-panel'),{challenge,objective:relayObjective,sound:name=>sound.effect(name),wrong:()=>strain(state,10),close:()=>{eventActive=false;$('reasoning-panel').hidden=true;keys.clear();canvas.focus();}});
function closeContact(){contactPanel.stop();$('puzzle-modal').hidden=true;delete $('puzzle-modal').dataset.panel;eventActive=false;keys.clear();canvas.focus();}
const contactPanel=new ContactPanel($('puzzle-modal'),{sound:name=>sound.effect(name),close:closeContact,complete:r=>{if(r.success){scene.impact();scene.focus=MAPS.relayPlant.objects.find(o=>o.equipment==='tester');say('서하',r.line+'\n도현 씨가 말한 시험기야. 저 열린 트레이에서 챙기면 돼.');}else{strain(state,8);scene.impact();say('서하',r.blocked||r.line);}}});
const contactOpen=contactPanel.open.bind(contactPanel);contactPanel.open=s=>{$('puzzle-modal').dataset.panel='contact';contactOpen(s);};
function openReasoning(id=null){closeDialog();if(phone)closePhone();eventActive=true;keys.clear();reasoning.open(state,id);}
let sanityNoticeTimer;
window.addEventListener('sanity-loss',e=>{const n=$('sanity-loss'),d=e.detail;n.textContent=`정신력 −${d.amount} · ${d.before} → ${d.after}`;n.hidden=false;clearTimeout(sanityNoticeTimer);sanityNoticeTimer=setTimeout(()=>n.hidden=true,3000);});
const thresholdHorror=new ThresholdHorror();
const atmosphere=new Atmosphere(()=>sound),roomHaunts=new RoomHaunts();
function objective() {
  if(state.ending)return '기억의 끝';
  if(state.hidden)return '숨은 곳에서 나오려면 E';
  if(arrivalScene.active)return '소리가 난 쪽을 바라본다';
  if(pursuerTrail&&!enemy.active)return '문 너머에서 따라온다. 거리를 벌리고 숨을 곳을 찾아라.';
  if(state.map===houseMap){
    if(state.flags.shadowHouseLooped)return enemy.active&&!bodyState(state).leg?'옛집 · 등잔을 따라 달려 대문을 연다 · Shift':'옛집 · 불을 걸어 둔 대문으로 돌아간다';
    if(state.flags.houseWick&&state.flags.charmPlaced)return '붉은 실 끝의 귀로부가 붙은 대문에 등잔을 건다';
    return state.flags.houseWick?'돌담길 너머 대문에 등잔을 건다':'왼쪽 온돌방 · 창가에 남은 불빛을 살핀다';
  }
  if(state.map==='oldBoiler'&&!enemy.active)return boilerObjective(state);
  if(state.map==='surveyMirror')return '방금 지나온 문 쪽에서 발소리가 한 번 더 난다';
  if(state.map==='subsidence'){
    if(state.bag.includes('caseNameplate')||state.flags.shadowNameHung)return '남쪽 점검문 · 폐쇄 설비 전실로';
    return state.flags.surveyStone?'동쪽 작업대 · 젖은 헝겊을 푼다':state.flags.surveyViewed?'북쪽 기초석 · 문 안쪽의 노크에 답한다':'침하 조사 구역 · 옛집의 흔적을 조사한다';
  }
  if(state.map===caseMap&&!enemy.active)return caseObjective(state);
  prepareExploration(state);const exploring=explorationObjective(state);if(exploring&&!enemy.active)return exploring;
  if(state.flags.chapter2&&!state.hidden&&!enemy.active)return relayObjective(state);
  if(enemy.active&&enemy.kind==='redlight')return enemy.punish?'내 움직임을 봤다. 시야 밖으로 벗어나야 해.':enemy.signal==='watch'?'멈춰. 아직 이쪽을 보고 있어.':'고개를 돌렸을 때만 움직이자.';
  if(enemy.active&&isRelayGhost(enemy.kind))return enemy.kind==='listener'?'발소리를 멈추고 시선을 끊을 곳을 찾아야 한다.':'불을 끄고 모퉁이를 돌아야 한다.';
  if(enemy.active&&enemy.kind==='hollow')return '모퉁이를 돌아 시선을 끊고 숨을 곳을 찾아야 한다.';
  if (enemy.active)
    return enemy.mode === "chase"
      ? (bodyState(state).leg?"들켰다. 장애물을 돌아 숨을 곳을 찾아야 한다.":"그가 들었다. Shift로 달리고, 청소함에 숨어라.")
      : "손전등을 끄고 발소리가 멀어지기를 기다려라.";
  if (!state.bag.includes("flashlight")) return "현관 접수대 · 손전등을 먼저 챙긴다";
  if (!state.bag.includes("key"))
    return "1층 101호 · 신발장 서랍의 열쇠로 관리실 서랍을 연다";
  if (!state.flags.desk)
    return "1층 관리실 · 잠긴 서랍에서 보관함 단서를 찾는다";
  if (!state.flags.power && !state.bag.includes("fuse"))
    return "동쪽 계단 ↓ B1 · 공용 창고에서 예비 퓨즈를 찾는다";
  if (!state.flags.power) return "B1 전기실 · 열린 회로함의 빈 퓨즈 홀더를 채운다";
  if (!state.flags.locker) return '관리실 · 전자 보관함을 열 단서를 찾는다';
  if (!state.flags.listened)
    return "동쪽 계단 ↑ 2층 방송실 · 테이프를 재생한다";
  if(state.flags.listened&&!state.bag.includes("receipt"))return "1층 관리실 전자 보관함 · 원본 접수증을 확인한다";
  if(!state.flags.shutterOpen)return "2층 방송 조정실 · 오른쪽 비상 제어반으로 현관 셔터를 연다";
  return "1층 현관으로 돌아가 기록의 운명을 결정한다";
}
function transition(to, spawn, portal = null) {
  if (traveling) return;
  traveling = true;
  stillness.reset();
  keys.clear();
  const from=state.map,followingKind=enemy.active?enemy.kind:pursuerTrail?.kind,leftWatcher=followingKind==='redlight'&&!followsThroughExit(followingKind,portal),following=!portal?.stopPursuit&&(enemy.active||!!pursuerTrail)&&followsThroughExit(followingKind,portal);
  if(leftWatcher)randomHunt.spare(75);
  const arrival=MAPS[to].objects.find(o=>o.to===from);
  pursuerTrail=following?{kind:followingKind,map:to,remaining:5.5,entry:{x:arrival?.x??spawn[0]*32,y:arrival?.y??spawn[1]*32,targetX:spawn[0]*32,targetY:spawn[1]*32}}:null;
  enemy.reset();
  huntDelay = 0;
  state.hidden = false;
  const arrivalSound=travelSound(portal);
  if(arrivalSound)sound.effect(arrivalSound);
  $("travel").textContent = MAPS[to].name;
  $("travel").hidden = false;
  setTimeout(() => {
    if(to==='surveyMirror')sound.effect('stepWater1',.8,.78);
    if(to==='oldBoiler')state.flags.returnToCourt=from===caseMap;
    state.map = to;
    [state.x, state.y] = spawn.map((n) => n * 32);
    scene.begin(state, worldFor(state));
    if (!pursuerTrail && canHunt(to)) {
      huntDelay = state.flags.chapter2 ? 70 : to === "upper" ? 55 : 45;
      if(!leftWatcher)toast("계단 아래에서 발소리가 따라온다. 숨을 곳을 먼저 확인하자.");
    }
    if(leftWatcher)toast('계단을 내려서자 웃음이 끊겼다.');
    if(pursuerTrail)toast(followingKind==='redlight'?'문 너머에서 다시 웃음이 들린다.':'문 너머에서도 긁는 소리가 이어진다. 계단만으로는 따돌릴 수 없다.');
    if(to===caseMap&&!state.flags.fieldCaseArchiveSeen&&from!==houseMap){
      sound.effect('shadowKnock',.55);
      addNote('field-case-door','전실 안에서 세 번 노크 소리가 났다. 어릴 때 서윤이는 무서운 꿈을 꾸면 내 방문을 그렇게 두드렸다. 내가 세 번 받아 주면 그제야 문을 열었다.');
      say('서하','…서윤아?');
    }
    if(from===caseMap&&to==='serviceHall'&&state.flags.shadowReleased&&!state.flags.shadowReturned){
      state.flags.shadowReturned=true;
      sound.effect('clothHide',.35);
      say('서하','서윤아, 적었어. …이제 내가 쓴 그 기록도 바로잡을게.');
    }
    if(to===caseMap||from===caseMap){
      state.flags.fieldCaseArchiveSeen=true;
      state.flags.fieldCaseFollowing=true;
      state.flags.shadowTrailSeen=true;
    }
    if(portal?.storyDescent){state.flags.storyDrainEntered=true;say('미정','이쪽이야. 위쪽 통로는 버텨 주지 않을 거야. 아래 점검로로 돌아가자. 원본은 아직 송출층에 있어.');}
    if(portal?.storyEscape){state.flags.storyDrainEscaped=true;randomHunt.spare(100);say('서하',state.flags.storyHelpWitness?'미정 씨 손을 놓지 않고 계단을 올랐다. 문을 닫으니 아래의 발소리가 끊겼다.\n도현 씨가 있는 설비층이야. 원본 데크의 전원을 부탁하자.':'수문이 닫히며 물소리가 멀어졌다. 봉투는 젖지 않았어.\n여기가 설비층… 도현 씨에게 원본 데크를 살려 달라고 해야 해.');}
    updateSound();
  }, 250);
  setTimeout(() => {
    traveling = false;
    $("travel").hidden = true;
  }, 850);
}
function hide() {
  const spot=nearest;
  if (state.hidden) {
    if(state.hideSpot?.witnessed&&state.hideSpot.opening>0){handleCapture(enemy.kind);return;}
    state.hidden = false;state.hideSpot=null;
    toast("조심스럽게 밖으로 나왔다.");
  } else {
    if(state.flags.chapter2&&!spot?.hide)return;
    state.hideSpot=state.flags.chapter2?{id:spot.id,x:spot.x,y:spot.y,kind:spot.hideKind,witnessed:witnessesEntry(worldFor(state),enemy,state),opening:0}:null;
    rememberHide(worldFor(state),state,spot);
    state.hidden = true;
    state.flashlight = false;
    keys.clear();
    sound.effect(state.flags.chapter2?(spot.hideKind==='vent'?'ventCover':'clothHide'):'wardrobe');
    toast(state.flags.chapter2?(spot.hideKind==='vent'?'환풍구 덮개를 당겨 닫았다.':'책상 아래 가림판 뒤로 몸을 낮췄다.'):'손전등을 끄고 숨었다 · E로 나오기');
  }
  updateSound();
}
function open104(o){
 if(enemy.active){toast('지금은 열쇠를 맞출 틈이 없다.');return;}
 if(state.flags.hidden104Open){transition('unit104',[15,22],o);return;}
 if(!canUnseal104(state)){say('서하','이 문… 자료실로 쓰던 곳이었지.\n열쇠를 반납하는 걸 본 것 같은데… 누구에게 줬더라.');return;}
 say('서하','이 열쇠가 맞을 것 같아. 확인띠는 건드리지 말고 자물쇠부터 열어 보자.',[['104호 열쇠로 문을 연다',()=>{state.flags.hidden104Open=true;state.flags['seen_'+o.id]=true;closeDialog();transition('unit104',[15,22],o);}],['열쇠를 거둔다',closeDialog]]);
}
function hiddenClue(o){
 if(o.hiddenClue==='thread'){
  if(state.flags.hiddenThreadTaken){say('수선 일지','서윤이 낡은 사진 보관 주머니를 꿰매던 실.\n「사진 밖으로 밀려나면, 남은 윤곽에 매듭을 묶어.」 마지막 줄은 나를 향한 것처럼 읽힌다.');return;}
  state.flags.hiddenThreadTaken=true;pickup('knotThread');pickup('knotThreadSecond');addNote('knot-thread','104호의 수선용 매듭실. 잃은 윤곽을 붙잡는다. 소지품에서 잃은 부위를 골라 사용할 수 있다.');say('서하',discoverThread(state)||'사진 주머니를 꿰매던 실이야. 내 그림자 쪽으로 저절로 감긴다.');
 }
}
function routeInteract(o){
 const action=o.routeAction;
 if(enemy.active&&enemy.mode==='chase'&&!action.startsWith('entry')){toast('지금은 살필 틈이 없다.');return;}
 if(action==='roster'){if(state.bag.includes('rosterScrap')){state.flags.rosterRestored=true;addNote('night-roster',ROSTER_FOOT);}showRoster();return;}
 if(action.startsWith('entry')){if(!state.bag.includes('serviceKey')&&!state.flags['entered_'+action.slice(5)]){say('서하','잠겼네… 공용 열쇠가 있었지.\n마지막으로 누가 가지고 있었더라…');return;}state.flags['entered_'+action.slice(5)]=true;state.flags['seen_'+o.id]=true;closeDialog();transition('unit'+action.slice(5),[19,22],o);return;}
 if(action==='lighter'){if(!state.bag.includes('lighter'))pickup('lighter');say('서하','아직 불이 붙네. 무언가를 녹이거나 태울 수 있겠어.\n어두울 때 가까운 곳을 비추는 데도 쓸 수 있을 것 같아.');return;}
 if(action==='rosterPiece'){if(!state.bag.includes('rosterScrap'))pickup('rosterScrap');say('미정의 인계 봉투','「서하: 전화 접수. 미정: 동문 순찰 및 예비 열쇠 인계. 정우: 지하 순찰 및 비상 대응.」\n관리실 야간 근무표와 같은 격자와 찢긴 가장자리. 게시판의 빈 모서리에 맞을 것 같다.');return;}
 if(action==='keybox'){if(o.id==='103-keybox'&&!state.bag.includes('unit104Key')){addNote('104-transfer','철거 비품 이관표:104호 열쇠는 후면 건조 마당 열쇠 인계함으로 이동. 공동 세탁실 뒤 출입문을 이용. 관리인 공용 열쇠로 인계함 개방.');say('서하','104호 열쇠를 건조 마당으로 옮겼구나. 세탁실 뒤로 나가면 인계함이 있을 거야.');return;}if(!routeGate(state,action)){say('서하','작은 열쇠 구멍… 이 비품함도 잠가 뒀구나.\n예전에 공용 열쇠로 열었던 것 같은데…');return;}if(!state.bag.includes('unit104Key'))pickup('unit104Key');say('104호 열쇠 표찰','「임시 문서실104호. 11월3일 사용 후 관리인에게 반납.」\n함께 접힌 문서실 인수표: 이용자 서윤(주간 서무 보조), 용도 점검 사진·입주민 민원 자료 정리.\n서윤이 서류를 정리하던 방이야. 관리실 열쇠와 달리 이 열쇠는 퇴근할 때 반납했구나. 자료가 남아 있다면, 왜 거기에 있는지도 알 수 있어.');return;}
 if(action==='wax'){if(state.flags.hiddenWaxOpen){say(o.name,'떼어 낸 밀랍과 서명이 이어지는 봉투. 보관함 열쇠는 이미 챙겼다.');return;}if(!routeGate(state,action)){say(o.name,o.description+'\n굳은 밀랍을 잡아당기면 봉투와 서명도 찢어질 것 같다.');return;}
 say('서하','내가 아는 서윤의 봉인 방식이야. 밀랍만 데워 들어 올리면 서명과 종이는 남길 수 있어.',[['라이터로 밀랍만 데운다',()=>{closeDialog();sound.effect('lighter');scene.waxHeat={x:o.x,y:o.y,until:performance.now()+1500};state.flags.hiddenWaxOpen=true;pickup('archiveKey');addNote('wax-packet','서윤이 서명해 봉한 열쇠 봉투. 밀랍만 데워 봉투와 서명을 보존했다.');say('서하','서명은 이어져 있어. 봉투 속의 작은 열쇠… 저 금속 보관함의 열쇠겠지.');}],['손을 뗀다',closeDialog]]);return;}
 if(action==='cabinet'){if(!routeGate(state,action)){say(o.name,'보관함 표찰에 「점검 사진 원본」이라고 적혀 있다. 손잡이 아래 작은 열쇠 구멍. 옆 밀랍 봉투에 「사진함 열쇠」라고 적혀 있다.');return;}
 if(!state.bag.includes('inspectionPhotos')){state.flags.hiddenBoxOpen=true;pickup('inspectionPhotos');addNote('104-photos','11월3일18:20 서윤 촬영.임시 문서실 인수표의 날짜와 필름 번호가 일치한다. 피난 방향의 수동 해제 장치를 막은 불법 추가 빗장이 보인다. 사진은 화재 전 상태이며23:47 실제 조작자를 증명하지 않는다.');}
 say('서하','서윤이가 직접 찍은 거네. 불나기 전부터 빗장이 달려 있었어. 사진이랑 내 접수증, 녹음까지 같이 가져가자.');return;}
}
function showRoster(){
 eventActive=true;keys.clear();const modal=$('roster-modal');modal.hidden=false;modal.classList.toggle('restored',!!state.flags.rosterRestored);$('roster-rows').replaceChildren();
 for(const row of ROSTER){const tr=document.createElement('tr');for(const text of row){const td=document.createElement('td');td.textContent=text;tr.append(td);}$('roster-rows').append(tr);}
 $('roster-fragment').textContent=state.flags.rosterRestored?ROSTER_FOOT:'';$('roster-take').hidden=!state.flags.rosterRestored||state.bag.includes('restoredRoster');$('roster-close').focus();sound.effect('paper');
}
$('roster-take').onclick=()=>{if(!state.flags.rosterRestored)return;if(!pickup('restoredRoster'))return;state.bag=state.bag.filter(k=>k!=='rosterScrap');state.flags.rosterTaken=true;$('roster-modal').hidden=true;eventActive=false;canvas.focus();};
$('roster-close').onclick=()=>{$('roster-modal').hidden=true;eventActive=false;canvas.focus();};
const threadWrap=new ThreadWrap();
function useThread(item,part){
 if(!started||traveling||eventActive)return;const error=threadWrap.start(state,item,part);if(error){toast(error);return;}if(dialog)closeDialog();if(phone)closePhone();keys.clear();state.running=false;toast(bodyState(state).arms>=2?'실이 빈 소매를 타고 감겨 올라온다… 움직이면 풀릴 것 같아.':'실을 감는다… 움직이면 풀린다.');
}
function quickThread(){useThread(state.bag.find(isRecoveryItem),bodyState(state).leg?'leg':'arm');}

// Dialogue contains only what is heard. Descriptions stay in the inspection record.
function shadowConversation(lines,actions){
  const play=i=>say(lines[i][0],lines[i][1],i+1===lines.length?actions:[['계속',()=>play(i+1)]]);
  play(0);
}
function openFieldCase(o,choice){
 if(pickupBlocked(state)&&['wrenchDrawer','cassette','carbon','nameplate','whiteThread','returnCharm'].includes(o.caseAction)){
  say('서하','손전등을 내려놓아야 집을 수 있어.');return;
 }
 const result=fieldCaseAction(state,o.caseAction,choice);if(!result)return;
 if(result.item&&!pickup(result.item))return;
 if(result.remove)state.bag=state.bag.filter(id=>id!==result.remove);
 if(result.enterHouse){
   closeDialog();
   sound.effect('shadowKnock',.65);
   startExplorationShot({kind:'crossThreshold',focus:o.id,sound:'stepWater0'});

   return;
 }
 if(result.release){
   closeDialog();
   startExplorationShot({kind:'shadowRelease',focus:o.id,shadow:true,ritualRelease:true,line:result.line,sound:'shadowKnock'});
   return;
 }
 if(result.replay||choice==='listen'){
   closeDialog();
   const playback=sound.playVoice('r24-intercom');
   showEvent('caseReplay','2024년 11월 4일 · 설비 전실 내선 R-24','카세트 재생 중',()=>{
     state.flags.fieldCasePlayed=true;
     openFieldCase(o);
   },playback);

   return;
 }
 if(result.note){addNote(result.note,result.line);sound.effect('paper',.45);}
 if(result.observation)addNote(result.observation.id,result.observation.text);
 if(result.item==='caseNameplate'&&!state.flags.shadowPlateEcho){
   state.flags.shadowPlateEcho=true;
   pendingEvent=()=>startExplorationShot({kind:'shadowPlateEcho',focus:'survey-archive',shadow:true,sound:'shadowKnock',
     line:'…서윤아, 거기 있어? 한 번만 더 두드려 봐.'});
 }
 if(result.sound)sound.effect(result.sound,.7);
 if(o.caseAction==='audio'&&state.flags.fieldCasePlayed){
   say(result.title,result.line,[['R-24 다시 듣기',()=>openFieldCase(o,'listen')],['재생기에서 물러난다',closeDialog]]);
   return;
 }
 const actions=result.choices?.map(([label,value])=>[label,()=>openFieldCase(o,value)]);
 if(actions)actions.push(['잠시 물러난다',closeDialog]);
 if(result.voices){
   const lines=[...result.line.matchAll(/“([^”]+)”/g)].map((m,i)=>[result.voices[i],m[1]]);
   if(lines.length===result.voices.length){
     if(!result.note)addNote('gate-'+(choice||result.choices?.[0]?.[1]||'echo')+(state.flags.shadowHouseEscaped?'-return':''),result.line);
     if(o.caseAction==='chair')lines.unshift(['서하','잠깐… 저 의자, 아까는 벽을 보고 있었잖아.']);
     shadowConversation(lines,actions);return;
   }
 }
 say(result.title||o.name,result.line,actions);
}

function interact() {
  if(lastRoom){roomKnock();return;}
  if (eventActive || dialog || phone || !started || traveling || threadWrap.active) return;
  if (state.hidden) {
    hide();
    return;
  }
  if (!nearest) return;
  const o = nearest,
    id = o.id;
  if(['relay-final-receiver','relay-duty-intercom'].includes(o.id)&&state.flags.relayExported&&!state.flags.relayRedacted&&!state.flags.relayClosure){openFinalAnswer();return;}
  if(['entry-intercom','relay-duty-intercom'].includes(o.id)&&callFor(state,o.id)){answerPhone(o);return;}
  const handling=o.caseAction==='threshold'&&state.flags.shadowNameHung&&!state.flags.shadowLatchHeld||o.equipment||o.memento||o.recoveryItem||o.routeAction&&!o.routeAction.startsWith('entry')&&o.routeAction!=='roster'||o.recordRoute||o.partialExport||o.pumpLog||o.lostbox||o.fixture==='fuse-source'||o.exploreAction&&o.exploreAction!=='laundryDrain'||o.storySupply||o.hiddenClue||['lighter','rosterPiece','keybox','wax'].includes(o.routeAction)||o.collectible||['locker','flashlight','fuse','archive','shoe','desk','archive-original'].includes(o.id);if(handling&&pickupBlocked(state)){say('서하','남은 손에 손전등을 쥐고 있어. R로 내려놓고 집어야 해.');return;}
  if(canReleaseWasher(state,o,enemy.active||!!pursuerTrail)){state.flags.washerReleased=true;closeDialog();startExplorationShot({kind:'washerRelease',focus:o.id,line:'머리만… 떨어졌어. 나를 보고 있어. 빨리 여기서 벗어나야 해!',sound:'scrape',washerRelease:true});return;}
  if(o.ambient){o.wait=3;say('서하','저기요…',[['대답을 기다린다',()=>say('낯선 그림자',crowdLine(state.map,o.crowdIndex,state.flags.npcScreamHeard))]]);return;}
  const secret=secretDiscovery(state,o);if(secret){if(secret.sound)sound.effect(secret.sound);say('서하',secret.line);return;}
  if(o.falseGate||o.surveyCopy){inspectReflection(o);return;}
  if(surveyLocked(state,o)||state.map==='subsidence'&&!state.flags.surveyStone&&
      (o.caseAction==='level'||o.caseAction==='stone'&&state.flags.surveyViewed)){
    if(o.to&&!state.bag.includes('adjustableWrench')){
      const route=state.map==='rearCourt'?'건조 마당 북쪽 점검계단 ↓':'설비 전실 남쪽 문 → 보일러실 → 인계 전실 →';
      say('점검문 · 봉인 철판','육각 볼트 네 개가 녹슬어 단단히 붙었다. 손으로는 꿈쩍도 하지 않는다.\n\n철판 한쪽에 공구 반납 안내가 붙어 있다.\n「'+route+' 후면 점검실. 몽키 스패너는 북쪽 정비 작업대 서랍에 반납할 것.」');
      return;
    }
    if(pickupBlocked(state)&&o.to){say('서하','스패너를 돌리려면 손전등부터 내려놔야겠어.');return;}
    inspectSurvey(state,o,{scene,sound,say,close:closeDialog,finish:finishTyping,record:addNote,complete:()=>{
      if(o.to){
        sound.effect('fireDoorClose',.65);
        say('점검문','마지막 볼트가 바닥에 떨어졌다. 문 건너편에서도 똑같이 쇳조각 하나가 구른다.',[
          ['철판을 밀고 들어간다',()=>{closeDialog();transition(o.to,o.spawn,o);}],
          ['물러난다',closeDialog]]);
      }else openFieldCase(o);
    }});
    return;
  }
  if(o.caseAction){openFieldCase(o);return;}
  if(o.ondol==='shoes'){
    say(o.name,state.flags.houseWick?'아까는 방을 향해 있던 신발이 마당을 향해 있다. 신발 안에서 물이 흘러나온다.':'신발코가 방 안을 향해 있다. 바깥은 온통 진흙인데 밑창에는 흙 한 점 묻어 있지 않다.');
    return;
  }
  if(o.id==='house-wick'){
    if(state.flags.houseWick||state.flags.shadowHouseLooped){
      say(o.name,'등잔을 치운 자리만 동그랗게 말라 있다.');
      return;
    }
    state.flags.houseWick=true;
    sound.effect('lighter');
    addNote('house-wick','창가의 놋등잔 밑에 새긴 글. 「어머니, 물이 차면 대문에 불을 걸어 둘게요. 그 불 보고 나오세요.」');
    say('서하','“어머니, 물이 차면 대문에 불을 걸어 둘게요. 그 불 보고 나오세요.”\n\n복례 할머니 자식이 새긴 글인가 봐. 불을 걸어 주겠다더니… 등잔이 아직도 방 안에 있네.\n\n…내가 걸어 드릴게요.');
    return;
  }
  if(o.houseBasin){
    state.flags.shadowBasinSeen=true;
    say(o.name,state.flags.shadowHouseLooped?'물이 가득 차 있다. 손을 가까이 대니 손등이 거꾸로 비쳤다.':'돌확은 비어 있다. 안쪽에 남은 흙이 바싹 말라 있다.');
    return;
  }
  if(o.housePaper){
    state.flags.shadowPaperSeen=true;
    say(o.name,state.flags.shadowHouseLooped?'종이 뒤에서 손가락 세 개가 차례로 자리를 비켰다.':(state.flags.houseWick?'창호지에 내 그림자가 비친다. 등잔을 내렸다. 그림자는 아직도 두 손으로 불을 감싸고 있다.':'내가 한 걸음 물러서자 창호지에 비친 그림자가 한 걸음 다가왔다.'));
    return;
  }
  if(o.shadowEntry){
    if(canFollowShadow(state,o)&&!enemy.active&&!pursuerTrail)enterShadowDoor();
    else if(!state.flags.shadowTrailSeen&&!enemy.active&&!pursuerTrail&&nearShadowDoor(state,o,105))startStoryShot('shadowWall');
    else say('서하',o.description);
    return;
  }
  if(o.exploreSealed){say('서하',o.exploreSealed);return;}
  if(o.exploreAction){const r=explorationAction(state,o);if(r){
   if(r.drain){startExplorationShot({kind:'laundryDrainView',focus:'laundry-lost-property',sound:'laundryDrain',line:r.line});return;}
   if(r.item)pickup(r.item);if(r.sound)sound.effect(r.sound);if(r.item==='courtSlip')addNote('courtSlip',r.line);
   say('서하',r.item&&isRecoveryItem(r.item)?discoverThread(state)||r.line:r.line);
  }return;}
  if(o.storySupply){
   const repair=()=>{if(replaceWetLight(state)){sound.effect('flashlightOn');say('서하','밀봉을 뜯어 작업등을 켰다. 젖은 손전등 대신 이걸 쓰자.');}};
   if(!state.flags.storySupplyTaken){state.flags.storySupplyTaken=true;pickup('spareLight');}
   say('서하',state.flags.flashlightBroken?'밀봉된 작업등은 젖지 않았어. 이걸로 바꿀 수 있어.':'절연 장갑 옆에 포장된 작업등이 있어. 하나 챙겨 두자.',[...(state.flags.flashlightBroken&&state.bag.includes('spareLight')?[['젖은 손전등을 예비 작업등으로 교체한다',repair]]:[]),['안전함을 닫는다',closeDialog]]);return;
  }
  if(o.storyFloorHatch){if(state.flags.storyArchiveAlarm&&state.flags.storyProtectRecord&&!state.flags.storyDrainEscaped){startStoryShot('floorFall');return;}say('서하',o.description+(state.flags.storyHelpWitness?'\n미정 씨가 이쪽 대신 옆 점검 계단으로 오라고 했어.':''));return;}
  if(o.storyAction){const r=storyAction(state,o.storyAction);if(r){if(r.sound)sound.effect(r.sound);if(r.pursuit)startStoryShot('drainPursuit');else say('서하',r.line);}return;}
  if(o.routeAction){routeInteract(o);return;}
  if(o.hidden104){open104(o);return;}
  if(o.hiddenClue){hiddenClue(o);return;}
  if(o.memento&&!o.lostbox&&!state.bag.includes(o.memento)){const memory=MEMENTOS[o.memento];say(o.name,o.description||'가구 틈에 오래된 종이가 끼어 있다.',[['작은 보관물을 따로 살펴본다',()=>{if(collectMemento(state,o.memento)){if(o.memento==='memoryScript'&&!state.flags.relayTrapSeen)state.flags.relayTrapPending=true;sound.effect('paper');say('서하',mementoText(memory));}}],['그대로 둔다',closeDialog]]);return;}
  if(o.recordRoute){if(!state.bag.includes('relayCopy')){say('서하','어떤 통화가 빠졌는지 먼저 파일 번호를 확인해야 해.');return;}if(state.bag.includes('relayExport')){say('서하','이미 챙긴 증거 매체의 봉인은 여기서 바꾸지 않겠어.');return;}say('서하',o.description,[['이 방식으로 기록을 챙긴다',()=>{if(!chooseRecordRoute(state,o.recordRoute)){say('서하','전체 원본으로 봉인한 기록을 다시 골라 빼고 싶지는 않아.');return;}addNote('route-'+o.recordRoute,o.description);sound.effect('paper');say('서하',o.recordRoute==='A'?'내 목소리도 빼지 않을 거야. 원본을 끝까지 듣고 이 봉투에 같이 넣자.':'정우가 잠금을 유지했다는 부분만 있으면… 내가 직접 잠근 건 아니라는 걸 보일 수 있어. 관리카드로 편집실부터 가자.');}],['봉투에서 손을 뗀다',closeDialog]]);return;}
  if(o.partialExport){if(state.bag.includes('relayExport')){say(o.name,'이미 봉투에 넣은 기록은 바꿀 수 없다.');return;}if(!state.flags.routeB){say('서하','부분 사본 편집용 관리카드가 없다.');return;}say('부분 사본 발급','정우의 잠금 기록만 복사한다. 내 취소 통화와 318번은 빠진다. 봉투를 닫으면 내용을 바꿀 수 없다.',[['잠금 이력 사본만 챙긴다',()=>{if(!pickup('relayExport'))return;state.flags.relayRedacted=true;state.flags.relayExported=true;addNote('relay-export','정우의 기록만 챙겼다. 내 전화는 봉투에서 뺐다.');enemy.reset();pursuerTrail=null;huntDelay=0;say('서하','정우의 기록만 들어 있는 사본. 원본을 더 확인할 수도 있었지만… 지금은 이걸로 나가겠어.');}],['아직 복사하지 않는다',closeDialog]]);return;}
  if(o.trapRelease){if(!state.flags.relayTrapActive){say(o.name,'기계식 잠금 해제 손잡이. 정상 위치에 놓여 있다.');return;}if(!releaseLock(state)){say('서하','손잡이가 버티고 있어. 밖에서 누르는 힘이… 두드리는 소리가 멎으면 다시 당겨 보자.');return;}sound.effect('door');scene.cinematicFocus=null;say('서하','손잡이가 돌아갔어. 나가자… 문 밖의 소리가 또 가까워지기 전에.');scene.focus=MAPS[state.map].objects.find(o=>o.id==='relay-quiet-inner-door');return;}
  if(o.internalDoor){
    if(o.storyGate){say('서하','안쪽 레버에 물린 수문이야. 동쪽 조작실에서 움직여야 해.');return;}
    if(o.storyKey&&!state.bag.includes(o.storyKey)&&!state.flags.relayIncoming){say('서하','대조실 비품 열쇠… 접수 원본 인수 봉투에 같이 보관했었지. 서쪽 원본부터 확인하자.');return;}
    if(state.flags.relayTrapActive&&TRAP_DOORS.includes(o.id)){say('서하','잠겼어. 밖에서 누가 잡고 있는 것 같아. 방 안에 비상 해제 손잡이가 있어야 하는데…');return;}
    if(performance.now()-lastDoorAction<650)return;
    const open=state.flags['open_'+id]??!!o.defaultOpen;
    if(open&&Math.abs(state.x-o.x)<o.w+7&&Math.abs(state.y-o.y)<o.h+5){toast('문에서 한 걸음 비킨 뒤 닫아야 한다.');return;}
    lastDoorAction=performance.now();state.flags['open_'+id]=!open;
    if(open&&enemy.active)enemy.repath=0;
    sound.effect(o.doorType==='fire'?(open?'fireDoorClose':'fireDoor'):(open?'doorClose':'door'));toast(o.name+(open?'을 닫았다.':'을 열었다.'));return;
  }
  if(o.id==='shadow-archive-access'&&state.bag.includes('returnCharm')){
    say('서하','손잡이 옆에 종이를 떼어 낸 자국이 있어. 서윤이가 그린 화살표가 이쪽을 가리켰지.',[
      ['귀로부를 붙이고 철문을 연다',()=>{
        if(state.flags.charmPlaced)return;
        state.flags.charmPlaced=true;
        state.bag=state.bag.filter(item=>item!=='returnCharm');
        addNote('charm-placed','낡은 철문에 귀로부를 붙였다. 종이가 안쪽으로 빨려 들어가더니 문 너머에서 빗소리가 났다.');
        sound.effect('paper');
        closeDialog();
        transition(o.to,o.spawn,o);
      }],
      ['그냥 문을 연다',()=>{closeDialog();transition(o.to,o.spawn,o);}],
      ['잠시 물러난다',closeDialog],
    ]);
    return;
  }
  if (o.to) {
    if(state.map==='subsidence'){
      // The inner release bar drops the exterior brace, even on a legacy save.
      const outside=o.to==='rearCourt'?'court-pump-door':'survey-access';
      if(!state.flags['unbolted_'+outside]){
        state.flags['unbolted_'+outside]=true;
        sound.effect('caseSwitch',.7);
        toast('안전 손잡이를 밀자 바깥 철판이 떨어졌다.');
      }
    }
    const locked=explorationGate(state,o);if(locked){sound.effect('puzzleTurn',.3);say('서하',locked);return;}
    if(storyExitBlocked(state,o)){say('서하','천장 부재가 내려앉았어. 위에서 계속 물이 새고 있어… 이 문으로 밀고 들어가면 안 돼. 동쪽 점검 통로를 봐야 해.');return;}
    if(o.requires==='relayShortcut'&&state.flags.routeB&&state.bag.includes('editPass')&&!state.flags.relayShortcut){state.flags.relayShortcut=true;sound.effect('drawer');toast('편집 관리카드로 연결문 잠금을 해제했다.');}
    if(o.requires&&!state.bag.includes(o.requires)&&!state.flags[o.requires]){
      say(o.name,({relayBadge:'기록동 출입증이 필요하다. 서쪽 접수실의 인계대 서랍을 확인하자.',relayCopy:'회신 대조 사본이 필요하다. 기록동 색인 단말에서 누락된 파일 번호를 찾아야 한다.',relayPower:'비상 회선이 꺼져 있다. 냉각 밸브 개방 → 기존 입력 분리 → 비상 회선 투입을 마쳐야 한다.',relayShortcut:'송출층 안쪽에서 잠긴 연결문이다. 반대편으로 돌아가 내부 빗장을 열어야 한다.'})[o.requires]);return;
    }
    if(o.unlockShortcut){state.flags.relayShortcut=true;toast("내부 빗장을 밀어 접수동 연결문을 열었다.");}
    if(o.id==='house-crossing'){
      if(!state.flags.shadowHouseLooped){
        if(!state.flags.houseWick){
          say('서하','문고리에 그을음이 묻었어. 여기 걸려 있던 등잔… 마당 왼쪽 방에 불빛이 보였는데.');
          return;
        }
        if(state.flags.charmPlaced)addNote('charm-found','설비실에 두고 온 귀로부가 대문에 붙어 있었다. 서윤의 연필 자국까지 그대로였다.');
        sound.effect('doorClose',.75);
        addNote('house-lantern','대문에 등잔을 걸었다. 문을 여는 순간 내 등 뒤에서 누가 소매를 잡았다. 「같이 가.」');
        state.flags.shadowHouseLooped=true;
        state.flags['seen_house-crossing']=true;
        keys.clear();state.running=false;
        [state.x,state.y]=houseEntry.map(n=>n*32);
        scene.begin(state,worldFor(state));
        updateSound();
        sound.effect('stepWater0',.7);
        shadowConversation([['서하','…아까 그 마당이잖아. 분명 대문을 넘었는데.'],['한복례','얘야, 나도 좀 데려가.'],['서하','할머니, 저기 등잔 보이세요? 제 소매 꼭 잡고 계세요. 이번엔 같이 가요.']]);
        return;
      }
      state.flags.shadowHouseEscaped=true;
      addNote('shadow-house-crossing','옛집 대문을 열자 다시 같은 뒷마당이었다. 빈 돌확에 물이 차 있었고, 마루 아래에서 발소리가 따라왔다. 두 번째로 대문을 열었을 때 비로소 설비 전실로 돌아왔다.');
    }

    state.flags["seen_"+id]=true;
    transition(o.to, o.spawn, o);
    return;
  }
  if(enemy.active&&enemy.mode==='chase'&&!o.hide&&!o.barrier){toast('지금은 조사할 수 없다. 먼저 따돌려야 한다.');return;}
  if(o.deductionStation){say('서하','빈 검토용 탁자야. 가져온 기록은 휴대폰에 찍어 뒀어.');return;}
  if(o.pumpLog){pickup('pumpLog');addNote('pump-operation','월계아파트 B1 배수펌프 원격 운전 원장: 2023.11.04 / 23:40–23:50 정지. 소음 발생 시각에도 해당 펌프는 운전하지 않았다.');sound.effect('paper');say(o.name,'월계아파트 지하 배수펌프 · 화재 당일 운전 기록\n[[23:40–23:50  정지]]\n\n도현이 복도에서 소리를 들은 시각과 대조해 볼 수 있다.',[...challengeActions('dohyun'),['원장을 챙긴다',closeDialog]]);return;}
  if(o.covertDrawer){say(o.name,state.bag.includes('auditMemo')?'숨김 전 탄소 사본은 이미 챙겼다.':'해린의 수정 전 수신 목록이 보이는 봉투. 개인 인계 서랍이다.',state.bag.includes('auditMemo')?undefined:[['몰래 봉투를 꺼낸다 · 손재주 판정',()=>openCheck('theft')],['해린에게 사본을 요청한다 · 설득 판정',()=>openCheck('request','해린')],['손을 뗀다',closeDialog]]);return;}
  if(o.lostbox){if(investigationState(state).gear.includes('watch')){say(o.name,'점검용 시계의 천 주머니와 인수표가 남았다.',o.memento&&!state.bag.includes(o.memento)?[['천 주머니의 보관 쪽지를 펼친다',()=>{collectMemento(state,o.memento);say('서하',mementoText(MEMENTOS[o.memento]));}],["돌아간다",closeDialog]]:undefined);return;}say(o.name,'분실물 인수표에 점검용 손목시계가 표시돼 있다. 작은 잠금쇠가 걸려 있다.',[['걸린 잠금쇠를 푼다 · 손재주 판정',()=>openCheck('lostbox')],['손을 뗀다',closeDialog]]);return;}
  if(o.contactClue){
   state.flags[o.contactClue]=true;addNote(o.id,o.description);sound.effect('paper');scene.inspect(o);say('서하',o.description);return;
  }
  if(o.testContact||o.equipment==='tester'&&!state.flags.relayTesterUnlocked){
   const blocked=contactRequirements(state);if(blocked){say('서하',blocked);return;}if(state.flags.relayTesterUnlocked){say('서하','시험은 끝났어. 같은 회로를 다시 켤 이유는 없어.');return;}
   closeDialog();eventActive=true;keys.clear();contactPanel.open(state);return;
  }
  if(o.equipment){const r=investigationState(state);if(!r.gear.includes(o.equipment)){r.gear.push(o.equipment);sound.effect('item');addNote('equipment_'+o.equipment,EQUIPMENT[o.equipment].description);}say(o.name,EQUIPMENT[o.equipment].description+'\n휴대폰의 장비 앱에서 부위에 맞게 장착할 수 있다.');return;}
  if (o.hide) {
    if(state.flags.chapter2&&!enemy.active){say(o.name,o.description,[['위치를 기억한다',()=>{rememberHide(worldFor(state),state,o);closeDialog();toast('은신처 위치를 기억했다. 미니맵에 작은 원으로 표시했다.');}],['안쪽을 확인한다',()=>{closeDialog();nearest=o;hide();}]]);return;}
    hide();
    return;
  }
  if (o.barrier) {
    if (enemy.active) {
      enemy.stunned = 3.8;
      sound.effect("thud");
      state.flags["seen_" + id] = true;
      toast("방화문을 닫았다. 잠깐 시간을 벌었다.");
    } else say(o.name, o.description);
    return;
  }
  if (enemy.active && enemy.mode === "chase") {
    toast("지금은 조사할 수 없다. 먼저 따돌려야 한다.");
    return;
  }

  if(o.id==='relay-yard-bench'&&!state.flags.gearTutorialLearned){if(pickupBlocked(state)){say('서하','확대경을 집으려면 남은 손을 비워야 해. R로 손전등을 내려놓자.');return;}state.flags.gearTutorialLearned=true;const r=investigationState(state);if(!r.gear.includes('lens'))r.gear.push('lens');say('서하','장갑 옆에 비품 확대경이 있어. 작은 글씨를 볼 때 쓰던 거야.\n[[휴대폰 → 장비 → 손]]에서 장착하면 관찰할 때 도움이 되겠어. 조사는 장비를 챙긴 뒤 해 보자.');return;}
  if(o.id==='relay-yard-bench'){scene.inspect(o);say(o.name,o.description,[['물건을 자세히 조사한다 · 관찰 판정',()=>openCheck('parking')],['돌아가기',closeDialog]]);return;}
  if(o.npc){talkResident(o);return;}
  scene.inspect(o);
  state.flags["seen_" + id] = true;
  if(o.chapterAction){openRelayAction(o);return;}
  if(o.recoveryItem){const item=collectRecovery(state,o),first=item&&discoverThread(state);say(first?'서하':o.name,first||(item?'포장 천 사이에서 작은 실타래를 챙겼다. 실 끝이 그림자 쪽으로 당겨진다.':'천과 포장지만 남아 있다. 실타래는 이미 챙겼다.'));if(item){sound.effect('paper');toast('매듭실을 챙겼다.');}return;}
  if(o.collectible){
    if(!state.bag.includes(o.collectible)){
      pickup(o.collectible);addNote(o.collectible,o.description);
      say(o.name,o.description+'\n\nTab → 소지품·기록에서 다시 확인할 수 있다.');
    }else say(o.name,'챙긴 문서는 휴대폰의 기록 앱에 남아 있다.\n'+o.description);
    return;
  }
  if(o.fixture==='curtain'){
    const open=state.flags['curtain_'+id]??o.decor===1;state.flags['curtain_'+id]=!open;
    say(o.name,(open?'커튼을 천천히 닫았다. 창에 비치던 방 안의 모습이 천 뒤로 사라진다.':'커튼을 조금 걷었다. 바깥은 어둡고, 창에는 내 뒤의 방만 비친다.')+'\n'+o.description);return;
  }
  if(o.fixture==='mirror'){
    openMirror(o);
    return;
  }
  switch (id) {
    case "flashlight":
      if(!state.bag.includes('flashlight')){
        pickup('flashlight');state.flashlight=true;
        addNote('flashlight','미정의 인수표: 손전등은 충전대에 두었습니다. 서윤의 메모와 유품 통지서는 바로 옆 접수대에 있습니다.');
        say('접수대의 손전등','충전대에서 손전등을 꺼냈다. 스위치를 누르자 좁은 빛이 켜진다.\nF로 켜고 끌 수 있다. 빛은 그에게 내 위치를 알린다.\n옆의 통지서와 101호 신발장부터 확인하자.');
      }else say('빈 충전대','손전등은 이미 챙겼다. F로 켜고 끌 수 있다.');
      break;
    case "notice":
      addNote(
        "notice",
        "철거 공지: 11월 4일, 모든 입주 기록 폐기. 관리실 보관함은 정전 시 잠긴다.",
      );
      say(
        "철거 안내문",
        "11월 4일. 오전 여섯 시 철거 예정.\n「남겨진 물품은 관리실에 보관합니다.」\n아래에는 내 이름이 적혀 있다. 서하.",
      );
      break;
    case "shoe":
      if (state.bag.includes("key")) {
        say(
          "열린 신발장",
          "열쇠를 꺼낸 자리만 밝게 남아 있다.\n신발 한 짝이 조금 돌아가 있다. 방금 내가 건드렸던가.",
        );
        break;
      }
      sound.effect("drawer");
      pickup("key");
      say(
        "서하",
        "아, 여기 있었네. 관리실에서 쓰던 내 서랍 열쇠야. 서윤이가 또 잊어버리면 여기 보라고 써 놨네…",
      );
      break;
    case "desk":
      if (!state.bag.includes("key")) {
        say(
          "관리인의 책상",
          "책상 서랍이 잠겨 있다. 손잡이에 「101」이라고 적혀 있다.",
        );
        break;
      }
      state.flags.desk = true;
      if(!state.bag.includes('serviceKey'))pickup('serviceKey');
      addNote('desk',lockerMemo);
      say('관리인의 메모',lockerMemo+'\n서랍에는 퇴거한 102·103호와 관리인 비품함에 쓰던 공용 열쇠가 있다.');
      break;
    case "calendar": {
      const clue=calendarClue(state);
      addNote('calendar',clue);
      say('벽에 걸린 달력',clue);
      break;
    }
    case "records":
      addNote('records',STORY.records);say('사고 처리 기록철',STORY.records);
      break;
    case "box":
      if (state.bag.includes("fuse") || state.flags.power) {
        say(
          "공구 상자",
          "뚜껑을 열어 둔 상자. 퓨즈가 있던 홈은 비어 있다.\n가져갈 수 있는 것은 더 없다.",
        );
        break;
      }
      if(lowerLightForPickup(state))toast('손전등을 내려놓고 공구함을 연다.');
      if(!collectFuse(state,o)){say(o.name,'공구함을 살펴보지만 꺼낼 수 있는 퓨즈가 없다.');break;}
      sound.effect('item');scene.burst(o.x,o.y,'spark');toast('예비 퓨즈 획득 · 공구함의 흰 트레이가 비었다.');
      say(
        "공구 상자",
        "열린 공구함의 흰 트레이에서 유리관 퓨즈 하나를 꺼냈다.\n「24V 비상 제어 회로 — 전기실 벽면 홀더용」.\n전기를 되살리면 유품과 마지막 녹음을 확인할 수 있다.",
      );
      break;
    case "power":
      if (state.flags.power) {
        say("분전반", "전류가 낮게 울린다. 관리실과 방송실 회로가 살아 있다.");
        break;
      }
      if (!canRepair(state,o)) {
        say("분전반", "퓨즈 하나가 비어 있다.\n열린 덮개 안의 두 금속 클립 사이가 비어 있다.\n같은 유리관 퓨즈는 서쪽 창고의 열린 공구함에 보관한다.");
        break;
      }
      eventActive=true;keys.clear();state.running=false;sound.crowdLevel(0);
      scene.startFuse(o,()=>{
        eventActive=false;if(!repair(state,o))return;
      sound.effect("thud");
      state.stamina=100;
      toast("전력 복구 · 방송 장치가 켜졌다");
      scene.burst(o.x,o.y-38,"spark");
      scene.impact();
      huntDelay = 0;
      forcedCue = "panic";
      say(
        "서하",
        "불 들어왔다. 잠깐… 복도 끝에서 뭐가 움직였는데?",
      );
      });
      break;
    case "locker":
      if (state.flags.locker) {
        if(!state.bag.includes('receipt')){pickup('receipt');addNote('receipt',STORY.receipt);say('보관함 안쪽의 접수 서류',STORY.receipt);break;}
        say(
          "전자 보관함",
          "보관함은 비어 있다. 그 안에 있던 것은 이제 내 손에 있다.",
        );
        break;
      }
      if (!state.flags.power) {
        say(
          "전자 보관함",
          "표시창이 꺼져 있다. 설비실의 전력을 복구해야 한다.",
        );
        break;
      }
      say(
        "전자 보관함",
        "네 자리 비밀번호를 입력하세요.\n수집한 단서는 휴대폰의 기록 앱에 남아 있다.",
        [],
      );
      {
        const input = document.createElement("input");
        input.inputMode = "numeric";
        input.maxLength = 4;
        input.placeholder = "0000";
        input.setAttribute("aria-label", "보관함 네 자리 비밀번호");
        const b = document.createElement("button");
        b.textContent = "열기";
        const submit = () => {
          if (unlock(state, input.value) === "ok") {
            sound.effect("fireDoor");
            forcedCue = "evidence";
            say(
              "서하",
              "이 서명… 내 거야. 내가 문이 열렸다고 했어.",
            );
            addNote(
              "evidence",
              "보관함: 원본 접수증, 녹음테이프, 철거 전 입주 기록. 신고 취소자에 내 이름이 있다.",
            );
          } else {
            sound.effect("thud");
            input.value = "";
            input.placeholder = "다시";
            input.setAttribute("aria-invalid", "true");
            toast("번호가 맞지 않습니다.");
            input.focus();
          }
        };
        b.onclick = submit;
        input.onkeydown = (e) => {
          if (e.key === "Enter") submit();
        };
        const back = document.createElement("button");
        back.textContent = "돌아가기";
        back.className = "secondary";
        back.onclick = closeDialog;
        $("dialog-actions").append(input, b, back);
        input.focus();
      }
      break;
    case "shutter-control":
      if(!state.flags.power){say("셔터 비상 제어반","비상 회로가 죽어 있다. 지하 분전반을 먼저 복구해야 한다.");break;}
      if(state.flags.shutterOpen){say("셔터 비상 제어반","복귀 표시등이 켜져 있다. 1층 현관 셔터는 올라가 있다.");break;}
      state.flags.shutterOpen=true;
      sound.effect("shutter");
      addNote("shutter","방송 조정실 비상 제어반으로 현관 셔터를 수동 복귀했다. 출구는 1층. 기록을 남길지는 내가 결정한다.");
      say('서하','아래에서 모터 소리 났어. 현관 셔터가 열린 건가? 원본 챙겨서 내려가 보자.');
      break;
    case "player":
      if (!state.flags.power) {
        say("카세트 플레이어", "전원이 들어오지 않는다.");
        break;
      }
      if (!state.bag.includes("tape")) {
        say(
          "카세트 플레이어",
          "빈 테이프 데크.\n관리실에 보관된 녹음이 있다면 재생할 수 있겠다.",
        );
        break;
      }
      if(!firstListening(state)){playFirstTape();break;}
      state.stamina=100;
      addNote('tape',STORY.firstTape);
      pendingEvent=()=>showEvent('memory','잘린 녹음','23시 43분 뒤의 일분이 빠져 있었다.');
      forcedCue='memory';huntDelay=2;scene.impact();scene.haunt('확인했다고 말했잖아');
      playFirstTape();
      break;
    case "mirror":
      say(
        "꺼진 모니터",
        state.flags.power
          ? "화면에는 아무것도 없다. 내 얼굴만 비친다.\n눈을 감았는데, 화면 속의 나는 아직 나를 보고 있다."
          : "유리 표면에 손자국이 여섯 개 남아 있다.",
      );
      break;
    case "photo":
      say(
        "비어 있는 액자",
        "사진은 없다. 유리 아래에 희미한 글씨가 남아 있다.\n「확인했다고 말한 사람은, 문 앞에 없었다.」",
      );
      break;
    case "shelf":
      say(
        "수납장",
        "번호가 지워진 물품 보관 상자들.\n상자 하나에는 내 이름이 두 번 적혀 있다.",
      );
      break;
    case "window":
      say(
        "닫힌 창문",
        "건너편 방의 불이 꺼진다.\n이 건물에는 더 이상 사람이 없다고 했다.",
      );
      break;
    case "exit":
      if (!state.flags.shutterOpen) {
        say(
          "내려온 방화 셔터",
          "철제 슬랫이 출구를 가리고 있다.\n비상 복귀 안내: 지하 전력 복구 → 2층 방송 조정실 수동 제어반.\n셔터 아래에는 안쪽에서 긁힌 손자국이 남아 있다.",
        );
        break;
      }
      showDeparture();
      break;
    default:
      if (id === "home-desk") {
        addNote("home-desk", o.description);
        forcedCue = "memory";
      }
      if (id === "bed-home") addNote("bed", o.description);
      if (id === "bedside") addNote("bedside", o.description);
      if (id === "warning") addNote("survival", o.description);
      say(
        o.name,
        o.description || "오래된 물건. 건드린 자리에 먼지가 흐트러진다.",
      );
      break;
  }
}
function storyScreen(mode){
  sound.stopVoice();
  finishTyping();pendingEvent=null;dialog=false;scene.focus=null;phone=false;phoneApp=null;
  $('dialog').hidden=true;$('phone-modal').hidden=true;$('event-cg').hidden=true;
  eventActive=true;keys.clear();state.running=false;sound.crowdLevel(0);stillness.reset();
  const screen=$('story-sequence');screen.hidden=false;screen.dataset.mode=mode;screen.dataset.shot='0';
  $('story-stamp').hidden=true;$('story-evidence').textContent='';$('story-actions').replaceChildren();
  $('story-art').style.backgroundImage='';return screen;
}
function storyButton(label,fn,disabled=false){
  const b=document.createElement('button');b.textContent=label;b.disabled=disabled;b.onclick=fn;$('story-actions').append(b);return b;
}
function inspectReflection(o){
 const pass=()=>{closeDialog();transition(o.to,o.spawn,o);};
 if(o.id==='reflection-in'){
   sound.effect('omenKnock',.54,.8);
   say('서하','잠깐. 아까 저긴 벽이었잖아. …왜 내가 두드리기도 전에 안에서 대답을 하지?',[
    ['문에서 떨어진다',closeDialog],['발자국을 따라 안으로 들어간다',pass]
   ]);
 }else if(o.id==='reflection-out'){
   pass();
 }else if(o.id==='reflection-level'){
   sound.effect('scrape',.55,-.9);
   say('측량기 너머','렌즈 너머로 아까 그 방이 보인다. 측량기에 눈을 댄 내 뒷모습도.\n\n내가 눈을 떼자, 저쪽의 나는 책상으로 가서 펜을 집었다.');
 }else if(o.id==='reflection-stone'){
   sound.effect('shadowKnock',.75,-.55);
   say('기초석','손바닥 밑에서 세 번. 손을 떼고도 세 번.\n\n돌에 서윤이의 글씨가 새겨져 있다.\n「언니, 내가 나가는 걸 보기 전엔 다 나왔다고 하지 마.」');
 }else if(o.id==='reflection-book'){
   sound.effect('paper',.5);
   say('대피 확인 명부','「골목 끝집　한복례　대피 완료」\n「지하 창고　서윤　대피 완료」\n\n맨 아래 젖은 줄에 내 이름이 번진다.\n「침하 조사 구역　서하　미확인」',[
    ['명부를 덮는다',closeDialog],
    ['내 이름 옆의 빈칸을 살핀다',()=>{
      sound.effect('whisper',.7,.65);
      say('문밖의 목소리','언니, 나 벌써 나왔어. 거기 다 나왔다고 써 줘. 그래야 문을 닫지.',[
        ['펜을 내려놓는다',closeDialog],
        ['펜을 집는다',()=>{
          sound.effect('omenKnock',.85,-.85);
          say('서하','…저 소리, 문 안쪽에서 나잖아. 그리고 나도 아직 여기 있는데.',[
            ['서명하지 않고 돌아선다',closeDialog],
            ['「전원 대피 완료」에 서명한다',emptyHouseEnding]
          ]);
        }]
      ]);
    }]
   ]);
 }
}

// This is a terminal scene with an in-memory retry, never a main-ending save.
let lastRoom=null,collapseLive=false;
function emptyHouseEnding(){
 if(state.map!=='surveyMirror'||eventActive)return;
 closeDialog();eventActive=true;keys.clear();enemy.reset();stillness.reset();
 lastRoom={time:0,cue:0,knock:-1,foot:0,actor:{...state,running:false}};
 $('interaction').hidden=true;$('last-line').hidden=false;
 $('objective').textContent='열린 문으로 돌아간다';
 updateSound();canvas.focus();
}
function roomKnock(){
 const a=lastRoom;
 if(!a||!a.near||a.time-a.knock<.65||a.time>=17)return;
 a.knock=a.time;
 sound.effect(a.time<6.5?'thud':'shadowKnock',.94);
 if(!scene.reduced)scene.shake=.24;
}
function playLastRoom(t,dt){
 const a=lastRoom,s=a.actor;
 a.time+=dt;
 const f=scene.floodEnd=lastRoomFrame(a.time);
 while(a.cue<floodCues.length&&a.time>=floodCues[a.cue][0]){
   const [,fx,level,pan]=floodCues[a.cue++];sound.effect(fx,level,pan);
 }
 const [mx,my]=endingWalk(s,dt*f.pace);
 a.foot+=Math.hypot(mx,my);
 if(a.foot>24){a.foot=0;sound.step(f.closed?'water':'concrete',false);}
 a.near=Math.hypot(s.x-360,s.y-224)<59;
 if(a.near&&a.time-a.knock<.6){s.facing=-Math.PI/2;scene.direction=3;}
 if(!mx&&!my&&f.t<7.3){
   s.facing=Math.atan2(f.shadeY*32-s.y,f.shadeX*32-s.x);
   scene.direction=facingDirection(Math.cos(s.facing),Math.sin(s.facing));
 }
 f.knockAge=a.knock<0?Infinity:f.t-a.knock;
 if(f.t>15.2)s.flashlight=false;
 const follow=Math.min(1,Math.max(0,(f.t-6.5)/2));
 scene.cinematicFocus={x:s.x+(f.shadeX*32-s.x)*.55*(1-follow),y:s.y+(f.shadeY*32-s.y)*.62*(1-follow)};
 if(f.closed&&f.t<7&&!scene.reduced)scene.shake=.35;
 $('objective').textContent=f.t>17?'':a.near?(f.closed?'E · 문을 두드린다':'E · 문을 붙잡는다'):f.closed?'문밖에 사람이 있다':'열린 문으로 돌아간다';
 const text=a.near&&a.knock>=0&&f.t-a.knock<.65&&!f.closed?'서하　손이… 그냥 통과해.':floodLine(f,a.near);
 if($('last-line').textContent!==text)$('last-line').textContent=text;
 scene.draw(s,t,dt,null,false,enemy);
 if(f.fade){
   const c=canvas.getContext('2d');c.save();c.fillStyle='rgba(0,0,0,'+f.fade+')';c.fillRect(0,0,canvas.width,canvas.height);c.restore();
 }
 if(!f.end)return;
 lastRoom=null;scene.floodEnd=null;scene.cinematicFocus=null;$('last-line').hidden=true;
 const screen=storyScreen('empty-house'),art=$('story-art');
 const picture=document.createElement('canvas');
 picture.width=480;picture.height=270;art.replaceChildren(picture);
 const c=picture.getContext('2d');c.imageSmoothingEnabled=false;
 c.drawImage(scene.oldGate,30,20,555,600,0,-175,480,515);
 c.fillStyle='#07080988';c.fillRect(0,0,480,270);
 c.save();c.translate(251,82);c.rotate(-.055);
 c.fillStyle='#16120f';c.fillRect(-72,-55,147,106);
 c.fillStyle='#c4b69a';c.fillRect(-74,-58,146,105);
 c.fillStyle='#352a24';c.fillRect(-2,-54,5,5);
 c.font='bold 11px serif';c.textAlign='center';c.fillText('대 피 확 인 명 부',0,-31);
 c.font='9px serif';
 for(const [i,row] of ['한복례      대피 완료','서   윤      대피 완료','서   하      대피 완료'].entries()){
   c.fillRect(-61,-24+i*16,120,1);c.fillText(row,0,-13+i*16);
 }
 c.fillStyle='#732d20';c.fillText('잔류 인원   0 명',0,36);
 c.restore();

 $('story-kicker').textContent='BAD END · 그림자';
 $('story-heading').textContent='빈집';
 $('story-line').textContent='철거반은 문을 열지 않았다.\n「최종 확인자　서하　／　잔류 인원　0명」';
 sound.effect('paper',.55);
 storyButton('문에 들어가기 전으로',()=>{
   screen.hidden=true;art.replaceChildren();eventActive=false;keys.clear();
   const exit=MAPS.surveyMirror.objects.find(item=>item.id==='reflection-out');
   transition(exit.to,exit.spawn,exit);canvas.focus();
 }).focus();
 storyButton('타이틀로 돌아가기',()=>location.reload());
}
function endingWalk(s,dt){
 const held=(letter,arrow)=>Number(keys.has(letter)||keys.has(arrow));
 const movement=locomotion(s,held('d','arrowright')-held('a','arrowleft'),held('s','arrowdown')-held('w','arrowup'),keys.has('shift'),dt,worldFor(s));
 scene.moved(...movement,dt,s.running);
 return movement;
}
function showDeparture(){
  storyScreen('departure');$('story-art').style.backgroundImage=`url(${canvas.toDataURL('image/png')})`;
  $('story-kicker').textContent='월계아파트 · 열린 현관';$('story-heading').textContent='내 이름이 적힌 봉투';
  $('story-line').textContent='나는 문이 열렸다고 확인했다.\n그 확인이 거짓이었다는 목소리가 봉투 안에 있다.'+(state.bag.includes('serviceCarbon')?'\n벽 너머에서 찾은23시44분의 인수지. 잘린 테이프에는 없는 두 번째 수신 기록이다.':'');
  storyButton('가진 녹음을 들고 경찰서에 가서 자수한다',()=>ending('surrender'),!canSurrender(state));
  storyButton('「내가 죽인 건 아니야」 · 원격 기록을 확인하러 간다',()=>ending('return'),!canSeekOriginal(state));
  if(canPreserve(state))storyButton('104호 촬영 원본과 인수 경위를 함께 봉인해 제출한다',()=>ending('preserve'));
  storyButton('아직 챙길 것이 있다 · 건물로 돌아간다',()=>{eventActive=false;$('story-sequence').hidden=true;canvas.focus();});
  $('story-evidence').textContent=ORIGINALS.map(k=>(state.bag.includes(k)?'✓ ':'미확보 · ')+ITEMS[k]).join('   /   ')+(state.bag.includes('inspectionPhotos')?'\n✓ 104호 점검 사진 원본':'\n104호 점검 사진 원본 미확보 · 원격 기록 확인 경로 잠김')+(state.flags.listened?'':'\n방송실에서 테이프를 먼저 들어야 한다.');
  $('story-actions').querySelector('button:not(:disabled)')?.focus();
}
function ending(choice){
  if(!finish(state,choice))return;
  playCinematic(choice==='return'?'denial':choice==='preserve'?'preserve':'surrender');
}
let storyTimer;
function playCinematic(id){
  const film=routeFilm(state,id,CINEMATICS[id]);if(!film)return;
  const screen=storyScreen('cinematic');screen.dataset.film=id;enemy.reset();pursuerTrail=null;huntDelay=0;
  forcedCue=film.cue;updateSound();$('story-art').dataset.panel=film.panel;
  const beats=film.beats.map(b=>[...b]);
  if(id==='denial'&&!state.bag.includes('receipt'))beats[2]=['보관 쪽지','「원격 명령 원본은 산북 시설중계소.」\n접수증도 확인하지 않은 채 나는 결백을 증명하러 가고 있었다.','보관 쪽지를 펼친다'];
  let index=0;
  const show=()=>{
    clearTimeout(storyTimer);screen.dataset.shot=String(index);if(film.panel===0&&index===2)sound.effect('stamp');$('story-kicker').textContent=id==='denial'?'잔류 · 제2장으로':'잔류 · 새벽';
    const [heading,line,action]=beats[index];
    const voice=({surrender:{1:'surrender'},preserve:{2:'preserve'},denial:{1:'denial'}})[id]?.[index];
    sound.playVoice(voice);
    $('story-heading').textContent=heading;$('story-line').textContent=line;
    $('story-stamp').hidden=!(film.panel===0&&index>=2);$('story-actions').replaceChildren();
    const last=index===beats.length-1;
    const button=storyButton(action||(last?(id==='denial'?'중계소에 도착한다':'장면을 마친다'):'다음 장면'),()=>{
      if(index<beats.length-1){if(action)sound.effect(film.panel===0&&index===1?'pen':'paper');index++;show();return;}
      sound.stopVoice();
      if(id==='denial'){screen.hidden=true;eventActive=false;startChapterTwo();return;}
      screen.dataset.mode='final';$('story-stamp').hidden=true;$('story-kicker').textContent='ENDING';$('story-heading').textContent=film.label;
      $('story-line').textContent='';$('story-actions').replaceChildren();storyButton('처음으로',()=>location.reload()).focus();
      try{rememberTitle(localStorage,id);}catch{}
      try{const raw=JSON.parse(localStorage.getItem('janryu-endings')||'[]');localStorage.setItem('janryu-endings',JSON.stringify([...new Set([...(Array.isArray(raw)?raw:[]),id])]));}catch{}
    },true);
    storyTimer=setTimeout(()=>{button.disabled=false;button.focus();},scene.reduced?350:1800);
  };show();
}
function resumeConclusion(){
  if(state.ending==='return'){state.flags.denial=true;playCinematic('denial');}
  else if(state.ending==='witness'){
    if(canSurrender(state)){state.ending='surrender';playCinematic('surrender');}
    else{state.ending=null;toast('접수증 원본까지 챙긴 뒤 출구에서 진술할지 결정하자.');}
  }else if(CINEMATICS[state.ending])playCinematic(state.ending);
}

function slot(i) {
  try {
    return localStorage.getItem(`janryu-save-${i}`);
  } catch {
    return null;
  }
}
function openPhone() {
  if (eventActive || dialog || !started || traveling) return;
  if (enemy.active || pursuerTrail) {
    toast("발소리가 너무 가깝다. 지금은 휴대폰을 꺼낼 수 없다.");
    return;
  }
  phone = true;
  $('phone-modal').dataset.hands=bodyState(state).arms>=2?'none':'one';
  state.flags.phoneLearned = true;
  $("phone-hint").hidden = true;
  keys.clear();
  $("phone-modal").hidden = false;
  phoneHome();
}
function closePhone() {
  phone = false;
  phoneApp=null;
  forcedCue=null;
  updateSound();
  $("phone-modal").hidden = true;
  keys.clear();
  canvas.focus();
}
function phoneHome(){
  $('phone-content').classList.remove('inventory-view');
  phoneApp=null;document.querySelector('.phone').classList.remove('in-app');
  $('phone-app-header').hidden=true;$('phone-content').textContent=worldFor(state).name+'\n\n지금 할 일: '+objective();
  document.querySelector('[data-app]')?.focus();
}
function app(name) {
  phoneApp=name;document.querySelector('.phone').classList.add('in-app');
  $('phone-app-header').hidden=false;$('phone-app-back').focus();$('phone-app-title').textContent={save:'기억 저장',load:'기억 불러오기',bag:'소지품',notes:'사건 기록',map:'층별 안내',settings:'설정',memories:'남겨진 일상',gear:'장비',reasoning:'사건 수첩'}[name]||name;
  const content = $("phone-content");
  content.classList.remove('inventory-view');content.replaceChildren();
  content.scrollTop=0;
  if (name === "save" || name === "load") {
    for (let i = 1; i <= 3; i++) {
      const b = document.createElement("button");
      let saved = null;
      try {
        if (slot(i)) saved = restore(slot(i));
      } catch {}
      b.textContent = `${i} · ${saved ? MAPS[saved.map].name+" · "+conditionLabel(saved) : "빈 슬롯"} — ${name === "save" ? "기억 저장" : "기억 복원"}`;
      b.disabled = name === "load" && !saved;
      b.onclick = () => {
        try {
          if (name === "save") {
            const write = () => {
              localStorage.setItem(`janryu-save-${i}`, JSON.stringify({...state,savedAt:Date.now()}));
              sound.effect("save");
              toast("기억을 저장했다.");
              app(name);
            };
            if (saved) {
              content.replaceChildren();
              const confirm = document.createElement("button");
              confirm.textContent = "기존 기억을 덮어쓴다";
              confirm.onclick = write;
              const cancel = document.createElement("button");
              cancel.textContent = "돌아가기";
              cancel.onclick = () => app(name);
              content.append(confirm, cancel);
            } else write();
          } else {
            clearTimeout(sanityNoticeTimer);$('sanity-loss').hidden=true;state = migrateStorySave(restore(slot(i)));ensureRun(state);clearReturnEffect();progressHaunt.reset();residents.reset();
            pursuerTrail=null;
            enemy.reset();
            huntDelay =
              canHunt()
                ? 45
                : 0;
            scene.begin(state, worldFor(state));
            stillness.reset();
            closePhone();
            if(state.ending)resumeConclusion();
            else say("서하","잠깐… 이 자리, 분명 아까도 봤는데. 왜 또 여기 있지?");
            updateSound();
          }
        } catch {
          toast("이 브라우저에서 기억을 저장하거나 읽을 수 없다.");
        }
      };
      content.append(b);
    }
    return;
  }
  if(name==='memories'){renderDiscoveries(content,state);return;}
  if(name==='gear'){if(!state.flags.chapter2){content.textContent='아직 사용할 장비가 없다.';return;}inventory.renderEquipment(content,state);return;}
  if(name==='reasoning'){if(!state.flags.chapter2){content.textContent='사건 수첩은 2장에서 열린다.';return;}openReasoning();return;}
  if(name==='bag'){inventory.render(content,state,ITEMS);return;}
  if(name==='notes'){
    const journal=state.flags.chapter2?'':shadowJournal(state);
    const entries=state.notes.map(n=>n.text);if(state.flags.chapter2)entries.reverse();
    if(!entries.length&&!journal)entries.push('기록과 물건을 조사하면 단서가 이곳에 남는다.');
    content.textContent=['지금 할 일 · '+objective(),journal,...entries].filter(Boolean).join('\n\n');
  }
  if(name==='notes'){const memories=document.createElement('button');memories.textContent='남겨진 일상 · '+collectedMementos(state).length+'/'+Object.keys(MEMENTOS).length;memories.onclick=()=>app('memories');content.prepend(memories);}
  if(name==='notes'&&state.flags.chapter2){const b=document.createElement('button');b.textContent='사건 수첩 · 시간순으로 보기';b.onclick=()=>openReasoning();content.prepend(b);}
  if (name === "map")
    content.textContent =
      (state.flags.chapter2?"산북 시설중계소 · 구역 안내\n\n외부 마당 ↔ 접수동 서쪽 현관\n해린: 안내실 / 미정: 당직 휴게실 / 도현: 지하 정비실\n접수동: 남쪽 대기실 / 서쪽 접수실 / 동쪽 당직실\n서쪽 접수실 북문 ↔ 기록동: 서쪽 접수 원본 / 동쪽 대조 청취실\n동쪽 당직실 계단 ↓ 설비동: 서쪽 냉각 순환 / 동쪽 전원 절체\n설비동 동쪽 계단 ↑ 송출층: 서쪽 최종 청취 / 동쪽 송출 콘솔\n\n현재: ":"월계아파트 · 층별 안내\n\n2F 서쪽 기록실 / 동쪽 방송실\n       ↕ 동쪽 계단\n1F 서쪽 관리실 / 중앙 현관 / 동쪽 101호\n       ↕ 동쪽 계단\nB1 서쪽 공용 창고 / 동쪽 수변전실\n\n현재: ") +
      worldFor(state).name +
      "\n\n" +
      objective() +
      (state.flags.chapter2?"\n\n책상 아래와 환풍구를 미리 확인하자. 보고 있는 앞에서 숨으면 들킨다.":"\n\n위험 시 청소함에 숨는다. 달리기는 소음을 만든다.");
  if(name==='map'&&state.flags.chapter2&&!state.flags.relayMap)content.textContent+='\n\n안내 데스크에서 시설 배치도를 조사하면 화면 우측 상단에서 볼 수 있다.';
  if (name === "settings") {
    content.textContent =
      "음향 · 공포 BGM / 용도별 효과음\n현재 BGM: " +
      (sound.cue || "시작 대기") +
      "\n";
    for (const [key, label] of [
      ["musicLevel", "BGM"],
      ["fxLevel", "효과음·발소리"],
    ]) {
      const l = document.createElement("label");
      l.textContent = label;
      const range = document.createElement("input");
      range.type = "range";
      range.min = 0;
      range.max = 100;
      range.value = sound[key] * 100;
      range.setAttribute("aria-label", label + " 음량");
      range.oninput = () => {
        sound[key] = +range.value / 100;
        sound.apply();
      };
      l.append(range);
      content.append(l);
    }
    const effects=document.createElement('select');effects.setAttribute('aria-label','효과음 미리 듣기');for(const[key,label]of [['stepWood0','나무 바닥 발소리'],['stepConcrete0','콘크리트 발소리'],['stepCarpet0','카펫 발소리'],['stepWater0','젖은 바닥'],['door','문 열기'],['doorClose','문 닫기'],['paper','종이 넘기기'],['dice','주사위 굴리기'],['omenKnock','문 두드리기'],['apparition','숨소리'],['mirrorLaugh','괴이의 웃음'],['heartbeat','심장박동'],['fireDoorClose','금속문 닫힘'],['flashlightOn','손전등 스위치']]){const op=document.createElement('option');op.value=key;op.textContent=label;effects.append(op);}content.append(effects);
    const test=document.createElement('button');test.textContent='선택한 효과음 듣기';test.onclick=()=>effects.value.startsWith('step')?sound.step(({stepWood0:'wood',stepConcrete0:'concrete',stepCarpet0:'carpet',stepWater0:'water'})[effects.value],false):sound.effect(effects.value,.7);content.append(test);
    const credits=document.createElement('button');credits.textContent='음원 출처';credits.onclick=async()=>{const r=await fetch('audio-credits.txt'+new URL(import.meta.url).search);if(r.ok){content.textContent=await r.text();$('phone-app-title').textContent='음원 출처';}};content.append(credits);
    const select = document.createElement("select");
    select.setAttribute("aria-label", "BGM 미리 듣기");
    for (const [key, file] of Object.entries(TRACKS)) {
      const op = document.createElement("option");
      op.value = key;
      op.textContent = file;
      op.selected = sound.cue === key;
      select.append(op);
    }
    select.onchange = () => {
      forcedCue = select.value;
      sound.play(select.value);
    };
    content.append(select);
  }
}
function begin(load = false, loadSlot = 1, retryDate = null) {
  $('demolition-timeout').hidden=true;
  $('screen-hand').hidden=true;
  clearTimeout(sanityNoticeTimer);$('sanity-loss').hidden=true;
  let previous;
  if(!load&&!retryDate)try{previous=localStorage.getItem('janryu-last-locker-date');}catch{}
  let next = initial(previous);
  if(retryDate)next.lockerDate=retryDate;
  if (load) {
    if (!slot(loadSlot)) {
      toast("이 슬롯에 저장된 기억이 없다.");
      return;
    }
    try {
      next = migrateStorySave(restore(slot(loadSlot)));
    } catch {
      toast("저장된 기억을 읽지 못했다.");
      return;
    }
  }
  if(!load&&!retryDate)try{localStorage.setItem('janryu-last-locker-date',next.lockerDate);}catch{}
  clearReturnEffect();ensureRun(next,!load);prepareStoryFlow(next);
  $("injury-screen").hidden=true;state = next;progressHaunt.reset();residents.reset();
  stillness.reset();
  addNote(
    "orientation",
    "1층 서쪽: 관리실 / 동쪽: 101호 / 맨 동쪽: 위아래 계단. 지하 서쪽: 공용 창고 / 동쪽: 수변전실. 2층 서쪽: 기록실 / 동쪽: 방송실. 손전등은 마우스 또는 이동 방향을 따른다.",
  );
  forcedCue = load ? null : "main";
  started = true;
  pursuerTrail=null;
  enemy.reset();
  huntCooldown = 0;
  huntDelay =
    canHunt() ? 45 : 0;
  scene.begin(state, worldFor(state));
  $("phone-hint").hidden = !!state.flags.phoneLearned;
  document.body.classList.remove("at-title");
  $("title-screen").hidden = true;
  $("play-screen").hidden = false;
  $('time-limit').hidden=load;
  canvas.tabIndex = 0;
  canvas.focus();
  const soundWasEnabled=sound.enabled;
  const audioReady=sound.start(cue()).catch(()=>toast('소리 재생 버튼을 눌러 주세요.'));
  if (!load) {
    const here=state;
    const opening=STORY.prologue;
    let current=0;
    const show=()=>say('서하',opening[current],[['다음',()=>{
      current++;
      if(current===opening.length){
        $('time-limit').hidden=true;
        closeDialog();
      }
      else show();
    }]]);
    show();
    if(!soundWasEnabled)audioReady.then(()=>{
      if(state===here&&dialog&&dialogPageList[0]===opening[current])sound.playVoice(spokenVoice('서하',opening[current]));
    });
  }
  if(load&&state.ending)resumeConclusion();
  else if(load){
    const line="잠깐… 이 자리, 분명 아까도 봤는데. 왜 또 여기 있지?";
    say("서하",line);
    if(!soundWasEnabled)audioReady.then(()=>{if(dialog&&dialogPageList[0]===line)sound.playVoice(spokenVoice("서하",line));});
  }
  if (state.flags.relocated) toast("새 가구 배치 옆의 안전한 위치로 옮겼다. 소지품과 기록은 그대로다.");
  if (state.flags.migrated)
    toast("옛 기억의 위치를 새 현관으로 옮겼다. 소지품과 단서는 보존했다.");
}
let pendingEvent = null;
function showEvent(kind, title, caption, after = () => {}, hold = 900) {
  if (eventActive) return;
  eventActive = true; keys.clear(); state.running = false;
  const screen = $("event-cg");
  const [src, alt] = {
    capture: ['assets/event-capture.png?v=ebbcdc20dfbf','어두운 복도에서 붙잡힌 서하'],
    memory: ['assets/event-memory.png?v=ebbcdc20dfbf','풀려 나온 카세트테이프와 서하'],
    caseReplay: ['assets/case-reconstruction.png?v=ebbcdc20dfbf','바깥 조작반에서 바라본 닫힌 격리문과 비상 내선'],
    caseSeal: ['assets/shadow-threshold-ending.png?v=ebbcdc20dfbf','지하 문턱 너머로 잠시 비치는 비 갠 옛집과 열린 빗장의 흰 매듭'],
  }[kind];
  $("event-image").src = src;
  $("event-image").alt = alt;
  $("event-title").textContent = title; $("event-caption").textContent = caption;
  screen.hidden = false;
  if (kind === "capture") sound.effect("capture");
  const button = $("event-continue"); button.disabled = true; button.focus();
  const enableContinue=()=>{button.disabled=false;button.focus();};
  if(kind==='caseReplay'){
    hold.then(()=>{
      sound.effect('shadowKnock',.4);
      $('event-caption').textContent='00시 19분. 릴이 멎었다. 옆 당직실에서 의자가 끌렸다. 곧이어 벽 너머에서 내 목소리가 들렸다. “제가 개방 확인했습니다.” 서윤이가 죽던 밤, 내가 전화로 했던 말이다.';
      enableContinue();
    });
  }else setTimeout(enableContinue,hold);
  button.onclick = () => { sound.stopVoice(); screen.hidden = true; eventActive = false; keys.clear(); after(); if (!dialog) canvas.focus(); };
}
function caught(kind="jeongwoo") {
  if(eventActive)return;
  eventActive=true;keys.clear();state.running=false;sound.crowdLevel(0);
  deathCheckpoint=checkpoints(slot)[0]||null;captureFinished=false;
  captureAnimation.reset(kind,hollowStage(state));
  $("death-title").textContent=kind==='hollow'?'실체가 남지 않았다.':kind==='redlight'?'웃음이 바로 앞에서 멎었다.':'숨이 멎었다.';
  document.querySelector("#death-result small").textContent=kind==='hollow'?'잔류 · 실체 소멸':'잔류 · 사망';
  $("capture-animation").setAttribute("aria-label",isRelayGhost(kind)?'중계소의 괴이가 서하를 붙잡고 시야가 사라진다':kind==='hollow'?'허공의 눈들이 남은 실체를 삼키고 시야가 사라진다':kind==='redlight'?'돌아보던 얼굴이 시야를 가득 채운다':'정우가 서하를 덮쳐 목을 조른다');
  $("death-screen").hidden=false;$("death-screen").tabIndex=-1;$("death-screen").focus();
  $("death-result").hidden=true;$("death-retry").disabled=true;
  sound.effect(kind==='hollow'?"screamAlt":"scream",.9);sound.effect("capture",.2);
  updateSound();
}
function handleCapture(kind=enemy.kind){if(eventActive)return;
 if(kind==='threshold'){
  enemy.reset();keys.clear();state.stamina=100;state.exhausted=false;state.running=false;
  [state.x,state.y]=houseEntry.map(n=>n*32);
  scene.begin(state,worldFor(state));scene.impact();
  sound.effect('doorClose',.9);
  toast('문이 닫히는 순간, 다시 뒷마당이다. 등잔이 켜진 길로 달리자.');
  return;
 }
 threadWrap.cancel();scene.bandaging=null;const result=kind==='washer'?captureConsequence(state,kind,()=>0):captureConsequence(state,kind);if(result.fatal){caught(kind);return;}injuredCapture(kind,result);}
function injuredCapture(kind,result){
  eventActive=true;keys.clear();state.running=false;state.hidden=false;state.hideSpot=null;
  enemy.reset();pursuerTrail=null;huntDelay=0;huntCooldown=100;randomHunt.spare(100);stillness.reset();
  injuryFinished=false;injuryAnimation.reset(kind,hollowStage(state));$('injury-screen').hidden=false;$('injury-result').hidden=true;$('injury-resume').disabled=true;
  $('injury-title').textContent=result.part==='leg'?(result.count===2?'일어나야 하는데… 바닥에서 떨어지지 않아.':'발끝에 힘을 줬는데… 아무것도 닿지 않아.'):(result.count===2?'이제… 빛을 잡을 손이 없어.':'남은 손으로, 빛을 놓치지 말자.');
  $('injury-detail').textContent=(result.part==='leg'?(result.count===2?'바닥을 짚었다. 몸을 끌면… 아직 움직일 수 있어.':'무릎 아래를 더듬었다. 있어야 할 곳이 비어 있었다.\n숨부터 고르자. 벽을 짚으면… 움직일 수 있어.'):(result.count===2?'두 소매가 비었다. 불이 켜진 곳을 찾아야 해.':'소매가 텅 비어 흔들렸다. 남은 손으로 떨어진 손전등을 움켜쥐었다.\n뭔가 집으려면… 잠시 빛을 내려놓아야겠어.'));
  sound.effect('screamAlt',.9);sound.effect('capture',.2);sound.crowdLevel(0);$('injury-screen').tabIndex=-1;$('injury-screen').focus();
}
$('injury-resume').onclick=()=>{if(!injuryFinished)return;$('injury-screen').hidden=true;eventActive=false;keys.clear();canvas.focus();};
function conditionLabel(s){const b=bodyState(s);return b.leg||b.arm?[b.leg?'다리 결손':null,b.arm?'팔 결손':null].filter(Boolean).join(' · '):'신체 정상';}
function renderDeathSlots(){
 const valid=checkpoints(slot),list=$("death-slots");list.replaceChildren();
 for(let i=1;i<=3;i++){
  const entry=valid.find(v=>v.slot===i),button=document.createElement('button');
  button.disabled=!entry;button.setAttribute('aria-pressed',String(!!entry&&entry.slot===deathCheckpoint?.slot));
  const date=entry?.savedAt?new Intl.DateTimeFormat('ko-KR',{dateStyle:'short',timeStyle:'short'}).format(entry.savedAt):'시각 미기록';
  button.textContent=entry?`${i}번 · ${MAPS[entry.state.map].name} · ${date} · ${conditionLabel(entry.state)}`:`${i}번 · 빈 슬롯 또는 읽을 수 없는 저장`;
  button.onclick=()=>{deathCheckpoint=entry;renderDeathSlots();list.querySelectorAll('button')[i-1].focus();};list.append(button);
 }
 $("death-checkpoint").textContent=deathCheckpoint?`${deathCheckpoint.slot}번을 선택했습니다. 저장 이후의 진행은 사라집니다.`:'불러올 수 있는 저장이 없습니다. 처음부터 시작합니다.';
 $("death-retry").textContent=deathCheckpoint?'선택한 저장 불러오기':'처음부터 시작하기';
 $("death-new").hidden=!valid.length;
}
$("death-new").onclick=()=>{deathCheckpoint=null;recoverAfterCapture();};
let returnTimer;
function clearReturnEffect(){storyShot=null;scene.laundryWater=undefined;scene.cinematicFocus=null;scene.storyFalling=0;scene.storyVerifier=null;scene.storyLightFailure=false;scene.explorationShadow=null;scene.scriptedDoor=null;scene.washerHorror=false;scene.washerRelease=0;clearTimeout(returnTimer);$('play-screen').classList.remove('returning-memory');$('play-screen').removeAttribute('data-return-stage');}
function reactToDeathReturn(){
 let storage;try{storage=localStorage;}catch{}const reaction=recordDeathReturn(state,storage);
 strain(state,reaction.sanityLoss);clearReturnEffect();$('play-screen').dataset.returnStage=String(reaction.stage);$('play-screen').classList.add('returning-memory');returnTimer=setTimeout(clearReturnEffect,reaction.duration);
 if(reaction.stage>=2)scene.impact();if(reaction.echo)scene.haunt(reaction.echo);sound.effect('heartbeat',reaction.stage>=3?.8:.45);if(reaction.stage>=3)sound.effect('hallucination',.32);
 say('서하',reaction.text);scene.focus=null;state.running=false;
}
function recoverAfterCapture() {
  if(!captureFinished)return;
  $("death-screen").hidden=true;eventActive=false;keys.clear();
  pursuerTrail=null;enemy.reset();stillness.reset();
  huntDelay=0;huntCooldown=30;stepClock=0;heartClock=0;
  traveling=false;phone=false;phoneApp=null;dialog=false;pendingEvent=null;
  $("phone-modal").hidden=true;$("dialog").hidden=true;
  forcedCue=null;
  if(!deathCheckpoint){const run=ensureRun(state);begin(false,1,lockerDate(state).code);state.runId=run;reactToDeathReturn();return;}
  const run=ensureRun(state);
  clearTimeout(sanityNoticeTimer);$('sanity-loss').hidden=true;state=migrateStorySave(deathCheckpoint.state);state.runId=run;progressHaunt.reset();residents.reset();
  scene.begin(state,worldFor(state));
  huntDelay=canHunt()?45:0;
  $("phone-hint").hidden=!!state.flags.phoneLearned;
  canvas.focus();updateSound();
  if(state.ending)resumeConclusion();
  if(!state.ending)reactToDeathReturn();
}
$("death-retry").onclick=recoverAfterCapture;
let storyShot=null;
function stormChoice(){
 say('서하','출력기 위로 물이 떨어진다. 연결 복도에서 철판이 휘는 소리가 났다.\n방금 찾은 파일 번호가 젖으면 원본을 찾기 어려워질 거야. 미정 씨도 저 복도 쪽에 있어…',[
 ['미정에게 점검 출구부터 함께 확인하자고 부른다',()=>{if(chooseStormResponse(state,'witness')){closeDialog();say('미정','내가 계단을 볼게. 저 덮개 위로 오지 말고 옆 점검문으로 와. 같이 내려가자.');}}],
 ['출력 기록을 방수 봉투에 넣고 직접 출구를 확인한다',()=>{if(chooseStormResponse(state,'record')){closeDialog();say('서하','파일 번호부터 지키자. 봉투를 잠그고 복도로 나갔다.\n…바닥에서 물이 올라오고 있어.');}}]
 ]);
}
function enterShadowDoor(){
  transition(caseMap,caseHallEntry,{kind:'door',stopPursuit:true});
}
function startStoryShot(kind){
 if(kind==='shadowWall'){
  $('interaction').hidden=true;
  startExplorationShot({kind,focus:'service-condemned',shadow:true,routeShadow:true,sound:'shadowKnock'});return;
 }
 if(kind.startsWith('explore_')){const e=explorationBeat(state);if(!e||e.kind!==kind)return;state.flags['exploreSeen_'+kind.slice(8)]=true;startExplorationShot(e);return;}
 if(kind==='archiveChoice'){stormChoice();return;}
 if(kind==='finalCall'){state.flags.relayFinalCallSeen=true;eventActive=true;keys.clear();enemy.reset();pursuerTrail=null;storyShot={kind,elapsed:0,duration:2.8,focus:MAPS.relaySignal.objects.find(o=>o.id==='relay-final-receiver')};scene.cinematicFocus=storyShot.focus;sound.phoneRing();forcedCue='memory';updateSound();return;}
 if(kind==='lightAccident'){state.flags.storyLightAccident=true;state.flags.flashlightBroken=true;state.flashlight=false;}
 clearGhostOverlays(scene);roomHaunts.active=null;roomHaunts.quiet=75;stillness.reset();
 eventActive=true;keys.clear();state.running=false;enemy.reset();pursuerTrail=null;randomHunt.spare(100);huntDelay=0;thresholdHorror.active=null;scene.thresholdHorror=null;
 const map=worldFor(state),find=id=>map.objects.find(o=>o.id===id),point=kind==='lightAccident'?find('story-drain-pipe-a'):kind==='cancelEyes'?find('relay-cancel'):kind==='powerPhone'?find('entry-intercom'):kind==='intakeDoor'?find('relay-audit-door'):kind==='archiveAlarm'?find('story-archive-hatch'):kind==='powerReturn'?find('relay-plant-signal'):kind==='drainPursuit'?{x:17*32,y:12*32}:null;
 const seen={cancelEyes:'storyVerifierSeen',powerPhone:'storyPowerSeen',intakeDoor:'storyIntakeSeen',archiveAlarm:'storyArchiveAlarm',powerReturn:'storyPowerReturn',voiceReaction:'storyVoiceReaction',floorFall:'storyFell',drainPursuit:'storyDrainPursuit'}[kind];if(seen)state.flags[seen]=true;
 storyShot={kind,elapsed:0,duration:kind==='floorFall'?1.5:kind==='voiceReaction'?2.8:2.2,focus:point||{x:state.x,y:state.y}};scene.cinematicFocus=storyShot.focus;
 if(kind==='lightAccident'){sound.effect('glass',.5);scene.impact();}else if(kind==='archiveAlarm'||kind==='floorFall'){sound.effect('shutter',.7);scene.impact();forcedCue='panic';}else if(kind==='powerPhone'||kind==='voiceReaction'){if(kind==='powerPhone')sound.phoneRing();else sound.effect('whisper',.4);forcedCue='panic';}else sound.effect('omenKnock',.5);
 if(kind==='cancelEyes'){scene.storyVerifier={x:storyShot.focus.x+32,y:storyShot.focus.y+12,hollowStage:0,age:4,target:state};noteManifestation(state,'hollow');}
 if(kind==='voiceReaction'){for(let i=0;i<12;i++){const angle=i*Math.PI/6,p={x:state.x+Math.cos(angle)*72,y:state.y+Math.sin(angle)*72};if(canMove(map,p.x,p.y)&&sight(map,state,p)){scene.echo={...p,elapsed:0,duration:3.6};storyShot.focus=p;break;}}storyShot.duration=3.6;}
 if(kind==='drainPursuit'&&enemy.follow(map,{x:17*32,y:12*32,targetX:state.x,targetY:state.y},state)){enemy.kind='hollow';enemy.hollowTime=35;enemy.grace=4;noteManifestation(state,'hollow');state.flags['met_relay_hollow_'+hollowStage(state)+'_'+state.map]=true;}
 updateSound();
}
function startExplorationShot(e){
 clearGhostOverlays(scene);roomHaunts.active=null;roomHaunts.quiet=75;stillness.reset();
 eventActive=true;keys.clear();state.running=false;enemy.reset();pursuerTrail=null;randomHunt.spare(75);huntDelay=0;thresholdHorror.active=null;scene.thresholdHorror=null;
 const point=worldFor(state).objects.find(o=>o.id===e.focus)||state;storyShot={kind:e.kind,elapsed:0,duration:e.ritualRelease?8.05:2.4,focus:point,exploration:e};if(e.washerRelease){$('interaction').hidden=true;forcedCue='hunt';const recoil=planWasherRecoil(worldFor(state),state,point),seconds=Math.max(1.25,recoil.length/(bodyState(state).leg?42:100));Object.assign(storyShot,{washer:point,recoil,recoilSeconds:seconds,duration:1.1+seconds+.45});}if(e.routeShadow&&point.kind==='door'){const a=portalAnchor(worldFor(state),point);storyShot.entryDoor={id:point.id,...shadowDoorAnchor(a,doorGeometry(worldFor(state),point)),facing:wallFacing(worldFor(state),point)};storyShot.duration=SHADOW_ENTRY_DURATION+.72;}scene.cinematicFocus=point;sound.effect(e.sound,.6);updateSound();
}
function finishStoryShot(kind){
 scene.laundryWater=undefined;
 const exploration=storyShot?.exploration;$('dialog').classList.remove('cinematic-reaction');

 eventActive=false;storyShot=null;scene.cinematicFocus=null;scene.storyFalling=0;scene.storyVerifier=null;scene.storyLightFailure=false;forcedCue=null;keys.clear();
 if(exploration?.washerRelease){forcedCue='hunt';scene.washerHorror=false;scene.washerRelease=1;scene.moving=false;const o=worldFor(state).objects.find(o=>o.id==='washer-11'),origin=state;state.flags.met_washer=true;
  pendingEvent=()=>{if(state!==origin||state.map!=='laundry'||state.ending)return;scene.washerRelease=0;enemy.reset();Object.assign(enemy,{active:true,kind:'washer',...washerLanding(o),mode:'chase',target:{x:state.x,y:state.y}});updateSound();};say('서하',exploration.line);finishTyping();return;}

 if(kind==='shadowRelease'){
  closeDialog();
  scene.explorationShadow=null;
  state.flags.shadowReleased=true;
  addNote('shadow-threshold-release','1977년 침수 대피 명부 · 골목 끝집. 「빈집」을 긋고 그 옆에 적었다. 「한복례 한 분. 마지막까지 안에 계셨음.」 그날 아무도 듣지 못한 대답을 오늘 내가 들었다.');
  pendingEvent=()=>showEvent('caseSeal','그림자 결말 · 한 사람','사진 속 대문 밖에 흰 고무신 한 켤레가 가지런히 놓여 있었다. 처마 끝에서 마지막 물방울이 떨어지자 등잔불이 꺼졌다. 문 안쪽은 고요했다.',()=>{
    transition('serviceHall',caseHallReturn,{kind:'door',stopPursuit:true});
  });
  shadowConversation([['서하','할머니, 다 나오셨어요?'],['한복례','응. 이제 불 꺼도 돼.'],['서하','서윤아, 너도 얼른 나와.'],['서윤','언니, 저 할머니 이름부터 적어 줘. 또 누가 빈집인 줄 알면 어떡해.'],['서하','…한복례. 한 사람. 이제 빈집 아니에요.']]);
  return;
 }
 if(kind==='shadowWall'){
  scene.explorationShadow=null;scene.scriptedDoor=null;
  state.flags.shadowWallSeen=true;
  state.flags.shadowTrailSeen=true;
  return;
 }
 if(kind==='crossThreshold'){
   scene.storyLightFailure=false;scene.explorationShadow=null;
   transition(houseMap,houseEntry,{kind:'door',stopPursuit:true});return;
 }
 if(exploration){scene.washerHorror=false;scene.explorationShadow=null;scene.scriptedDoor=null;scene.storyLightFailure=false;say('서하',exploration.line);return;}
 if(kind==='finalCall'){openFinalAnswer();return;}
 if(kind==='lightAccident'){
  const options=state.bag.includes('spareLight')?[['챙겨 둔 예비 작업등으로 교체한다',()=>{replaceWetLight(state);sound.effect('flashlightOn');say('서하','포장 안은 말라 있어. 켜졌다… 여기서는 발밑부터 보자.');}],['벽의 비상등을 따라 안전함으로 돌아간다',closeDialog]]:[['벽의 비상등을 따라 작업 안전함을 찾는다',closeDialog]];
  if(state.bag.includes('lighter'))options.unshift(['1층에서 챙긴 라이터를 켠다',()=>{useEmergencyLight(state,'lighter');sound.effect('lighter');say('서하','서윤의 봉투를 열 때 썼던 라이터… 불은 붙어. 손으로 가리고 안전함까지 가자.');}]);
  options.push(['휴대폰 화면으로 발밑을 비춘다',()=>{useEmergencyLight(state,'phone');say('서하','화면 밝기를 올렸다. 가까운 바닥 정도는 보여. 벽의 비상등 아래 안전함을 찾아야 해.');}]);
  say('서하','관에서 떨어진 물이 손전등 안으로 스며들었다. 빛이 떨리더니 꺼졌어.\n천장에 비친 건 내 그림자가 아니었어… 지금은 저 비상등을 따라가야 해.',options);return;
 }
 if(kind==='powerPhone'){say('서하','전기를 켜자마자 인터폰이 울려? 이 시간에 누가 전화를 해…');scene.focus=MAPS[state.map].objects.find(o=>o.id==='entry-intercom');}
 if(kind==='cancelEyes')say('서하','잠깐. 내가 본 건 여기 왼쪽 불이었어. 문이 열리면 오른쪽에도 불이 들어와야 하는데…\n저기, 꺼진 쪽에서… 뭐가 깜빡였어.');
 if(kind==='intakeDoor')say('서하','봉투 안에 대조실 비품 열쇠가 있었어.\n문 뒤에서 먼저 잠금쇠가 울렸어… 아직 열쇠를 넣지도 않았는데. 내 취소 통화는 저 안에 있어.');
 if(kind==='archiveAlarm')stormChoice();
 if(kind==='floorFall'){
  state.map='relayDrain';state.x=9*32;state.y=8*32;state.flags.storyDrainEntered=true;scene.begin(state,worldFor(state));sound.effect('bloodDrip',.65);say('서하','철판이 발밑에서 접혔다. 봉투를 끌어안은 채 아래로 떨어졌어…\n몸을 끌어 마른 곳까지 왔어. 위로는 못 돌아가겠어. 물이 흐르는 방향으로, 올라갈 계단을 찾아야 해.');
 }
 if(kind==='powerReturn')say('서하','위층에서 테이프 돌아가는 소리가 나.\n…똑같아. 그날 내가 전화를 받기 직전에 들었던 소리야.');
 if(kind==='voiceReaction'){
  learnFamilyBinding(state);
  const review=()=>{state.flags.storyVoiceReviewed=true;closeDialog();};
  say('서하','내가 끊었어. 처음엔 정말 열린 줄 알았어. 그런데 두 번째엔… 안 열렸다고 네가 말해 줬잖아.',[['동쪽 콘솔로 가서 진술을 정리한다',review],['그날 밤을 다시 본다',()=>{state.flags.storyVoiceReviewed=true;openReasoning();}]]);
 }
 if(kind==='drainPursuit'){
  const map=worldFor(state),entry={x:17*32,y:12*32,targetX:state.x,targetY:state.y};
  if(!state.flags.storyDrainEscaped&&!enemy.active&&enemy.follow(map,entry,state)){enemy.kind='hollow';enemy.hollowTime=35;enemy.grace=4;state.flags['met_relay_hollow_'+hollowStage(state)+'_'+state.map]=true;}
  say('서하','우회관이 멎자, 다른 물소리가 들렸어.\n저건 내가 낸 소리가 아니야. 열린 남쪽 수문으로 빠져나가자.');
 }
 updateSound();
}
function updateStoryShot(t,dt){
 const shot=storyShot;shot.elapsed+=dt;
 if(shot.exploration){const e=shot.exploration;scene.storyLightFailure=shot.elapsed*1000+1;scene.storyVerifier=e.eyes&&shot.elapsed>.8&&shot.elapsed<1.05?{x:shot.focus.x,y:shot.focus.y+40,hollowStage:0,age:4,target:state}:null;scene.washerHorror=e.washer;scene.washerRelease=e.washerRelease?Math.min(1,shot.elapsed/2.4):0;scene.explorationShadow=e.shadow?{age:shot.elapsed,x:shot.focus.x-40+shot.elapsed*32,y:shot.focus.y+24,opacity:Math.sin(Math.min(1,shot.elapsed/2.4)*Math.PI)}:null;if(e.routeShadow&&scene.explorationShadow){const u=Math.min(1,shot.elapsed/2.1);Object.assign(scene.explorationShadow,{x:shot.focus.x+82*(1-u),y:shot.focus.y+26*(1-u),opacity:Math.min(1,shot.elapsed*3,(2.4-shot.elapsed)*3)});}if(!scene.reduced)scene.shake=shot.elapsed>.8&&shot.elapsed<1.1?.18:0;}

 if(shot.kind==='crossThreshold'){
   scene.storyLightFailure=false;
   if(shot.elapsed>1.25&&!shot.answered){shot.answered=true;sound.effect('shadowKnock',.38,-.65);}
 }
 if(shot.kind==='shadowPlateEcho'&&scene.explorationShadow){
   const ghost=scene.explorationShadow;
   ghost.y=shot.focus.y-69+Math.min(1,shot.elapsed/2.4)*60;
   ghost.x=shot.focus.x;ghost.direction=Math.PI/2;
 }
 if(shot.kind==='laundryFloodView'||shot.kind==='laundryDrainView'){
  const progress=Math.min(1,shot.elapsed/shot.duration);
  scene.laundryWater=shot.kind==='laundryDrainView'?1-progress:.5+progress*.5;
  scene.storyLightFailure=false;
 }
 if(shot.entryDoor){
  const elapsed=shot.elapsed-.72;
  const pose=shadowEntryPose(shot.entryDoor,elapsed);scene.explorationShadow=pose;scene.scriptedDoor={id:shot.entryDoor.id,openness:pose.openness};scene.storyLightFailure=false;
  shot.focus={x:shot.entryDoor.x*.5+pose.x*.5,y:shot.entryDoor.y*.5+pose.y*.5};
  for(const [at,flag,fx]of [[-.39,'secondKnock','shadowKnock'],[2.65,'openHeard','door'],[5.35,'closeHeard','doorClose']])if(elapsed>=at&&!shot[flag]){shot[flag]=true;sound.effect(fx,.6);}
  if(pose.moving&&!pose.hidden&&pose.distance-(shot.lastStepDistance||0)>16){shot.lastStepDistance=pose.distance;sound.step(worldFor(state).floor,false);}
 }

 if(shot.exploration?.ritualRelease){
  scene.storyLightFailure=false;
  scene.explorationShadow=shadowReleasePose(shot.focus,shot.elapsed);
  if(shot.elapsed>=.68&&!shot.spoke){
    shot.spoke=true;
    $('dialog').classList.add('cinematic-reaction');
    say('서하',shot.exploration.line,[]);
  }
  if(shot.elapsed>=6.42&&!shot.thresholdOpen){
    shot.thresholdOpen=true;
    sound.effect('door',.57,.26);
  }
 }
 if(shot.exploration?.washerRelease){
  if(shot.elapsed>=.75&&!shot.startled){
    shot.startled=true;
    $('dialog').classList.add('cinematic-reaction');
    say('서하','뭐야, 저거…!',[],'washer-startle');
    // The cinematic continues if audio decoding stalls or playback is unavailable.
    shot.startleDeadline=shot.elapsed+2.6;
    if(!scene.reduced)scene.impact();
  }
  const oldX=state.x,oldY=state.y,progress=Math.max(0,Math.min(1,(shot.elapsed-1.1)/shot.recoilSeconds)),point=recoilPoint(shot.recoil,progress);state.x=point.x;state.y=point.y;state.facing=Math.atan2(shot.washer.y-state.y,shot.washer.x-state.x);scene.moved(state.x-oldX,state.y-oldY,dt,false);scene.direction=facingDirection(Math.cos(state.facing),Math.sin(state.facing));
  if(scene.moving){shot.stepClock=(shot.stepClock||0)+dt;if(shot.stepClock>.3){shot.stepClock=0;if(bodyState(state).leg)sound.effect('scrape',.3);else sound.step(worldFor(state).floor,false);}}
  if(shot.elapsed>=2.35&&!shot.landed){shot.landed=true;sound.effect('thud',.5);}
  shot.focus={x:shot.washer.x*.55+state.x*.45,y:shot.washer.y*.55+state.y*.45};
 }

 if(shot.kind==='lightAccident'){scene.storyLightFailure=true;scene.storyVerifier=shot.elapsed>.7&&shot.elapsed<.9?{x:shot.focus.x,y:shot.focus.y+55,hollowStage:0,age:4,target:state}:null;} scene.cinematicFocus=shot.focus;
 if(shot.kind==='floorFall'){scene.storyFalling=Math.min(1,shot.elapsed/shot.duration);if(!scene.reduced)scene.shake=.12;}
 scene.draw(state,t,dt,null,false,enemy);atmosphere.update(state,worldFor(state),enemy,t,dt,false);
 if(shot.kind==='floorFall'){const c=canvas.getContext('2d');c.fillStyle=`rgba(0,0,0,${Math.max(0,(shot.elapsed/shot.duration-.55)/.45)})`;c.fillRect(0,0,canvas.width,canvas.height);}
 if(shot.elapsed>=shot.duration&&(!shot.exploration?.washerRelease||(!sound.voiceSource&&shot.elapsed>=1.5)||shot.elapsed>=shot.startleDeadline))finishStoryShot(shot.kind);
}
let ringClock=0,ringState=null;
function openFinalAnswer(){
 if(!state.bag.includes('relayExport')||state.flags.relayRedacted||state.flags.relayClosure){say('서하','수화기는 조용해. 챙긴 기록을 가지고 밖으로 나가자.');return;}
 if(!relayClosureReady(state)){say('서하',relayObjective(state));return;}
 say('서윤','언니. 문 앞에 와 줘. 그때 내 말… 들었어?',[
  ['「들었어. 그런데 내가 끊었어」라고 대답한다',()=>{if(!completeRelayClosure(state,'accept'))return;sound.phoneEnd();scene.echo=null;say('서하','들었어. 문이 안 열렸다는 말을 듣고도 내가 끊었어.\n다시 요청하면 내가 거짓으로 확인한 게 드러날까 봐… 널 혼자 두었어.\n그때 네가 와 달랬는데… 미안해. 내가 갔어야 했어.',[["서윤의 대답을 기다린다",()=>say('서윤','…응. 이번에는 들었네.',[["수화기를 내려놓고 증거 봉투를 챙긴다",()=>{sound.effect('drawer',.25);say('서하',state.flags.shadowRecordMatched?'미정 이모가 적어 둔 01번. 그게 내 자리였어.\n인수지와 삭제 이력, 내 마지막 응답까지 모두 가져가자.':'서윤이가 먼저 끊었어.\n이 대답도 빠뜨리지 않을 거야. 봉투를 가지고 밖으로 나가자.');}]] )]]);}],
  ['아직 대답할 수 없다 · 원본은 지우지 않는다',()=>{if(!completeRelayClosure(state,'refuse'))return;say('서하','원본을 지우지는 않을 거야. 하지만 지금 그 말까지는… 못 하겠어.\n수화기는 조용해졌는데 종료음은 나지 않았어. 대답하지 못한 사실도 그대로 진술해야겠지. 봉투를 가지고 나가자.');}]
 ]);
 scene.focus=MAPS.relaySignal.objects.find(o=>o.id==='relay-final-receiver');
}
function answerPhone(o){
 const call=callFor(state,o.id);if(!call)return;
 if(pickupBlocked(state)){say('서하','수화기를 잡을 손이 없어. R로 손전등을 내려놓자.');return;}
 const voices=o.id==='entry-intercom'?['intercom-first','intercom-question','intercom-reply']:[];
 const hangUp=()=>{
   state.flags[call.flag]=true;scene.receiver=null;addNote(call.flag,call.last);closeDialog();
   say('서하',call.last);
 };
 const reply=()=>{
   sound.effect('whisper',.3);
   say(call.speaker,call.reply,[['수화기를 내려놓는다',hangUp]],voices[2]);
 };
 const question=()=>say('서하',call.question,[['상대의 대답을 듣는다',reply]],voices[1]);
 const pickUp=()=>{
   scene.focus=o;scene.receiver=o.id;sound.effect('puzzleTurn',.5);
   say(call.speaker,call.first,[[call.question,question]],voices[0]);
 };
 say('서하','수화기 안쪽에서 연결음이 떨린다.',[['수화기를 들어 전화를 받는다',pickUp],['아직 받지 않는다',closeDialog]]);
}
let roomTimer;
function revealRoom(name) {
  clearTimeout(roomTimer);
  $("room-reveal").textContent = name;
  $("room-reveal").classList.add("show");
  roomTimer = setTimeout(() => $("room-reveal").classList.remove("show"), 2500);
}
let rollAudioDistance=0,rollAudioState=null;
function syncActionAudio(dt){
 const allowed=started&&!document.hidden&&document.hasFocus()&&!eventActive&&!dialog&&!phone&&!traveling;
 sound.motionLoop('threadWrap',allowed&&threadWrap.active?.s===state ? .85:0);
 const roll=enemy.rollDistance||0,travelled=rollAudioState===state?Math.max(0,roll-rollAudioDistance):0;rollAudioState=state;rollAudioDistance=roll;
 const distance=state?Math.hypot(enemy.x-state.x,enemy.y-state.y):Infinity;
 const rolling=allowed&&enemy.active&&enemy.kind==='washer'&&travelled>.05&&distance<520;
 sound.motionLoop('headRoll',rolling?.85*Math.max(0,1-distance/560):0,state?(enemy.x-state.x)/320:0,.85+Math.min(1,travelled/Math.max(.001,dt)/245)*.25);
}
function refreshTips(){
 if(lastRoom)return;
 const help=$('objective'),text=objective();
 if(help.textContent!==text)help.textContent=text;
 help.hidden=!!state.flags.chapter2&&!enemy.active&&!pursuerTrail&&!state.hidden;
 $('phone-hint').hidden=state.map==='oldBoiler'||state.map==='subsidence'||state.map==='surveyMirror'||state.map===houseMap||state.map===caseMap||!!state.flags.phoneLearned||!!enemy.active||!!pursuerTrail||eventActive||traveling||dialog;
 const status=arrivalScene.active?'숨을 죽이고 지켜본다.':state.hidden?'숨을 죽이고 있다. E로 나온다.':
  enemy.active?(enemy.mode==='chase'?'발소리가 가까워진다.':'아직 나를 찾고 있다.'):
  state.exhausted?'숨이 찬다. 잠깐 걸으면서 숨을 고르자.':
  bodyState(state).leg?'기어서 움직인다. 매듭실 T':'';
 $('status-line').hidden=!status;
 if($('status').textContent!==status)$('status').textContent=status;
  $("threat").textContent = pursuerTrail ? "층간 추적 중 — 문 너머에서 따라온다" : enemy.active
    ? enemy.mode === "chase"
      ? (bodyState(state).leg?"발각됨 — 장애물을 돌아 숨으세요":"발각됨 — 달리거나 숨으세요")
      : "수색 중 — 불을 끄고 숨으세요"
    : "";
  if(enemy.active&&enemy.kind==='threshold')$('threat').textContent='빗장 끄는 소리가 뒤따라온다. 등잔이 있는 쪽으로!';
  if(enemy.active&&isRelayGhost(enemy.kind))$('threat').textContent=enemy.kind==='listener'?'발소리가 멎자, 귀가 기울어진다…':'열쇠 소리가 복도 끝에서 다가온다…';
  if(enemy.active&&enemy.kind==='redlight')$('threat').textContent=enemy.punish?'웃음이 가까워진다…':enemy.signal==='watch'?'저 얼굴이 이쪽을 보고 있다.':enemy.signal==='turn'?'고개가 돌아온다…':'등을 돌렸다. 지금이라면…';
  $("threat").hidden = eventActive||(!enemy.active&&!pursuerTrail);

}
function render(t) {
  requestAnimationFrame(render);
  renderGame(t);
  if(started&&!document.hidden)refreshTips();
}
const nightClock=$('night-clock'),screenHand=$('screen-hand');
function updateNight(seconds){
  if(state.flags.chapter2){
    const relayClock='원본 대조 · 2026.11.04 02:13 / 산북중계소';
    if(nightClock.textContent!==relayClock){
      nightClock.textContent=relayClock;
      nightClock.classList.remove('urgent');
      document.querySelector('.phone-status span').textContent='02:13';
    }
    return false;
  }
  if(!eventActive&&!traveling&&!state.ending&&$('death-screen').hidden&&$('injury-screen').hidden){
    state.demolitionSeconds=nightSeconds(state.demolitionSeconds-seconds);
  }
  const {clock,remaining}=nightDisplay(state.demolitionSeconds);
  if(!$('time-limit').hidden){
    if(!dialog)$('time-limit').hidden=true;
    else if($('limit-value').textContent!==remaining)$('limit-value').textContent=remaining;
  }
  const text=`현재 ${clock} · 철거 06:00 · 남은 시간 ${remaining}`;
  if(nightClock.textContent!==text){
    nightClock.textContent=text;
    document.querySelector('.phone-status span').textContent=clock;
    nightClock.classList.toggle('urgent',state.demolitionSeconds<=300);
  }
  if(state.demolitionSeconds!==0||state.ending||!$('death-screen').hidden||!$('injury-screen').hidden)return false;
  if(!$('demolition-timeout').hidden)return true;
  pendingEvent=null;
  if(dialog)closeDialog();
  if(phone)closePhone();
  enemy.reset();pursuerTrail=null;state.running=false;keys.clear();eventActive=true;
  screenHand.hidden=true;
  collapseLive=true;
  const actor={...state,running:false,hidden:false};
  demolition({world:canvas,scene,sound,screen:$('demolition-timeout'),live:(t,dt,pace,age)=>{
    const [mx,my]=endingWalk(actor,dt*pace);
    if(!mx&&!my&&age<4.7){
      actor.facing=age<1.8?-Math.PI*.83:age<3.3?-.4:-Math.PI/2;
      scene.direction=facingDirection(Math.cos(actor.facing),Math.sin(actor.facing));
    }
    if(age>6.5)actor.flashlight=false;
    scene.draw(actor,t,dt,null,false,enemy);
  },done:()=>{collapseLive=false;keys.clear();}});
  return true;
}
$('demolition-retry').onclick=()=>{eventActive=false;begin();};
$('demolition-title-return').onclick=()=>location.reload();

function broadcastHand(){
  if(state.map!=='upper'||state.flags.broadcastHandSeen||!state.flags.power||state.x<26*32||state.y>=16*32||state.hidden||eventActive||traveling||dialog||phone)return;
  state.flags.broadcastHandSeen=true;
  screenHand.hidden=false;
  sound.effect('scrape',.85,-.55);
}
screenHand.addEventListener('animationend',()=>{screenHand.hidden=true;});

function shadowFright(t){
  const f=state.flags;
  const x=state.x/32,y=state.y/32;
  if(state.map==='surveyMirror'&&!f.mirrorSteps&&y>10.7){
    f.mirrorSteps=true;sound.effect('doorClose',.65,-.75);
    sound.effect('stepWater1',.8,.75);
  }
  if(state.map==='subsidence'&&f.surveyViewed&&!f.surveyStone&&!f.surveyBehind&&x>12.6){
    f.surveyBehind=true;
    sound.effect('stepWater0',.86,-.9);
    scene.surveyReflection={state,start:t};
  }
  if(state.map==='subsidence'&&f.surveyStone&&!f.surveyEcho&&y>10.35&&!f.shadowReleased){
    f.surveyEcho=true;
    sound.effect('shadowKnock',.68,.83);
    scene.drowned={state,map:state.map,start:t,left:true};
  }
  if(state.map===caseMap&&f.shadowPlateEcho&&!f.thresholdWhisper&&!f.shadowReleased&&x>18.5&&y>20){
    f.thresholdWhisper=true;
    sound.effect('whisper',.54,-.85);
  }
  if(state.map===caseMap&&f.fieldCasePlayed&&!f.shadowReleased&&f.shadowRoomChanged&&!f.archiveFright&&x>11&&x<15){
    f.archiveFright=true;
    scene.drowned={state,map:state.map,start:t,left:true};
    sound.effect('scrape',.62,-.7);
  }
  if(state.map===houseMap&&!f.shadowHouseLooped&&f.houseWick){
    if(!f.houseWhisper&&y>18&&x>10){
      f.houseWhisper=true;
      sound.effect('whisper',.6,-.8);
    }
    if(!f.houseWindowBroke&&x<18.5&&x>15&&y<13){
      f.houseWindowBroke=true;
      scene.drowned={state,map:state.map,start:t,left:false};
      sound.effect('shadowKnock',.7,.6);
    }
  }
  const ghost=scene.drowned;
  if(ghost?.state===state&&ghost.map===state.map&&!ghost.cried&&t-ghost.start>=920){
    ghost.cried=true;
    sound.effect(ghost.left?'screamAlt':'mirrorScream',.8,ghost.left?-.25:.25);
    if(!scene.reduced)scene.shake=ghost.left?.2:.45;
  }
}
let trailingStep=0;
function shadowFootsteps(dt,moved){
 if(state.map!==houseMap||!state.flags.shadowHouseLooped||enemy.active||dialog||phone||eventActive||traveling){
  trailingStep=0;
  return;
 }
 if(moved){trailingStep=.29;return;}
 if(trailingStep<=0)return;
 trailingStep-=dt;
 if(trailingStep<=0){
  sound.effect('stepWater1',.38,-Math.cos(state.facing)*.65);
  trailingStep=0;
 }
}

function renderGame(t) {
  const elapsed = Math.max(0,(t-last)/1000);
  const dt = Math.min(elapsed, 0.05);
  last = t;
  syncActionAudio(dt);
  if (!started) return;
  observeAcquisitions(t);
  if(ringState!==state){ringState=state;ringClock=0;}ringClock=Math.max(0,ringClock-dt);if(!ringClock&&!dialog&&!phone&&!eventActive&&!traveling&&!enemy.active){const ringing=worldFor(state).objects.find(o=>callFor(state,o.id));if(ringing){sound.phoneRing();ringClock=7;}}
  if(document.hidden){stillness.reset();return;}
  if(lastRoom){playLastRoom(t,Math.min(.12,elapsed));return;}
  if(updateNight(elapsed))return;
  broadcastHand();
  if(!$("death-screen").hidden){
    const pose=captureAnimation.draw(dt,scene.reduced);
    if(pose.done&&!captureFinished){
      captureFinished=true;$("death-result").hidden=false;
      renderDeathSlots();
      $("death-retry").disabled=false;$("death-retry").focus();
    }
    return;
  }
  if(!$('injury-screen').hidden){const pose=injuryAnimation.draw(dt*2,scene.reduced);if(pose.done&&!injuryFinished){injuryFinished=true;$('injury-result').hidden=false;$('injury-resume').disabled=false;$('injury-resume').focus();}return;}
  if(mirrorView.active){
    const beat=mirrorView.draw(dt,scene.reduced);
    if(beat.scream)sound.effect('mirrorScream',.82,.48);
    if(beat.finished)closeMirror(true);
    else if(beat.closable&&$('mirror-close').disabled){$('mirror-close').disabled=false;$('mirror-close').focus();}
    return;
  }
  if(storyShot){updateStoryShot(t,dt);return;}
  const wrapDone=threadWrap.update(state,dt,!!(eventActive||dialog||phone||traveling||!document.hasFocus()||['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].some(k=>keys.has(k))));scene.bandaging=threadWrap.active;if(wrapDone?.part){sound.effect('threadTie',.8);scene.impact();toast(wrapDone.part==='leg'?'발끝에 다시 감각이 돌아온다.':'빈 소매 끝에 손가락이 닿는다.');}else if(wrapDone?.cancelled)toast('실을 감던 손을 멈췄다.');
  tickWasher(state,dt,!eventActive&&!dialog&&!phone&&!traveling&&!enemy.active);
  if(!eventActive&&!dialog&&!phone&&!traveling){
    if(!enemy.active&&!pursuerTrail)shadowFright(t);
    if(state.map===houseMap&&state.flags.shadowHouseLooped&&state.x>23*32&&state.y<19.6*32&&!enemy.active&&enemy.follow(worldFor(state),{x:17.5*32,y:20*32},state)){
      Object.assign(enemy,{kind:'threshold',grace:1.2,mode:'chase',intro:false});
      state.stamina=100;state.exhausted=false;
      if(state.bag.includes('returnBell')){
        enemy.stunned=2.4;
        sound.effect('returnBell');
        toast('방울이 울리자 뒤쪽의 발소리가 멎었다.');
      }
      sound.effect('shadowLateTick',.85,-.6);updateSound();
    }
    const quiet=!enemy.active&&!pursuerTrail;
    if(quiet&&state.map==='laundry'&&!state.flags.laundryFloodSeen&&!state.flags.laundryDrained){
      state.flags.laundryFloodSeen=true;
      startExplorationShot({kind:'laundryFloodView',focus:'laundry-lost-property',sound:'laundryRise',line:'물이 차오르잖아… 잠깐, 상자 밑에 뭐가 걸려 있는 것 같은데.'});
      updateStoryShot(t,dt);return;
    }
    const door=state.map==='serviceHall'&&MAPS.serviceHall.objects.find(o=>o.shadowEntry);
    const shadow=quiet&&door&&!state.flags.shadowTrailSeen&&nearShadowDoor(state,door,190);
    const beat=(shadow?'shadowWall':null)||nextStoryBeat(state)||(quiet?explorationBeat(state)?.kind:null);if(beat){startStoryShot(beat);if(storyShot)updateStoryShot(t,dt);return;}}
  if(arrivalScene.active){arrivalScene.update(enemy,worldFor(state),state,dt);scene.cinematicFocus=arrivalScene.focus(enemy,state);scene.draw(state,t,dt,null,false,enemy);atmosphere.update(state,worldFor(state),enemy,t,dt,false);if(!arrivalScene.active){scene.cinematicFocus=null;eventActive=false;forcedCue=null;keys.clear();canvas.focus();}return;}
  if(lockCinematic>0){lockCinematic=Math.max(0,lockCinematic-dt);scene.draw(state,t,dt,null,false,enemy);if(!lockCinematic){eventActive=false;scene.cinematicFocus=null;say('서하','문이 닫혔어… 종이를 꺼낸 것뿐인데.\n밖에서 누가 두드리고 있어. 숨을 죽이자.');scene.focus=MAPS.relaySignal.objects.find(o=>o.id==='relay-quiet-inner-door');}return;}
  if(state.flags.relayTrapPending&&!dialog&&!eventActive&&!enemy.active&&!traveling&&beginLockEvent(state)){state.flags.relayTrapPending=false;huntDelay=0;huntCooldown=60;randomHunt.spare(90);sound.effect('doorClose');sound.effect('thud',.5);eventActive=true;keys.clear();lockCinematic=2;thresholdHorror.active=null;scene.thresholdHorror=null;scene.cinematicFocus=MAPS.relaySignal.objects.find(o=>o.id==='relay-quiet-inner-door');}
  const knock=tickLockEvent(state,dt,!dialog&&!phone&&!eventActive&&!traveling);if(knock){sound.effect('omenKnock',.7,Math.max(-.8,Math.min(.8,(13*32-state.x)/250)));if(!scene.reduced)scene.shake=.16;}
  const decay=advanceDistortion(state,dt,!eventActive&&!dialog&&!phone&&!traveling&&document.hasFocus());
  if(decay){sound.effect('scrape',.2);addNote('building-change-'+decay,['','같은 복도 바닥에 마르지 않는 얼룩이 늘었다.','벽의 이음새에서 검붉은 줄기가 흘러내린다.','다시 돌아와도 얼룩은 지워지지 않는다. 가구의 그림자만 길어졌다.'][decay]);}
  if(!canHoldLight(state)||state.flags.flashlightBroken)state.flashlight=false;
  let dx = 0,
    dy = 0;
  if (!eventActive && !dialog && !phone && !traveling) {
    const moveX=+(keys.has('d')||keys.has('arrowright'))-+(keys.has('a')||keys.has('arrowleft'));
    const moveY=+(keys.has('s')||keys.has('arrowdown'))-+(keys.has('w')||keys.has('arrowup'));
    [dx, dy] = locomotion(
      state,
      moveX,
      moveY,
      keys.has("shift"),
      dt,
      worldFor(state),
    );
    if(pursuerTrail){
      pursuerTrail.remaining-=dt;
      if(pursuerTrail.remaining<=0){const trail=pursuerTrail;pursuerTrail=null;
        if(enemy.follow(worldFor(state),trail.entry,state)){enemy.kind=trail.kind||'jeongwoo';if(enemy.kind==='hollow'||enemy.kind==='redlight'||isRelayGhost(enemy.kind))enemy.hollowTime=35;sound.effect('apparition');scene.apparition();scene.haunt('뒤돌아보지 마');toast('그가 방금 지나온 문을 밀고 들어왔다.');}
      }
    }
    if(randomHunt.update(worldFor(state),state,dt,enemy,!thresholdHorror.active&&!state.flags.relayTrapActive&&!pursuerTrail&&!stillness.active&&!state.hidden&&document.hasFocus())){huntDelay=0;forcedCue=null;scene.apparition();}
    huntCooldown = Math.max(0, huntCooldown - dt);
    if (huntDelay > 0) {
      huntDelay -= dt;
      if (
        huntDelay <= 0 &&
        !enemy.active &&
        canHunt()
      ) {
        if (enemy.spawn(worldFor(state), state)) {
          if(!state.flags.chapter2&&state.flags.listened&&!state.flags.met_jeongwoo){enemy.kind='jeongwoo';enemy.hollowTime=0;}
          sound.effect("apparition");
          scene.apparition();
          lastGhostMotion=null;
          toast(enemy.kind==='jeongwoo'?'복도 끝에서 정우가 나타났다.':enemy.kind==='hollow'?'복도 끝에 눈이 떠올랐다.':'복도 끝에서 소리가 났다.');
        }
      }
    }
    const zone=ECHO_ZONES[state.map];
    if(zone&&!enemy.active&&state.flags.power&&!state.hidden&&!state.flags['echo_'+state.map]&&Math.hypot(state.x-zone.x,state.y-zone.y)<zone.radius){
      state.flags['echo_'+state.map]=true;scene.appear(...zone.at,zone.text);sound.effect('scrape');addNote('echo_'+state.map,'서윤의 잔상. 돌아보려는 순간 얼굴이 나를 향했다. 추격하는 정우와는 다른 모습이었다.');
    }
    if(state.flags.chapter2&&!state.hidden&&!enemy.active){
      const map=worldFor(state),portrait=map.objects.find(o=>o.hauntedPortrait&&Math.hypot(state.x-o.x,state.y-o.y)<170&&sight(map,state,o));
      if(portrait){
        const seen='portrait_seen_'+portrait.id,escaped='portrait_gone_'+portrait.id;
        if(!state.flags.relaySlide)state.flags[seen]=true;
        if(state.flags.relaySlide&&state.flags[seen]&&!state.flags[escaped]){
          state.flags[escaped]=true;sound.effect('apparition');scene.haunt('그림 안에는 아무도 없어');
          const x=state.x-Math.cos(state.facing)*70,y=state.y-Math.sin(state.facing)*70;
          if(canMove(map,x,y)&&sight(map,state,{x,y}))scene.appear(x,y,'뒤에서 보고 있어');
          toast('액자는 비어 있다. 내 뒤에서 옷자락 소리가 났다.');
        }
      }
    }
    if(enemy.active){stillness.reset();scene.echo=null;roomHaunts.active=null;scene.omen=null;}
    if(introduceEnemy())return;
    const result = enemy.update(worldFor(state), state, dt);
    if(enemy.doorEvent){const e=enemy.doorEvent;enemy.doorEvent=null;sound.effect(e.opened?'door':'omenKnock',.65);toast(e.opened?'손잡이가 끝까지 돌아갔다. 문이 밀려 열린다.':'문 반대편에서 손잡이를 더듬는 소리가 난다.');}
    if(enemy.signalEvent){
      if(enemy.signalEvent==='turn')sound.effect('whisper',.4);
      enemy.signalEvent=null;
    }
    if (result === "caught") handleCapture(enemy.kind);
    if (result === "escaped") {
      huntCooldown = state.flags.chapter2 ? 120 : 100;
      toast(enemy.kind==='redlight'?'멀리서 들리던 웃음이 잦아들었다.':'발소리가 멀어졌다.');
      forcedCue = "relief";
      setTimeout(() => {
        forcedCue = null;
      }, 4500);
    }
    if (
      !enemy.active &&
      !pursuerTrail &&
      !huntDelay &&
      !huntCooldown &&
      canHunt() && !state.ending
    )
      huntDelay = state.flags.chapter2 ? 140 : 100;
  }
  const urge=progressHaunt.update(state,dt,!thresholdHorror.active&&!state.flags.relayTrapActive&&!eventActive&&!dialog&&!phone&&!traveling&&!state.hidden&&!enemy.active&&!pursuerTrail&&!state.ending&&document.hasFocus());
  if(urge?.kind==='warning'){sound.effect('whisper',.55);scene.haunt('언제까지 모른 척할 거야');toast('속삭임이 끊겼다.');}
  if(urge?.kind==='insist'){
    if(canHunt()&&enemy.spawn(worldFor(state),state)){sound.effect('apparition');scene.apparition();scene.haunt('대답할 때까지 기다릴게');}
    else if(state.flags.chapter2){scene.haunt('수화기를 내려놓지 마');sound.effect('scrape',.35);}
    else{
      const map=worldFor(state);for(let i=0;i<8;i++){const angle=state.facing+Math.PI+i*Math.PI/4,x=state.x+Math.cos(angle)*110,y=state.y+Math.sin(angle)*110;if(canMove(map,x,y)&&sight(map,state,{x,y})){scene.appear(x,y,'찾아 줘. 아직 여기 있어');sound.effect('scrape',.5);break;}}
    }
  }
  const idle=stillness.update(worldFor(state),state,dt,Math.hypot(dx,dy),!thresholdHorror.active&&!state.flags.relayTrapActive&&!eventActive&&!dialog&&!phone&&!traveling&&!state.hidden&&!enemy.active&&!pursuerTrail&&!state.ending&&document.hasFocus());
  if(idle?.kind==='warning'){sound.effect('whisper',.65);toast('가만히 있는데, 다른 사람의 숨소리가 가까워진다.');}
  if(idle?.kind==='appear'&&state.flags.chapter2){if(enemy.spawn(worldFor(state),state)){sound.effect('apparition');scene.apparition();}stillness.reset();}
  if(idle?.kind==='appear'&&!state.flags.chapter2){scene.appear(idle.x,idle.y,'왜 여기서 기다려');scene.echo.idle=true;scene.echo.duration=6.4;sound.effect('apparition');toast('정우가 아니다. 서윤의 잔상이 한 걸음씩 다가온다. 움직여서 벗어나자.');}
  if(idle?.kind==='disperse'&&scene.echo?.idle){scene.echo=null;toast('움직이자, 뒤의 숨소리가 끊겼다.');}
  if(!stillness.active&&scene.echo?.idle)scene.echo=null;
  if((dialog||phone)&&!traveling)locomotion(state,0,0,false,dt,worldFor(state));
  const beforeWalk=scene.walk;scene.moved(dx, dy, dt, state.running);
  const scare=scene.hollowPressure.update(scene.map,state,enemy,dx,dy,dt,!eventActive&&!dialog&&!phone&&!traveling);
  if(scare)sound.effect('chaseScream',.8,scare.pan);
  if(!scene.moving&&!dialog&&!phone&&!state.hidden)scene.direction=facingDirection(Math.cos(state.facing),Math.sin(state.facing));
  if(state.map===houseMap&&state.flags.shadowHouseLooped&&state.x>18.9*32&&!state.flags.shadowHouseCounterstep){
    state.flags.shadowHouseCounterstep=true;
    sound.effect('shadowLateTick',.75,-.65);
  }
  if(state.map===caseMap&&state.flags.fieldCasePlayed&&state.flags.shadowRoomObserved&&!state.flags.shadowRoomChanged&&state.x<12*32){
    if(!state.flags.shadowCounterstep){state.flags.shadowCounterstep=true;sound.effect('shadowLateTick',.65,.55);}
  }
  shadowFootsteps(dt,scene.moving);
  if(scene.moving&&(bodyState(state).leg?Math.floor(scene.walk/2)>Math.floor(beforeWalk/2):footContacts(beforeWalk,scene.walk))){if(bodyState(state).legs===2)sound.effect('scrape',.18);else sound.step(inPuddle(state)?'water':worldFor(state).floor,state.running);}
  if (enemy.active) {
    heartClock += dt;
    if (heartClock > 1.1) {
      heartClock = 0;
      sound.heartbeat();
    }
  }
  if(enemy.active&&!eventActive&&!dialog&&!phone){
    if(enemy.kind==='threshold'){
      if(!scene.reduced&&enemy.age%1.4<.22)scene.shake=Math.max(scene.shake,.27);
      if(!enemy.houseTurnHeard&&state.x>23*32&&state.y<16*32){
        enemy.houseTurnHeard=true;
        sound.effect('shadowKnock',.85,.55);
      }
    }
    const distance=Math.hypot(enemy.x-state.x,enemy.y-state.y);
    ghostStepClock+=dt;
    if(enemy.motion==='lunge'&&lastGhostMotion!=='lunge'){sound.effect('rush');scene.impact();}
    if(enemy.kind!=='washer'&&enemy.kind!=='hollow'&&(enemy.kind!=='redlight'||enemy.punish)&&distance<420&&ghostStepClock>(enemy.kind==='hollow'?2.8:enemy.motion==='lunge'?.18:enemy.motion==='crawl'?.38:.7)){
      ghostStepClock=0;sound.effect(enemy.kind==='threshold'?'stepWater0':'scrape',Math.max(.1,1-distance/460),enemy.kind==='threshold'?Math.max(-.8,Math.min(.8,(enemy.x-state.x)/160)):0);
    }
    lastGhostMotion=enemy.motion;
  }else{ghostStepClock=0;lastGhostMotion=null;}
  const map = worldFor(state);
  scene.map=map;
  const omen=roomHaunts.update(map,state,dt,!eventActive&&!dialog&&!phone&&!traveling&&document.hasFocus(),enemy.active||!!pursuerTrail||!!stillness.active||!!thresholdHorror.active||!!scene.echo||!!scene.explorationShadow||!!state.flags.relayTrapActive);
  scene.omen=roomHaunts.active;
  const threshold=thresholdHorror.update(map,state,dt,!eventActive&&!dialog&&!phone&&!traveling&&!enemy.active&&!pursuerTrail&&!state.flags.relayTrapActive&&!roomHaunts.active&&!stillness.active&&!scene.echo&&!scene.explorationShadow);scene.thresholdHorror=thresholdHorror.active;
  if(threshold?.kind==='shadow'){sound.effect('scrape',.25,Math.max(-.8,Math.min(.8,(threshold.door.x-state.x)/300)));}
  if(threshold?.kind==='ended'){const key='seoDoorShadow'+(state.flags.chapter2?'2':'1');if(!state.flags[key]){state.flags[key]=true;say('서하','문틈으로… 누가 지나갔어.\n발소리는 멎었는데, 아직 저쪽에 있는 것 같아.');scene.focus=threshold.door;}const chair=map.objects.find(o=>o.swivel&&Math.hypot(o.x-state.x,o.y-state.y)<220);if(chair)scene.chairTurns.set(chair.id,t);}
  if(omen&&!thresholdHorror.active){sound.effect(omen.sound,omen.kind==='knock'?.6:.4);if(!scene.reduced&&omen.swivel&&omen.kind==='knock')scene.chairTurns.set(omen.fixture,t);if(!scene.reduced&&omen.kind==='shadow')scene.shake=.12;}

  scene.npcs=[...residents.update(map,state,dt,!eventActive&&!dialog&&!phone&&!traveling,enemy)];
  for(const n of scene.npcs)if(state.flags['npcEscaped_'+n.id]&&!state.flags['npcEscapeReacted_'+n.id]){state.flags['npcEscapeReacted_'+n.id]=true;scene.burst(n.x,n.y-20,'blood');sound.effect('screamAlt',.6);scene.impact();toast(n.name+'의 몸이 붙잡혔다. 소매와 그림자의 일부가 뜯긴 채 빠져나온다.');addNote('npc-escape-'+n.id,n.name+'도 같은 괴이에게 잡혔다. 잃은 윤곽을 남기고 빠져나왔다. 구조가 필요하다.');}
  const background=crowd.update(map,state,dt,!eventActive&&!dialog&&!phone&&!traveling,enemy);
  if(state.flags['crowdCaught_'+map.id]&&!state.flags['crowdCaughtReacted_'+map.id]){state.flags['crowdCaughtReacted_'+map.id]=true;sound.effect('screamAlt',.65);scene.impact();toast('도망치던 사람의 발소리가 끊겼다. 돌아보니… 방금 있던 자리가 비었다.');}
  scene.npcs.push(...background);
  if(startNpcScream(state,map,scene.npcs.filter(n=>n.npc&&sight(map,state,n)),enemy,!thresholdHorror.active&&!eventActive&&!dialog&&!phone&&!traveling&&!pursuerTrail)){sound.effect('screamAlt',.65);sound.crowdLevel(0);for(const n of scene.npcs.filter(n=>n.npc)){n.panic=3;n.wait=3;n.moving=false;n.direction=2;n.reactionLine=FEAR_LINES[n.id];}addNote('crowd-scream',map.outdoor?'건물 안쪽에서 여성의 비명이 났다. 밖에 있던 동행인들도 소리 난 쪽을 돌아봤다.':'군중 사이에서 여성의 비명이 터졌다. 다른 사람들도 소리 난 쪽을 돌아봤다.');}

  const reaction=protagonistReaction(state,scene.npcs.filter(n=>n.npc&&sight(map,state,n)),!thresholdHorror.active&&!eventActive&&!dialog&&!phone&&!traveling&&!enemy.active&&!pursuerTrail&&!stillness.active&&!progressHaunt.warned);
  if(reaction?.line){state.running=false;state.facing=Math.atan2(reaction.target.y-state.y,reaction.target.x-state.x);keys.clear();say('서하',reaction.line,[['숨을 고른다',closeDialog]]);scene.focus=reaction.target;addNote('seo-reaction-'+reaction.kind+'-'+npcCorruption(state),reaction.line);}

  sound.crowdLevel(state.flags.chapter2&&!eventActive&&!state.hidden&&!enemy.active&&!pursuerTrail&&!stillness.active&&!progressHaunt.warned&&!(state.flags.npcScreamHeard&&(state.relayExposure||0)-(state.npcScreamAt||0)<5)?Math.min(.5,background.filter(n=>Math.hypot(n.x-state.x,n.y-state.y)<320).length*.12)*((dialog||phone) ? .3 : 1):0,state.flags.relayPower);
  nearest = state.hidden ? null : nearestObject(map,state);
  const visitor=!state.hidden?background.filter(n=>!n.gone&&!n.dying&&Math.hypot(n.x-state.x,n.y-state.y)<52&&sight(map,state,n)).sort((a,b)=>Math.hypot(a.x-state.x,a.y-state.y)-Math.hypot(b.x-state.x,b.y-state.y))[0]:null;
  if(visitor&&(!nearest||Math.hypot(visitor.x-state.x,visitor.y-state.y)<Math.hypot(nearest.x-state.x,nearest.y-state.y))){visitor.name='방문객';nearest=visitor;}
  const person=!state.hidden?residents.nearest(map,state):null;
  if(person&&((Math.hypot(person.x-state.x,person.y-state.y)<40)||(state.flags['npcInjured_'+person.id]&&Math.hypot(person.x-state.x,person.y-state.y)<64)||!nearest||Math.hypot(person.x-state.x,person.y-state.y)<Math.hypot(nearest.x-state.x,nearest.y-state.y)-8))nearest=person;
  $("interaction").hidden =
    (!nearest && !state.hidden) || dialog || phone || traveling;
  $("interaction").querySelector("span").textContent = state.hidden
    ? "숨은 곳에서 나온다"
    : nearest?.id==='shadow-linen-kit'&&state.flags['recovered_shadow-linen-kit']?'열린 천 보수함'
    : nearest?.caseAction==='whiteThread'&&(state.bag.includes('caseWhiteThread')||state.flags.shadowLatchHeld)?'빈 반짇고리'
    : (nearest?.id === "exit" && state.flags.shutterOpen ? "열린 현관 · 밖으로" : nearest?.name) || "";
  const area=map.rooms.filter(r=>state.x>=r.x*32&&state.x<(r.x+r.w)*32&&state.y>=r.y*32&&state.y<(r.y+r.h)*32).at(-1);
  const place=map.id===caseMap||map.id==='oldBoiler'?(area?.name||map.name):map.name;
  if ($("room-name").textContent !== place) {
    $("room-name").textContent = place;
    document.querySelector('.chapter').textContent=state.flags.chapter2?'CHAPTER 02 · 회신을 기다리는 곳':'NIGHT 01 · 마지막 입주자';
    const floor={oldBoiler:'B1F',shadowHouse:'문턱 너머',shadowArchive:'B1F',basement:'B1F',upper:'02F',relayPlant:'B1F',relayDrain:'B2F',relayService:'B1F',relayWorkshop:'B1F',relayStore:'B1F',rearCourt:'OUTSIDE',relaySignal:'02F',relayYard:'OUTSIDE'}[state.map]||'01F';
    document.querySelector('.stage-label').replaceChildren(document.createTextNode(state.flags.chapter2?'SANBUK RELAY STATION ':'WOLGYE APARTMENT '),Object.assign(document.createElement('span'),{textContent:floor}));
    canvas.setAttribute('aria-label',map.name+' 탐색 지도');
    revealRoom(place);
  }
  $("area-name").textContent=area?.name||map.name;
  $("thread-count").textContent='매듭실 '+threadCount(state)+' · T';$("thread-progress").hidden=!threadWrap.active;if(threadWrap.active){$("thread-progress").value=threadWrap.active.elapsed/threadWrap.active.duration;}
  $("touch-stow").textContent=bodyState(state).leg?"물기·내리기 R":"들기·내리기 R";
  $("touch-run").disabled=bodyState(state).leg;$("touch-light").disabled=!canHoldLight(state);
  $("stamina-fill").style.width = state.stamina + "%";
  $("stamina").classList.toggle("low", state.stamina < 28);
  $("stamina-value").textContent = bodyState(state).leg?"—":state.exhausted
    ? "숨 고르기"
    : Math.ceil(state.stamina) + "%";
  const bodyText=bodyDescription(state);$("body-state").hidden=!bodyText;$("body-state").textContent=bodyText;
  $("flash-state").textContent = !canHoldLight(state) ? "LIGHT / —" : !state.bag.includes("flashlight") ? "LIGHT / 미소지" : state.flags.flashlightBroken ? (state.flags.temporaryLighter?"LIGHT / 라이터":state.flags.temporaryPhone?"LIGHT / 휴대폰":"LIGHT / 침수") : state.flags.lightStowed ? "LIGHT / 내려놓음" : state.flashlight
    ? "LIGHT / ON"
    : "LIGHT / OFF";
  updateSound();
  if(state.hideSpot?.opening>0&&state.hideSpot.opening<.1&&!state.flags.hideOpeningHeard){sound.effect('scrape');state.flags.hideOpeningHeard=true;}
  if(!state.hidden)state.flags.hideOpeningHeard=false;
  const illusion=hallucinations.update(state,dt,!eventActive&&!dialog&&!phone&&!traveling&&!enemy.active&&!state.hidden&&document.hasFocus());
  if(illusion){sound.effect('hallucination',illusion==='severe'?.85:.55);scene.appear(state.x+55,state.y-24,'확인했습니다');if(illusion==='severe')scene.haunt('확인하지 않았어');}
  $('sanity-meter').hidden=!state.flags.chapter2;$('sanity-meter').textContent=state.flags.chapter2?'정신력 '+sanity(state):'';
  $('play-screen').classList.toggle('fractured',!!state.flags.chapter2&&sanity(state)<=20);
  scene.draw(state, t, dt, nearest, dialog, enemy);
  atmosphere.update(state,worldFor(state),enemy,t,dt,started&&!eventActive);
}
$("dialog-text").onclick = finishTyping;
const startButton=$('new-game'),startLabel=$('new-game-label'),startStatus=$('title-start-status');
let starting=false,assetsFailed=false;
function showStartFailure(){
  assetsFailed=true;
  startLabel.textContent='다시 불러오기';
  startStatus.textContent='게임 리소스를 불러오지 못했습니다.';
}
scene.assets.catch(showStartFailure);
async function beginFromTitle(load=false,slot=1){
  if(starting)return;
  if(assetsFailed){location.reload();return;}
  starting=true;
  startButton.disabled=true;
  startLabel.textContent='밤을 여는 중…';
  startStatus.textContent='게임을 불러오는 중입니다.';
  try{
    await scene.assets;
    begin(load,slot);
  }catch{
    showStartFailure();
  }finally{
    starting=false;startButton.disabled=false;
    if(!assetsFailed){startLabel.textContent='새로운 밤';startStatus.textContent='';}
  }
}
startButton.onclick=()=>beginFromTitle();
let titleStorage;try{titleStorage=localStorage;}catch{}
mountTitle({document,storage:titleStorage,begin:beginFromTitle});
$("phone-open").onclick = () =>
  started ? openPhone() : toast("새 게임을 시작하면 휴대폰을 사용할 수 있다.");
$("phone-close").onclick = closePhone;
$("phone-app-back").onclick = phoneHome;
$("phone-home-button").onclick = phoneHome;
$("phone-hint-dismiss").onclick = () => { state.flags.phoneLearned = true; $("phone-hint").hidden = true; };
volumeBar.oninput=()=>setVolume(+volumeBar.value/100);
volumeBar.onpointerup=()=>canvas.focus();
$("touch-interact").onclick = interact;
document
  .querySelectorAll("[data-app]")
  .forEach((b) => (b.onclick = () => app(b.dataset.app)));
for (let i = 0; i < 24; i++) $("windows").append(document.createElement("div"));
function flashlight() {
 if(!started||eventActive||dialog||phone||state.hidden)return;
 if(state.flags.lightStowed){toast('R로 손전등을 들어야 전원을 켤 수 있어.');return;}
 if(state?.flags.flashlightBroken){if(state.flags.temporaryLighter||state.flags.temporaryPhone){state.flags.temporaryLighter=false;state.flags.temporaryPhone=false;toast('임시 조명을 껐다. 내려놓으려면 R.');return;}state.flags.lightStowed=false;const source=state.bag.includes('lighter')?'lighter':'phone';useEmergencyLight(state,source);sound.effect(source==='lighter'?'lighter':'flashlightOff');toast(source==='lighter'?'라이터 불을 손으로 가렸다.':'휴대폰 화면으로 가까운 바닥을 비췄다.');return;}
  if (!started || eventActive || dialog || phone || state.hidden) return;
  if(!state.bag.includes("flashlight")){toast("접수대에서 손전등을 먼저 챙겨야 한다.");return;}
  if(!canHoldLight(state)){state.flashlight=false;toast("잡으려 해도 두 소매만 흔들린다.");return;}
  toggleLightPower(state);
  sound.effect(state.flashlight ? "flashlightOn" : "flashlightOff");
  toast(
    state.flashlight ? "손전등을 켰다. R로 내려놓을 수 있다." : "불을 껐다. 손전등은 계속 들고 있다. 내려놓으려면 R.",
  );
}
function toggleHeldLight(){if(!started||eventActive||dialog||phone||state.hidden)return;if(!state.bag.includes('flashlight')){toast('먼저 손전등을 챙겨야 한다.');return;}if(!canHoldLight(state)){toast('잡으려 해도 두 소매만 흔들린다.');return;}stowLight(state,!state.flags.lightStowed);sound.effect('clothHide',.35);toast(bodyState(state).leg?(state.flags.lightStowed?'입에 문 손전등을 내려놓았다.':'손전등을 입에 물었다. '+(bodyState(state).arms?'남은 팔로':'두 팔로')+' 바닥을 짚자.'):(state.flags.lightStowed?'손전등을 내려놓았다. 이제 손이 비었다.':'손전등을 들어 올렸다. F로 전원을 켜고 끈다.'));}
$('touch-stow').onclick=toggleHeldLight;
const physicalKeys={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',KeyE:'e',KeyF:'f',KeyR:'r',KeyT:'t'};
const gameplayKey=e=>physicalKeys[e.code]??e.key.toLowerCase();
window.addEventListener("keydown", (e) => {
  const k = gameplayKey(e);
  if(e.repeat&&["e","enter"," "].includes(k)){e.preventDefault();return;}
  if (eventActive) {
    if(!$('testimony').hidden){testimonyScene.key(e,k);return;}
    if(lastRoom||collapseLive){
      e.preventDefault();
      if(k==='e'||k==='enter')roomKnock();else keys.add(k);
      return;
    }
    if(!$('demolition-timeout').hidden){
      if(k==='tab'&&!$('demolition-retry').closest('article').hidden){
        e.preventDefault();
        (document.activeElement===$('demolition-retry')?$('demolition-title-return'):$('demolition-retry')).focus();
      }else if(!['enter',' '].includes(k))e.preventDefault();
      return;
    }
    if(!$('roster-modal').hidden){if(k==='tab'){e.preventDefault();const buttons=[...$('roster-modal').querySelectorAll('button:not([hidden])')],i=buttons.indexOf(document.activeElement);buttons[(i+(e.shiftKey?-1:1)+buttons.length)%buttons.length]?.focus();}if(k==='escape'||k==='e')$('roster-close').click();return;}
    if(arrivalScene.active){e.preventDefault();return;}
    if(mirrorView.active){if(k==='tab'){e.preventDefault();if(!$('mirror-close').disabled)$('mirror-close').focus();}if((k==='e'||k==='escape')&&!$('mirror-close').disabled)$('mirror-close').click();return;}
    if(!$('reasoning-panel').hidden){reasoning.key(e);return;}
    if(!$('roll-panel').hidden){if(k==='tab'){e.preventDefault();$('roll-button').focus();}return;}

    if(!$("puzzle-modal").hidden&&$('puzzle-modal').dataset.panel==='contact'){if(k==='escape'&&!contactPanel.busy){e.preventDefault();contactPanel.stop();closeContact();}if(k==='tab'){const bs=[...$('puzzle-modal').querySelectorAll('button:not(:disabled)')];if(bs.length){e.preventDefault();const i=bs.indexOf(document.activeElement);bs[(i+(e.shiftKey?-1:1)+bs.length)%bs.length].focus();}}return;}
    if(!$("puzzle-modal").hidden){puzzlePanel.key(e);if(!["enter"," ","tab"].includes(k))e.preventDefault();return;}
    if(!$('injury-screen').hidden){if(k==='tab'){e.preventDefault();if(injuryFinished)$('injury-resume').focus();}else if(!injuryFinished)e.preventDefault();return;}
    if(!$("death-screen").hidden){
      if(k==='tab'){e.preventDefault();if(captureFinished){const bs=[...$('death-result').querySelectorAll('button:not(:disabled):not([hidden])')],i=bs.indexOf(document.activeElement);bs[(i+(e.shiftKey?-1:1)+bs.length)%bs.length]?.focus();}}
      else if(!captureFinished)e.preventDefault();
      return;
    }
    if(!$('story-sequence').hidden&&k==='tab'){
      e.preventDefault();const buttons=[...$('story-actions').querySelectorAll('button:not(:disabled)')];
      if(buttons.length){const i=buttons.indexOf(document.activeElement);buttons[(i+(e.shiftKey?-1:1)+buttons.length)%buttons.length].focus();}return;
    }
    if(!$('story-sequence').hidden&&$('story-sequence').dataset.mode==='departure'&&k==='escape'){$('story-actions').querySelector('button:last-child').click();return;}
    if (!["tab","enter"," "].includes(k))e.preventDefault();return;
  }
  if (e.target.matches("input,select") && k !== "escape") return;
  if (k === "escape") {
    if (dialog){scene.receiver=null;closeDialog();}
    else if (phone) {if(phoneApp)phoneHome();else closePhone();}
    return;
  }
  if (k === "tab" && !dialog) {
    e.preventDefault();
    phone ? closePhone() : openPhone();
    return;
  }
  if(dialog&&$('survey-panel')&&/^[1-4]$/.test(k)){
    e.preventDefault();
    if(!e.repeat)$('survey-panel').querySelectorAll('button')[Number(k)-1]?.click();
    return;
  }
  if (dialog && ['e',' ','enter'].includes(k)) {
    if(e.target.matches('button')&&['enter',' '].includes(k))return;
    e.preventDefault();advanceDialogue();return;
  }
  if (dialog || phone || traveling) return;
  if(k==='t'&&!e.repeat){e.preventDefault();quickThread();return;}
  if(k==='r'&&!e.repeat){e.preventDefault();toggleHeldLight();return;}
  if (k === "f" && !e.repeat) {
    flashlight();
    return;
  }
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(k))
    e.preventDefault();
  if (k === "e" || k === "enter") {
    e.preventDefault();if (!e.repeat) interact();
    return;
  }
  keys.add(k);
});
$('touch-thread').onclick=()=>{if(!dialog&&!phone&&!eventActive&&!traveling)quickThread();};
window.addEventListener("keyup", (e) => keys.delete(gameplayKey(e)));
window.addEventListener("blur", () => keys.clear());
document.addEventListener("visibilitychange", () => {
  last=performance.now();
  keys.clear();
  if (sound.ctx) {
    if (document.hidden) sound.ctx.suspend();
    else sound.ctx.resume();
  }
});
for (const b of document.querySelectorAll("[data-move]")) {
  const key = { up: "w", down: "s", left: "a", right: "d" }[b.dataset.move];
  b.onpointerdown = (e) => {
    e.preventDefault();
    b.setPointerCapture(e.pointerId);
    keys.add(key);
  };
  b.onpointerup =
    b.onpointercancel =
    b.onlostpointercapture =
      () => keys.delete(key);
}
$("touch-run").onpointerdown = (e) => {
  e.preventDefault();
  e.currentTarget.setPointerCapture(e.pointerId);
  keys.add("shift");
};
$("touch-run").onpointerup =
  $("touch-run").onpointercancel =
  $("touch-run").onlostpointercapture =
    () => keys.delete("shift");
$("touch-light").onclick = flashlight;
canvas.addEventListener("pointermove", (e) => {
  if (
    !started ||
    eventActive ||
    dialog ||
    phone ||
    traveling ||
    e.pointerType !== "mouse" ||
    !scene.view
  )
    return;
  const r = canvas.getBoundingClientRect(),
    v = scene.view,
    x = ((e.clientX - r.left) * canvas.width) / r.width / v.z + v.cx,
    y = ((e.clientY - r.top) * canvas.height) / r.height / v.z + v.cy;
  state.facing = Math.atan2(y - state.y, x - state.x);
  if (!scene.moving)
    scene.direction = facingDirection(Math.cos(state.facing), Math.sin(state.facing));
});
requestAnimationFrame(render);
