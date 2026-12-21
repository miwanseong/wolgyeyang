import {SHADOW_DESCRIPTION,fullExportReady,relayEndingId,verifyShadowRecord} from './shadow-route.js?v=e5996860cb69';
import {prepareExploration,explorationObjective} from './exploration.js?v=e5996860cb69';
import {learnFamilyBinding} from './haunt-causality.js?v=e5996860cb69';
import {prepareStoryFlow,storyObjective} from './story-flow.js?v=e5996860cb69';
import {bodyState,pickupBlocked} from './body.js?v=e5996860cb69';
import { hasOriginals,canSeekOriginal, CINEMATICS, STORY } from "./story.js?v=e5996860cb69";
import { MAPS, sight, worldFor } from "./world.js?v=e5996860cb69";
import { take, note } from "./state.js?v=e5996860cb69";
export const RELAY_MAPS=['relayYard','relayEntry','relayArchive','relayPlant','relaySignal','relayDrain'];
const arrivalNote='2026년 11월 4일 새벽 2시 13분 · 산북 시설중계소\n3년 전 월계아파트 지하 화재로 동생 서윤이가 죽었다. 그날 관리실에 있던 나는 문이 열렸다고 말하고 시설팀 출동을 취소했다. 119 신고는 그날 자정을 넘겨서야 들어갔다.\n아파트 테이프가 23시 43분에서 47분으로 건너뛴다. 그 사이 무슨 일이 있었을까? 아파트 전화를 녹음하는 이곳에 해린 씨가 원본을 보관하고 있다.';
export function migrateStorySave(s){
 if(!s.flags.chapter2&&s.ending==='return'&&!canSeekOriginal(s)){s.ending=null;s.flags.denial=false;if(!s.notes.some(n=>n.id==='104-route-needed'))s.notes.push({id:'104-route-needed',text:'원격 기록을 확인하러 가기 전에104호 점검 사진 원본부터 확보한다. 녹음만 제출하고 진술하는 경로는 열려 있다.'});}
 const replacements={'chapter2-arrival':arrivalNote,'relay-comparison':indexNote,receipt:STORY.receipt,records:STORY.records,tape:STORY.firstTape};
 const ids={register:'relay-register',dutyNote:'relay-duty-note',incoming:'relay-incoming',cancel:'relay-cancel',override:'relay-override',erasure:'relay-erasure',pressure:'relay-pressure',lastVoice:'relay-last-voice',names:'relay-six-names'};
 for(const [key,id]of Object.entries(ids))replacements[id]=records[key][2];
 s.notes=s.notes.map(n=>replacements[n.id]?{...n,text:replacements[n.id]}:n);
 if(s.flags.chapter2&&!s.flags.storyV3){
  s.flags.denial=true;
  for(const key of ['relayLastVoice','relayErasure','relayProofTimeline','relayProofAccount','relayComplete','relayExported'])s.flags[key]=false;
  s.ending=null;
  s.notes=s.notes.filter(n=>!['relay-ending','relay-proof-time','relay-proof-account','relay-export'].includes(n.id));
 }
 if(s.bag.includes('relayCopy'))s.flags.relaySlide=true;
 if(s.bag.includes('relayWheel')||s.flags.relayCooling)s.flags.relayLogic=true;
 if(s.flags.relayCooling)s.flags.relayPipes=true;
 prepareStoryFlow(s);if(s.flags.relayLastVoice&&s.flags.storyVoiceReaction)learnFamilyBinding(s);s.flags.storyV3=true;return s;
}
export function enterChapterTwo(s){
 if(s.ending!=='return'||!s.flags.denial||s.flags.chapter2||!canSeekOriginal(s))return false;
 s.flags.originalKept=hasOriginals(s);s.flags.chapter2=true;s.ending=null;
 s.map='relayYard';s.x=28*32;s.y=16*32;s.stamina=100;s.hidden=false;s.running=false;
 take(s,'flashlight');s.flashlight=!s.flags.lightStowed&&bodyState(s).arms<2;
 note(s,'chapter2-arrival',arrivalNote);
 return true;
}
export function relayObjective(s){
 prepareExploration(s);const f=s.flags,has=id=>s.bag.includes(id);
 if(f.relayComplete)return'기록과 진술을 인계했다';
 if(f.relayTrapActive)return'청취 부스의 문이 잠겼다 · 안쪽 비상 손잡이로 밖의 두드림이 멎은 뒤 잠금을 푼다';
 const urgent=storyObjective(s);if(urgent)return urgent;
 if(has('relayExport')&&f.relayRedacted)return s.map==='relayYard'?'서쪽 정류장 방향 · 선택한 잠금 이력 사본을 가지고 떠난다':'접수동 서쪽 출입구로 마당에 나가 정류장으로 향한다';
 if(has('relayExport')&&f.relayClosure)return s.map==='relayYard'?'서쪽 정류장 방향 · 원본 봉투를 가지고 경찰서로 향한다':'접수동 출입구 → 외부 마당 → 서쪽 정류장 · 원본과 진술을 가져간다';
 if(!has('relayBadge'))return'접수동 서쪽 안내 데스크 · 인계 서랍에서 기록동 출입증을 받는다';
 if(!f.relayIncoming)return '기록동 서쪽 · 23:41 최초 접수지에서 서윤이 요청한 일을 확인한다';
 if(!f.relayCancel)return '기록동 동쪽 · 23:43 취소 통화 데크에서 내가 출동을 취소한 근거를 찾는다';
 if(!f.relayOverride)return '기록동 북동쪽 · 23:47 원격 회신 단말에서 정우가 누른 버튼을 확인한다';
 if(!has('relayCopy'))return '기록동 동쪽 · 세 기록을 모았다. 원본 녹음 파일 색인 단말에서 빠진 번호를 찾는다';
 if(f.routeB&&!has('relayExport'))return '정우 기록만 복사하려면 송출층 동쪽 편집 단말로 간다 · 전체 조사로 돌아가려면 기록동 서쪽 봉인대';
 if(!f.relayErasure)return (s.map==='relayArchive'?'기록동 동쪽 · 색인 단말 왼쪽의':'접수동 → 기록동 동쪽 ·')+' 해린의 수정 이력 서랍에서 318번을 찾는다';
 if(!f.relayCooling&&['relayArchive','relayEntry','relayYard'].includes(s.map))return '원본을 들으려면 전력이 필요하다 · 접수동 동쪽 당직실 계단으로 내려가 설비동에서 도현을 찾는다';
 if(!f.relayCooling)return has('relayWheel')?'설비동 서쪽 순환실 · 수동 핸들을 냉각 밸브에 연결한다':'통화 원본의 전원을 복구한다 · 도현에게 부탁하거나 서쪽 순환실의 빈 밸브 축과 설비 대장을 살핀다';
 if(!f.relayIsolated)return'설비동 동쪽 절체실 · 냉각 확인 후 기존 입력을 분리한다';
 if(!f.relayPower)return'설비동 동쪽 절체실 · 분리 확인 후 비상 회선을 투입한다';
 const supplies=explorationObjective(s);if(supplies)return supplies;
 if(!f.relayLastVoice)return'송출층 서쪽 통화 원본 재생기 · 두 파형을 맞춰 318번을 듣는다';
 if(!f.storyVoiceReviewed&&!f.storyAcceptedCall&&!f.storyRefusedCall)return'송출층 · 원본 속 서윤의 마지막 말을 끝까지 듣는다';
 if(!has('relayExport'))return f.relayProofAccount?'송출층 동쪽 콘솔 · 제출할 기록을 선택한다':'송출층 동쪽 콘솔 · 서윤의 마지막 통화와 정우의 조작을 시간순으로 검토한다';
 if(!f.relayClosure)return'송출층 서쪽 원본 재생기 · 봉투를 챙긴 뒤 울린 마지막 전화에 내 말로 답한다';
 return'외부 마당 서쪽 정류장 · 증거와 진술을 가지고 떠난다';
}
const indexNote='월계아파트 녹음 목록 · 316번 첫 전화 / 317번 취소 / 318번 누락 / 319번 정우의 지시. 318번이 왜 빠졌는지 수정 전표를 찾아보자.';
export const records={
  "register": [
    "relayRegistered",
    "해린의 인계 보고서 · 월계아파트",
    "담당자 해린의 서명 옆에 두 줄이 적혀 있다.\n「23:43 시설팀 출동 취소. 이후 지하에서 걸려 온 전화는 없음.」\n\n그렇다면 테이프는 왜 여기서 끊겼을까? 서랍 속 출입증으로 북쪽 기록동에 들어갈 수 있다."
  ],
  "dutyNote": [
    "relayDuty",
    "열쇠 인수표에 끼워 둔 미정의 수첩",
    "열쇠 인수표 · 작성자 관리소장 정우\n「미정이 예비 열쇠를 가져옴. 열쇠가 돌아갔으므로 문이 열림.」\n인계자 서명란은 비어 있다.\n\n미정의 수첩\n「두 손으로 밀어도 꼼짝을 안 했다. 열쇠로 풀리는 건 손잡이뿐이었다. 그 위에 빗장이 하나 더 있었다.」"
  ],
  "incoming": [
    "relayIncoming",
    "316번 녹음 · 23:41  첫 전화",
    "월계아파트 지하 서류 창고 → 관리실\n서윤  “언니, 연기 들어와. 나 지금 문이 안 열려. 사람 좀 불러 줘.”\n서하  “손잡이에서 손 떼 봐. 여기서 열어 볼게.”\n\n접수증에는 피난문을 열어 달라는 요청과 아파트 시설팀 출동 요청이 따로 적혀 있다."
  ],
  "cancel": [
    "relayCancel",
    "317번 녹음 · 23:43  출동 취소",
    "23:42  관리실 화면에 「해제 완료」 표시\n기계가 명령을 받음 ✓    문이 열림 — 신호 없음\n\n23:43  서하 → 시설팀\n“네, 제가 직접 확인했어요. 문 열렸어요. 안 오셔도 돼요.”\n\n나는 그때까지 관리실에 앉아 있었다."
  ],
  "override": [
    "relayOverride",
    "319번 녹음 · 23:47  정우의 지시",
    "관리소장 정우  “그 장부 들고 나오면 점검표 고친 게 다 들켜요. 내가 내려갈 때까지만 기다려요.”\n\n같은 시각 빗장 조작 기록\n사용자  정우     선택  잠금 유지     방식  수동\n\n정우가 지키려던 건 창고 안에 있던 장부였다."
  ],
  "erasure": [
    "relayErasure",
    "318번 수정 전표 · 해린의 서명",
    "수정 전   23:44 지하 내선 → 관리실 01번 좌석 · 41초\n수정 후   시험 방송으로 분류해 통화 목록에서 제외\n\n01번은 그날 내가 앉았던 자리다. 통화한 사람의 이름은 없다.\n전표 아래에 연필로 적혀 있다. 「원본은 송출층 서쪽 재생기에 남아 있음. 전원 수리 요청.」"
  ],
  "pressure": [
    "relayPressure",
    "도현의 현장 보고서 · 겹쳐 쓴 두 문장",
    "화재 당일 23:45  지하 복도\n「누가 철문을 세 번씩 치는 소리를 들었다. 무서워서 내려가진 못했다.」\n\n다음 날 도현이 고친 문장\n「배수펌프가 돌아가면서 난 소리였다.」\n\n종이 뒷면에 운전표를 보관하는 곳이 적혀 있다. 설비동 서쪽 순환실."
  ],
  "lastVoice": [
    "relayLastVoice",
    "318번 원본 · 23:44  통화 시간 41초",
    "서윤  “언니, 안 열렸어. 아까 그 사람들 다시 불러 줘.”\n서하  “나 방금 열렸다고 했는데… 지금 다시 부르면 내가 거짓말한 거 다 알잖아.”\n서윤  “그럼 언니가 와. 문 앞에만 와 줘.”\n\n서윤이 문을 세 번 두드린다. 한참 동안 아무 대답도 없다.\n\n00:41  관리실 01번 좌석에서 통화 종료"
  ],
  "names": [
    "relayNames",
    "그날 밤의 근무표 · 월계아파트",
    "지하 창고  서윤 · 점검표 원본을 찾으러 내려갔다.\n관리실  서하 · 지하 내선을 받았다.\n관리소장  정우 · 피난문에 빗장을 달았다.\n\n야간 경비 미정은 예비 열쇠를, 설비 기사 도현은 배수펌프를 맡았다. 중계소에서 통화 목록을 정리한 사람은 해린이다."
  ]
};
function result(title,text,extra={}){return {title,text,...extra};}
export function relayAction(s,o,choice=null){
 const fixture=MAPS[s.map]?.objects.find(candidate=>candidate.id===o?.id);
 if(!s.flags.chapter2||!fixture?.chapterAction||Math.hypot(s.x-fixture.x,s.y-fixture.y)>=70||!sight(worldFor(s),s,fixture))return null;
 o=fixture;
 const action=o.chapterAction;if(['register','incoming','compare','wheel','lastVoice','transmit'].includes(action)&&pickupBlocked(s))return result('서하','남은 손이 비지 않는다. R로 손전등을 내려놓고 집어야 해.');
 if(action==='lastVoice'&&choice==='collectOriginal')return result('원본 데크','테이프만 따로 챙기면 지워진 수신 행과 조작 이력이 빠져. 동쪽 원본 내보내기 콘솔에서 함께 봉인하자.');
 if(action==='erasure'&&!s.bag.includes('relayCopy'))return result('수정 이력 서랍','수정 번호별로 묶인 목록이야. 어떤 줄이 빠졌는지 알려면 먼저 접수·취소·잠금 회신으로 원본 파일 번호를 찾아야 해.');
 if(action==='lastVoice'&&!s.flags.relayErasure&&!s.flags.relayLastVoice)return result(o.name,'재생할 파일 번호가 필요하다. 기록동의 색인 단말과 왼쪽 수정 이력 서랍을 확인하자.');
 if(action==='lastVoice'&&!s.flags.relayPower)return result(o.name,'통화 원본 재생기의 전원이 꺼져 있다. 전용 회선은 냉각을 복구한 뒤에만 켤 수 있다.');
 if(action==='lastVoice'&&!s.flags.relayLastVoice&&!s.flags.relaySync)return result(o.name,'두 복제 신호가 어긋나 말소리가 묻힌다. 기준 펄스를 먼저 대조해야 한다.',{puzzle:'sync'});
 if(records[action]){
  const [flag,title,text]=records[action];const first=!s.flags[flag];s.flags[flag]=true;note(s,o.id,text);
  if(action==='register')take(s,'relayBadge');
  if(action==='dutyNote'&&!s.bag.includes('serviceCarbon')){
   take(s,'serviceCarbon');
   note(s,'shadow-carbon',SHADOW_DESCRIPTION);
   verifyShadowRecord(s);
   return result(title,text+'\n\n수첩 뒤에 끼워 둔 먹지 사본에는 「23:44 지하 내선 → 01번」이라고 적혀 있다.',{record:true,sound:'paper'});
  }
  if(action==='incoming'&&first){take(s,'relayAuditKey');}
  if(action==='erasure'||action==='dutyNote')verifyShadowRecord(s);
  return result(title,text,{record:true,sound:['cancel','override','lastVoice'].includes(action)?'scrape':'paper',choices:undefined,haunt:first&&action==='lastVoice'?'이번에는 끝까지 들어':null});
 }
 if(action==='compare'){
  if(s.bag.includes('relayCopy'))return result(o.name,'파일 번호를 조회한 출력 사본은 이미 챙겼다. 비어 있는 번호는 수정 전 목록과 대조해야 한다.');
  if(!s.flags.relayIncoming||!s.flags.relayCancel||!s.flags.relayOverride)return result(o.name,'서류와 데크 세 곳을 먼저 조사해야 한다.\n서쪽 최초 접수지 / 동쪽 취소 통화 데크 / 동쪽 원격 회신 단말.');
  if(!s.flags.relaySlide)return result(o.name,'원본 색인 단말의 매체 배열이 어긋나 파일 번호를 읽을 수 없다. 인덱스 조각을 원래 번호대로 맞춰야 한다.',{puzzle:'slide'});
  const index='23:41  316번  지하에서 온 전화\n23:43  317번  시설팀 출동 취소\n23:47  319번  정우의 잠금 유지 지시';
  if(choice!=='gap')return result('월계아파트 · 녹음 색인',index+'\n\n'+(choice==='listed'?'그 파일은 목록에 남아 있다. 번호가 건너뛴 곳을 찾아보자.':'통화마다 번호를 하나씩 붙인다. 목록에서 빠진 파일은 몇 번일까?'),{choices:[['317번','listed'],['318번','gap'],['319번','listed']]});
  take(s,'relayCopy');s.flags.relayCompared=true;note(s,'relay-comparison',indexNote);
  return result('318번 · 목록에서 빠진 파일','317번과 319번 사이에 한 건이 빠져 있다. 누가 지웠을까?\n\n출력지 귀퉁이에 해린의 도장이 찍혔다. 단말 왼쪽에 수정 전표를 모아 둔 서랍이 있다.',{record:true,sound:'item',haunt:'아직 기다리고 있어'});
 }
 if(action==='wheel'){
  if(!s.flags.relayLogic&&(!s.flags.handleSocketSeen||!s.flags.handleSpecSeen))return result('서하','여기 있는 핸들은 축 모양과 규격이 서로 달라. 아무거나 끼우면 축이 망가질 수 있어. 순환 밸브의 빈 축과 벽의 설비 대장을 먼저 확인하자.');
  if(s.flags.relayCooling||s.bag.includes('relayWheel'))return result(o.name,'핸들이 있던 받침만 남았다. 설치 위치는 이 방 동쪽의 냉각 순환 밸브다.');
  if(!s.flags.relayLogic)return result(o.name,'밸브 빈 축의 모양과 설비 대장 규격을 함께 확인했어. 반납 핸들에서 맞는 것을 골라야 해.',{puzzle:'logic'});
  take(s,'relayWheel');return result(o.name,'정비대에서 사각 홈의 수동 핸들을 챙겼다.\n같은 방 동쪽 배관의 빈 축에 맞는다.',{sound:'item'});
 }
 if(action==='cooling'){
  s.flags.handleSocketSeen=true;
  if(s.flags.relayCooling)return result(o.name,'핸들이 고정되어 있고 순환 밸브가 열려 있다.');
  if(!s.bag.includes('relayWheel'))return result(o.name,'회전축 단면은 사각형이야. 축에 깊은 흠집은 없어. 벽의 설비 대장에서 이 밸브 모델의 규격도 확인한 뒤, 같은 방 서쪽 정비대의 반납 핸들을 맞춰 보자.');
  if(!s.flags.relayPipes)return result(o.name,'점검판의 배관이 분리되어 있다. 회전 관을 연결해야 한다.',{puzzle:'pipes'});
  s.bag=s.bag.filter(k=>k!=='relayWheel');s.flags.relayCooling=true;
  note(s,'relay-cooling','수동 핸들을 냉각 밸브 축에 연결하고 개방했다. 기존 입력을 분리한 다음 비상 회선을 투입한다.');
  return result(o.name,'사각 홈을 맞추고 핸들을 돌렸다. 배관 안쪽으로 물이 흐른다.',{sound:'valve'});
 }
 if(action==='isolate'){
  if(!s.flags.relayCooling)return result(o.name,'운전 안내: 먼저 서쪽 순환실의 냉각 밸브를 열 것. 순환 확인 없이 절체할 수 없다.');
  s.flags.relayIsolated=true;return result(o.name,'기존 입력을 분리했다. 과거의 확인음이 한 번 울린 뒤 끊겼다.',{sound:'thud'});
 }
 if(action==='transfer'){
  if(!s.flags.relayCooling||!s.flags.relayIsolated)return result(o.name,'투입 차단. 냉각 밸브 개방과 기존 입력 분리를 먼저 확인해야 한다.\n퓨즈를 넣거나 다른 물건을 꽂는 장치가 아니다.');
  if(s.flags.relayPower)return result(o.name,'비상 회선이 유지되고 있다. 이 방 북쪽 계단으로 송출층에 갈 수 있다.');
  s.flags.relayPower=true;return result(o.name,'비상 회선을 투입했다. 위층에서 통화 원본 재생기의 팬이 돌아가기 시작했다.\n통화가 잘린 구간을 재생할 수 있다. 계단 안쪽에서 열쇠가 흔들리는 소리가 들렸다.',{sound:'apparition',haunt:'대답하지 마',hunt:20});
 }
 if(action==='leaveRelay'){
  if(!s.bag.includes('relayExport'))return result('서하','지금은 돌아갈 수 없어. 잘린 녹음과 삭제 전 기록을 아직 챙기지 못했어.');
  if(!s.flags.relayRedacted&&!s.flags.relayClosure)return result('서하','봉투를 챙겼는데 원본 데크에서 전화가 울렸어. 아직 대답하지 않았어. 끊어진 채로 두고 나가지는 말자.');
  if(s.map!=='relayYard')return{travel:{map:'relayYard',spawn:[33,15]}};
  s.ending=relayEndingId(s,hasOriginals(s));if(!s.ending)return result('서하','아직 남겨 둔 대답이 있어.');
  s.flags.relayComplete=true;note(s,'relay-ending',CINEMATICS[s.ending].label);return{cinematic:s.ending};
 }
 if(action==='transmit'){
  
  if(s.bag.includes('relayExport'))return result(o.name,s.flags.relayRedacted?'정우의 잠금 기록만 담아 봉투를 닫았다.':'내 통화까지 담아 봉투를 닫았다.');
  if(!s.flags.relayPower||!s.bag.includes('relayCopy')||!s.flags.relayLastVoice)return result(o.name,'대조 사본, 비상 회선, 마지막 회신 청취가 모두 필요하다. 서쪽 청취실에서 서윤의 목소리를 끝까지 듣자.');
  if(!s.flags.relayErasure)return result(o.name,'대조 사본에 지워진 문장의 출처가 없다. 기록동 동쪽 청취실의 「해린의 수정 이력 서랍」을 확인해야 한다.');
  if(!fullExportReady(s))return result('서하','접수·취소·잠금 유지와 수정 전 수신 행, 마지막 통화를 함께 확인해야 해. 아직 듣지 않은 말을 내 결론으로 덮을 수는 없어.');
  if(s.flags.routeA&&choice==='redact')return result(o.name,'이미 전체 기록을 보존하기로 서명했다.');
  if(!s.flags.relayProofTimeline){
   if(choice==='proof-time'){
    s.flags.relayProofTimeline=true;
    note(s,'relay-proof-time','23:42 해제 명령은 도착했다. 열림 신호는 없었다. 나는 문을 보지 않고 23:43에 시설팀을 돌려보냈다.');
    choice=null;
   }else return result('진술서 1 / 2 · 무엇을 확인했나?', '23:42  해제 명령 수신 ✓   문 열림 신호 —\n23:43  서하 “제가 직접 확인했어요.”\n\n'+(choice==='wrong-door'?'화면에서 완료된 건 명령 전달이다. 문이 움직이면 오른쪽에도 신호가 찍힌다.':'당시 화면만으로 확실히 알 수 있었던 것은?'),{choices:[['피난문이 열렸다','wrong-door'],['해제 명령이 도착했다','proof-time'],['서윤이 밖으로 나왔다','wrong-door']]});
  }
  if(!s.flags.relayProofAccount){
   if(choice==='proof-account'){
    s.flags.relayProofAccount=true;
    note(s,'relay-proof-account','23:44 서윤은 아직 갇혀 있다고 했다. 내가 먼저 전화를 끊었다. 정우가 잠금 유지를 누른 것은 그로부터 3분 뒤다.');
    choice=null;
   }else return result('진술서 2 / 2 · 누가 먼저 끊었나?', '23:44  서윤 “문 앞에만 와 줘.”\n통화 종료  관리실 01번 · 서하 근무석\n23:47  정우가 빗장 잠금 유지\n\n'+(choice==='wrong-call'?'통화를 끝낸 쪽은 관리실이다. 정우가 빗장을 조작한 시각도 다시 보자.':'두 기록의 순서에 맞는 진술은?'),{choices:[['내가 끊은 뒤 정우가 잠금을 유지했다','proof-account'],['정우가 잠가서 전화가 끊겼다','wrong-call'],['서윤이 먼저 끊었다','wrong-call']]});
  }
  if(choice===null)return result('경찰에 제출할 봉투','문을 잠근 건 정우였다. 하지만 서윤이 다시 전화했을 때, 사람을 부르지 않고 먼저 끊은 건 나였다.\n\n'+(s.flags.routeA?'전체 보존 서약에 따라 내 통화도 함께 담는다.':'봉투를 닫으면 제출할 기록을 바꿀 수 없다.'),{choices:[[s.flags.originalKept?'내 재통화까지 포함한 전체 기록을 봉투에 넣는다':'복원 사본임을 표시하고 전부 담는다','send'],...(s.flags.routeA?[]:[['정우의 잠금 기록만 담는다','redact']])]});
  
  if(!['send','redact'].includes(choice))return null;
  s.flags.relayRedacted=choice==='redact';s.flags.relayExported=true;take(s,'relayExport');
  note(s,'relay-export',s.flags.relayRedacted?'정우의 잠금 기록만 제출한다. 내 취소와 재통화는 중계소에 남겼다.':'취소와 재통화, 수동 잠금 유지의 조작 이력을 모두 보존했다. 원본과 복원 경위를 구분해 증거 매체로 내보냈다.');
  return result('증거 매체 분리','기록을 담은 봉투를 닫았다. 재생기에서 테이프를 뺐는데, 지하에서 울리던 노크가 세 번 더 들렸다.',{sound:'item',exported:true});
 }
 return null;
}

export function acquireRelayMap(s){if(s.flags.relayMap)return false;s.flags.relayMap=true;return true;}

export function arrivalBodyLine(s){const b=bodyState(s);return b.leg?(b.arm?'다리를 딛을 곳도, 붙잡을 손도 허전해. 남은 팔로 바닥을 밀었다. 여기까지는 왔어.':'다리가 있어야 할 자리가 허전해. 바닥을 짚으니 손바닥에 젖은 흙이 묻었다. 여기까지 기어왔구나.'):b.arms>=2?'두 소매가 비에 달라붙었다. 봉투를 몸으로 밀어 여기까지 왔다. 혼자서는 더 버티기 어려울 것 같아.':b.arm?'빈 소매가 비에 달라붙었다. 남은 손으로 봉투를 끌어안았다. 누군가 이 꼴을 보면 뭐라고 할까.':'비를 맞고 나니 다리에 힘이 풀린다. 그래도 걸을 수 있어. 봉투부터 젖지 않게 하자.';}
