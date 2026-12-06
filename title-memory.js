const KEY='janryu-title-memory';
const endings=new Set(['surrender','signal','fragment','silence','preserve','answered','unanswered']);
export function rememberTitle(storage,id){if(id!=='relay'&&!endings.has(id))return;try{storage?.setItem(KEY,JSON.stringify({id}));}catch{}}
export function titleMemory(storage){
 try{const m=JSON.parse(storage?.getItem(KEY)||'null');if(m&&(m.id==='relay'||endings.has(m.id)))return m.id;
 const old=JSON.parse(storage?.getItem('janryu-endings')||'[]');if(Array.isArray(old)){const id=old.filter(x=>endings.has(x)).at(-1);if(id)return id;}
 for(let i=1;i<=3;i++){try{const s=JSON.parse(storage?.getItem('janryu-save-'+i)||'null');if(s?.flags?.chapter2)return'relay';}catch{}}
 }catch{}return'corridor';
}
export function titleTheme(id){
 if(id==='surrender')return{scene:'cell',place:'진술 이후 · 닫힌 방',line:'문밖의 발소리는 멈췄다. 이번에는, 내 쪽에서 문이 열리지 않는다.'};
 if(id==='relay')return{scene:'relay',place:'산북 시설중계소 · 끝나지 않은 밤',line:'잘린 일분은, 아직 그곳에 남아 있다.'};
 if(['silence','unanswered'].includes(id))return{scene:'haunted',place:'다시, 같은 밤',line:'끝났다고 생각한 순간, 꺼진 전화가 울렸다.'};
 if(endings.has(id))return{scene:'dawn',place:'진술 이후 · 남겨진 새벽',line:'문 앞까지 왔다. 이번에는, 아무것도 지우지 않았다.'};
 return{scene:'corridor',place:'월계아파트 · 철거 전야',line:'돌아온 집에는, 내 이름의 유품이 남아 있었다.'};
}
export function mountTitle({document,storage,begin}){
 const root=document.getElementById('title-screen'),theme=titleTheme(titleMemory(storage));root.dataset.scene=theme.scene;
 document.getElementById('title-place').textContent=theme.place;document.getElementById('title-line').textContent=theme.line;
 const panel=document.getElementById('title-load'),back=document.getElementById('title-load-back'),menu=document.getElementById('title-menu');
 const close=()=>{panel.hidden=true;menu.hidden=false;document.getElementById('continue').focus();};back.onclick=close;
 document.getElementById('continue').onclick=()=>{const slots=document.getElementById('title-slots');slots.replaceChildren();for(let i=1;i<=3;i++){const b=document.createElement('button');let save;try{save=JSON.parse(storage?.getItem('janryu-save-'+i)||'null');}catch{}b.disabled=!save;b.className='title-slot';const name=document.createElement('strong'),detail=document.createElement('span');name.textContent=`기억 ${String(i).padStart(2,'0')}`;detail.textContent=save?`${save.flags?.chapter2?'제2장':'제1장'}${save.savedAt?' · '+new Date(save.savedAt).toLocaleString('ko-KR'):''}`:'남겨진 기억 없음';b.append(name,detail);b.onclick=async()=>{await begin(true,i);if(!document.body.classList.contains('at-title')){panel.hidden=true;menu.hidden=false;}};slots.append(b);}menu.hidden=true;panel.hidden=false;back.focus();};
 root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.preventDefault();close();}});
}
