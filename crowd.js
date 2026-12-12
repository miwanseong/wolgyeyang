import {fleeActor} from './npc-threat.js?v=e7c7bf700f68';
import {advanceGait,actorStride} from './gait.js?v=e7c7bf700f68';
import {canMove,findPath} from './world.js?v=e7c7bf700f68';
export const CROWD_ROUTES={
 relayYard:[[[24,18],[30,18]],[[25,25],[31,25]],[[8,14],[17,14]]],
 relayEntry:[[[10,25],[20,25]],[[26,26],[36,26]],[[18.7,13],[19,15]]],
 relayArchive:[[[16,14],[19,15]],[[34,14],[41,14]]],
 relayPlant:[[[31,26],[43,26]]],
 relaySignal:[[[29,28],[41,28]]]
};
export class Crowd{
 constructor(){this.map=null;this.people=[];}
 update(map,s,dt,allowed=true,threat=null){
  if(this.map!==map.id){this.map=map.id;this.people=(CROWD_ROUTES[map.id]||[]).map((route,i)=>({ambient:true,crowdIndex:i,column:i%3,route,x:route[0][0]*32,y:route[0][1]*32,target:1,wait:i*.8,walk:i,path:[],repath:0,direction:i%4,moving:false}));}
  if(s.flags.relayLastVoice)return [];
  for(const n of this.people){
   n.moving=false;if(n.gone||s.flags['crowdLost_'+map.id+'_'+n.crowdIndex]){n.gone=true;continue;}if(!allowed)continue;if(fleeActor(map,s,n,threat,dt))continue;n.wait-=dt;if(n.wait>0)continue;
   const p={x:n.route[n.target][0]*32,y:n.route[n.target][1]*32};n.repath-=dt;
   if(n.repath<=0){n.path=findPath(map,n,p);n.repath=.9;}
   const next=n.path[0]||p,dx=next.x-n.x,dy=next.y-n.y,d=Math.hypot(dx,dy);
   if(d<5)n.path.shift();if(Math.hypot(p.x-n.x,p.y-n.y)<8){n.target=1-n.target;n.wait=2;n.repath=0;continue;}
   const step=Math.min(d,dt*(s.flags.relayPower?13:29));if(d){const x=n.x+dx/d*step,y=n.y+dy/d*step;if(canMove(map,x,y)&&Math.hypot(x-s.x,y-s.y)>26){n.x=x;n.y=y;n.walk=advanceGait(n.walk,step,actorStride(n.column+1));n.moving=true;n.direction=Math.abs(dx)>Math.abs(dy)?dx>0?2:1:dy<0?3:0;}}
  }
  return this.people.filter(n=>!n.gone);
 }
}

const CROWD_LINES={
 relayYard:[
  ['우산을 차에 두고 왔어요. 차가 어느 쪽이었더라…','저 소리, 주차장 쪽에서도 들렸어요. 차로 가기가 겁나요.'],
  ['차단기가 올라가야 나갈 수 있어요. 방금도 올라가는 줄 알았는데.','차단기 앞으로 가지 마세요. 아까 뛰어간 분이 아직 안 돌아왔어요.'],
  ['비 맞는 건 괜찮아요. 저 안은 들어가면 또 줄을 서야 하니까.','현관 앞에 서 있던 사람들이 한꺼번에 고개를 돌렸어요.'],
 ],
 relayEntry:[
  ['번호표가 손에 붙었어요. 처음부터 젖어 있었나 봐요.','접수창에서 방금 번호를 불렀어요. 그 소리를 듣고도요.'],
  ['뒷문으로 가라는데, 창구에서는 계속 여기서 기다리래요.','아까 뒷문으로 가라던 직원, 어디 갔죠?'],
  ['대기 의자 밑에 시계를 떨어뜨렸어요. 찾으러 가도 될까요?','시계는 됐어요. 먼저 여기서 나가요.'],
 ],
 relayArchive:[
  ['같은 상자가 두 개예요. 돌려놓으라는데 어느 걸 열었는지 모르겠어요.','서가 뒤였어요. 그쪽 통로는 가지 마세요.'],
  ['이어폰에서 남의 숨소리가 났어요. 선을 뽑아도 들려요.','이어폰을 내려놨는데, 이번엔 제 뒤에서 숨을 쉬어요.'],
 ],
 relayPlant:[['냉각관이 멎으면 확인하라고 했는데, 소리가 끊겼다 다시 나요.','펌프 소리가 비명에 묻혔어요. 지금도 도는지 모르겠어요.']],
 relaySignal:[['송출등이 꺼지면 돌아가도 된다고 했어요. 계속 저 색이네요.','비명이 스피커에서도 났어요. 마이크는 아무도 안 잡고 있는데.']],
};
export function crowdLine(map,index,frightened){
 return CROWD_LINES[map]?.[index]?.[frightened?1:0]||'잠깐… 여기가 제가 기다리던 곳이었나요?';
}
