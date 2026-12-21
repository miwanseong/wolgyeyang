import {discoveryEnding} from './discoveries.js?v=ebbcdc20dfbf';
import {hasOriginals} from './story.js?v=ebbcdc20dfbf';
import {residentOutcome} from './npc-threat.js?v=ebbcdc20dfbf';
import {stormEndingBeat} from './story-flow.js?v=ebbcdc20dfbf';
import {lowerLightForPickup} from './body.js?v=ebbcdc20dfbf';
export const TRAP_DOORS=['relay-quiet-inner-door','relay-booth-door'];
export function chooseRecordRoute(s,route){
 if(!s.bag.includes('relayCopy')||s.bag.includes('relayExport'))return false;
 if(route==='A'){s.flags.routeA=true;s.flags.routeB=false;s.bag=s.bag.filter(k=>k!=='editPass');return true;}
 if(route==='B'&&!s.flags.routeA){s.flags.routeB=true;if(!s.bag.includes('editPass')){lowerLightForPickup(s);s.bag.push('editPass');}return true;}return false;
}
export function beginLockEvent(s){
 if(s.flags.relayTrapSeen||s.map!=='relaySignal'||s.y>19*32)return false;
 s.flags.relayTrapSeen=true;s.flags.relayTrapActive=true;s.relayTrapElapsed=0;for(const id of TRAP_DOORS)s.flags['open_'+id]=false;return true;
}
export function tickLockEvent(s,dt,allowed){
 if(!s.flags.relayTrapActive||!allowed)return null;
 if(s.map!=='relaySignal'){releaseLock(s,true);return null;}
 const before=s.relayTrapElapsed||0;s.relayTrapElapsed=Math.min(60,before+dt);
 for(const mark of [1,3,5])if(before<mark&&s.relayTrapElapsed>=mark)return 'knock';return null;
}
export function releaseLock(s,force=false){if(!s.flags.relayTrapActive||!force&&(s.relayTrapElapsed||0)<6)return false;s.flags.relayTrapActive=false;for(const id of TRAP_DOORS)s.flags['open_'+id]=true;return true;}

export function routeFilm(s,id,film){
 if(id==='surrender'&&!hasOriginals(s))return {...film,beats:[
  ['내 목소리','녹음테이프를 창구 위에 올렸다. 그날 내가 한 확인과 취소를 내 말로 진술했다.',''],
  ['남겨 둔 증거','아파트에서 미처 챙기지 못한 자료가 있다고 말했다. 확인하지 못한 사실까지 채워 넣지는 않았다.',''],
  ['진술 접수','녹음과 진술의 인수 번호를 받았다. 조사는 이제 시작이었다.','']
 ]};
 if(!['signal','fragment','answered','silence','unanswered'].includes(id))return film;
 const beats=[stormEndingBeat(s),residentOutcome(s)].filter(Boolean);
 const statements=[];
 if(s.flags.deduced_mijeong)statements.push('미정의 수첩을 첨부했다. 예비 열쇠로는 위쪽 빗장이 풀리지 않았다.');
 if(s.flags.deduced_dohyun)statements.push('도현이 소리를 들은 시각에 펌프가 멈춰 있었다는 운전표를 붙였다.');
 if(s.flags.deduced_haerin)statements.push('해린의 보고서에서 빠진 전화에 표시하고 수정 전표를 붙였다.');
 if(id!=='silence'&&statements.length)beats.push(['수첩에서 찾아낸 모순',statements.join('\n'),'조사한 자료를 봉투에 더한다']);
 if(id==='fragment'){
  const missing=[!s.bag.includes('receipt')&&'시설팀 출동 접수증',!s.bag.includes('evidence')&&'피난문 개조 기록'].filter(Boolean);
  if(missing.length)beats.push(['아파트에 남긴 자료','미확보  '+missing.join(' · ')+'\n중계소에서 받은 사본과 따로 적어 두었다.','']);
 }
 const personal=discoveryEnding(s);
 return {...film,beats:[...beats,...film.beats,...(personal&&['signal','fragment','answered'].includes(id)?[personal]:[])]};
}
