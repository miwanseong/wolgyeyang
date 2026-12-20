export const SHADOW_ENTRY_DURATION=6.2;
export function shadowDoorAnchor(anchor,geometry){return{...anchor,y:anchor.y+geometry.dy+geometry.height-5};}
const clamp=n=>Math.max(0,Math.min(1,n));
const smooth=n=>{const x=clamp(n);return x*x*(3-2*x);};
// Facing names describe the side of the door on which the corridor lies.
// Walking is measured in travelled pixels; a pause never advances the gait.
export function shadowEntryPose(door,time){
 const t=Math.max(0,time),normal=({east:[1,0],west:[-1,0],north:[0,1],south:[0,-1]})[door.facing]||[1,0],tangent=[-normal[1],normal[0]],approach=clamp(t/2.2),enter=clamp((t-3.4)/1.7);
 let forward=108-78*approach,side=24*(1-approach),distance=Math.hypot(78,24)*approach;
 const moving=t<2.2||t>=3.4&&t<5.1;
 let dx=-normal[0]*78-tangent[0]*24,dy=-normal[1]*78-tangent[1]*24;
 if(t>=2.2){forward=30;side=0;dx=-normal[0];dy=-normal[1];}
 if(t>=3.4){forward=30-60*enter;distance+=60*enter;}
 const openness=t<2.65?0:t<3.4?smooth((t-2.65)/.75):t<5.35?1:1-smooth((t-5.35)/.85);
 return{x:door.x+normal[0]*forward+tangent[0]*side,y:door.y+normal[1]*forward+tangent[1]*side,
  dx,dy,direction:Math.atan2(dy,dx),moving,distance,openness,entering:t>=3.4,hidden:t>=5.1,
  normal,door,opacity:t>=5.1?0:Math.min(1,t*5),done:t>=SHADOW_ENTRY_DURATION};
}

export function shadowReleasePose(door,time){
 const step=clamp((time-5.3)/1.65);
 return {
  x:door.x-18+step*18,y:door.y+69-step*69,
  direction:Math.atan2(-69,18),moving:time>=5.3&&step<1,distance:Math.hypot(72,7)*step,
  opacity:Math.min(1,time*2)*Math.max(0,1-clamp((time-6.25)/1.05)),
  hidden:time>=7.3,
 };
}
