export const EVIDENCE={callback:{name:'23:44 · 통화 목록 사본',text:'취소 1분 뒤 지하에서 관리실로 전화가 왔다.',available:s=>s.bag.includes('serviceCarbon')||s.bag.includes('auditMemo')||s.flags.relayErasure||s.flags.relayLastVoice},pump:{name:'펌프 정지 운전표',text:'아파트 지하 배수펌프가 23:40부터 23:50까지 멈춰 있었다.',available:s=>s.bag.includes('pumpLog')},key:{name:'미정의 당직 수첩',text:'열쇠는 돌았지만 문은 움직이지 않았다. 미정이 직접 적은 관찰이다.',available:s=>s.flags.relayDuty||s.bag.includes('boltSketch')},ack:{name:'관리실 화면 기록',text:'명령은 전달됐다. 열림 신호는 없었다.',available:s=>s.flags.relayCancel},lock:{name:'23:47 잠금 유지 회신',text:'정우가 수동으로 잠금 유지를 다시 명령했다.',available:s=>s.flags.relayOverride}};
export const CASES={
 haerin:{person:'해린',role:'통화 목록 담당',meet:'접수동 안내실에서 해린과 대화한다.',question:'취소 뒤엔 정말 아무도 전화하지 않았을까?',context:'해린은 화재 당일 통화 목록을 정리했다. 목록에서 빠진 통화가 있는지 조사하자.',source:s=>!!s.flags.relayRegistered,title:'해린의 처리 보고',lines:['23:43 시설팀 출동을 취소했다.','취소 뒤 다시 걸려 온 전화는 없었다.','통화 목록을 정리해 넘겼다.'],target:1,evidence:'callback',conclusion:'취소 1분 뒤 전화가 또 왔다. 해린이 넘긴 목록에는 그 전화가 빠져 있다.'},
 dohyun:{person:'도현',role:'설비 기사',meet:'지하 설비동 정비실에서 도현에게 말을 건다.',question:'밤 11시 45분, 복도에서 무슨 소리가 났을까?',context:'도현은 처음에 사람이 문을 두드렸다고 적었다. 이튿날 바뀐 진술을 확인하자.',source:s=>!!s.flags.relayPressure,title:'도현의 수정 설비 보고',lines:['당시 복도에서 소리가 들렸다.','확인하러 문 앞으로 내려가지는 않았다.','펌프 운전 중의 규칙적인 진동이었다.'],target:2,evidence:'pump',conclusion:'펌프가 멎은 지 5분 뒤에 소리가 났다. 펌프 소리일 수는 없다. 누가 문을 두드렸는지는 이 자료로 알 수 없다.'},
 mijeong:{person:'미정',role:'야간 경비',meet:'접수동 당직실에서 미정을 만난다.',question:'열쇠가 돌아가면 문도 열렸을까?',context:'정우는 인수표를 썼고, 문 앞에서 직접 열쇠를 돌린 사람은 미정이었다.',source:s=>!!s.flags.relayDuty,title:'정우가 쓴 열쇠 인수 요약',lines:['열쇠가 돌아갔으므로 문이 열렸다.','미정이 예비 열쇠를 가져왔다.','예비 열쇠 인수를 마쳤다.'],target:0,evidence:'key',conclusion:'미정의 열쇠로 손잡이는 풀렸다. 위에 덧댄 빗장은 그대로였다. 정우가 적은 개방 기록과 다르다.'}
};
export function knownCases(s){return Object.keys(CASES).filter(id=>s.flags['talked_'+id]);}
export function availableEvidence(s){return Object.keys(EVIDENCE).filter(k=>EVIDENCE[k].available(s));}
export function confront(s,id,line,evidence){const c=CASES[id];if(!c||!knownCases(s).includes(id)||!c.source(s)||!availableEvidence(s).includes(evidence))return{ok:false,reason:'먼저 실제 증거를 수집해야 한다.'};if(s.flags['deduced_'+id])return{ok:true,already:true,text:c.conclusion};if(line!==c.target||evidence!==c.evidence)return{ok:false,reason:line!==c.target?'“'+c.lines[line]+'” 이 문장을 뒤집을 만한 내용은 없다. '+c.question:({haerin:'전화가 없었다는 말은 취소 이후에 걸려 온 전화 기록으로 확인하자.',mijeong:'조작 화면만으로 문이 움직였는지는 알 수 없다. 열쇠를 쓴 사람이 직접 본 일을 찾아보자.',dohyun:'그때 펌프가 작동 중이었는지 확인할 자료가 필요하다.'})[id]};s.flags['deduced_'+id]=true;if(!s.notes.some(n=>n.id==='deduction_'+id))s.notes.push({id:'deduction_'+id,text:c.title+' · '+c.conclusion});return{ok:true,text:c.conclusion};}
export const COMPARISON_GUIDES={
 haerin:{source:'접수동 해린의 인계대를 조사하면 처리 보고를 읽을 수 있다.',missing:'해린에게 수정 전 목록을 요청하거나 기록동의 수정 이력 서랍을 조사한다.',summary:'취소 뒤에 전화가 또 왔어. 「재통화가 없었다」는 목록과 실제 기록이 달라.'},
 mijeong:{source:'접수동 당직실에서 미정의 수첩을 읽는다.',missing:'미정의 당직 수첩에서 문 앞에서 직접 본 내용을 확인한다.',summary:'열쇠가 돌아간 것과 문이 열린 건 다른 일이야. 미정은 문이 안 움직였다고 적었어.'},
 dohyun:{source:'지하 설비동의 도현 설비 관찰지에서 수정 보고를 읽는다.',missing:'설비동 서쪽 순환실에서 사고 당시 배수펌프 운전 원장을 찾는다.',summary:'그 시각 펌프는 멈춰 있었어. 들은 소리를 펌프 진동이라고 단정할 수 없어.'}
};
export function comparisonView(s,id){const c=CASES[id],guide=COMPARISON_GUIDES[id];if(!c||!knownCases(s).includes(id))return{sourceReady:false,evidenceReady:false,claim:null,evidence:null,summary:null,source:'아직 직접 대화한 사람의 진술이 없다.',missing:null};return {claim:c.lines[c.target],sourceReady:c.source(s),evidenceReady:EVIDENCE[c.evidence].available(s),evidence:EVIDENCE[c.evidence],...guide};}
// Build the notebook from what the player actually found, including earlier saves.
export function casebook(s){
 const f=s.flags,has=id=>s.bag.includes(id),rows=[];
 const add=(time,source,fact)=>rows.push({time,source,fact});
 const slip=has('serviceCarbon'),memo=has('auditMemo');
 if(!f.relayCancel&&has('tape'))add('23:43','아파트 테이프','서하가 시설팀에 오지 말라고 한다. 녹음은 곧바로 23:47로 넘어간다.');
 if(f.relayIncoming)add('23:41','316  ·  첫 전화','지하 창고에 갇힌 서윤이 언니 서하에게 도움을 청했다. 서하는 아파트 시설팀을 불렀다.');
 if(f.relayCancel){
  add('23:42','관리실 화면','해제 명령이 도착했다. 문이 열렸다는 신호는 오지 않았다.');
  add('23:43','317  ·  취소 전화','서하는 직접 문을 확인했다고 말하고 시설팀을 돌려보냈다.');
 }
 if(f.relayLastVoice)add('23:44','318  ·  통화 원본','서윤이 문이 안 열린다고 다시 말했다. 41초 뒤 서하가 먼저 끊었다.');
 else if(f.relayErasure||memo||slip)add('23:44',f.relayErasure?'318  ·  수정 전표':slip?'미정의 먹지 사본':'수정 전 목록',
   (f.relayErasure?'해린이 시험 방송으로 돌린 전화다. ':'')+'지하에서 서하의 자리로 전화가 왔다. 누가 무슨 말을 했는지는 알 수 없다.');
 else if(has('relayCopy'))add('—','318  ·  목록에 없음','317번과 319번 사이 한 건이 빠졌다. 원본의 종류와 시각은 아직 모른다.');
 if(f.relayOverride)add('23:47','319  ·  정우의 조작','관리소장 정우가 장부 반출을 막으려고 직접 잠금 유지를 눌렀다.');
 if(has('evidence'))add('00:03','다음 날  ·  119 접수','실제 119 신고가 들어갔다. 구조대가 도착했을 때 서윤은 이미 숨져 있었다.');
 const order=['23:41','23:42','23:43','—','23:44','23:47','00:03'];
 rows.sort((a,b)=>order.indexOf(a.time)-order.indexOf(b.time));
 const question=f.relayClosure?(f.storyAcceptedCall?'서윤의 질문에 대답했다.':'서윤에게 끝내 대답하지 못했다.'):
  f.relayRedacted?'정우의 기록만 챙겼다. 내 전화는 빠졌다.':
  has('relayExport')?'기록은 모두 담았다. 전화기 너머에 누가 있을까?':
  f.relayLastVoice?'문이 안 열린 걸 알고도 나는 무엇을 했나?':
  f.relayErasure||memo||slip?'취소 뒤 지하에서 내 자리로 전화한 사람은 누구였을까?':
  has('relayCopy')?'318번은 왜 목록에서 빠졌을까?':
  f.relayCancel&&f.relayOverride?'출동 취소와 정우의 지시 사이에 빠진 건 뭘까?':
  f.relayCancel?'내가 출동을 취소하고 나서 누가 빗장을 조작했을까?':
  '서윤이 갇힌 문은 정말 열렸을까?';
 return {question,rows};
}

export class ReasoningPanel{
 constructor(root,options){Object.assign(this,{root},options);}
 open(s,id=null){
  this.state=s;this.root.hidden=false;
  this.show(knownCases(s).includes(id)?id:null);
 }
 show(id){this.id=id;this.line=null;this.proof=null;this.render();}
 render(){
  const {root,state:s,id}=this,book=casebook(s),c=CASES[id];
  root.replaceChildren();
  function el(parent,tag,text,cls){
   const node=document.createElement(tag);if(cls)node.className=cls;
   if(text!=null)node.textContent=text;
   parent.append(node);return node;
  }
  function button(parent,text,click,pressed){
   const b=el(parent,'button',text);b.onclick=click;
   if(pressed!==undefined)b.setAttribute('aria-pressed',String(pressed));
   return b;
  }
  const body=el(root,'div',null,'reasoning-body');
  const head=el(body,'header');
  el(head,'h2','사건 수첩','').id='reasoning-title';
  button(head,'닫기  Esc',this.close);
  const tabs=el(body,'nav');tabs.setAttribute('aria-label','수첩 페이지');
  button(tabs,'화재 당일',()=>this.show(null),!id);
  for(const k of Object.keys(CASES)){
   const ready=knownCases(s).includes(k);
   const status=s.flags['deduced_'+k]?'✓ ':ready&&CASES[k].source(s)&&EVIDENCE[CASES[k].evidence].available(s)?'● ':'';
   button(tabs,status+CASES[k].person,()=>this.show(k),k===id);
  }
  const card=(label,text)=>{
   const div=el(body,'section',null,'comparison-card');
   el(div,'h3',label);el(div,'p',text);
  };
  if(!id){
   el(body,'small','2023. 11. 04    /    월계아파트 지하 화재');
   el(body,'h3',book.question,'case-question');
   const rows=el(body,'div',null,'case-timeline');
   if(!book.rows.length)card('관리실 테이프','서하가 출동을 취소한 23:43에서 23:47로 건너뛴다. 해린이 보관한 중계소 녹음과 맞춰 보자.');
   for(const row of book.rows){
    const entry=el(rows,'article');
    el(entry,'time',row.time);
    const text=el(entry,'div');el(text,'strong',row.source);el(text,'p',row.fact);
    const sourceId={'23:41':'relay-incoming','23:43':'relay-cancel','23:44':s.flags.relayLastVoice?'relay-last-voice':'relay-erasure','23:47':'relay-override'}[row.time];
    const original=sourceId&&s.notes.find(n=>n.id===sourceId);
    if(original){
     const details=el(text,'details');el(details,'summary','기록 다시 읽기');
     el(details,'p',original.text);
    }
   }
   if(s.flags.shadowRecordMatched)card('같은 시각, 같은 자리','미정의 먹지 사본과 해린의 수정 전표 모두 23:44에 01번 좌석으로 전화가 왔다고 기록했다.');
   card('다음 조사',this.objective(s));
   el(body,'p','위쪽 이름을 눌러 진술을 확인한다. ● 증거 대조 가능   ✓ 대조 완료');
  }else{
   const v=comparisonView(s,id);
   el(body,'h3',c.question,'case-question');
   card(c.person+' · '+c.role,knownCases(s).includes(id)&&c.source(s)?c.context:c.meet);
   if(!knownCases(s).includes(id))card('다음 조사','본인을 만나 이야기를 들은 뒤 자료를 대조할 수 있다.');
   else if(!v.sourceReady)card('확인할 자료',v.source);
   else if(s.flags['deduced_'+id]){
    card(c.title,'“'+v.claim+'”');
    card(v.evidence.name,v.evidence.text);
    card('확인한 모순',c.conclusion);
   }else{
    const cols=el(body,'div',null,'reasoning-columns'),left=el(cols,'div'),right=el(cols,'div');
    const hint=el(body,'p',null,'case-hint');hint.setAttribute('role','status');
    el(left,'strong','1   의심스러운 문장  /  '+c.title);
    el(right,'strong','2   그 말을 반박하는 자료');
    const pick=(parent,text,key,value)=>{
     const b=button(parent,text,()=>{
      this[key]=value;
      for(const other of parent.querySelectorAll('button'))other.setAttribute('aria-pressed',String(other===b));
      hint.textContent='';check.disabled=this.line===null||!this.proof;
     },false);
    };
    c.lines.forEach((line,i)=>pick(left,line,'line',i));
    for(const k of availableEvidence(s))pick(right,EVIDENCE[k].name+'\n'+EVIDENCE[k].text,'proof',k);
    if(!v.evidenceReady)el(right,'p',v.missing);
    const check=button(body,'두 기록을 대조한다',()=>{
     const result=confront(s,id,this.line,this.proof);
     if(!result.ok){hint.textContent=result.reason;hint.scrollIntoView({block:'nearest'});return;}
     this.sound('paper');this.render();
    });
    check.disabled=true;check.className='comparison-confirm';
   }
  }
  tabs.querySelector('[aria-pressed=true]').focus({preventScroll:true});
 }
 key(e){
  if(e.key==='Escape'){e.preventDefault();this.close();}
  if(e.key==='Tab'){
   e.preventDefault();
   const bs=[...this.root.querySelectorAll('button:not(:disabled)')],i=bs.indexOf(document.activeElement);
   bs[(i+(e.shiftKey?-1:1)+bs.length)%bs.length]?.focus();
  }
 }
}
