import {hauntEligible} from './haunt-causality.js?v=6274a0d87eab';
import {chooseRelayHunter,hollowStage} from './hollow-art.js?v=6274a0d87eab';
import {bindWatcher} from './encounters.js?v=6274a0d87eab';
import {canMove,findPath} from './world.js?v=6274a0d87eab';
export class RandomHunt{
 constructor(random=Math.random){this.random=random;this.reset();}
 reset(s=null){this.state=s;this.delay=45+this.random()*45;this.rest=0;this.wasBusy=false;this.lastKind=null;this.watcherDelay=5;}
 spare(seconds=100){this.rest=Math.max(this.rest,seconds);this.delay=110+this.random()*80;}
 update(map,s,dt,enemy,allowed=true){
  if(this.state!==s)this.reset(s);
  if(s.ending||['shadowArchive','shadowHouse','subsidence','surveyMirror'].includes(s.map)||s.bag.includes('relayExport'))return false;
  if(!allowed||s.hidden)return false;
  if(enemy.active){this.wasBusy=true;return false;}
  if(this.wasBusy){this.wasBusy=false;this.rest=Math.max(this.rest,s.flags.chapter2?45:12);}
  const watcherPending=!s.flags.chapter2&&s.flags.power&&!s.flags.met_redlight&&['basement','upper'].includes(s.map);
  if(watcherPending){
   this.watcherDelay=(this.watcherDelay??5)-dt;
   if(this.watcherDelay>0)return false;
   this.watcherDelay=2;
   if(!bindWatcher(map,s,enemy,canMove,findPath))return false;
   Object.assign(enemy,{active:true,kind:'redlight',mode:'search',signal:'away',hollowTime:38,grace:2.2,phaseTime:0});
   this.lastKind='redlight';return true;
  }
  if(this.rest>0){this.rest=Math.max(0,this.rest-dt);return false;}
  if(!s.flags.chapter2&&(!s.bag.includes('flashlight')||!['apartment','basement','upper','serviceHall'].includes(s.map)))return false;
  if(!s.flags.chapter2&&this.lastKind===null)this.delay=Math.min(this.delay,24);
  this.delay-=dt;if(this.delay>0)return false;
  this.delay=s.flags.chapter2?110+this.random()*80:22+this.random()*15;
  const eligible=(s.flags.chapter2?['hollow','listener','usher']:['hollow','redlight','jeongwoo']).filter(k=>hauntEligible(s,k));if(!eligible.length)return false;
  if(!enemy.spawn(map,s)){this.delay=5;return false;}
  const roll=this.random();enemy.kind=roll<(s.flags.power?.4:.5)?'hollow':roll<.8||!s.flags.power?'redlight':'jeongwoo';if(s.flags.chapter2)enemy.kind=chooseRelayHunter(roll,this.lastKind);if(!s.flags.chapter2&&enemy.kind===this.lastKind)enemy.kind=enemy.kind==='hollow'?'redlight':'hollow';if(!eligible.includes(enemy.kind))enemy.kind=eligible.filter(k=>k!==this.lastKind)[0]||eligible[0];if(enemy.kind==='redlight'&&!bindWatcher(map,s,enemy,canMove,findPath))enemy.kind='hollow';enemy.hollowStage=hollowStage(s);this.lastKind=enemy.kind;enemy.hollowTime=30+this.random()*16;enemy.grace=2.2;return true;
 }
}
