import {CASES,EVIDENCE,comparisonView,availableEvidence,confront} from './reasoning.js?v=e5996860cb69';
import {RESIDENTS} from './residents.js?v=e5996860cb69';

// The questions lead into the corresponding statements, including on replay.
export const testimony={
 haerin:{
  marks:['출동을 취소하셨죠','전화는 없었어요','직접 목록을 정리해서'],
  prompts:['제가 시설팀을 돌려보낸 게 몇 시였죠?','그다음에… 지하에서 또 연락이 왔나요?','그날 통화 목록은 누가 넘겼어요?'],
  rebuttal:'그럼 이건 뭐예요? 제가 출동을 취소한 지 딱 1분 뒤에, 지하에서 제 자리로 전화가 왔잖아요.',
  reply:'…제가 뺐어요. 시험 방송으로 돌려놓으면 아무도 그 전화를 찾지 않을 줄 알았어요.'
 },
 mijeong:{
  marks:['문이 열렸다','예비 열쇠를 가져왔다','관리소장 정우'],
  prompts:['정우 소장은 그 문이 어떻게 됐다고 썼지?','열쇠를 가져온 건 누구였지?','잠깐, 이건 누구 글씨지?'],
  rebuttal:'이모, 여기 문이 열렸다고 적혀 있어요. 그런데 두 손으로 밀어도 안 열렸다면서요?',
  reply:'그래. 손잡이 위에 빗장이 하나 더 있었어. 그걸 내 눈으로 봤는데… 어떻게 거기다 서명을 하니.'
 },
 dohyun:{
  marks:['쿵쿵 소리가 났어요','내려가 보진 못했습니다','배수펌프가 돌아가는'],
  prompts:['그날 복도에서 뭘 들으셨어요?','직접 가 보셨어요?','그럼 대체 무슨 소리였을까요?'],
  rebuttal:'11시 45분이라고 하셨죠? 그땐 펌프가 멈춘 지 벌써 5분이나 됐어요.',
  reply:'…세 번씩 끊어서 치더라고요. 철문을요. 정우 소장이 시키는 대로 보고서를 고쳤습니다.'
 }
};
export function canChallenge(s,id){
 const v=comparisonView(s,id);
 return v.sourceReady&&v.evidenceReady&&!s.flags['deduced_'+id];
}
// A replay never removes a deduction from a real save, even on cancel.
export function reviewState(s,id){
 if(!s.flags['deduced_'+id])return s;
 return {...s,flags:{...s.flags,['deduced_'+id]:false},notes:s.notes.slice()};
}
const number=i=>String(i).padStart(2,'0');
const wrap=(n,length)=>(n+length)%length;
const tags={callback:'23:44  지하 내선 수신',pump:'23:40 — 23:50  정지',key:'두 손으로 밀어도 꼼짝을 안 했다'};
function node(parent,tag,cls,text){
 const el=document.createElement(tag);el.className=cls;
 if(text!==undefined)el.textContent=text;
 parent.append(el);return el;
}
function button(parent,cls,text,fn,label){
 const b=node(parent,'button',cls,text);b.type='button';b.onclick=fn;
 if(label)b.setAttribute('aria-label',label);
 return b;
}
export class Testimony{
 constructor(root,sound){this.root=root;this.sound=sound;}
 open(s,id,{live=false,back,done,reduced}){
  this.clear();
  this.s=reviewState(s,id);
  this.replay=this.s!==s;
  Object.assign(this,{id,live,back,done,reduced,report:CASES[id],script:testimony[id]});
  this.keys=availableEvidence(s);
  this.index=0;this.paused=!!reduced;this.line=0;
  const root=this.root;
  root.replaceChildren();root.hidden=false;root.tabIndex=-1;
  root.classList.toggle('still',!!reduced);
  root.style.setProperty('--row',RESIDENTS.find(r=>r.id===id).column*50+'%');
  const shot=node(root,'div','td-shot');
  node(shot,'div','td-location');
  this.camera=node(shot,'div','td-camera');
  const top=node(shot,'div','td-top');
  node(top,'span','td-source',(this.replay?'다시 보기  ·  ':'')+this.report.title).id='testimony-title';
  this.exit=button(top,'td-exit','나가기  ×',()=>this.cancel());
  this.scene=node(shot,'div','td-scene');
  this.scene.setAttribute('aria-live','polite');
  this.scene.setAttribute('aria-atomic','true');
  this.transport=node(shot,'div','td-transport');
  button(this.transport,'td-prev','‹',()=>this.seek(-1),'이전 발언');
  this.position=node(this.transport,'span','td-count');
  this.play=button(this.transport,'td-pause','',()=>this.pause());
  button(this.transport,'td-next','›',()=>this.seek(1),'다음 발언');
  this.meter=node(shot,'div','td-meter');
  this.ticks=this.report.lines.map(()=>node(this.meter,'span',''));
  this.deck=node(root,'div','td-deck');
  this.shelf=node(this.deck,'div','td-shelf');
  this.left=button(this.shelf,'td-arrow','‹',()=>this.cycle(-1),'이전 증거');
  this.paper=button(this.shelf,'td-paper','',e=>{
   if(!e.detail||!this.dragged)this.activate();
  });
  this.paper.onpointerdown=e=>this.grab(e);
  this.paper.onpointermove=e=>this.drag(e);
  this.paper.onpointerup=e=>this.release(e);
  this.paper.onlostpointercapture=()=>this.drop();
  this.right=button(this.shelf,'td-arrow','›',()=>this.cycle(1),'다음 증거');
  this.action=button(this.deck,'td-action','',()=>this.activate());
  this.hints=node(root,'div','td-hints');
  this.message=node(this.hints,'span','td-message');
  this.message.setAttribute('role','status');
  this.shortcut=node(this.hints,'span','td-keys');
  this.evidence();
  this.sound.effect('caseSwitch',.6);
  if(this.sound.ctx)for(const key of ['thud','caseSeal','rush','paper','paperAlt','heartbeat','caseReplay','fireDoor','omenKnock'])
   this.sound.loadEffect(key).catch(()=>{});
  this.visibility=()=>{if(document.hidden&&this.playing()&&!this.paused)this.pause();};
  document.addEventListener('visibilitychange',this.visibility);
  root.focus({preventScroll:true});
  this.shot(0,false);
 }
 clear(){
  this.drop();clearTimeout(this.timer);clearTimeout(this.echo);
  if(this.visibility)document.removeEventListener('visibilitychange',this.visibility);
  this.root.getAnimations({subtree:true}).forEach(a=>a.cancel());
 }
 leave(completed=false){
  this.clear();
  this.sound.testimonyMix('off');
  this.root.hidden=true;this.root.replaceChildren();
  (completed?this.done:this.back)();
 }
 playing(){return this.step==='lines'||this.step==='question';}
 phase(step){
  this.root.dataset.step=this.step=step;
  this.transport.hidden=!this.playing();
  this.meter.hidden=!this.playing();
  this.root.classList.toggle('paused',this.playing()&&this.paused);
  this.exit.textContent=step==='proof'?'지목 취소  ×':this.playing()?'나가기  ×':'계속  ›';
  this.exit.disabled=this.action.disabled=step==='impact';
  this.paper.disabled=!['lines','proof'].includes(step);
  this.left.disabled=this.right.disabled=this.keys.length===1||['impact','answer','reply'].includes(step);
  this.exit.hidden=step==='impact';
  this.action.classList.toggle('pending',step==='impact');
  this.message.textContent='';
  this.shortcut.textContent=this.playing()?'← → 발언   ·   ↑ ↓ 증거   ·   Space 정지 / 재생':step==='proof'?'↑ ↓ 증거   ·   Esc 지목 취소':'';
  this.sound.testimonyMix(step==='proof'||step==='impact'?'hold':'play');
 }
 // Only the clock changes on pause. A pinned statement keeps its original DOM
 // coordinates until the selected evidence has struck the exact words.
 pause(){
  if(!this.playing())return;
  this.paused=!this.paused;
  if(this.paused){
   clearTimeout(this.timer);this.remaining=Math.max(0,this.end-performance.now());
  }else this.run(this.remaining);
  this.controls();
 }
 controls(){
  this.root.classList.toggle('paused',!!this.paused);
  this.play.textContent=this.paused?'▶':'Ⅱ';
  this.play.setAttribute('aria-label',this.paused?'재생':'일시 정지');
 }
 run(ms){
  this.remaining=ms;
  if(this.paused)return;
  this.end=performance.now()+ms;
  this.timer=setTimeout(()=>this.step==='question'?this.shot(this.line,false):this.shot(this.line+1,true),ms);
 }
 seek(dir){
  if(!this.playing())return;
  this.sound.effect('caseSwitch',.42);
  this.shot(this.line+(this.step==='question'&&dir===1?0:dir),false);
 }
 frame(seoha,expression,name,role){
  this.camera.replaceChildren();
  const face=node(this.camera,'div','td-face');
  face.style.setProperty('--expression',expression*100/3+'%');
  if(this.scene.firstChild&&!this.reduced&&this.playing()){
   const text=this.scene.querySelector('.td-question,.td-line');
   if(text){
    const trail=node(this.root,'div','td-trail');
    const box=text.getBoundingClientRect(),css=getComputedStyle(text);
    trail.setAttribute('aria-hidden','true');
    trail.textContent=text.textContent;
    Object.assign(trail.style,{top:box.top+'px',left:box.left+'px',width:box.width+'px',font:css.font,letterSpacing:css.letterSpacing});
    const pan=trail.animate([{opacity:.25},{opacity:0,transform:'translateX('+(seoha?12:-12)+'vw)'}],300);
    pan.onfinish=()=>trail.remove();
   }
  }
  this.root.dataset.side=seoha?'right':'left';
  this.scene.replaceChildren();
  const label=node(this.scene,'div','td-who');
  node(label,'b','',name);node(label,'span','',role);
 }
 shot(line,question){
  clearTimeout(this.timer);
  const c=this.report;
  this.line=wrap(line,c.lines.length);
  this.phase(question?'question':'lines');
  this.controls();
  this.position.textContent=number(this.line+1)+' / '+number(c.lines.length);
  const duration=question?2850:5700;
  this.ticks.forEach((t,i)=>{
   t.replaceChildren();t.classList.toggle('past',i<this.line);
   if(i===this.line)node(t,'i','').style.animationDuration=duration+'ms';
  });
  if(question){
   this.frame(true,0,'서하',this.live&&this.id!=='mijeong'?'':'수첩을 읽으며');
   node(this.scene,'p','td-question',this.script.prompts[this.line]);
   this.action.textContent='답변 보기  ›';
   this.message.textContent='다음 발언을 기다리거나 직접 넘기세요.';
   if(this.line===0)this.sound.effect('caseReplay',.26);
   return this.run(duration);
  }
  const reading=this.id==='mijeong';
  this.frame(false,[0,1,0][this.line],reading?'정우의 인수표':c.person,reading?(this.live?'미정과 대조 중':'미정의 당직 기록'):this.live?c.role:'진술 기록');
  const text=c.lines[this.line],phrase=this.script.marks[this.line];
  const [before,after]=text.split(phrase);
  const b=button(this.scene,'td-line','',()=>this.pin(),text+' 지목');
  node(b,'span','td-prefix',before);
  const end=node(b,'span',after.trim().length<=3?'td-end':'');
  this.mark=node(end,'em','td-mark',phrase);
  node(end,'span','td-tail',after);
  this.lineButton=b;
  this.feedback=node(this.scene,'div','td-feedback');
  this.feedback.setAttribute('role','status');
  this.action.textContent='이 말 지목하기';
  this.message.textContent='금빛 구절을 누르거나 증거를 끌어다 놓으세요.';
  this.sound.effect('paper',.32,-.28);
  this.run(duration);
 }
 pin(){
  if(this.step!=='lines')return;
  clearTimeout(this.timer);
  this.phase('proof');
  this.lineButton.disabled=true;
  this.action.textContent='증거 제시';
  this.message.textContent='지목한 말과 모순되는 증거를 고르세요.';
  this.sound.effect('caseSwitch',.7);
  this.sound.effect('heartbeat',.6);
  this.root.focus({preventScroll:true});
 }
 cancel(){
  if(this.step==='impact')return;
  if(this.step==='proof'){this.shot(this.line,false);this.root.focus({preventScroll:true});}
  else if(this.playing())this.leave();
  else this.activate();
 }
 evidence(){
  const e=EVIDENCE[this.keys[this.index]];
  this.paper.replaceChildren();
  const count=node(this.paper,'span','td-index');
  node(count,'small','','증거');
  node(count,'b','',number(this.index+1)+' / '+number(this.keys.length));
  const info=node(this.paper,'span','td-record');
  this.title=node(info,'strong','',e.name);
  node(info,'span','',e.text);
 }
 cycle(dir){
  if((!this.playing()&&this.step!=='proof')||this.keys.length<2||this.pointer)return;
  this.index=wrap(this.index+dir,this.keys.length);
  this.sound.effect('paper',.42,.35*dir);
  this.evidence();
  if(this.step==='proof')this.feedback.textContent='';
 }
 // Tapping a record still works. Dragging it onto the current phrase
 // combines pin and present, without advancing playback under the pointer.
 grab(e){
  if(!e.isPrimary||e.button!==0||!['lines','proof'].includes(this.step))return;
  this.dragged=false;
  this.pointer={id:e.pointerId,x:e.clientX,y:e.clientY,resume:this.playing()&&!this.paused};
  if(this.pointer.resume)this.pause();
  this.paper.setPointerCapture(e.pointerId);
 }
 drag(e){
  const p=this.pointer;
  if(!p||p.id!==e.pointerId)return;
  if(!this.dragged){
   if(Math.hypot(e.clientX-p.x,e.clientY-p.y)<9)return;
   this.dragged=true;
   if(this.playing())this.pin();
   p.stamp=node(this.root,'div','td-drag',this.title.textContent);
   p.stamp.setAttribute('aria-hidden','true');
  }
  const r=this.mark.getBoundingClientRect();
  p.over=e.clientX>=r.left-18&&e.clientX<=r.right+18&&e.clientY>=r.top-22&&e.clientY<=r.bottom+22;
  this.mark.classList.toggle('aim',p.over);
  p.stamp.style.transform='translate('+e.clientX+'px,'+e.clientY+'px) translate(-50%,-140%) rotate(-4deg)';
 }
 release(e){
  if(this.pointer?.id!==e.pointerId)return;
  this.drag(e);
  const hit=this.pointer.over;
  this.drop();
  if(hit)this.present(true);
 }
 drop(){
  const p=this.pointer;
  if(!p)return;
  p.stamp?.remove();
  this.mark?.classList.remove('aim');
  this.pointer=null;
  if(p.resume){
   if(this.playing())this.pause();
   else this.paused=false;
  }
 }
 activate(){
  switch(this.step){
   case 'question':return this.shot(this.line,false);
   case 'lines':return this.pin();
   case 'proof':return this.present();
   case 'answer':return this.live?this.response(true):this.leave(true);
   case 'reply':return this.leave(true);
  }
 }
 present(direct=false){
  const proof=this.keys[this.index];
  const result=confront(this.s,this.id,this.line,proof);
  if(!result.ok){
   this.sound.effect('checkFailure',.48);
   this.feedback.textContent=result.reason;
   if(!this.reduced)this.mark.animate([{left:'0'},{left:'-7px'},{left:'5px'},{left:'0'}],230);
   return;
  }
  this.phase('impact');
  this.feedback.textContent='';
  this.action.textContent='기록 대조 중';
  this.root.focus({preventScroll:true});
  if(this.reduced||direct){this.hit(proof);return;}
  const from=this.title.getBoundingClientRect(),to=this.mark.getBoundingClientRect();
  const slip=node(this.root,'div','td-slip',tags[proof]);
  slip.setAttribute('aria-hidden','true');
  slip.style.left=(to.left+to.width/2)+'px';
  slip.style.top=(to.top+to.height/2)+'px';
  const x=from.left+from.width/2-to.left-to.width/2,y=from.top+from.height/2-to.top-to.height/2;
  this.sound.effect('rush',.56);
  const flight=slip.animate([
   {transform:'translate(-50%,-50%) translate('+x+'px,'+y+'px) rotate(6deg) scale(.55)',opacity:0},
   {opacity:1,offset:.2},
   {transform:'translate(-50%,-50%) rotate(-5deg) scale(1.1)',opacity:1}
  ],{duration:430,easing:'cubic-bezier(.38,0,.78,.25)',fill:'both'});
  flight.onfinish=()=>{slip.remove();this.hit(proof);};
 }
 hit(proof){
  this.sound.effect('thud',.95);
  this.sound.effect('caseSeal',.6);
  this.echo=setTimeout(()=>{
   if(proof==='callback')this.sound.phoneEnd();
   else this.sound.effect(proof==='key'?'fireDoor':'omenKnock',.55);
  },370);
  this.root.classList.add('struck');
  this.action.textContent='모순 확인';
  this.camera.firstChild.style.setProperty('--expression','66.66667%');
  const imprint=node(this.scene,'div','td-imprint',tags[proof]);
  imprint.setAttribute('role','status');
  if(!this.reduced)this.scatter();
  this.timer=setTimeout(()=>this.response(false),this.reduced?850:1750);
 }
 scatter(){
  // Measure each glyph, so the tear starts on the text even when a phone wraps it.
  const range=document.createRange(),text=this.mark.firstChild;
  const rect=this.root.getBoundingClientRect();
  const pieces=node(this.root,'div','td-pieces');
  pieces.setAttribute('aria-hidden','true');
  pieces.style.font=getComputedStyle(this.mark).font;
  for(let i=0;i<text.length;i++){
   if(!text.data[i].trim())continue;
   range.setStart(text,i);range.setEnd(text,i+1);
   const r=range.getBoundingClientRect();
   for(let j=0;j<3;j++){
    const bit=node(pieces,'span',j?'td-fleck':'td-letter',j?'':text.data[i]);
    bit.style.left=(r.left-rect.left+(j?r.width/2:0))+'px';
    bit.style.top=(r.top-rect.top+(j?r.height/2:0))+'px';
    const dx=(Math.random()-.5)*300,dy=30+Math.random()*160;
    bit.animate([{transform:'translate(0,0)',opacity:1},
      {transform:'translate('+dx*.6+'px,-'+dy*.57+'px) rotate('+dx+'deg)',opacity:.88,offset:.34},
      {transform:'translate('+dx+'px,'+dy+'px) rotate('+dx*2+'deg)',opacity:0}],
     {duration:540+Math.random()*380,easing:'ease-out',fill:'both'});
   }
  }
 }
 response(reply){
  this.root.querySelector('.td-pieces')?.remove();
  this.root.classList.remove('struck');
  this.phase(reply?'reply':'answer');
  const c=this.report;
  this.frame(!reply,3,reply?c.person:'서하',reply?c.role:this.live?'':'사건 수첩');
  node(this.scene,'p','td-response',reply?this.script.reply:
   this.live?this.script.rebuttal:c.conclusion);
  this.message.textContent=this.replay?'다시 보기  ·  사건 수첩':'사건 수첩에 기록했습니다.';
  this.action.textContent=reply||!this.live?'계속  ›':c.person+'의 대답 듣기  ›';
  this.root.focus({preventScroll:true});
 }
 key(e,k){
  e.preventDefault();
  if(this.step==='impact'||e.repeat)return;
  if(this.pointer){if(k==='escape')this.drop();return;}
  if(k==='escape')return this.cancel();
  if(k==='tab'){
   const all=[...this.root.querySelectorAll('button:enabled')].filter(b=>b.getClientRects().length);
   const at=all.indexOf(document.activeElement);
   all[at<0?(e.shiftKey?all.length-1:0):wrap(at+(e.shiftKey?-1:1),all.length)].focus();
   return;
  }
  if(k===' '&&this.playing())return this.pause();
  if(k==='enter'&&document.activeElement.matches('#testimony button'))return document.activeElement.click();
  if(['e','enter',' '].includes(k))return this.activate();
  if(this.playing()&&['arrowleft','arrowright','a','d'].includes(k))
   return this.seek(['arrowleft','a'].includes(k)?-1:1);
  if(['arrowup','arrowleft','w','a'].includes(k))return this.cycle(-1);
  if(['arrowdown','arrowright','s','d'].includes(k))return this.cycle(1);
  if(/^[1-5]$/.test(k)&&this.keys[Number(k)-1])this.cycle(Number(k)-1-this.index);
 }
}
