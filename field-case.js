import {phases, records} from './sealed-case-data.js?v=944c8443301e';

export const caseMap = 'shadowArchive';
export const houseMap='shadowHouse';
export const houseEntry=[11.5,20];
export const houseReturn=[16.4,19.8];
export const caseEntry = [13, 21];
export const caseReturn = [7.1, 12.2];
export const caseHallEntry=[10.15,21];
export const caseHallReturn=[6.5,11.5];

export function nearShadowDoor(s, door, distance) {
  return s.map === 'serviceHall' && !s.flags.chapter2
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
  stairBook:'서윤의 작은 수첩',
  returnCharm:'귀로부 · 돌아올 문을 짚는 부적',
  returnBell:'붉은 끈의 놋방울',
};

export function caseStage(flags) {
  const solved = phases.findIndex((_, i) => !flags['fieldCaseSolved' + i]);
  return solved === -1 ? phases.length : solved;
}

export function fieldCaseAction(s, action, choice) {
  const has=id=>s.bag.includes(id);
  if(action==='foreshadow'&&s.map==='serviceHall'){
    return {title:'야간 인계 쪽지',note:'field-case-foreshadow',line:`미정의 글씨. 「야간 순찰자께. 복도에서 노크 소리가 나면 시간을 적어 주세요.」\n\n아래엔 날짜만 다르고 시각은 전부 같다. 00:19. 마지막 줄은 종이가 젖어 번졌다.`};
  }
  if(s.map==='oldBoiler'){
    if(action==='stairBook')return {
      title:'서윤의 작은 수첩',item:'stairBook',note:'stair-book',
      line:'「언니, 내가 내려갔던 길을 적어 둘게. 책상 오른쪽을 지나 왼쪽 철문으로 들어가. 거기서 보일러 쪽으로 쭉 가면 문이 하나 더 있어.」\n\n대문 그림 밑에 빨간 점이 셋 찍혀 있다.\n\n「처음엔 할머니가 날 따라오는 줄 알았어. 집에 가는 길을 몰라서 내 소매를 잡은 거였어. 그래서 돌아오는 길에 실을 풀어 뒀어.」'
    };
    if(action==='returnCharm')return {
      title:'세 번 접은 부적',item:'returnCharm',note:'return-charm',
      line:'부적 뒷면에 서윤이가 연필로 화살표를 그렸다.\n\n「귀로부. 밖으로 나갈 문에 붙이는 거래. 맨 왼쪽 낡은 철문에 붙여 줘. 그쪽에서 보면 할머니 댁 대문에 달려 있을 거야.」'
    };
    if(action==='returnBell')return {
      title:'붉은 끈의 놋방울',item:'returnBell',note:'return-bell',sound:'returnBell',
      line:'방울을 떼자 복도 끝에서 끌리던 발소리가 뚝 멎었다. 끈에 감긴 종이를 폈다.\n\n「뒤에서 달려오는 소리가 들리면 이걸 울려. 잠깐은 멈춰. 그때 할머니 손을 꼭 잡고 뛰어.」'
    };
    if(action==='carbon')return has('serviceCarbon')?{line:'탄소 인수지를 꺼낸 자리다.'}:{item:'serviceCarbon',sound:'paper',note:'field-case-separate-carbon',line:'미정 씨 글씨야. 「2023년 11월 4일, 23:44, 지하 내선 재수신. 응답석 01.」 정우가 숨진 해의 인계 기록과는 다른 봉투야. 취소 뒤에 전화가 한 번 더 왔었다고?'};
  }
  if (s.map !== caseMap) return null;
  const flags = s.flags, stage = caseStage(flags);
  if(action==='chair'){
    if(flags.shadowReleased)return {line:'나무 의자는 빈 자리를 향해 있다. 한동안 앉은 사람이 없었던 것처럼 먼지가 고르게 덮여 있다.'};
    if(!flags.fieldCasePlayed){
      flags.shadowRoomObserved=true;
      return {title:'당직실의 나무 의자',line:'의자는 시계 쪽을 향해 있다. 컵 밑에만 마른 물자국이 남아 있다. 시계는 19분을 지나고 있다.'};
    }
    flags.shadowRoomChanged=true;
    return {title:'당직실의 나무 의자',note:'shadow-room-changed',line:'의자가 돌아서 있다. 방금까지 누가 앉아 있었는지 자리가 젖었다. 물자국은 문턱 쪽으로 이어진다.\n\n등받이에 손을 얹자 손바닥 아래서 똑, 똑, 똑.\n\n“언니, 그때 정말 문이 열린 걸 봤어?”\n\n…아니. 난 전화로 열렸다고만 했어. 정우 씨가 안에서 문을 밀고 있었는데.',sound:'shadowLateTick'};
  }
  if(action==='clock')return {title:'당직실 벽시계',line:flags.fieldCasePlayed?'초침이 19분에서 멎었다. 유리 안쪽에 물방울이 맺혀 있다.':'초침이 고르게 움직인다. 의자 옆의 머그컵이 비어 있다.',sound:flags.fieldCasePlayed?'shadowLateTick':'shadowDryTick'};
  if(action==='cassette')return has('caseCassette')||flags.fieldCasePlayed?{line:'재생기에 넣으려고 꺼낸 카세트의 케이스다.'}:{item:'caseCassette',note:'field-case-tape-origin',line:'재생기 옆에 R-24 카세트가 놓여 있어. 테이프는 멈춰 있는데… 상자 안에서 누가 세 번 두드렸어.'};
  if(action==='nameplate')return has('caseNameplate')||flags.shadowNameHung?{line:'문패가 놓여 있던 자리에 물자국만 남았다.'}:{item:'caseNameplate',sound:'paper',note:'shadow-nameplate',line:'헝겊 속에 복례의 문패가 들어 있어. 바깥에서 본 그림자가 손을 댔던 자리와 못 구멍이 맞겠다.'};
  if(action==='oldSite'){
    if(flags.shadowReleased)return {title:'고쳐 쓴 대피 명부',line:'‘빈집’ 위에 내가 그은 선이 남아 있다. 그 아래 한복례, 한 사람. 사진을 기울이자 문 밖에 나란히 놓인 흰 고무신 한 켤레가 보였다.'};
    flags.shadowSiteRead=true;
    return {title:'철거 전 집터 기록과 서윤의 메모',note:'shadow-old-site',line:`1977년 여름. 물에 잠긴 골목 끝집. 대문에는 흰 실이 감겨 있고, 문패엔 한복례라고 쓰여 있다. 사진 아래 대피 명부에는 ‘빈집’ 두 글자뿐이다.

사진을 뒤집었다.

「언니, 여기 살던 할머니는 귀가 어두워서 문을 세 번씩 두드렸대. 밖에서 세 번 받아 주면 안심하고 나오셨고. 그날은 구조대가 명부만 보고 그냥 지나갔어.」

「이 집을 헐고 아파트를 지을 때 문턱이랑 빗장을 그대로 지하로 옮겼대. 사진에 보이는 저 못 자국, 우리 설비실 문에도 있어.」

맨 아래에는 급히 눌러쓴 한 줄이 있었다.

「정우 아저씨가 갇힌 날 녹음 좀 들어 봐. 전화가 끊긴 다음부터.」`};
  }
  if(action==='whiteThread')return has('caseWhiteThread')?{line:'빗장 고정용 흰 실을 꺼낸 자리다.'}:{item:'caseWhiteThread',sound:'clothHide',note:'shadow-white-thread',line:'문턱돌과 함께 묶여 있던 흰 실. 미정 씨가 붙인 글씨가 남아 있어. 「문패를 먼저 달고, 빗장은 열린 쪽에 묶어 둘 것. 물에 갇힌 사람을 기다릴 때 그 집에서 하던 방식.」'};
  if(action==='threshold'){
    if(flags.shadowReleased){
      if(flags.shadowHouseEscaped)return {line:'흰 매듭이 열린 빗장을 잡고 있다. 이제 문 안쪽에서 아무 소리도 나지 않는다.'};
      return choice==='answer'?{enterHouse:true}:{line:'흰 매듭 너머로 비 내리던 옛 마당이 잠깐 비쳤다.',choices:[['문턱 너머 남은 잔상을 본다','answer']]};
    }
    if(flags.shadowRoomObserved&&!flags.shadowRoomChanged&&flags.fieldCasePlayed)return {line:'문턱에서 들리던 소리가 옆방으로 옮겨 갔다. 들어올 때 봤던 의자 쪽이다.'};
    if(!flags.shadowSiteRead||!flags.fieldCasePlayed)return {line:'돌 밑에서 세 번 두드리는 소리가 난다. 누구를 기다리는 걸까. 집터 기록과 R-24 내선부터 들어 보자.'};
    if(!flags.shadowNameHung){
      if(!has('caseNameplate'))return {line:'문 위에 낡은 못 하나만 남아 있다. 사진 옆에 접힌 헝겊이 있었지. 거기부터 살펴보자.'};
      if(choice!=='hang')return {line:'문 위 못의 녹 자국이 복례의 문패와 맞아. 먼저 이름부터 돌려놓자.',choices:[['복례의 문패를 건다','hang']]};
      flags.shadowNameHung=true;
      return {line:'문패가 못에 걸렸다. 문 안쪽에서 노인의 목소리가 들렸다. “누가 또 우리 집을 비었다고 그래. 나 여기 있는데.”',sound:'shadowKnock',remove:'caseNameplate'};
    }
    if(!flags.shadowLatchHeld){
      if(!has('caseWhiteThread'))return {line:'빗장을 열어도 저절로 돌아와. 근처 수선함에서 열린 채 묶을 흰 실을 찾아보자.'};
      if(choice!=='tie')return {line:'손을 떼면 쇠빗장이 또 닫힐 것 같아. 흰 실로 열린 자리를 묶어 두자.',choices:[['열린 빗장을 흰 실로 묶는다','tie']]};
      flags.shadowLatchHeld=true;
      return {line:'실을 묶자 문턱 너머가 조용해졌다. 기다리고 있어. 내가 듣고 있다는 걸 알려 줄 차례야.',sound:'clothHide',remove:'caseWhiteThread'};
    }
    if(choice!=='answer')return flags.shadowHouseEscaped?{line:'두 번째로 대문을 넘고서야 보였다. 문 안쪽엔 할머니가, 바깥엔 서윤이가 서 있다. 두 사람 사이로 정우 씨의 긴 팔이 뻗어 있다. 정우 씨가 문을 밀 때마다 팔이 빗장처럼 길어져 도로 문을 닫는다.\n\n그날도 누군가 밖에서 이걸 잡아 줬어야 했어. 내가 여기 있을게.',choices:[['세 번 두드리고 열린 문 앞에서 답한다','answer']]}:{line:'문틈으로 빗물이 쏟아졌다. 사진 속 마당이다. 대문 앞에서 서윤이가 맨발로 서 있다. 입술만 움직이는데 목소리가 내 등 뒤에서 들린다. “언니, 나 그날부터 계속 여기서 문 열어 주고 있어. 근데 나가도 자꾸 이 집이야.”',choices:[['세 번 두드리고 문 너머를 본다','answer']]};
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
  const index = phases.findIndex(phase => phase.evidence.includes(action));
  if (index !== -1) {
    if (action!=='audio'&&index > stage) return {line:'자료가 봉인돼 있다. 앞선 기록에서 이어지는 번호를 먼저 확인하자.'};
    if (action === 'audio' && !flags.fieldCaseRead_audio && !flags.fieldCasePlayed) {
      if (!flags.shadowRoomObserved)return {line:'재생 버튼을 누르려는데 왼쪽 당직실에서 의자 끄는 소리가 났어. 먼저 그 나무 의자부터 살펴보자.'};
      if (!has('caseCassette')) return {line:'테이프가 들어갈 자리가 비었다. 재생기 바로 왼쪽에 있는 R-24 케이스를 열어 보자.'};
      if (!flags.fieldCaseLine) return {line:'재생기가 켜지지 않는다. 오른쪽 벽 회선 선택반에서 내선 보존 스위치를 올려야겠어.'};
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
  if(s.flags.shadowReleased)return '폐쇄 설비 전실 · 그림자가 열어 둔 문으로 복도에 돌아간다';
  if(s.flags.shadowHouseEscaped)return '옛 문턱 · 손을 놓기 전에 세 번 답한다';
  if(s.flags.shadowLatchHeld)return '옛 문턱 · 빗장 너머에서 들리는 노크에 답한다';
  if(s.flags.shadowNameHung)return s.bag.includes('caseWhiteThread')?'옛 문턱 · 열린 빗장을 묶는다':'전실 오른쪽 보수함에서 흰 실을 꺼낸다';
  if(!s.flags.shadowSiteRead)return '폐쇄 설비 전실 · 아파트 공사 전 집터 기록을 살핀다';
  if(!s.flags.fieldCaseLine)return '통신 조작실 · 오른쪽 벽에서 내선 보존 회선을 켠다';
  if(!s.flags.shadowRoomObserved&&!s.flags.fieldCasePlayed)return '왼쪽 야간 당직실 · 나무 의자를 조사한다';
  if(!s.flags.fieldCasePlayed)return s.bag.includes('caseCassette')?'통신 조작실 · R-24 카세트를 재생한다':'통신 조작실 · 재생기 옆 카세트 케이스를 살핀다';
  if(s.flags.shadowRoomObserved&&!s.flags.shadowRoomChanged)return '야간 당직실 · 초침 소리가 나던 곳으로 돌아간다';
  if(!s.bag.includes('caseNameplate'))return '옛 문턱에 걸 문패 · 전실 사진 왼쪽의 헝겊을 푼다';
  return '폐쇄 설비 전실 · 세 번 두드리는 옛 문턱을 조사한다';
}

export function boilerObjective(s){
  const x=s.x/32,y=s.y/32;
  const open=s.flags['open_shadow-inner-door'];
  if(s.flags.returnToCourt){
    if(x<22.5)return open?'오른쪽 인계 전실 문을 통과한다':'오른쪽 인계 전실 문을 E로 연다';
    return '책상 오른쪽 아래로 내려가 점검계단을 오른다';
  }
  if(y>19)return s.bag.includes('stairBook')?'붉은 실을 따라 책상 오른쪽으로 올라간다':'계단 왼쪽 수첩을 살피고 붉은 실을 따라 올라간다';
  if(x>22.5){
    if(x<25&&y>15&&y<18&&!s.bag.includes('returnCharm')&&!s.flags.charmPlaced)return '왼쪽 벽의 부적을 살핀 뒤 바로 위 매듭이 달린 문으로 간다';
    if(y>15.5)return '책상 위쪽에서 왼쪽 벽의 붉은 매듭을 찾는다';
    if(open)return '열린 인계 전실 문으로 왼쪽 통로에 들어간다';
    return '붉은 매듭 아래 인계 전실 문을 E로 연다';
  }
  if(x>15)return '붉은 실을 따라 왼쪽 보일러실까지 간다';
  if(s.bag.includes('returnCharm'))return '보일러실 왼쪽 벽의 낡은 철문에 귀로부를 붙인다';
  return '보일러실 왼쪽 벽 · 낡은 철문을 E로 연다';
}
