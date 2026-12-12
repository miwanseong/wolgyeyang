import {sight} from './world.js?v=533982effe0b';
// Installed luminaires, not a light permanently attached to the player.
export const LAMPS={
 shadowHouse:[[22.1,18.7,112,'fault'],[23.7,9.8,119,'fault'],[14.5,6,136,'steady']],
 serviceHall:[[8,9,100,'fault'],[24,14,90,'steady']],laundry:[[11,9,160,'fault'],[22,20,90,'steady']],rearCourt:[[8,20,140,'steady']],relayService:[[8,9,100,'steady'],[24,14,95,'fault']],relayWorkshop:[[10,10,150,'fault'],[23,14,90,'steady']],relayStore:[[10,10,130,'fault'],[24,14,90,'steady']],
 relayDrain:[[9,8,125,'steady'],[21,12,85,'fault'],[31,12,130,'steady'],[31,24,100,'fault'],[8,22,110,'steady']],
 unit104:[[14.5,14,70,'fault']],
 relayEntry:[[14,10,190,'steady'],[35,11,155,'steady'],[38,19,140,'steady'],[12,26,180,'steady'],[32,26,185,'steady']],
 relayArchive:[[12,12,150,'steady'],[38,12,150,'fault'],[16,26,130,'steady'],[39,27,130,'steady']],
 relayPlant:[[12,12,100,'fault'],[35,12,105,'fault'],[46,26,105,'steady'],[14,32,80,'fault']],
 relaySignal:[[13,15,125,'steady'],[37,15,145,'steady'],[34,28,95,'fault']],
 relayYard:[[12,19,110,'steady'],[30,13,130,'steady'],[24,7,105,'steady']]
};
export function lampStrength(kind,t,reduced=false){if(kind!=='fault')return 1;if(reduced)return .4;const cycle=(t%11000)/1000;return cycle<.12||cycle>.24&&cycle<.37||cycle>1.1&&cycle<1.28?.08:cycle<2.2?.55:.35;}
export function witnessesEntry(map,enemy,s){
 if(!enemy.active)return false;
 const dx=s.x-enemy.x,dy=s.y-enemy.y,d=Math.hypot(dx,dy);
 if(d>104||!sight(map,enemy,s))return false;
 if(d<28)return true;
 const bearing=Math.atan2(dy,dx),facing=enemy.facing??0,angle=Math.atan2(Math.sin(bearing-facing),Math.cos(bearing-facing));
 return Math.abs(angle)<Math.PI/3;
}
export const PUDDLES=[[9,17.7,42,11],[18,20.1,55,14],[28,22.8,45,12],[32.8,15.2,36,10],[22,8.2,31,8]];

export function inPuddle(s){return s.map==='relayDrain'?s.x>12*32&&s.x<27*32&&s.y>=10*32&&s.y<=14*32:s.map==='relayYard'&&PUDDLES.some(([x,y,rx,ry])=>Math.pow((s.x-x*32)/rx,2)+Math.pow((s.y-y*32)/ry,2)<=1);}
