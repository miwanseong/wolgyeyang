export const WATCHER_RECTS = [
  [3, 3, 96, 220, 0.461], [190, 3, 84, 220, 0.517], [377, 3, 88, 220, 0.539], [564, 3, 93, 220, 0.543],
  [3, 229, 105, 220, 0.492], [190, 229, 110, 220, 0.519], [377, 229, 109, 220, 0.508], [564, 229, 113, 220, 0.495],
  [3, 455, 173, 220, 0.496], [190, 455, 139, 220, 0.558], [377, 455, 181, 220, 0.483], [564, 455, 132, 220, 0.505],
  [3, 681, 99, 220, 0.451],
  [190, 681, 91, 220, 0.524], [377, 681, 95, 220, 0.579], [564, 681, 96, 220, 0.495], [3, 907, 99, 220, 0.442],
];

// The spin follows the encounter phase. The run advances only when feet travel.
const RUN_HEIGHTS=[84,78,84,81];

export function watcherFrame(enemy,player,reduced=false){
 const towardsLeft=player?.x<enemy.x;
 const cycle=(enemy.phaseTime||0)%9;
 if(enemy.intro||enemy.signal==='away')return {index:0,flip:false,height:83};
 if(enemy.punish){
  const direction=enemy.walking?enemy.facing:Math.atan2((player?.y??enemy.y)-enemy.y,(player?.x??enemy.x)-enemy.x);
  const side=Math.abs(Math.cos(direction))>.58;
  const stride=enemy.walking&&!reduced?Math.floor(enemy.walkDistance/11)%4:0;
  const firstPose=side?8:Math.sin(direction)<0?13:4;
  return {index:firstPose+stride,flip:side&&Math.cos(direction)<0,height:RUN_HEIGHTS[stride]};
 }
 if(enemy.signal==='watch')return {index:12,flip:false,height:83};
 if(enemy.signal==='turn')return {index:Math.min(3,Math.floor(Math.max(0,cycle-5)*4)),flip:towardsLeft,height:83};
 return {index:0,flip:false,height:83};
}
