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
  reach:clamp((t-2.2)/.45),reaching:t>=2.2&&t<3.4,normal,door,opacity:t>=5.1?0:Math.min(1,t*5),done:t>=SHADOW_ENTRY_DURATION};
}

export function drawShadowReach(c,p){
 if(!p.reaching)return;const n=p.normal,u=p.reach,a={x:p.x-n[0]*2,y:p.y-34},b={x:p.x-n[0]*8,y:p.y-23},target={x:p.door.x+n[0]*10,y:p.door.y-23+n[1]*12},hand={x:b.x+(target.x-b.x)*u,y:b.y+(target.y-b.y)*u};
 c.fillStyle='#000';for(const [start,end]of[[a,b],[b,hand]]){const steps=Math.max(1,Math.ceil(Math.hypot(end.x-start.x,end.y-start.y)));for(let i=0;i<=steps;i++)c.fillRect(Math.round(start.x+(end.x-start.x)*i/steps)-1,Math.round(start.y+(end.y-start.y)*i/steps)-1,3,3);}
}
