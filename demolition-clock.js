const startMinute=23*60+41, demolitionMinute=30*60;
export const NIGHT_SECONDS=35*60;

export function nightSeconds(saved){
 return Number.isFinite(saved)?Math.max(0,Math.min(NIGHT_SECONDS,saved)):NIGHT_SECONDS;
}

export function nightDisplay(seconds){
 const elapsedFraction=1-nightSeconds(seconds)/NIGHT_SECONDS;
 const clock=Math.floor(startMinute+(demolitionMinute-startMinute)*elapsedFraction)%1440;
 const remaining=Math.ceil(nightSeconds(seconds));
 const two=n=>String(n).padStart(2,'0');
 return {clock:two(Math.floor(clock/60))+':'+two(clock%60),remaining:two(Math.floor(remaining/60))+':'+two(remaining%60)};
}
