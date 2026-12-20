import {lockerDate} from './locker-date.js?v=b01096900246';

// Use the per-save calendar seed so dying or loading cannot reroll either clue.
export function surveyPattern(s){
 const {day,month}=lockerDate(s);
 const first=(day+month*3)%4,opposite=3-first;
 const other=[0,1,2,3].filter(n=>n!==first&&n!==opposite);
 if((month+Math.floor(day/4))%2)other.reverse();
 const a=(day+month)%3,b=(a+1+month%2)%3,c=3-a-b;
 const reflection=day%2?[a,b,a,c]:[a,c,b,c];
 return {bolts:[first,opposite,...other],reflection,stone:reflection.map(i=>2-i)};
}
export function surveyLocked(s,o){
 return o.to==='subsidence'&&!s.flags['unbolted_'+o.id]&&!s.flags.shadowNameHung&&!s.flags.shadowReleased;
}
export function submitSurvey(s,o,keys){
 const stone=o.caseAction==='stone'&&s.map==='subsidence';
 if(stone?!s.flags.surveyViewed:!surveyLocked(s,o)||!s.bag.includes('adjustableWrench'))return false;
 const expected=surveyPattern(s)[stone?'stone':'bolts'];
 if(keys.length!==expected.length||!expected.every((v,i)=>v===keys[i])){
   s.flags.surveyDisturbed=true;
   return false;
 }
 s.flags[stone?'surveyStone':'unbolted_'+o.id]=true;
 return true;
}

export function drawBrace(c,g){
 const w=g.side?14:Math.min(38,g.width),x=g.dx+(g.width-w)/2,y=g.dy+g.height*.42;
 c.fillStyle='#191815';c.fillRect(x-1,y-2,w+2,20);
 c.fillStyle='#5c5248';c.fillRect(x,y,w,16);
 c.fillStyle='#292422';c.fillRect(x,y+7,w,2);
 for(const dx of [2,w-5])for(const dy of [2,11]){
  c.fillStyle='#171310';c.fillRect(x+dx,y+dy,4,4);
  c.fillStyle='#cac1a7';c.fillRect(x+dx,y+dy,3,2);
 }
}

// Close-ups stay in the existing investigation box. No timers survive closing it.
export function inspectSurvey(s,o,{scene,sound,say,close,finish,record,complete}){
 const mode=o.to==='subsidence'?'bolts':o.caseAction;
 const scope=mode==='level',metal=mode==='bolts',plan=surveyPattern(s);
 const positions=metal?[[46,36],[154,36],[46,108],[154,108]]:[[50,74],[100,74],[150,74]];
 const labels=metal?['왼쪽 위','오른쪽 위','왼쪽 아래','오른쪽 아래']:['왼쪽','가운데','오른쪽'];
 let keys=[],playing=false,frame=0,lit=-1,haunt=false;
 const title=metal?'점검문 · 봉인 철판':scope?'측량기 · 접안렌즈':'기초석 · 세 개의 못 자국';
 const clue=metal?'몽키 스패너의 턱을 볼트 머리에 맞췄다. 테두리에 새긴 해체 지침이 보인다.\n「붉은 칠부터. 한 쌍씩 대각선으로 풀 것. 남은 쌍은 '+(plan.bolts[2]<2?'위':'아래')+'부터.」':
  scope?'렌즈 너머에 대문이 보인다. 저기는 막힌 벽인데.\n서윤의 메모 「언니, 안에서 두드리면 밖에서 받아 줘. 이 렌즈는 좌우가 뒤집혀 보여.」':
  '돌을 짚자 렌즈 너머에서 들었던 소리가 멎었다. 네 번. 이번엔 이쪽에서 두드릴 차례다.';
 function leave(){cancelAnimationFrame(frame);close();}
 function reset(){cancelAnimationFrame(frame);keys=[];haunt=false;message(clue);draw();controls();}
 say(title,clue,[[scope?'다시 들여다본다':'처음부터',()=>scope?watch():reset()],['물러난다',leave]]);
 finish();
 const dialog=document.getElementById('dialog'),content=dialog.querySelector('.dialog-content');
 const panel=document.createElement('div');panel.id='survey-panel';
 content.prepend(panel);
 const canvas=document.createElement('canvas');canvas.width=200;canvas.height=144;panel.append(canvas);
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false;
 const hint=dialog.querySelector('.dialog-hint');
 hint.textContent=scope?'유리에 맺히는 빛을 살핀다':'표시를 누르거나 숫자 키로 조사';
 const message=text=>{const el=document.getElementById('dialog-text');el.textContent=text;el.setAttribute('aria-label',text);};
 function draw(){
  const c=ctx;
  c.fillStyle='#080807';c.fillRect(0,0,200,144);
  if(metal){
   const g=c.createLinearGradient(0,0,32,144);
   ['#514b40','#272725','#494139','#191918'].forEach((col,i)=>g.addColorStop(i/3,col));
   c.fillStyle=g;c.fillRect(12,9,176,126);
   for(let i=0;i<1200;i++){c.fillStyle=i%2?'#1d0c0150':'#d8c3a319';c.fillRect(14+i*137%171,11+i*i*13%122,1+i%3,1);}
   c.strokeStyle='#837360';c.strokeRect(17,14,166,116);
   c.fillStyle='#100f0d';c.fillRect(12,70,176,5);
   c.fillStyle='#ada18e';c.font='10px monospace';c.textAlign='center';c.fillText('B 1   /   0 4',100,61);
  }else if(scope){
   c.save();c.beginPath();c.arc(100,72,71,0,Math.PI*2);c.clip();
   c.drawImage(scene.oldGate,haunt?660:30,20,555,600,25,-8,150,162);
   c.fillStyle='#0a171a77';c.fillRect(0,0,200,144);
   if(haunt){
    if(s.flags.surveyDisturbed)c.drawImage(scene.floodGhost,1308,148,466,649,37,5,126,176);
    else c.drawImage(scene.floodGhost,890,148,418,649,68,27,64,100);
   }
   c.fillStyle='#191712bb';c.fillRect(30,72,140,1);c.fillRect(100,0,1,144);
   c.restore();
  }else{
   c.drawImage(scene.surveyArt,422,862,405,366,5,-6,190,165);
   c.fillStyle='#07091255';c.fillRect(0,0,200,144);
   if(haunt){c.globalAlpha=.74;c.drawImage(scene.floodGhost,1308,148,466,649,35,0,130,184);c.globalAlpha=1;}
  }
  positions.forEach(([x,y],i)=>{
   c.save();c.translate(x,y);
   if(metal){
    c.fillStyle='#0b0a09';c.beginPath();c.arc(0,1,17,0,7);c.fill();
    if(!keys.includes(i)){
     c.fillStyle='#ada496';c.beginPath();
     for(let j=0;j<6;j++)c.lineTo(15*Math.cos(j*Math.PI/3),15*Math.sin(j*Math.PI/3));
     c.closePath();c.fill();c.strokeStyle='#504940';c.lineWidth=3;c.stroke();
     if(i===plan.bolts[0]){c.fillStyle='#d0402c';c.fillRect(-4,-21,8,18);c.fillRect(2,-18,5,6);}
    }
   }else{
    c.fillStyle='#151410';c.beginPath();c.arc(0,0,8,0,7);c.fill();
    if(lit===i){c.shadowBlur=14;c.shadowColor='#ffa060';c.fillStyle='#ffedbc';c.beginPath();c.arc(0,0,12,0,7);c.fill();}
   }
   c.restore();
  });
 }
 function controls(){
  panel.querySelectorAll('button').forEach(b=>b.remove());
  if(scope)return;
  positions.forEach(([x,y],i)=>{
   const b=document.createElement('button');b.textContent=i+1;b.setAttribute('aria-label',labels[i]+(metal?' 볼트':' 못 자국'));
   b.style.left=x/2+'%';b.style.top=y/1.44+'%';b.disabled=haunt||metal&&keys.includes(i);
   b.onclick=()=>press(i);panel.append(b);
  });
 }
 function press(i){
  if(!panel.isConnected||haunt||keys.length===4||metal&&keys.includes(i))return;
  keys.push(i);sound.effect(metal?'ratchet':'thud',.85,(positions[i][0]-100)/75);
  draw();controls();
  message(clue+'\n'+keys.map(n=>labels[n]).join('  ·  '));
  if(keys.length<4)return;
  if(!submitSurvey(s,o,keys)){
   sound.effect(metal?'fireDoorClose':'apparition',.75);
   haunt=true;draw();controls();
   if(metal){
    const start=performance.now();
    function tighten(t){
     if(!panel.isConnected)return;
     if(t-start>=(5-keys.length)*340){
      const i=keys.pop();sound.effect('ratchet',.7,(positions[i][0]-100)/75);
      draw();controls();
     }
     if(keys.length)frame=requestAnimationFrame(tighten);
    }
    frame=requestAnimationFrame(tighten);
   }
   message(metal?'철판이 한쪽으로 기울었다. 스패너를 떼자 반대편에서 누가 볼트를 도로 조인다.':'한 번 더. 이번엔 돌이 아니라 내 등에서 소리가 났다.');
   return;
  }
  leave();complete();
 }
 function watch(){
  if(playing)return;
  playing=true;haunt=false;lit=-1;draw();
  const start=performance.now();let last=-1;const trail=[];
  function tick(t){
   if(!panel.isConnected||dialog.hidden)return;
   const elapsed=t-start-480,n=Math.floor(elapsed/800);
   if(n>=4){
    s.flags.surveyViewed=true;lit=-1;haunt=true;draw();sound.effect('scrape',.6,-.8);
    const note='측량기 안에서 본 순서 · '+trail.join(' → ')+'\n「렌즈는 좌우가 뒤집혀 보여. 밖에서 받아 줘.」';
    record('survey-lens',note);message(note+'\n\n방금까지 닫혀 있던 문이 열려 있다.');
    playing=false;return;
   }
   if(n>=0&&n!==last){
    last=n;lit=plan.reflection[n];trail.push(labels[lit]);
    sound.effect('thud',.6,(lit-1)*.88);message(clue+'\n'+trail.join(' · '));draw();
   }
   if(lit!==-1&&elapsed%800>480){lit=-1;draw();}
   frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
 }
 draw();controls();if(scope)watch();
}
