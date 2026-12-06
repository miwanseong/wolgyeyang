const remember=(s,id,text)=>{if(!s.notes.some(n=>n.id===id))s.notes.push({id,text});};
export const SHADOW_ITEMS={
 serviceCarbon:'옛 통신 인계함의 23:44 탄소 인수지',
};
export const SHADOW_DESCRIPTION='미정의 통신 인계지. 23:44 지하 내선 재수신, 응답석 01. 통화 내용은 없지만, 취소 뒤에 전화가 한 번 더 왔다는 기록이다. 수정 전 목록과 시각 및 응답석을 대조할 수 있다.';

// The wall is never traversable. The old opening was bricked up after the fire;
// the courtyard service entrance reaches its other side by an actual staircase.
export function followsShadow(s){
 const f=s.flags;
 return f.shadowFollowing??!!(f.shadowWallExamined||f.shadowCircuitOff||f.shadowCabinetOpen||f.shadowRoomFinished||s.map==='oldBoiler'||s.bag.includes('serviceCarbon'));
}
export function startShadowRoute(s){
 if(s.flags.chapter2||s.map!=='serviceHall'||!s.bag.includes('flashlight'))return false;
 if(!followsShadow(s))s.flags.shadowWallSeen=false;
 s.flags.shadowFollowing=true;
 return true;
}
export function shadowStairLocked(s,o){
 return o.to==='oldBoiler'&&!followsShadow(s);
}
export function nextShadowBeat(s){
 if(s.flags.chapter2||!followsShadow(s))return null;
 if(s.map==='serviceHall'&&s.bag.includes('flashlight')&&!s.flags.shadowWallSeen)return'shadowWall';
 return null;
}

const evidence=[
 ['loan','shadow-loan',`11월 3일 · 104호 자료실 열쇠 대여표
17:42, 서윤이 자료 정리를 위해 06번 열쇠를 받았다. 18:12 마감표에는 「06번 미반납 · 사용자 서윤」이라고 적혀 있다. 마감란에 서윤의 서명은 없다.`],
 ['return','shadow-return',`11월 3일 · 미정의 반납 확인지
18:04, 서윤에게서 06번을 직접 받았다. 고리 왼쪽의 줄 자국까지 확인하고 반납 쟁반에 놓았다.
「정우 씨, 쟁반만 비어 있다고 미반납으로 적으면 안 돼요. 이건 제가 받은 열쇠예요.」`],
 ['transfer','shadow-transfer',`11월 3일 · 정우의 점검 작업표
18:07, 마모된 06번을 반납 쟁반에서 회수. 교체 전까지 봉인함 B에 보관. 비품 목록 갱신은 다음 근무 때.
18:12 마감표에는 쟁반에 남은 열쇠만 세는 절차가 인쇄돼 있다.`],
];
const missingEvidence=s=>evidence.filter(([key])=>!s.flags['shadowCase_'+key]);
const verdicts=[
 ['kept','서윤이 열쇠를 가지고 나갔다'],
 ['misread','미정이 다른 열쇠를 06번으로 착각했다'],
 ['transfer','서윤이 반납한 뒤, 정우가 점검 때문에 옮겼다'],
];

export function shadowObjective(s){
 const f=s.flags;if(f.chapter2||!followsShadow(s)||f.shadowCaseClosed)return null;
 if(f.shadowCaseProof)return'그림자 추적 · 후면 관리 복도의 옛 출입구로 돌아가 정정 기록을 남긴다';
 if(!f.shadowWallExamined)return'그림자 추적 · 후면 관리 복도의 막힌 옛 출입구를 조사한다';
 if(!s.bag.includes('serviceKey'))return'그림자 추적 · 관리실 공용 열쇠를 확보한다';
 if(!s.bag.includes('laundryKey'))return'그림자 추적 · 후면 복도의 열쇠판에서 공동 세탁실 열쇠를 찾는다';
 if(!s.bag.includes('rearKey'))return'그림자 추적 · 공동 세탁실 배수를 낮추고 후면 현관 열쇠를 찾는다';
 if(s.map!=='oldBoiler')return'그림자 추적 · 건조 마당 북쪽 점검계단으로 내려간다';
 if(!f.shadowCircuitOff)return'그림자 추적 · 인계함의 저전압 회로를 분리한다';
 if(!f.shadowCabinetOpen)return'그림자 추적 · 인계함 옆 수동 걸쇠를 푼다';
 if(missingEvidence(s).length)return'그림자 추적 · 인계함, 옛 출입구 뒤 반납 확인지, 점검 작업대를 조사한다';
 return f.shadowCaseDeduced?'그림자 추적 · 점검실의 봉인함 B에서 06번 열쇠를 확인한다':'그림자 추적 · 인계함에서 대여표, 반납 확인지, 작업표를 대조한다';
}
export function shadowAction(s,o,choice){
 const action=o.shadowAction;if(!action)return null;
 const f=s.flags;
 if(!followsShadow(s))return{line:o.description};
 if(action==='wall'){
  if(!f.shadowWallSeen)return{line:o.description};
  if(f.shadowCaseClosed)return{line:'휴대폰에 정정 기록을 남겼다. 문은 여전히 막혀 있다. 오늘은 손잡이를 다시 잡지 않는다.'};
  if(f.shadowCaseProof){
   if(choice!=='closeCase')return{line:'처음 그림자를 본 자리다. 반납 뒤의 이동을 빼놓으면 서윤이 열쇠를 가져갔다는 문장만 남는다. 사진 세 장을 묶어, 어떤 기록을 왜 고쳐야 하는지 내 이름으로 적자.',choices:[['06번 열쇠 사건의 정정 기록을 남긴다','closeCase']]};
   f.shadowCaseClosed=true;
   const text=`사건 종결 · 11월 3일, 사라진 06번 열쇠
18:04 서윤은 열쇠를 미정에게 반납했다. 18:07 정우가 점검용 봉인함 B로 옮겼다. 18:12 쟁반만 센 마감표가 서윤을 미반납자로 남겼다. 봉인함 속 열쇠와 반납 확인지를 촬영해 정정의 근거로 남겼다.
사진을 저장하자 손잡이 너머에서 한 번, 가볍게 금속이 울렸다. 문은 열리지 않았다. 그 밤의 그림자가 누구였는지는 여전히 모른다. 하지만 서윤이 열쇠를 돌려준 일만큼은 이제 안다.`;
   remember(s,'shadow-case-closed',text);return{line:text,sound:'omenKnock',closed:true};
  }
  f.shadowWallExamined=true;
  const text=`손잡이는 움직이지 않는다. 방금 그림자가 지나간 문틈에는 벽돌이 꽉 차 있다.
벽에 남은 종이에는 「06번 미반납 · 서윤」이라고 적혀 있다. 날짜는 11월 3일. 서윤이 104호에서 자료를 정리하던 날이다. 안쪽 인계함을 보려면 건조 마당의 점검계단으로 돌아가야 한다.`;
  remember(s,'shadow-case-start',text);return{line:text,sound:'paper'};
 }
 if(action==='isolate'){
  if(f.shadowCircuitOff)return{line:'저전압 차단기의 표시등이 꺼져 있다.'};
  f.shadowCircuitOff=true;return{line:'인계함의 저전압 회로를 분리했다. 이제 옆 전실의 수동 걸쇠를 풀 수 있다.',sound:'flashlightOff'};
 }
 if(action==='release'){
  if(!f.shadowCircuitOff)return{line:'전동 걸쇠가 당기고 있다. 먼저 뒤쪽 표시등 아래의 저전압 차단기를 내리자.'};
  if(f.shadowCabinetOpen)return{line:'수동 걸쇠가 풀려 있다. 옆 인계함 안을 살펴보자.'};
  f.shadowCabinetOpen=true;return{line:'걸쇠를 당기자 인계함 안에서 종이 한 장이 미끄러졌다. 06번 대여 기록이다.',sound:'drawer'};
 }
 if(action==='proof'){
  if(!f.shadowCaseDeduced)return{line:'봉인함 B. 뚜껑의 투명창은 먼지로 흐리다. 이 안을 조사할 근거부터 찾자.'};
  if(f.shadowCaseProof)return{line:'06번 각인과 고리의 줄 자국을 모두 사진에 담았다. 복도의 옛 출입구에서 정정 기록을 남기자.'};
  f.shadowCaseProof=true;
  const text='봉인함 B의 투명창을 닦자 열쇠가 보인다. 06번 각인, 고리 왼쪽의 줄 자국. 미정이 적어 둔 열쇠가 맞다. 봉인은 건드리지 않고 창과 작업표를 함께 촬영했다. 이제 복도로 돌아가 기록을 바로잡을 수 있다.';
  remember(s,'shadow-case-proof',text);return{line:text,sound:'item'};
 }
 if(action==='case'&&!f.shadowCabinetOpen)return{line:'열쇠 인계함은 잠겨 있다. 저전압 차단기와 옆 수동 걸쇠를 먼저 확인하자.'};
 const clue=evidence.find(([key])=>key===(action==='case'?'loan':action));
 if(!clue)return null;
 const [key,id,text]=clue;
 if(!f['shadowCase_'+key]){
  f['shadowCase_'+key]=true;remember(s,id,text);
  return{line:text,sound:'paper'};
 }
 if(action!=='case'||missingEvidence(s).length)return{line:text};
 if(f.shadowCaseDeduced)return{line:'18:04 반납, 18:07 이동, 18:12 쟁반 확인. 결론을 뒷받침할 물증은 작업표에 적힌 봉인함 B에 있다.'};
 if(choice==='transfer'){
  f.shadowCaseDeduced=true;
  return{line:'마감표의 시각은 반납 확인과 점검 이동보다 늦다. 18:12에 쟁반이 비어 있었던 건 18:07에 정우가 열쇠를 옮겼기 때문이다. 봉인함 B에 줄 자국이 난 06번이 남아 있다면 이 설명을 확인할 수 있다.',sound:'paper'};
 }
 const correction=choice==='kept'?'미정은 18:04에 서윤에게서 직접 받았다. 마감표는 18:12의 쟁반만 보여 준다.':choice==='misread'?'미정이 적은 번호와 줄 자국, 정우가 회수했다고 적은 번호가 모두 일치한다.':'세 장의 날짜는 같다. 서윤이 나간 뒤 06번 열쇠에 무슨 일이 있었을까?';
 return{line:correction,choices:verdicts.map(([id,label])=>[label,id])};
}

export function verifyShadowRecord(s){
 if(!s.bag.includes('serviceCarbon')||!s.flags.relayErasure)return false;
 s.flags.shadowRecordMatched=true;
 remember(s,'shadow-matched','아파트 탄소 인수지의23:44 지하 내선·응답석01이 해린의 숨김 전 수신 행과 일치한다. 독립된 인계 기록으로 내가 두 번째 전화를 받았음을 확인했다. 통화의 내용은 송출층 원본으로 확인해야 한다.');return true;
}
export function fullExportReady(s){
 const f=s.flags;return !!(f.relayIncoming&&f.relayCancel&&f.relayOverride&&s.bag.includes('relayCopy')&&f.relayErasure&&f.relayLastVoice&&f.storyVoiceReaction&&(f.storyAcceptedCall||f.storyRefusedCall));
}
export function relayClosureReady(s){return !!(s.bag.includes('relayExport')&&!s.flags.relayRedacted&&fullExportReady(s));}
export function completeRelayClosure(s,answer){
 if(!relayClosureReady(s)||s.flags.relayClosure)return false;
 if(!['accept','refuse'].includes(answer))return false;
 s.flags.storyAcceptedCall=answer==='accept';s.flags.storyRefusedCall=answer==='refuse';s.flags.relayClosure=true;
 remember(s,'relay-final-answer',answer==='accept'?'서윤의 마지막 요청에 내 말로 답했다. 「문은 열리지 않았어. 네 전화를 받은 내가 끊었어.」 통화 종료음이 울렸다. 내 책임을 인정한 말도 원본과 함께 진술한다.':'원본은 지우지 않았지만 서윤의 마지막 질문에는 답하지 못했다. 통화 종료음은 나지 않았다. 답하지 않은 사실까지 진술에 남긴다.');return true;
}
export function relayEndingId(s,hasAllOriginals){
 if(s.flags.relayRedacted)return'silence';
 if(!s.flags.relayClosure)return null;
 if(s.flags.storyRefusedCall)return'unanswered';
 if(s.flags.shadowRecordMatched&&s.flags.storyAcceptedCall)return'answered';
 return hasAllOriginals?'signal':'fragment';
}
