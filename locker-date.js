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
