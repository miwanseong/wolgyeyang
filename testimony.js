import {CASES,EVIDENCE,comparisonView,availableEvidence,confront} from './reasoning.js?v=ebbcdc20dfbf';
import {RESIDENTS} from './residents.js?v=ebbcdc20dfbf';

// Each report has one marked phrase per line. Marking never depends on the solution.
export const testimony={
 haerin:{
  marks:['시설팀 출동을 취소했다','전화는 없었다','목록을 정리해 넘겼다'],
  rebuttal:'잠깐만요. 제가 출동을 취소한 건 11시 43분이에요. 바로 1분 뒤에 지하에서 또 전화가 왔잖아요.',
  reply:'…그 전화, 제가 목록에서 뺐어요. 시험 방송으로 바꿔 놓으면 아무도 안 물어볼 줄 알았어요.'
 },
 mijeong:{
  marks:['문이 열렸다','예비 열쇠를 가져왔다','인수를 마쳤다'],
  rebuttal:'이모, 여기 문이 열렸다고 적혀 있어요. 그런데 수첩엔 아무리 밀어도 안 열렸다고 쓰셨잖아요.',
  reply:'그래. 내가 두 손으로 밀어 봤어. 문은 꿈쩍도 안 했어. 그걸 열렸다고 적어 놨더라.'
 },
 dohyun:{
  marks:['소리가 들렸다','내려가지는 않았다','펌프 운전 중'],
  rebuttal:'소리를 들은 게 45분이죠? 그때는 펌프가 멈춘 지 벌써 5분이나 됐어요.',
  reply:'맞습니다. 세 번씩 철문을 치는 소리였어요. 정우 소장이 겁을 줘서… 제가 보고서를 고쳤습니다.'
 }
};
export function canChallenge(s,id){
 const v=comparisonView(s,id);
 return v.sourceReady&&v.evidenceReady&&!s.flags['deduced_'+id];
}
const number=i=>String(i+1).padStart(2,'0');
function node(parent,tag,cls,text){
 const el=document.createElement(tag);el.className=cls;
 if(text!==undefined)el.textContent=text;
 parent.append(el);return el;
}
function button(parent,cls,text,fn){
 const b=node(parent,'button',cls,text);b.type='button';b.onclick=fn;return b;
}
function mark(parent,text,phrase){
 const [before,after]=text.split(phrase);
 parent.append(before);node(parent,'em','',phrase);parent.append(after);
}
export class Testimony{
 constructor(root,sound){this.root=root;this.sound=sound;}
 open(s,id,{live=false,back,done,reduced}){
  this.s=s;this.id=id;this.live=live;this.back=back;this.done=done;
  this.root.classList.toggle('still',!!reduced);
  this.index=0;this.sound('paper');this.draw('lines');
 }
 leave(completed=false){
  this.root.hidden=true;this.root.replaceChildren();
  (completed?this.done:this.back)();
 }
 cancel(){
  if(this.step==='answer')this.leave(true);
  else if(this.step==='proof'){this.index=this.line;this.draw('lines');}
  else this.leave();
 }
 present(k){
  const result=confront(this.s,this.id,this.line,k);
  if(!result.ok){
   this.sound('checkFailure');
   this.feedback.textContent=result.reason;
   this.feedback.classList.remove('miss');void this.feedback.offsetWidth;
   this.feedback.classList.add('miss');
   this.feedback.scrollIntoView({block:'nearest'});return;
  }
  this.sound('stamp');this.proof=k;this.draw('answer');
 }
 draw(step){
  const {root,id,s}=this,c=CASES[id],script=testimony[id];
  const answer=step==='answer',lines=step==='lines';
  root.hidden=false;root.replaceChildren();root.dataset.step=this.step=step;
  const stage=node(root,'div','testimony-stage');
  const head=node(stage,'header','testimony-bar');
  node(head,'b','',answer?'대조 완료':lines?'진술 검토':'증거 제시');
  node(head,'span','',c.title);
  button(head,'testimony-back',answer?'계속  ↵':lines?'나가기  Esc':'다시 고르기  Esc',()=>this.cancel());
  const layout=node(stage,'div','testimony-layout');
  const portrait=node(layout,'div','testimony-portrait');
  if(answer)portrait.classList.add('challenger');
  else{
   const who=RESIDENTS.find(r=>r.id===id);
   portrait.style.setProperty('--row',who.column*50+'%');
  }
  const caption=node(portrait,'div','testimony-name');
  node(caption,'small','',answer?'관리실  01':c.role);
  node(caption,'strong','',answer?'서하':c.person);
  const body=node(layout,'div','testimony-body');
  node(body,'h2','',answer?'기록이 달라요.':c.question).id='testimony-title';
  this.choices=[];
  if(lines){
   node(body,'p','testimony-direct','의심스러운 문장을 하나 지목하세요.');
   c.lines.forEach((text,i)=>{
    const b=button(body,'testimony-line','',()=>{
     this.sound('puzzleTurn');this.line=i;this.index=0;this.draw('proof');
    });
    b.style.setProperty('--n',i);
    node(b,'span','testimony-num',number(i));
    mark(node(b,'span',''),text,script.marks[i]);
    this.choices.push(b);
   });
  }else{
   const quote=node(body,'blockquote','');
   mark(quote,c.lines[this.line],script.marks[this.line]);
   if(!answer){
    node(body,'p','testimony-direct','이 문장과 모순되는 증거를 골라 제시하세요.');
    const list=node(body,'div','testimony-list');
    availableEvidence(s).forEach((key,i)=>{
     const e=EVIDENCE[key],b=button(list,'testimony-proof','',()=>this.present(key));
     node(b,'span','testimony-num',number(i));
     const text=node(b,'span','');
     node(text,'strong','',e.name);node(text,'span','',e.text);
     this.choices.push(b);
    });
    this.feedback=node(body,'p','testimony-feedback');
    this.feedback.setAttribute('role','status');
    
   }else{
    const cut=node(layout,'div','testimony-cut');
    cut.setAttribute('aria-hidden','true');
    node(cut,'span','',id==='haerin'?'전화가 왔어요.':id==='mijeong'?'문은 닫혀 있었어요.':'펌프는 멈춰 있었어요.');
    const e=EVIDENCE[this.proof];
    const evidence=node(body,'div','testimony-match');
    node(evidence,'small','',e.name);
    node(evidence,'p','',e.text);
    node(body,'p','testimony-rebuttal',script.rebuttal);
    this.choices.push(button(body,'testimony-continue',this.live?c.person+'의 대답 듣기  →':'사건 수첩에 기록됨  ✓',()=>this.leave(true)));
   }
  }
  const footer=node(stage,'footer','testimony-footer');
  node(footer,'span','',answer?'모순 확인  /  사건 수첩에 기록됨':lines?'01   문장 지목    →    02   증거 제시':'01   문장 지목  ✓     /     02   증거 제시');
  node(footer,'span','',answer?'Enter  계속':'↑ ↓  이동     E  선택     1–'+this.choices.length+'  바로 선택');
  this.choices.forEach((b,i)=>{
   b.onfocus=()=>{this.index=i;};
   b.onpointermove=e=>{if(e.pointerType==='mouse'&&document.activeElement!==b)b.focus({preventScroll:true});};
  });
  (this.choices[this.index]||head.querySelector('button')).focus({preventScroll:true});
  root.scrollTop=0;
 }
 key(e,k){
  e.preventDefault();
  if(k==='escape'){if(!e.repeat)this.cancel();return;}
  const choices=this.choices;
  if(k==='tab'){
   const all=[...this.root.querySelectorAll('button')];
   all[(all.indexOf(document.activeElement)+(e.shiftKey?-1:1)+all.length)%all.length].focus();return;
  }
  if(!choices.length)return;
  if(['arrowup','arrowleft','arrowdown','arrowright','w','s'].includes(k)){
   const d=['arrowup','arrowleft','w'].includes(k)?-1:1;
   choices[(this.index+d+choices.length)%choices.length].focus();return;
  }
  if(e.repeat)return;
  if(/^[1-5]$/.test(k)&&this.step!=='answer')choices[Number(k)-1]?.click();
  if(['e','enter',' '].includes(k)&&this.root.contains(document.activeElement))document.activeElement.click();
 }
}
