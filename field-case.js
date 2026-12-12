import {phases, records} from './sealed-case-data.js?v=057f0b7be954';

export const caseMap = 'shadowArchive';
export const caseEntry = [13, 21];
export const caseReturn = [7.1, 14.5];

export function nearShadowDoor(s, door, distance) {
  return s.map === 'serviceHall' && !s.flags.chapter2 && !s.flags.fieldCaseDelivered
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
};

export function shadowObjective(s){
 const f=s.flags,has=id=>s.bag.includes(id);
 if(!f.fieldCaseFollowing||f.fieldCaseDelivered||f.chapter2)return null;
 if(f.fieldCaseClosed)return '후면 관리 복도 · 재조사 봉투를 관리 기록 인계함에 넣는다';
 if(s.map==='oldBoiler'){
  if(!has('caseArchiveKey'))return '옛 인계 전실 · 문을 열고 벽의 열쇠 인계함을 확인한다';
  if(!has('caseCassette'))return '후면 점검실 · 봉인함 B에서 R-24 카세트를 챙긴다';
  return '옛 설비실 · 서쪽 설비 전실 문을 열어 기록을 찾는다';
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

쪽지 모서리에는 ‘정우 씨가 아직 안에서 기다림’이라고만 적혀 있다.`};
  }
  if(s.map==='oldBoiler'){
    if(action==='archiveKey')return has('caseArchiveKey')?{line:'설비 전실 열쇠를 꺼낸 자리에 「R-24 녹취 원본 → 봉인함 B」라는 표가 남아 있다.'}:{item:'caseArchiveKey',sound:'drawer',note:'field-case-stair-key',line:'옛 배치도에 그려진 설비 전실 열쇠야. 반납표에 「R-24 녹취 원본은 후면 점검실 봉인함 B」라고 적혀 있어.'};
    if(action==='cassette'){
      if(!has('caseArchiveKey'))return {line:'봉인함에 번호만 남아 있다. 옛 인계 전실 열쇠판의 반납표를 확인해 보자.'};
      return has('caseCassette')?{line:'봉인함 B에는 잘라 낸 봉인 띠만 남았다.'}:{item:'caseCassette',sound:'drawer',note:'field-case-tape-origin',line:'테이프에 R-24라고 적혀 있어. 전실에서 걸려 온 구조 요청을 따로 보존한 건가? 서쪽 설비 전실에 있는 재생기로 확인하자.'};
    }
    if(action==='carbon')return has('serviceCarbon')?{line:'탄소 인수지를 꺼낸 자리다.'}:{item:'serviceCarbon',sound:'paper',note:'field-case-separate-carbon',line:'미정 씨 글씨야. 「2023년 11월 4일, 23:44, 지하 내선 재수신. 응답석 01.」 정우가 숨진 해의 인계 기록과는 다른 봉투야. 취소 뒤에 전화가 한 번 더 왔었다고?'};
  }
  if(action==='handover'&&s.map==='serviceHall'&&s.flags.fieldCaseClosed){
    if(s.flags.fieldCaseDelivered)return {line:'조사 기록을 넣어 둔 접수함이다. 이제 원래 가려던 길로 돌아가자.'};
    if(!has('casePacket'))return {line:'인계할 봉투가 없다. 원본을 묶어 둔 전실의 작업대를 확인하자.'};
    s.flags.fieldCaseDelivered=true;
    return {completed:true,item:'caseReceipt',remove:'casePacket',note:'field-case-delivered',line:'서하는 접수함에 봉투를 넣고 인수증의 날짜를 확인했다. 이튿날의 기록에는 정우의 사망 경위와 구조를 막은 수동 폐쇄를 따로 조사해 달라는 요청이 남았다.'};
  }
  if (s.map !== caseMap) return null;
  const flags = s.flags, stage = caseStage(flags);
  if (action === 'switch') {
    if (!flags.fieldCaseSolved0 || !flags.fieldCaseRead_dohyun) return {line:'두 회선의 표기가 지워져 있다. 도현의 장치 소견을 먼저 확인하자.'};
    if (flags.fieldCaseLine) return {line:'내선 재생용 보존 회선의 표시등이 켜져 있다.'};
    if (choice === 'public') return {line:'건물 조작 기록은 열람 전용이다. 조작반을 움직일 필요는 없다. 도현이 남긴 내선 재생 지시를 다시 보자.'};
    if (choice === 'archive') {
      flags.fieldCaseLine = true;
      return {line:'보존 회선을 선택하자 서고의 비상 내선 재생기에 표시등이 켜졌다.', sound:'caseSwitch'};
    }
    return {line:'보존 회선과 건물 본선 중 어느 쪽이 내선 재생기에 연결돼 있을까?', choices:[['보존 회선을 연결한다','archive'],['건물 본선을 연결한다','public']]};
  }
  if(action==='dispatch'){
    if(stage<phases.length)return {line:'구조 기록은 이 조사에서 마지막으로 대조해야 한다. 우선 누가 문을 닫았는지 확인하자.'};
    flags.fieldCaseRead_dispatch=true;
    return {title:records.dispatch.title,line:records.dispatch.text,note:'field-case-dispatch'};
  }
  if (action === 'file') {
    if (flags.fieldCaseClosed) return {line:'R-24 원본과 대조 기록을 봉투에 담았다. 점검계단으로 나가자.',item:!flags.fieldCaseDelivered&&!has('casePacket')?'casePacket':null};
    if (stage < phases.length) return {line:'원본을 묶기에는 아직 빠진 부분이 있다. 현장, 내선, 수정 이력을 차례로 대조하자.'};
    if (!flags.fieldCaseRead_dispatch) return {line:'감전으로 숨졌다는 기록만으로는 왜 구조가 늦었는지 알 수 없어. 전실 입구 벽의 구조대 현장 인수표를 가져오자.'};
    if (choice !== 'seal') return {line:'정우가 발견된 곳은 처음 기록과 같다. 그 문을 누가 닫았고 무엇을 지웠는지까지 이제 따로 적을 수 있다.', choices:[['R-24 원본을 봉인한다','seal']]};
    flags.fieldCaseClosed = true;
    return {line:'“2024년 11월 4일. 정우는 감전으로 숨졌다. 구조 요청을 들은 뒤에도 해린은 바깥 조작반으로 격리문을 닫았고, 구조대가 강제로 열 때까지 문은 잠겨 있었다. 감전 시각은 확인할 수 없다.”\n\n봉투를 닫자 전실 안쪽에서 나던 금속음이 멎었다. 빗장이 풀리는 소리가 이번에는 돌아갈 통로에서 났다.', closed:true,item:'casePacket',remove:'caseCassette'};
  }
  const index = phases.findIndex(phase => phase.evidence.includes(action));
  if (index !== -1) {
    if (index > stage) return {line:'자료가 봉인돼 있다. 앞선 기록에서 이어지는 번호를 먼저 확인하자.'};
    if (action === 'audio' && !flags.fieldCaseRead_audio && !flags.fieldCasePlayed) {
      if (!has('caseCassette')) return {line:'테이프가 들어갈 자리가 비었다. 계단 아래 후면 점검실의 봉인함 B를 확인하자.'};
      if (!flags.fieldCaseLine) return {line:'재생기가 켜지지 않는다. 도현의 장치 소견과 벽의 회선 선택반을 확인하자.'};
      return {replay:true};
    }
    flags['fieldCaseRead_' + action] = true;
    return {title:records[action].title, line:records[action].text, note:'field-case-' + action};
  }
  if (action !== 'review') return null;
  if (stage >= phases.length) return {line:'세 기록의 대조를 끝냈다. 전실 입구의 봉인대에서 원본을 묶자.'};
  const phase = phases[stage];
  if (phase.evidence.some(id => !flags['fieldCaseRead_' + id])) return {line:'아직 읽지 않은 자료가 있다. ' + phase.evidence.filter(id => !flags['fieldCaseRead_' + id]).map(id => records[id].title).join(', ') + '부터 확인하자.'};
  if (choice?.proof) {
    if (choice.claim !== phase.answer[0] || choice.proof !== phase.answer[1]) {
      return {line:phase.hint, choices:phase.claims.map(([claim,label])=>[label,{claim}])};
    }
    flags['fieldCaseSolved' + stage] = true;
    return {line:phase.result, note:'field-case-deduction-' + stage};
  }
  if (choice?.claim) {
    const available = phases.slice(0,stage+1).flatMap(item=>item.evidence);
    return {line:'그 판단을 직접 입증하는 자료는 무엇인가?', choices:available.map(proof=>[records[proof].title,{claim:choice.claim,proof}])};
  }
  return {line:phase.prompt, choices:phase.claims.map(([claim,label])=>[label,{claim}])};
}

export function caseObjective(s) {
  if (s.flags.fieldCaseClosed) return '폐쇄 설비 전실 · 점검계단으로 돌아가 봉투를 복도에 인계한다';
  const stage = caseStage(s.flags);
  return [
    '기록 인계실 · 현장 자료를 찾아 작업대에서 대조한다',
    '통신 조작실 · 내선을 복구하고 원본 서고의 출입 기록을 확인한다',
    '원본 서고 · 철제 서가에서 수정 이력을 확인한다',
    s.flags.fieldCaseRead_dispatch?'폐쇄 설비 전실 · 봉인대에서 원본을 묶는다':'폐쇄 설비 전실 · 입구 벽의 구조대 현장 인수표를 확인한다',
  ][stage];
}
