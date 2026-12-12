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


export const seoyunLockerNote='서윤의 공책. 「언니, 관리실 달력에서 빨간 동그라미를 찾아. 적힌 모양 그대로 누르니까 또 틀렸어. 앞에 있던 덩어리를 뒤로 보내고, 뒤에 있던 걸 앞으로 가져오니까 열리더라. 빈 자리까지 네 칸은 다 채워야 해.」';
export const lockerMemo='관리인 메모. 원본 접수증과 녹음은 전자 보관함에 봉인했다. 번호를 바꾼 날 관리실 달력에 표시해 두었다. 예비 퓨즈는 지하 창고 작업대에 있다.';
export function calendarClue(s){
 const {month,day}=lockerDate(s);
 return `${month}월 달력. ${day}일에만 빨간 펜으로 동그라미가 쳐져 있다.`;
}
