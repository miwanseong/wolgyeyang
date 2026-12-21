const remember=(s,id,text)=>{if(!s.notes.some(n=>n.id===id))s.notes.push({id,text});};
export const SHADOW_ITEMS={
 serviceCarbon:'옛 통신 인계함의 23:44 탄소 인수지',
};
export const SHADOW_DESCRIPTION='미정의 통신 인계지. 23:44 지하 내선 재수신, 응답석 01. 통화 내용은 없지만, 취소 뒤에 전화가 한 번 더 왔다는 기록이다. 수정 전 목록과 시각 및 응답석을 대조할 수 있다.';

export function verifyShadowRecord(s){
 if(!s.bag.includes('serviceCarbon')||!s.flags.relayErasure)return false;
 s.flags.shadowRecordMatched=true;
 remember(s,'shadow-matched','아파트 탄소 인수지의23:44 지하 내선·응답석01이 해린의 숨김 전 수신 행과 일치한다. 독립된 인계 기록으로 내가 두 번째 전화를 받았음을 확인했다. 통화의 내용은 송출층 원본으로 확인해야 한다.');return true;
}
export function fullExportReady(s){
 const f=s.flags;return !!(f.relayIncoming&&f.relayCancel&&f.relayOverride&&s.bag.includes('relayCopy')&&f.relayErasure&&f.relayLastVoice&&f.storyVoiceReaction&&(f.storyVoiceReviewed||f.storyAcceptedCall||f.storyRefusedCall));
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
