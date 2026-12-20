import {phases, records} from './sealed-case-data.js?v=9ddb3966c04c';

export const caseMap = 'shadowArchive';
export const houseMap='shadowHouse';
export const houseEntry=[11.5,20];
export const houseReturn=[22,21.4];
export const caseEntry = [13, 21];
export const caseReturn = [7.1, 12.2];
export const caseHallEntry=[10.15,21];
export const caseHallReturn=[4.65,11.34];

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
  adjustableWrench:'몽키 스패너',
};

export function caseStage(flags) {
  const solved = phases.findIndex((_, i) => !flags['fieldCaseSolved' + i]);
  return solved === -1 ? phases.length : solved;
}

const siteRecord=`1977년 여름 · 침수 피해 조사 사진

물에 잠긴 골목 끝집. 대문엔 ‘한복례’라는 문패가 걸려 있다. 그런데 옆에 붙은 대피 명부엔 이 집만 ‘빈집’이다.

사진 뒷면에 서윤이가 연필로 적어 놨다. 화재 전날 날짜다.

「2023년 11월 3일. 언니, 오늘 사진 정리하다가 이상한 걸 찾았어. 이 문턱에 못 자국 세 개 보이지? 아파트 지을 때 저 돌을 떼어다 지하 설비실에 썼대.」

「이웃 할아버지 말로는 복례 할머니가 안에서 세 번씩 문을 두드리셨대. 밖에서 누가 세 번 받아 주면 그 소릴 따라 나오시려고. 근데 구조하러 온 사람들은 명부만 보고 그냥 갔대.」

「어제 그 돌에 손을 댔더니 내 손바닥 밑에서 세 번 울렸어. 언니, 할머니가 아직도 기다리시나 봐.」`;

const chairMemory=`벽시계를 보던 의자가 내가 선 쪽으로 돌아가 있다. 젖은 등받이에 손을 얹자 손바닥에 세 번 진동이 왔다.

“언니, 그때 문 열린 거 봤어?”

서윤이 목소리다. 불이 났던 날에도 저렇게 물었다.

“…아니. 화면에 열렸다고 뜨길래, 네가 나왔을 줄 알았어. 그래서 출동을 취소했어.”

“나 그때도 문 안에 있었어. 언니가 전화 끊고 나서도 계속 두드렸어.”

“언니가 나왔다고 하니까 다들 그냥 가 버렸어.”

의자에서 떨어진 물방울이 바닥을 거슬러 전실 문턱 쪽으로 흘러간다.`;

export function shadowJournal(s){
  const f=s.flags;
  if(!f.fieldCaseArchiveSeen&&!f.shadowSiteRead&&!f.fieldCasePlayed)return '';
  const lines=['서하의 수첩 · 세 번의 노크'];
  if(f.surveyStone)lines.push('침하 조사 구역 · 아파트 기초 밑에서 못 자국 세 개를 찾았다. 그 자리에 있던 돌은 전실 동쪽 대문 밑에 있다.');
  if(f.shadowSiteRead)lines.push('1977년 여름 · 한복례가 집 안에 있었지만 대피 명부에는 빈집으로 적혔다. 그 집의 문턱돌이 지금 지하 설비실에 있다.');
  if(f.shadowSiteRead||f.fieldCasePlayed)lines.push('2023년 11월 4일 · 지하 서류 창고 화재. 서윤이가 피난문 안에 남아 있었는데 나는 화면만 보고 구조 출동을 취소했다. 동생은 그날 숨졌다.');
  if(f.fieldCasePlayed)lines.push('2024년 11월 4일 · 정우가 빗장 흔적을 없애러 설비 전실에 들어갔다. 해린은 장부를 두고 나오라며 격리문을 닫았다. 정우는 그 안에서 감전으로 숨졌다. R-24에 두 사람의 통화가 남았다.');
  if(f.shadowRoomChanged)lines.push('철거 전날 밤 · R-24가 멎은 뒤에도 노크가 들렸다. 서윤이 목소리가 물자국을 따라 옛 문턱까지 이어졌다.');
  if(f.shadowLatchHeld&&!f.shadowHouseLooped&&!f.shadowHouseEscaped)lines.push('옛 문턱 · 서윤이와 할머니는 둘 다 문 안에 있다. 내가 바깥에서 세 번 두드려 길을 열어야 한다.');
  if(f.shadowHouseLooped&&!f.shadowHouseEscaped)lines.push('옛집 · 혼자 대문을 넘으면 마당으로 되돌아온다. 등잔을 걸었으니 이번에는 복례 할머니와 함께 나가야 한다.');
  if(f.shadowHouseEscaped&&!f.shadowReleased)lines.push('전실 · 복례 할머니와 대문을 넘었다. 할머니 손이 문 안에 남아 있다. 빗장을 붙들고 노크에 답해야 한다.');
  if(f.shadowReleased)lines.push('한복례, 한 사람. 할머니가 문 밖에서 대답하시는 걸 듣고 명부를 고쳤다. 서윤이에게 했던 내 거짓 확인은 아직 남아 있다.');
  return lines.length>1?lines.join('\n\n'):'';
}

const bookClue='「귀로부는 보일러 왼쪽 열쇠 인계함에 숨겼어. 펌프 오른쪽에서 전원을 내리고 왼쪽 벽의 걸쇠를 당겨. 맨 아래 줄, 왼쪽에서 세 번째 열쇠표 뒤야.」';
export function updatedShadowNote(id,text){
  if(id==='stair-book'&&!text.includes('열쇠표'))return text+'\n\n'+bookClue;
  if(id==='shadow-old-site'&&text.includes('정우 아저씨가 갇힌 날'))return siteRecord;
  if(id==='shadow-room-changed'&&text.includes('정우 씨가 안에서'))return chairMemory;
  if(id==='field-case-tape-origin'&&text.includes('상자 안에서'))return '미정의 쪽지 · 2024년 11월 4일. R-24는 정우가 설비 전실에서 걸었던 전화다. 녹음이 끝난 뒤 당직실에서 의자 끄는 소리가 들렸다.';
  if(id==='return-charm')return text.replace('우리 집 대문에','할머니 댁 대문에');
  return text;
}

export function fieldCaseAction(s, action, choice) {
  const has=id=>s.bag.includes(id);
  if(action==='foreshadow'&&s.map==='serviceHall'){
    return {title:'야간 인계 쪽지',note:'field-case-foreshadow',line:`미정의 글씨. 「야간 순찰자께. 복도에서 노크 소리가 나면 시간을 적어 주세요.」\n\n아래엔 날짜만 다르고 시각은 전부 같다. 00:19. 마지막 줄은 종이가 젖어 번졌다.`};
  }
  if(s.map==='oldBoiler'){
    if(action==='wrenchDrawer'){
      if(has('adjustableWrench'))return {line:'기름에 절은 천에 스패너 자국만 남았다.'};
      if(choice==='take')return {item:'adjustableWrench',line:'조절 나사를 돌리자 굳어 있던 턱이 조금씩 벌어진다. 손잡이에 「침하 조사반」이라고 새겨져 있다.'};
      return {sound:'drawer',line:'서랍 안쪽에 기름 묻은 천이 깔려 있다. 천을 들추자 묵직한 몽키 스패너가 나온다.',choices:[['몽키 스패너를 챙긴다','take']]};
    }
    if(action==='stairBook')return {
      title:'서윤의 작은 수첩',item:'stairBook',note:'stair-book',
      line:'2023년 11월 3일 · 서윤의 수첩\n\n「언니, 어제 설비실에서 길을 잃었어. 혹시 나 찾으러 오면 이 길로 와. 책상 오른쪽을 지나 왼쪽 철문으로 들어가. 거기서 보일러 쪽으로 쭉 가면 문이 하나 더 있어.」\n\n대문 그림 밑에 빨간 점이 셋 찍혀 있다.\n\n「처음엔 할머니가 날 따라오는 줄 알았어. 근데 내가 대문을 넘으려니까 내 소매를 잡고 그러셨어. 같이 가자고. 무서워서 나 혼자 뛰어나왔어. 다시 찾아가려고 실을 풀어 뒀어.」\n\n'+bookClue
    };
    const collected=has('returnCharm')||s.flags.charmPlaced;
    if(action==='keyPower'){
      if(s.flags.keyPowerOff||collected)return {line:'열쇠 인계함 전원은 내려가 있다.'};
      s.flags.keyPowerOff=true;
      return {sound:'caseSwitch',line:'붉은 불이 꺼졌다. 보일러 건너편, 왼쪽 벽에서 금속이 풀리는 소리가 났다.'};
    }
    if(action==='keyLatch'){
      if(s.flags.keyBoxOpen||collected)return {line:'걸쇠가 끝까지 내려가 있다. 위쪽 벽의 열쇠 인계함이 열려 있다.'};
      if(!s.flags.keyPowerOff)return {line:'손잡이가 움직이지 않는다. 「순환 펌프 오른쪽에서 인계함 전원을 먼저 차단할 것.」',sound:'puzzleTurn'};
      s.flags.keyBoxOpen=true;
      return {line:'걸쇠를 당기자 위쪽 벽에 달린 인계함이 열렸다. 안에서 열쇠들이 한꺼번에 부딪쳤다.',sound:'fireDoor'};
    }
    if(action==='returnCharm'){
      if(collected)return {line:'세 번째 열쇠표에 종이가 눌렸던 자국만 남았다.'};
      if(!s.flags.keyBoxOpen)return {line:s.flags.keyPowerOff?'전원은 내려갔다. 인계함 아래 왼쪽 벽의 수동 걸쇠가 아직 걸려 있다.':'인계함 문이 잠겼다. 전원선이 오른쪽 순환 펌프 옆 스위치까지 이어져 있다.',sound:'puzzleTurn'};
      if(!has('stairBook'))return {line:'열쇠표 뒷면마다 접은 종이가 붙어 있다. 함 안쪽에 서윤이 글씨가 있다. 「언니, 몇 번째였는지 잊어버릴까 봐 계단 옆 수첩에 그려 놨어.」'};
      if(!choice)return {line:'두 줄로 걸린 열쇠마다 종이가 접혀 있다. 서윤이가 가리킨 열쇠표는 어느 쪽이었지?',choices:[['윗줄 세 번째','upper'],['아랫줄 두 번째','second'],['아랫줄 세 번째','third']]};
      if(choice!=='third')return {line:'빈 종이다. 손을 떼자 바로 옆 열쇠가 혼자 흔들리기 시작했다.',sound:'shadowKnock'};
      return {sound:'paper',
      title:'세 번 접은 부적',item:'returnCharm',note:'return-charm',
      line:'부적 뒷면에 서윤이가 연필로 화살표를 그렸다.\n\n「귀로부. 밖으로 나갈 문에 붙이는 거래. 맨 왼쪽 낡은 철문에 붙여 줘. 그쪽에서 보면 할머니 댁 대문에 달려 있을 거야.」'
    };
    }
    if(action==='returnBell')return {
      title:'붉은 끈의 놋방울',item:'returnBell',note:'return-bell',sound:'returnBell',
      line:'방울을 떼자 복도 끝에서 끌리던 발소리가 뚝 멎었다. 끈에 감긴 종이를 폈다.\n\n「뒤에서 달려오는 소리가 들리면 이걸 울려. 잠깐은 멈춰. 그때 할머니 손을 꼭 잡고 뛰어.」'
    };
    if(action==='carbon')return has('serviceCarbon')?{line:'탄소 인수지를 꺼낸 자리다.'}:{item:'serviceCarbon',sound:'paper',note:'field-case-separate-carbon',line:'미정 씨 글씨야. 「2023년 11월 4일, 23:44, 지하 내선 재수신. 응답석 01.」 정우가 숨진 해의 인계 기록과는 다른 봉투야. 취소 뒤에 전화가 한 번 더 왔었다고?'};
  }
  if(s.map==='subsidence'){
    if(action==='level')return {title:'측량 야장 · 지하 증축 공사',note:'survey-level',line:'침하 원인 조사. 펌프실 바닥을 걷어 내니 옛집 기초가 나왔다. 북쪽 기초석 옆에서 나무 문패를 수습해 동쪽 작업대에 보관했다.\n\n마지막 측정값 아래에 작은 글씨가 있다.\n「망원경에 자꾸 방 안이 보인다. 저쪽은 흙으로 막힌 벽인데.」'};
    if(action==='stone'){
      if(!s.flags.surveyStone)return {line:'세 개의 구멍이 손끝에 꼭 맞는다. 돌 위를 훑던 가느다란 빛이 멈췄다. 왼쪽 측량기의 렌즈가 이쪽을 보고 있다.',sound:'scrape'};
      return {title:'기초석 밑에 끼인 작업 일지',note:'survey-stone',sound:'shadowKnock',line:'「1977년 수해로 헐린 집. 대문을 받치던 돌은 전실 동쪽으로 옮겨 다시 썼다. 못 세 개가 박힌 자리까지 꼭 맞았다.」\n\n종이를 빼자 못 구멍에서 검은 물이 흘러나온다. 물에 잠긴 손가락 세 개가 안쪽에서 돌을 짚는다.'};
    }
    if(action==='nameplate'&&!s.flags.surveyStone&&!has('caseNameplate')&&!s.flags.shadowNameHung)return {line:'헝겊이 젖어 작업대에 달라붙었다. 천 끝에서 뻗은 검은 실이 북쪽 기초석 밑으로 팽팽하게 당겨져 있다.',sound:'scrape'};
  }
  if(action==='nameplate'&&s.map==='subsidence'){
    if(has('caseNameplate')||s.flags.shadowNameHung)return {line:'젖은 헝겊에 한복례라는 이름이 거꾸로 찍혔다.'};
    return {item:'caseNameplate',sound:'clothHide',note:'shadow-nameplate',line:'느슨해진 천을 풀었다. 나무 문패에 새긴 이름은 한복례.\n\n뒷면에 서윤이 글씨가 있다.\n「언니, 이분 집이 빈집이었대. 그런데 문패를 뗄 때 안에서 누가 잡아당겼어.」\n\n아래쪽 문 너머, 설비 전실에서 마른 나무가 삐걱댄다.'};
  }
  if (s.map !== caseMap) return null;
  const flags = s.flags, stage = caseStage(flags);
  if(action==='chair'){
    if(flags.shadowReleased)return {line:'나무 의자는 빈 자리를 향해 있다. 한동안 앉은 사람이 없었던 것처럼 먼지가 고르게 덮여 있다.'};
    if(!flags.fieldCasePlayed){
      flags.shadowRoomObserved=true;
      return {title:'당직실의 나무 의자',line:'복도에서 분명 의자 끄는 소리가 났는데… 아무도 없네. 의자는 벽시계를 향해 있고, 방석은 바싹 말라 있다. 등받이에 귀를 대니 옆방에서 테이프 감기는 소리가 난다.'};
    }
    flags.shadowRoomChanged=true;
    return {voices:['서윤','서하','서윤','서윤'],title:'당직실의 나무 의자',note:'shadow-room-changed',line:chairMemory,sound:'shadowLateTick'};
  }
  if(action==='clock')return {title:'당직실 벽시계',line:flags.fieldCasePlayed?'시계가 0시 19분에서 멎었다. 유리 안쪽에 물방울이 맺혀 있다.':'초침이 고르게 움직인다. 초침이 한 칸 움직일 때마다 옆방에서도 딸깍 소리가 난다.',sound:flags.fieldCasePlayed?'shadowLateTick':'shadowDryTick'};
  if(action==='cassette')return has('caseCassette')||flags.fieldCasePlayed?{line:'재생기에 넣으려고 꺼낸 카세트의 케이스다.'}:{item:'caseCassette',note:'field-case-tape-origin',line:'미정 씨가 케이스에 쪽지를 붙여 놨다.\n\n「서하야. 서윤이가 떠나고 꼭 일 년 뒤, 정우 씨가 죽던 날 통화야. 2024년 11월 4일. 이번엔 설비 전실에서 걸려 온 전화야. 서윤이가 갇혔던 곳은 옆 창고였지.」\n\n「녹음 끝까지 들어 봐. 릴이 멎으면 옆방에서 누가 의자를 끌어.」'};

  if(action==='oldSite'){
    if(flags.shadowReleased)return {title:'고쳐 쓴 대피 명부',line:'‘빈집’ 위에 내가 그은 선이 남아 있다. 그 아래 한복례, 한 사람. 사진을 기울이자 문 밖에 나란히 놓인 흰 고무신 한 켤레가 보였다.'};
    flags.shadowSiteRead=true;
    return {title:'옛 집터 사진과 서윤의 메모',note:'shadow-old-site',line:siteRecord};
  }
  if(action==='whiteThread')return has('caseWhiteThread')||flags.shadowLatchHeld?{title:'빈 반짇고리',line:'실패가 있던 칸에 둥근 먼지 자국만 남았다.'}:{item:'caseWhiteThread',sound:'clothHide',note:'shadow-white-thread',line:'반짇고리 안에 감아 둔 흰 실. 미정 씨가 붙인 글씨가 남아 있어. 「문패를 먼저 달고, 빗장은 열린 쪽에 묶어 둘 것. 물에 갇힌 사람을 기다릴 때 그 집에서 하던 방식.」'};
  if(action==='threshold'){
    if(flags.shadowReleased){
      if(flags.shadowHouseEscaped)return {line:'흰 매듭이 열린 빗장을 잡고 있다. 이제 문 안쪽에서 아무 소리도 나지 않는다.'};
      return choice==='answer'?{enterHouse:true}:{line:'흰 매듭 너머로 비 내리던 옛 마당이 잠깐 비쳤다.',choices:[['문턱 너머 남은 잔상을 본다','answer']]};
    }
    if(flags.shadowRoomObserved&&!flags.shadowRoomChanged&&flags.fieldCasePlayed)return {line:'문턱에서 들리던 소리가 옆방으로 옮겨 갔다. 들어올 때 봤던 의자 쪽이다.'};
    if(flags.shadowSiteRead&&!flags.fieldCasePlayed)return {line:'사진 속 문턱돌이 맞아. 근데 이쪽에 귀를 대니까 옆방에서 전화벨이 들려. 통신 조작실 재생기부터 확인해 보자.'};
    if(!flags.shadowSiteRead)return {line:'돌 아래서 누가 세 번 두드렸다. 이 돌이 어디서 왔는지부터 알아봐야겠어.'};
    if(!flags.shadowNameHung){
      if(!has('caseNameplate'))return {line:'문 위에 낡은 못 하나만 남아 있다. 못 아래 꼬리표에 ‘문패 보관처 · 점검 통로 북쪽 침하 조사 구역’이라고 적혀 있다.'};
      if(choice!=='hang')return {voices:['서하'],line:'사진 속 집이야. 바깥에선 빈집이라고 적었는데, 안에선 아직 두드리고 있어.\n\n“한복례 할머니, 거기 계세요?”\n\n세 번. 이번엔 내 손에 든 문패가 울렸다.',choices:[['복례의 문패를 건다','hang']]};
      flags.shadowNameHung=true;
      return {voices:['한복례','서윤'],line:'“누가 또 우리 집을 비었다고 그래. 나 여기 있는데.”\n\n문패를 걸자 할머니 목소리 뒤로 낯익은 소리가 겹쳤다. 녹음 끝에 들렸던 빗장 소리다.\n\n“언니, 저 소리가 나면 문이 또 닫혀. 내가 아무리 밀어도 안 돼.”',sound:'shadowKnock',remove:'caseNameplate'};
    }
    if(!flags.shadowLatchHeld){
      if(!has('caseWhiteThread'))return {line:'빗장을 열어도 저절로 돌아와. 대문 오른쪽 반짇고리에서 열린 채 묶을 흰 실을 찾아보자.'};
      if(choice!=='tie')return {line:'손을 떼면 쇠빗장이 또 닫힐 것 같아. 흰 실로 열린 자리를 묶어 두자.',choices:[['열린 빗장을 흰 실로 묶는다','tie']]};
      flags.shadowLatchHeld=true;
      return {voices:['서윤'],line:'손을 놓아도 빗장이 열린 채 버틴다. 문 안에서 다시 세 번.\n\n“언니, 이번엔 대답해 줘.”',sound:'clothHide',remove:'caseWhiteThread'};
    }
    if(choice!=='answer'){
      if(flags.shadowHouseEscaped)return {
        voices:['정우','서하'],line:`내 발은 전실 바닥에 닿았는데 소매를 잡은 할머니 손은 아직 문 안에 있다. 뒤에서 쫓아오던 쇳소리가 문 바로 앞에서 멎었다.

“닫아. 아무도 못 나가게.”

정우 씨 목소리다. 문틈에 낀 손가락이 쇠빗장처럼 길어진다. 자기도 저 안에서 살려 달라고 했으면서, 죽어서도 문을 잠그고 있다.\n\n흰 실이 한 올씩 끊어졌다. 나는 두 손으로 빗장을 붙잡았다.

“할머니, 제 목소리 들리세요?”

소매를 잡은 손이 내 손목을 세 번 두드렸다.`,
        choices:[['세 번 두드리고 열린 문 앞에서 답한다','answer']]
      };
      return {
        voices:['서윤','서윤','서하','서윤','서윤'],line:`문틈으로 흙탕물이 스몄다. 사진 속 대문 앞에 서윤이가 맨발로 서 있다.

“불이 났던 날, 눈을 뜨니까 여기였어. 할머니가 그러시더라. 너도 안에 있는데 다들 나간 줄 알았구나, 하고.”

서윤이가 손가락으로 젖은 문턱을 쓸었다.

“그땐 우리 둘뿐이었어. 근데 어느 날부터 정우 아저씨가 문을 잠가. 저 전화가 끊기는 소리만 나면.”

“너도 같이 나와. 언니가 문 잡고 있을게.”

“나도 할머니 손을 잡고 몇 번이나 나가 봤어. 문만 넘으면 다시 저 마당이야.”

문 너머에서 할머니가 서윤이의 손을 꼭 잡았다.

“우린 둘 다 안에 있잖아. 밖에서 대답해 줄 사람이 필요해. 언니, 어릴 때처럼 세 번만 두드려 줘.”`,
        choices:[['세 번 두드리고 문 너머를 본다','answer']]
      };
    }
    if(!flags.shadowHouseEscaped)return {enterHouse:true};
    return {release:true,line:'들었어요. 문 열어 놨어요. 이제 나오셔도 돼요.'};
  }
  if (action === 'switch') {
    if (flags.fieldCaseLine) return {line:'내선 재생용 보존 회선의 표시등이 켜져 있다.'};
    flags.fieldCaseLine = true;
    return {line:'‘내선 보존’이라고 적힌 스위치를 올렸다. 재생기에서 아무것도 듣지 않았는데 문턱 쪽에서 세 번 두드렸다.', sound:'caseSwitch'};
  }
  if(action==='dispatch'){
    flags.fieldCaseRead_dispatch=true;
    return {title:records.dispatch.title,line:records.dispatch.date+' · 설비 전실\n\n'+records.dispatch.text,note:'field-case-dispatch'};
  }
  const index = phases.findIndex(phase => phase.evidence.includes(action));
  if (index !== -1) {
    if(action!=='audio'&&index>stage){
      const next=phases[stage].evidence.find(id=>!flags['fieldCaseRead_'+id]);
      return {title:records[action].title,line:records[action].text.split('\n')[0]+'\n\n나머지 장은 봉인돼 있다. 봉인 띠에 다음 기록의 제목이 적혀 있다. 「'+(records[next]?.title||phases[stage].result)+'」'};
    }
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
    const record=records[action];
    const context=action==='audio'?'정우 씨는 서윤이가 죽은 뒤 피난문의 빗장 흔적을 지우러 왔다가 이 전실에서 감전으로 숨졌다. 그때 정우 씨와 통화한 사람은 해린 씨였다.\n\n':'';
    return {title:record.title, line:record.date+' · '+record.title+'\n\n'+context+record.text, note:'field-case-' + action, observation};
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
  if(s.flags.shadowNameHung)return s.bag.includes('caseWhiteThread')?'옛 문턱 · 열린 빗장을 묶는다':'대문 오른쪽 반짇고리에서 흰 실을 꺼낸다';
  if(!s.flags.shadowSiteRead)return '폐쇄 설비 전실 · 아파트 공사 전 집터 기록을 살핀다';
  if(!s.flags.fieldCaseLine)return '통신 조작실 · 오른쪽 벽에서 내선 보존 회선을 켠다';
  if(!s.flags.shadowRoomObserved&&!s.flags.fieldCasePlayed)return '왼쪽 야간 당직실 · 나무 의자를 조사한다';
  if(!s.flags.fieldCasePlayed)return s.bag.includes('caseCassette')?'통신 조작실 · R-24 카세트를 재생한다':'통신 조작실 · 재생기 옆 카세트 케이스를 살핀다';
  if(s.flags.shadowRoomObserved&&!s.flags.shadowRoomChanged)return '야간 당직실 · 초침 소리가 나던 곳으로 돌아간다';
  if(!s.bag.includes('caseNameplate'))return '옛 문턱의 문패 · 두 방 사이 통로 북쪽의 침하 조사 구역으로';
  return '전실 동쪽 샛길 · 돌문턱 위의 대문을 조사한다';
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

    if(y>15.5)return '책상 위쪽에서 왼쪽 벽의 붉은 매듭을 찾는다';
    if(open)return '열린 인계 전실 문으로 왼쪽 통로에 들어간다';
    return '붉은 매듭 아래 인계 전실 문을 E로 연다';
  }
  if(x>15)return '붉은 실을 따라 왼쪽 보일러실까지 간다';
  if(s.bag.includes('stairBook')&&!s.bag.includes('returnCharm')&&!s.flags.charmPlaced){
    if(!s.flags.keyPowerOff)return '서윤의 수첩 · 순환 펌프 오른쪽에서 인계함 전원을 내린다';
    if(!s.flags.keyBoxOpen)return '왼쪽 벽 · 인계함 수동 걸쇠를 당긴다';
    return '보일러 왼쪽 · 인계함의 열쇠표를 조사한다';
  }
  if(s.bag.includes('returnCharm'))return '보일러실 왼쪽 벽의 낡은 철문에 귀로부를 붙인다';
  return '보일러실 왼쪽 벽 · 낡은 철문을 E로 연다';
}
