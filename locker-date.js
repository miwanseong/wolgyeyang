const oldDate = '0411';

export function chooseLockerDate(previous, random = Math.random) {
  const days = Array.from({length:336}, (_, i) => {
    const day = String(i % 28 + 1).padStart(2,'0');
    const month = String(Math.floor(i / 28) + 1).padStart(2,'0');
    return day + month;
  }).filter(date => date !== previous && date !== oldDate);
  return days[Math.floor(random()*days.length)];
}

export function lockerDate(state) {
  const code = typeof state.lockerDate === 'string' && /^(0[1-9]|1\d|2[0-8])(0[1-9]|1[0-2])$/.test(state.lockerDate) ? state.lockerDate : oldDate;
  return {code, day:Number(code.slice(0,2)), month:Number(code.slice(2))};
}


const swapHint='달력엔 월이 먼저지만, 보관함엔 일이 먼저야. 월이랑 일의 자리를 바꿔 써. 두 칸씩이고, 한 자리면 앞에 0을 붙여.';
export const seoyunLockerNote='서윤의 공책. 「언니, 관리실 달력에서 빨간 동그라미를 찾아. '+swapHint+'」';
export const seoyunBedNote='베개 밑에 서윤의 쪽지가 있다. 「관리실 달력에 동그라미 친 날 말이야. '+swapHint+' 자세한 건 책상 위 공책에 적었어.」';
export const seoyunBedsideNote='서윤의 야간 작업 기록. 지하 방화문 앞에서 끝나는 페이지에 책갈피가 꽂혀 있다. 「언니, 관리실 보관함 열 때. '+swapHint+'」';
export const seoyunLetterNote='발신인 미정. 서윤의 유품과 사고 접수 기록은 관리실 전자 보관함에 있다. 06:00 철거 반출 예정. 미정의 메모: 「나도 열쇠를 건넸다는 말로 기다린 시간을 덮었어. 원본을 보지도 않은 채 또 내 탓만 빼고 말할 수는 없어. 예비 열쇠는 101호 현관 신발장에 있다.」\n덧붙인 서윤의 쪽지에는 「관리실 달력에 표시한 날을 봐. '+swapHint+'」라고 적혀 있다.';
export const lockerMemo='관리인 메모. 원본 접수증과 녹음은 전자 보관함에 봉인했다. 번호를 바꾼 날 관리실 달력에 표시해 두었다. 예비 퓨즈는 지하 창고 작업대에 있다.';
export function calendarClue(s){
 const {month,day}=lockerDate(s);
 return `${month}월 달력. ${day}일에만 빨간 펜으로 동그라미가 쳐져 있다.\n\n달력 모서리에 붙은 서윤의 메모. 「언니, ${swapHint}」`;
}
