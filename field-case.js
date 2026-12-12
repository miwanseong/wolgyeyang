import {phases, records} from './sealed-case-data.js?v=5136c50d7f64';

export const caseMap = 'shadowArchive';
export const houseMap='shadowHouse';
export const houseEntry=[11.5,20];
export const houseReturn=[16.4,19.8];
export const caseEntry = [13, 21];
export const caseReturn = [7.1, 12.2];

export function nearShadowDoor(s, door, distance) {
  return s.map === 'serviceHall' && !s.flags.chapter2 && !(s.flags.fieldCaseDelivered&&s.flags.shadowReleased)
    && !s.hidden && Math.hypot(s.x - door.x, s.y - door.y) <= distance;
}

export function canFollowShadow(s,door){
  return s.flags.shadowTrailSeen&&nearShadowDoor(s,door,190);
}

export const CASE_ITEMS={
  caseArchiveKey:'설비 전실 열쇠',
  caseCassette:'비상 내선 카세트 R-24',
  casePacket:'R-24 재조사 증거 봉투',
  caseReceipt:'R-24 재조사 접수증',
  caseNameplate:'복례의 낡은 문패',
  caseWhiteThread:'문빗장에 감는 흰 실',
};

export function shadowObjective(s){
 const f=s.flags,has=id=>s.bag.includes(id);
 if(!f.fieldCaseFollowing||(f.fieldCaseDelivered&&f.shadowReleased)||f.chapter2)return null;
 if(f.fieldCaseClosed&&f.shadowReleased)return '후면 관리 복도 · 증거를 인계한다';
 if(s.map==='oldBoiler'){
  if(!has('caseArchiveKey'))return '옛 인계 전실 · 문을 열고 벽의 열쇠 인계함을 확인한다';
  if(!has('caseCassette'))return '후면 점검실 · 봉인함 B에서 R-24 카세트를 챙긴다';
  return '옛 설비실 서쪽 벽 · 그림자가 지나간 문을 반대편에서 연다';
 }
 if(s.map==='rearCourt')return '건조 마당 · 시트 뒤 점검계단으로 내려간다';
 if(s.map==='laundry')return !f.laundryDrained?'공동 세탁실 · 배수 밸브로 물을 뺀다':has('rearKey')?'공동 세탁실 · 후면 문으로 건조 마당에 나간다':'공동 세탁실 · 상자 밑에서 후면 열쇠를 챙긴다';
 if(s.map==='serviceHall')return has('laundryKey')?'후면 관리 복도 · 공동 세탁실로 들어간다':'후면 관리 복도 · 경비 인계 열쇠판에서 세탁실 열쇠를 찾는다';
 return null;
}

export function caseStage(flags) {
  const solved = phases.findIndex((_, i) => !flags['fieldCaseSolved' + i]);
  return solved === -1 ? phases.length : solved;
}

export function fieldCaseAction(s, action, choice) {
  const has=id=>s.bag.includes(id);
  if(action==='foreshadow'&&s.map==='serviceHall'){
    return {title:'야간 인계 쪽지',note:'field-case-foreshadow',line:`미정의 글씨. 「2024년 11월 4일 00:16 경보. 아직 문 닫히는 소리는 없었음. 00:19 내선 R-24가 끊김. 통화는 후면 점검실 봉인함 B에 따로 남겨 둘 것. 복도 쪽은 막혔으니 세탁실 뒤 마당 계단 이용.」

쪽지 모서리에는 ‘정우 씨가 아직 안에서 기다림’이라고 적혀 있다. 그 아래로 다른 날짜의 메모가 겹쳐 있다. ‘아주머니가 살던 집도 이 자리였다. 할머니 말로는 그때도 세 번씩 두드렸다고.’`};
  }
  if(s.map==='oldBoiler'){
    if(action==='archiveKey')return has('caseArchiveKey')?{line:'설비 전실 열쇠를 꺼낸 자리에 「R-24 녹취 원본 → 봉인함 B」라는 표가 남아 있다.'}:{item:'caseArchiveKey',sound:'drawer',note:'field-case-stair-key',line:'옛 배치도에 그려진 설비 전실 열쇠야. 반납표에 「R-24 녹취 원본은 후면 점검실 봉인함 B」라고 적혀 있어.'};
    if(action==='cassette'){
      if(!has('caseArchiveKey'))return {line:'봉인함에 번호만 남아 있다. 옛 인계 전실 열쇠판의 반납표를 확인해 보자.'};
      return has('caseCassette')?{line:'봉인함 B에는 잘라 낸 봉인 띠만 남았다.'}:{item:'caseCassette',sound:'drawer',note:'field-case-tape-origin',line:'테이프에 R-24라고 적혀 있어. 전실에서 걸려 온 구조 요청을 따로 보존한 건가? 서쪽 설비 전실에 있는 재생기로 확인하자.'};
    }
    if(action==='nameplate')return has('caseNameplate')?{line:'문패 뒷면을 옮겨 적은 종이만 남았다.'}:{item:'caseNameplate',sound:'drawer',note:'shadow-nameplate',line:'가라앉은 옛집에서 건졌다는 문패야. 「한복례」. 뒷면에는 ‘새 건물 지하에 문턱과 함께 보관’이라고 적혀 있어. 복도에서 본 그림자도 이 문을 찾고 있었나?'};
    if(action==='carbon')return has('serviceCarbon')?{line:'탄소 인수지를 꺼낸 자리다.'}:{item:'serviceCarbon',sound:'paper',note:'field-case-separate-carbon',line:'미정 씨 글씨야. 「2023년 11월 4일, 23:44, 지하 내선 재수신. 응답석 01.」 정우가 숨진 해의 인계 기록과는 다른 봉투야. 취소 뒤에 전화가 한 번 더 왔었다고?'};
  }
  if(action==='handover'&&s.map==='serviceHall'&&s.flags.fieldCaseClosed){
    if(s.flags.fieldCaseDelivered)return {line:'조사 기록을 넣어 둔 접수함이다. 이제 원래 가려던 길로 돌아가자.'};
    if(!s.flags.shadowReleased)return {line:'봉투를 내려놓으려는데 벽 너머에서 또 세 번 두드리는 소리가 났다. 점검계단 아래 옛 문턱에서 아직 끝낼 일이 있다.'};
    if(!has('casePacket'))return {line:'인계할 봉투가 없다. 원본을 묶어 둔 전실의 작업대를 확인하자.'};
    s.flags.fieldCaseDelivered=true;
    return {completed:true,item:'caseReceipt',remove:'casePacket',note:'field-case-delivered',line:'서하는 인계함에 봉투를 넣었다. 접수증에 옛집과 아파트의 주소를 나란히 적고, 그 아래 복례의 이름을 한 번 더 썼다.'};
  }
  if (s.map !== caseMap) return null;
  const flags = s.flags, stage = caseStage(flags);
  if(action==='oldSite'){
    flags.shadowSiteRead=true;
    return {title:'철거 전 집터 기록과 서윤의 메모',note:'shadow-old-site',line:`1977년 여름, 이 자리는 골목 끝 한복례의 집이었다. 큰물이 마당을 덮던 날, 대피 명부에는 ‘안에 사람 없음’이라고 쓰였다. 이웃은 마지막까지 문 안쪽에서 세 번씩 두드리는 소리를 들었다. 이후 아파트를 지을 때 그 집의 문턱돌과 쇠빗장을 지하 점검문에 다시 썼다.

사진 뒷면에 서윤의 글씨가 있다. 「응답이 없는데도 비었다고 적은 거야. 언니, 또 안에서 누가 부르면 문 앞까지 와 줘. 세 번 두드리면 세 번 답하는 집이었대.」`};
  }
  if(action==='whiteThread')return has('caseWhiteThread')?{line:'빗장 고정용 흰 실을 꺼낸 자리다.'}:{item:'caseWhiteThread',sound:'clothHide',note:'shadow-white-thread',line:'문턱돌과 함께 묶여 있던 흰 실. 미정 씨가 붙인 글씨가 남아 있어. 「문패를 먼저 달고, 빗장은 열린 쪽에 묶어 둘 것. 물에 갇힌 사람을 기다릴 때 그 집에서 하던 방식.」'};
  if(action==='threshold'){
    if(flags.shadowReleased){
      if(flags.shadowHouseEscaped)return {line:'흰 매듭이 열린 빗장을 잡고 있다. 이제 문 안쪽에서 아무 소리도 나지 않는다.'};
      return choice==='answer'?{enterHouse:true}:{line:'흰 매듭 너머로 비 내리던 옛 마당이 잠깐 비쳤다.',choices:[['문턱 너머 남은 잔상을 본다','answer']]};
    }
    if(!flags.shadowSiteRead||!flags.fieldCasePlayed)return {line:'돌 밑에서 세 번 두드리는 소리가 난다. 누구를 기다리는 걸까. 집터 기록과 R-24 내선부터 들어 보자.'};
    if(!flags.shadowNameHung){
      if(!has('caseNameplate'))return {line:'문 위에 낡은 못 하나만 남아 있다. 거기에 걸렸던 문패가 옛 인계 전실에 있을 거야.'};
      if(choice!=='hang')return {line:'문 위 못의 녹 자국이 복례의 문패와 맞아. 먼저 이름부터 돌려놓자.',choices:[['복례의 문패를 건다','hang']]};
      flags.shadowNameHung=true;
      return {line:'문패가 못에 걸렸다. 문턱 너머에서 세 번, 아주 천천히 두드렸다.',sound:'shadowKnock',remove:'caseNameplate'};
    }
    if(!flags.shadowLatchHeld){
      if(!has('caseWhiteThread'))return {line:'빗장을 열어도 저절로 돌아와. 근처 수선함에서 열린 채 묶을 흰 실을 찾아보자.'};
      if(choice!=='tie')return {line:'손을 떼면 쇠빗장이 또 닫힐 것 같아. 흰 실로 열린 자리를 묶어 두자.',choices:[['열린 빗장을 흰 실로 묶는다','tie']]};
      flags.shadowLatchHeld=true;
      return {line:'실을 묶자 문턱 너머가 조용해졌다. 기다리고 있어. 내가 듣고 있다는 걸 알려 줄 차례야.',sound:'clothHide',remove:'caseWhiteThread'};
    }
    if(choice!=='answer')return flags.shadowHouseEscaped?{line:'돌아온 문턱에서 다시 세 번 두드렸다. 안쪽에는 사람 하나가 겨우 설 만큼 자리가 비어 있다.',choices:[['세 번 두드리고 열린 문 앞에서 답한다','answer']]}:{line:'세 번 두드리자 문 저편에서 빗소리가 났다. 고개를 들자 지하 벽이 있던 자리에 낯선 마당이 보였다.',choices:[['세 번 두드리고 문 너머를 본다','answer']]};
    if(!flags.shadowHouseEscaped)return {enterHouse:true};
    return {release:true,line:'들었어요. 문 열어 놨어요. 이제 나오셔도 돼요.'};
  }
  if (action === 'switch') {
    if (flags.fieldCaseLine) return {line:'내선 재생용 보존 회선의 표시등이 켜져 있다.'};
    flags.fieldCaseLine = true;
    return {line:'‘내선 보존’이라고 적힌 스위치를 올렸다. 재생기에서 아무것도 듣지 않았는데 문턱 쪽에서 세 번 두드렸다.', sound:'caseSwitch'};
  }
  if(action==='dispatch'){
    if(stage<phases.length)return {line:'구조 기록은 이 조사에서 마지막으로 대조해야 한다. 우선 누가 문을 닫았는지 확인하자.'};
    flags.fieldCaseRead_dispatch=true;
    return {title:records.dispatch.title,line:records.dispatch.text,note:'field-case-dispatch'};
  }
  if (action === 'file') {
    if(!flags.shadowReleased)return {line:'전실에서 같은 소리가 계속 난다. 증거를 묶기 전에 옛 문턱에 누가 남아 있는지 확인하자.'};
    if (flags.fieldCaseClosed) return {line:'R-24 원본과 대조 기록을 봉투에 담았다. 점검계단으로 나가자.',item:!flags.fieldCaseDelivered&&!has('casePacket')?'casePacket':null};
    if (choice !== 'seal') return {line:'서윤이 남긴 옛집 사진과 R-24 카세트는 같은 문턱을 가리켜. 이 기록이 또 흩어지지 않게 봉투에 같이 넣자.', choices:[['R-24 원본을 봉인한다','seal']]};
    flags.fieldCaseClosed = true;
    return {line:'문턱돌의 사진, 서윤의 메모, R-24 원본을 함께 담았다. 겉면에 「벽 너머에서 세 번 두드림. 문패를 돌려놓고 열린 빗장 앞에서 응답. 이후 같은 소리는 들리지 않음」이라고 적었다.',closed:true,item:'casePacket',remove:'caseCassette'};
  }
  const index = phases.findIndex(phase => phase.evidence.includes(action));
  if (index !== -1) {
    if (action!=='audio'&&index > stage) return {line:'자료가 봉인돼 있다. 앞선 기록에서 이어지는 번호를 먼저 확인하자.'};
    if (action === 'audio' && !flags.fieldCaseRead_audio && !flags.fieldCasePlayed) {
      if (!has('caseCassette')) return {line:'테이프가 들어갈 자리가 비었다. 계단 아래 후면 점검실의 봉인함 B를 확인하자.'};
      if (!flags.fieldCaseLine) return {line:'재생기가 켜지지 않는다. 도현의 장치 소견과 벽의 회선 선택반을 확인하자.'};
      return {replay:true};
    }
    flags['fieldCaseRead_' + action] = true;
    let observation=null;
    const phase=phases[index];
    if(index===stage&&phase.evidence.every(id=>flags['fieldCaseRead_'+id])){
      flags['fieldCaseSolved'+index]=true;
      observation={id:'field-case-deduction-'+index,text:phase.result};
    }
    return {title:records[action].title, line:records[action].text, note:'field-case-' + action, observation};
  }
  if (action !== 'review') return null;
  if(stage===phases.length)return {title:'서하의 조사 수첩',line:phases.map(phase=>phase.result).join('\n\n')};
  const unread=phases[stage].evidence.filter(id=>!flags['fieldCaseRead_'+id]);
  return {title:'서하의 조사 수첩',line:unread.length?'아직 '+unread.map(id=>records[id].title).join(', ')+'을 확인하지 못했다.':phases[stage].result};
}

export function caseObjective(s) {
  if (s.flags.fieldCaseClosed&&s.flags.shadowReleased) return s.flags.fieldCaseDelivered?'폐쇄 설비 전실 · 점검계단으로 돌아간다':'폐쇄 설비 전실 · 점검계단으로 돌아가 봉투를 복도에 인계한다';
  if(!s.flags.shadowSiteRead)return '폐쇄 설비 전실 · 아파트 공사 전 집터 기록을 살핀다';
  if(!s.flags.fieldCaseLine)return '통신 조작실 · 내선 보존 회선을 켠다';
  if(!s.flags.fieldCasePlayed)return '통신 조작실 · R-24 카세트를 재생한다';
  if(!s.flags.shadowReleased)return '폐쇄 설비 전실 · 세 번 두드리는 옛 문턱을 조사한다';
  return '폐쇄 설비 전실 · 옛집의 사진과 녹취를 봉투에 묶는다';
}
