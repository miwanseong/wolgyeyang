import {clearSegment} from './world.js?v=533982effe0b';

export class HollowPressure{
 constructor(){this.reset();}
 reset(){
  this.remaining=0;
  this.cooldown=2;
  this.count=0;
  this.lastAge=0;
  this.intensity=0;
  this.figure=null;
 }
 update(map,player,enemy,dx,dy,dt,allowed){
  if(enemy.kind!=='hollow'||!enemy.active){
   this.reset();
   return null;
  }
  if(enemy.age<this.lastAge)this.reset();
  this.lastAge=enemy.age;
  const distance=Math.hypot(player.x-enemy.x,player.y-enemy.y);
  const chasing=allowed&&enemy.mode==='chase'&&!player.hidden&&distance<360;
  const target=chasing?Math.max(.15,1-distance/360):0;
  this.intensity+=(target-this.intensity)*Math.min(1,dt*4);
  this.remaining=Math.max(0,this.remaining-dt);
  if(!this.remaining)this.figure=null;
  if(!chasing||this.count>=2)return null;
  this.cooldown=Math.max(0,this.cooldown-dt);
  const speed=Math.hypot(dx,dy);
  if(this.cooldown>0||speed<.1||distance<52||distance>310)return null;
  const fx=dx/speed,fy=dy/speed,side=this.count%2===0?1:-1;
  for(const offset of [22*side,-22*side,0]){
   const spot={x:player.x+fx*83-fy*offset,y:player.y+fy*83+fx*offset};
   if(!clearSegment(map,player,spot))continue;
   this.figure={...spot,flip:spot.x>player.x,pan:Math.max(-.85,Math.min(.85,(spot.x-player.x)/96))};
   this.remaining=.82;
   this.cooldown=8;
   this.count++;
   return this.figure;
  }
  this.cooldown=.35;
  return null;
 }
 offset(t,reduced){
  if(reduced||!this.intensity)return {x:0,y:0};
  const weight=this.intensity;
  return {x:Math.sin(t*.016)*2.8*weight,y:Math.cos(t*.021)*1.9*weight};
 }
}
