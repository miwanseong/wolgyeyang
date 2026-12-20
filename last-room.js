// Elapsed seconds are local to the sequence, never persisted in a game slot.
const clamp=n=>Math.max(0,Math.min(1,n));
export function lastRoomFrame(t){
 const closed=t>=6.5;
 return {t,closed,depth:clamp((t-6.5)/12)**1.55,
   pace:1-clamp((t-8)/9),end:t>=22,
   shadeX:17.7-6.45*clamp((t-1.1)/2.85),
   shadeY:14.5-6.85*clamp((t-3.95)/2.45),
   fade:clamp((t-18.1)/2.4)};
}
export const floodCues=[
 [0,'pen',.95,0],[1.2,'stepWater0',.58,.75],[2,'stepWater1',.68,.52],
 [2.9,'stepWater0',.72,-.18],[3.95,'stepWater1',.62,-.65],
 [4.8,'stepWater0',.59,-.74],[5.55,'stepWater1',.53,-.8],
 [6.5,'doorClose',1,-.68],[7.24,'caseSwitch',.97,-.65],
 [8,'laundryRise',.76,0],[10,'heartbeat',.84,0],[11.32,'heartbeat',.9,0],
 [12.6,'omenKnock',.9,-.8],[14.56,'whisper',.7,.5],
 [16.9,'stepWater1',.84,0],[18.55,'thud',.51,0],[20,'shadowKnock',.38,-.7]
];
export function floodLine(f,near){
 if(f.t<1)return '';
 if(f.t<3.85)return '서하　…잠깐. 저거, 내 그림자잖아.';
 if(!f.closed)return near?'서하　기다려!':'[발소리가 문 쪽으로 멀어진다]';
 if(f.t<7.9)return '[문밖에서 빗장이 걸리는 소리]';
 if(f.t<10.4)return '서하　열어 주세요! 저 아직 안 나갔어요!';
 if(f.t<12.5)return near?'[문 너머에서 누가 숨을 고른다]':'[물이 발목을 덮는다]';
 if(f.t<14.5)return '[문밖에서 세 번. 내가 두드리던 박자다.]';
 if(f.t<16.9)return '문밖의 내 목소리　네. 제가 직접 확인했어요.';
 if(f.t<18.65)return '문밖의 내 목소리　안에 아무도 없어요.';
 return '';
}
export function drawFlood(c,f,s,reduced){
 if(!f.closed)return;
 const depth=f.depth*71,top=224-depth,phase=reduced?0:f.t;
 c.save();c.beginPath();c.rect(320,top,288,512-top);c.clip();
 const water=c.createLinearGradient(0,top,0,512);
 water.addColorStop(0,'#506a73');water.addColorStop(1,'#091518');
 c.globalAlpha=.1+.83*f.depth;c.fillStyle=water;c.fillRect(320,top,288,512-top);
 c.fillStyle='#93b4bb';c.globalAlpha=.42;
 for(let i=0;i<62;i++){
   const x=322+(i*43)%279+Math.sin(i+phase*2)*4;
   const y=top+(i*77)%(512-top);
   c.fillRect(x,y,3+i%13,.7);
 }
 c.strokeStyle='#94b7ba';c.lineWidth=.85;
 for(const [x,y] of [[s.x,s.y],[360,230],[448,265],[563,257],[362,432]]){
   for(let i=0;i<2;i++){
     const r=(phase*.9+i*.5)%1;
     c.globalAlpha=(1-r)*.68;c.beginPath();c.ellipse(x,y-depth,10+r*24,2+r*7,0,0,Math.PI*2);c.stroke();
   }
 }
 if(f.depth>.65){
   for(let i=0;i<9;i++){
     const u=(phase+i*.31)%1;
     c.globalAlpha=.6*(1-u);c.beginPath();c.arc(s.x+Math.sin(i+u*6)*5,s.y-49-u*31,1+i%2,0,Math.PI*2);c.stroke();
   }
 }
 c.restore();
}
