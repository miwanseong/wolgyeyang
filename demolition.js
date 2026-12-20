// The world and player keep moving underneath the falling ceiling.
export function demolition({world,scene,sound,screen,live,done}){
 const view=screen.querySelector('canvas'),c=view.getContext('2d');
 const card=screen.querySelector('article'),caption=screen.querySelector('output');
 card.hidden=true;screen.hidden=false;screen.focus();
 const W=view.width=800,H=view.height=460;
 c.imageSmoothingEnabled=false;
 const debris=Array.from({length:146},(_,i)=>({
  x:Math.random()*W,start:.12+Math.random()*3.19,
  size:2+Math.random()*(i%6?7:26),spin:Math.random()*7-3.5,
  dx:Math.random()*100-50
 }));
 const slabs=Array.from({length:11},(_,i)=>({
  x:i*80-35,y:Math.sin(i*37)*18,tilt:Math.sin(i*73)*.18,
  start:2.43+Math.abs(i-5)*.061
 }));
 let last=performance.now(),time=0,cue=0;
 const sounds=[
  [-4.2,()=>sound.effect('fireDoorClose',.5,-.8)],
  [-3.45,()=>sound.effect('puzzleSlide',.85,.8)],
  [-2.25,()=>sound.effect('thud',.68,-.45)],
  [-1,()=>sound.effect('scrape',.7,.65)],
  [0,()=>sound.effect('demolition',.85)],
  [.39,()=>sound.playVoice('demolition-gasp')],
  [1.45,()=>sound.effect('glass',.48,-.7)],
  [2.46,()=>sound.effect('fireDoorClose',.62,.73)],
  [3.54,()=>sound.effect('thud',.9)]
 ];
 const ease=x=>Math.min(1,Math.max(0,x));
 function draw(now){
  if(screen.hidden)return;
  const dt=Math.min(.12,(now-last)/1000);last=now;
  if(document.hidden){requestAnimationFrame(draw);return;}
  time+=dt;
  const t=time-4.2;
  if(t<4)live(now,Math.min(dt,.05),ease(1-t/3.1),time);
  while(cue<sounds.length&&t>=sounds[cue][0])sounds[cue++][1]();
  const jolt=at=>t<at?0:Math.exp(-(t-at)*5);
  const shock=5*jolt(-4.2)+10*jolt(-2.25)+16*jolt(.05)+23*jolt(1.35)+19*jolt(2.28)+30*jolt(3.22);
  const shake=scene.reduced?0:shock+Math.min(14,Math.max(0,t)**2*1.35);
  const dx=shake*(.55*Math.sin(t*91)+.45*Math.sin(t*54));
  const dy=shake*(.6*Math.cos(t*73)+.4*Math.sin(t*102));
  c.fillStyle='#020202';c.fillRect(0,0,W,H);
  if(t<4.45){
   c.save();c.translate(W/2+dx,H/2+dy);
   if(!scene.reduced)c.rotate(.0016*shake*Math.sin(t*29));
   const z=1.04+.06*ease(time/4.2)+.13*ease((t-1.25)/2);
   c.drawImage(world,-W*z/2,-H*z/2,W*z,H*z);
   c.translate(-W/2,-H/2);
   c.fillStyle='rgba(159,148,129,'+(.4*ease((t-1.3)/2))+')';c.fillRect(-60,-60,W+120,H+120);
   for(const d of debris){
    const u=t-d.start+(d.spin>2?3.5:0);
    if(u<0||u>1.1)continue;
    c.save();c.translate(d.x+d.dx*u,650*u*u-20);c.rotate(u*d.spin);
    c.drawImage(scene.shadowTiles,700,700,80,70,-d.size/2,0,d.size,d.size*.84);
    c.fillStyle='#141312';c.fillRect(-d.size/2,0,d.size,2);c.restore();
   }
   for(const slab of slabs){
    const u=Math.max(0,t-slab.start);
    const bottom=slab.y-40+52*ease(time/4.2)+18*ease(t-1.35)+425*u*u;
    c.save();c.translate(slab.x,bottom);c.rotate(slab.tilt);
    c.fillStyle='#0c0b0b';c.fillRect(-4,-830,123,827);
    c.drawImage(scene.shadowTiles,640+Math.abs(slab.x%400),662,134,260,0,-206,117,206);
    c.fillStyle='#191713';c.fillRect(0,-8,117,9);
    c.fillRect(19,-13,4,43);c.fillRect(83,-9,3,22);
    c.restore();
   }
   c.restore();
   c.fillStyle='rgba(0,0,0,'+ease((t-3.48)*3)+')';c.fillRect(0,0,W,H);
  }
  const text=t< -2.4?'[멀리서 쇠를 내리치는 소리]':t< -.35?'서하　벌써 여섯 시야…?':t<.35?'':t<1.28?'서하　흐읏…!':t<2.5?'[유리창이 깨지는 소리]':t<3.6?'[천장이 무너지는 소리]':'';
  if(caption.textContent!==text)caption.textContent=text;
  if(t<5.7){requestAnimationFrame(draw);return;}
  done();card.hidden=false;
  screen.querySelector('button').focus();
 }
 sound.stopVoice();sound.crowdLevel(0);draw(last);
}
