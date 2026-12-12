import {caseMap,caseEntry,caseReturn,houseMap,houseReturn} from './field-case.js?v=5136c50d7f64';
export function addShadowSpaces(M,map,prop,door){
 const archive=M[caseMap]=map(caseMap,'B1 · 폐쇄 설비 전실',28,26,'stone',[
  [9,17,9,6],[12,5,3,13],
  [5,4,6,4],[11,6,1,1],[5,10,6,7],[11,13,1,2],
  [16,4,7,4],[15,6,1,1],[16,10,7,7],[15,13,1,2],
 ]);
 archive.chapter=1;archive.utilityWall=true;
 archive.rooms=[
  {x:9,y:18,w:9,h:5,name:'B1 · 폐쇄 설비 전실'},
  {x:12,y:5,w:3,h:13,name:'B1 · 점검 통로'},
  {x:5,y:4,w:6,h:4,name:'B1 · 기록 열람실'},
  {x:5,y:10,w:6,h:7,name:'B1 · 기록 인계실'},
  {x:16,y:4,w:7,h:4,name:'B1 · 원본 서고'},
  {x:16,y:10,w:7,h:7,name:'B1 · 통신 조작실'},
 ];
 const exhibit=(id,kind,x,y,name,caseAction,caseArt,w,extra={})=>archive.objects.push(prop(id,kind,x,y,name,{
  caseAction,caseArt,w,back:14,front:6,solid:true,reach:54,caseFacing:'north',...extra,
 }));
 archive.objects.push(door('case-return',13,23,'퇴역 설비실로','oldBoiler',caseReturn,{stopPursuit:true,doorType:'service'}));
 exhibit('case-old-site','desk',11.4,19.7,'옛 집터의 사진과 서윤의 메모','oldSite',4,19);
 exhibit('case-white-thread','cabinet',16.8,21.4,'옛 문턱 보수함','whiteThread',1,15);
 archive.objects.push(prop('case-threshold','detail',18.15,19.8,'세 번 두드리는 옛 문턱',{caseAction:'threshold',ritualArt:true,solid:false,reach:65,mount:true,facing:'west',caseFacing:'west'}));
 exhibit('case-dispatch','detail',16.2,17.65,'구조대 현장 인수표','dispatch',2,18,{mount:true,facing:'north',solid:false});
 exhibit('case-file','desk',10.55,18.5,'봉인 작업대','file',0,23);
 exhibit('case-report','cabinet',6.35,10.65,'사고 종결서 보관장','report',1,20);
 exhibit('case-door','detail',9.45,10.2,'전실 양면 사진 게시판','door',2,21,{solid:false,mount:true,facing:'north'});
 exhibit('case-review','desk',8.15,14.3,'기록 정리 작업대','review',3,30);
 exhibit('case-mijeong','desk',6.5,4.65,'초동 진술 열람대','mijeong',4,22);
 exhibit('case-log','monitor',17.6,10.7,'조작 기록 출력 단말','log',5,24);
 exhibit('case-dohyun','desk',20.6,10.7,'설비 소견 파일대','dohyun',6,22);
 exhibit('case-movement','cabinet',17.55,4.7,'출입 기록 보관장','movement',7,22);
 exhibit('case-audio','player',20.25,14.2,'비상 내선 재생기 R-24','audio',8,25);
 exhibit('case-switch','panel',22.65,12.25,'벽면 회선 선택반','switch',9,11,{solid:false,mount:true,facing:'west',caseFacing:'west'});
 exhibit('case-deletion','cabinet',21.05,4.7,'수정 이력 철제 서가','deletion',10,25);
 exhibit('case-shelf','rack',9.4,4.65,'철제 자료 선반',undefined,11,23,{decorativeOnly:true});
 exhibit('case-exit-sign','detail',14.35,22.85,'복도 유도등',undefined,12,16,{solid:false,decorativeOnly:true});
 const house=M[houseMap]=map(houseMap,'문턱 너머 · 물 잠긴 옛집',34,26,'wood',[
  [5,18,22,4],[23,9,4,10],[12,9,12,4],[12,5,5,5],[8,15,5,4],
 ]);
 house.chapter=1;
 house.rooms=[
  {x:5,y:18,w:22,h:4,name:'빗물이 흐르는 뒷마당'},
  {x:23,y:9,w:4,h:9,name:'장독대 옆 돌담 길'},
  {x:12,y:9,w:12,h:4,name:'대청마루'},
  {x:12,y:5,w:5,h:5,name:'열린 대문'},
 ];
 house.objects.push(
  door('house-crossing',14.5,4.5,'열린 대문 · 문턱을 건넌다',caseMap,houseReturn,{facing:'north',doorType:'service',stopPursuit:true}),
  prop('house-lantern-yard','detail',22.1,17.8,'돌담 아래 등잔',{houseLamp:true,solid:false,decorativeOnly:true}),
  prop('house-lantern-maru','detail',22.4,8.7,'마루 끝 등잔',{houseLamp:true,solid:false,decorativeOnly:true}),
  prop('house-lantern-gate','detail',16.6,5,'대문 등잔',{houseLamp:true,solid:false,decorativeOnly:true}),
  prop('house-crocks','rack',25.8,13.6,'돌담 아래 장독',{houseCrocks:true,w:10,back:13,front:9,decorativeOnly:true}),
  prop('house-crocks-south','rack',19.8,21.6,'깨진 작은 장독',{houseCrocks:true,w:11,back:10,front:8,decorativeOnly:true}),
  prop('house-silt','detail',10,16.2,'물 자국이 밴 벽',{caseArt:6,w:15,solid:false,reach:46,description:'눈높이까지 누런 흙이 말라붙었다. 벽 위쪽이 손톱으로 긁혀 있다.'})
 );
 const m=M.oldBoiler=map('oldBoiler','B1 · 퇴역 설비실과 옛 인계 전실',36,29,'concrete',[[5,5,11,11],[14,12,10,4],[22,7,8,13],[24,19,6,6]]);
 m.chapter=1;m.utilityWall=true;m.rooms=[{x:5,y:5,w:11,h:11,name:'퇴역 보일러 · 차단된 설비 구역'},{x:14,y:12,w:10,h:4,name:'옛 통신 인계 전실'},{x:22,y:7,w:8,h:13,name:'후면 점검실'},{x:24,y:19,w:6,h:6,name:'건조 마당 점검계단'}];
 const put=(id,kind,x,y,name,extra={})=>m.objects.push(prop(id,kind,x,y,name,extra));
 // One-tile door in a partition; an L-shaped approach keeps the cabinet out of view.
 for(let y=7;y<=19;y++)m.grid[y][22]=2;m.grid[14][22]=1;
 put('shadow-inner-door','door',22.5,14.5,'옛 인계 전실 문',{internalDoor:true,cells:[[22,14]],facing:'east',doorType:'service',w:13,h:20});
 m.objects.push(door('shadow-court-back',27,25,'점검계단 · 건조 마당으로','rearCourt',[18,7],{kind:'stairs',label:'건조 마당 ↑'}));
 M.rearCourt.objects.push(door('court-shadow-stair',18,4.5,'옛 설비실 점검계단','oldBoiler',[27,23],{exploreGate:'serviceKey',kind:'stairs',stopPursuit:true,label:'옛 설비실 ↓',lockedLine:'건조 마당에서 내려가는 별도 점검계단. 관리인 공용 열쇠로 여는 문이다.'}));
 // The condemned asbestos room remains sealed; the dry service entrance leads
 // only to the decommissioned equipment and handover vestibule on this side.
 M.serviceHall.objects.push(prop('case-route-slip','detail',9.3,7.25,'벽에 남은 야간 인계 쪽지',{
  caseAction:'foreshadow',caseArt:2,caseFacing:'north',mount:true,facing:'north',w:19,solid:false,reach:62,
 }));
 M.serviceHall.objects.push(prop('case-handover','cabinet',10,11.6,'관리 기록 인계함',{
  caseAction:'handover',caseArt:1,caseFacing:'north',visibleWhen:'fieldCaseClosed',w:16,h:12,solid:false,reach:54,
 }));
 const wall=M.serviceHall.objects.find(o=>o.id==='service-condemned');
 Object.assign(wall,{name:'막힌 옛 출입구',shadowEntry:true,reach:105});delete wall.exploreSealed;
 wall.description='철거 때 복도 쪽 문만 벽돌로 메웠다. 맞은편 점검문은 공동 세탁실 뒤 건조 마당 점검계단으로 내려가면 닿는다. 유난히 닳은 문턱돌은 아파트를 짓기 전 옛집에서 옮겨 왔다.';
 m.objects.push(door('shadow-archive-access',5.5,12,'옛 출입구 안쪽 점검문',caseMap,caseEntry,{facing:'east',doorType:'service',stopPursuit:true,exploreGate:'caseArchiveKey',lockedLine:'작은 표찰에 설비 전실이라고 적혀 있다. 옛 인계 전실 벽의 열쇠판을 살펴보자.'}));

 put('shadow-boiler-a','rack',8,6.5,'철거를 기다리는 소형 보일러',{smallBoiler:true,w:30,back:31,front:10,description:'가스 밸브가 봉인되고 주 전원이 분리된 퇴역 설비. 불을 붙이거나 다시 돌릴 수 없다.'});
 put('shadow-boiler-b','rack',13,6.5,'분리된 순환 펌프',{smallPump:true,w:22,back:24,front:10,description:'배관 끝에 마개가 씌워져 있다. 펌프 아래 받침은 벽 쪽에 고정돼 있다.'});
 put('shadow-nameplate','detail',7.2,9.9,'헝겊에 싸 둔 옛 문패',{caseAction:'nameplate',caseArt:4,w:14,h:8,solid:false});
 put('shadow-carbon-envelope','detail',9,9,'미정의 옛 통신 인계 봉투',{caseAction:'carbon',caseArt:4,w:13,h:8,solid:false});
 put('shadow-linen-kit','cabinet',8.6,13.1,'왼쪽 설비실의 천 보수함',{roomCabinet:'storage',w:15,back:14,front:8,recoveryItem:'knotThreadCase',description:'배관 손잡이를 감던 낡은 천 뭉치. 안쪽 주머니에 매듭실 한 타래가 말려 있다.'});
 put('shadow-pipe','detail',10,4.5,'봉인된 배관과 수압계',{storyArt:5,mount:true,facing:'north',solid:false,decorativeOnly:true});
 put('shadow-circuit','panel',14,10,'열쇠 인계함 저전압 분리 스위치',{technical:7,w:12,back:17,front:8});
 put('shadow-latch','panel',13.5,14,'인계함 수동 걸쇠 손잡이',{technical:7,w:10,back:15,front:7});
 put('shadow-carbon-cabinet','cabinet',10,14,'옛 열쇠 인계함',{caseAction:'archiveKey',roomCabinet:'keys',facing:'north',w:18,back:20,front:8,description:'봉인 전 마지막 점검표. 지하 설비 전실 격리문은 바깥쪽 조작반에서만 복귀할 수 있었다. 현관 셔터와는 별도 회로라고 붉은 줄이 그어져 있다.'});
 put('shadow-workbench','desk',26,8,'철거 설비 점검 작업대',{standardDesk:true,w:28,back:20,front:10,description:'분리한 접점과 피복을 벗긴 통신선을 작은 트레이에 나눠 두었다. 보일러 부품과 서류는 섞여 있지 않다.'});
 put('shadow-toolcart','rack',28.5,12,'봉인함 B',{caseAction:'cassette',exploreArt:2,w:17,back:20,front:8,description:'투명 확인창이 달린 소형 비품 봉인함. 황동 걸쇠 아래에 「R-24」라고 쓴 봉인 띠가 붙어 있다.'});
 put('shadow-folded-cloth','detail',25,17,'기름 묻은 정비 천',{laundryTile:5,solid:false,decorativeOnly:true,floorCloth:true});
 put('shadow-hide','desk',26,17,'점검 책상 아래',{standardDesk:true,hide:true,hideKind:'desk',w:24,back:20,front:10,description:'가림판 아래로 몸을 낮출 수 있다.'});
 put('shadow-stair-plan','detail',29.5,21,'설비실 피난·점검도',{facilityFrame:6,mount:true,facing:'west',solid:false,description:'계단 → 후면 점검실 → 옛 인계 전실. 복도 쪽 출입구는 화재 뒤 폐쇄. 돌아갈 때도 건조 마당 점검계단을 이용할 것.'});
 M.basement.objects.push(prop('basement-name-envelope','cabinet',10,9,'계절옷 보관 봉투',{roomCabinet:'storage',facing:'north',w:19,back:20,front:8,description:'겨울옷만 따로 넣어 둔 천 보관함. 공구와 전기 부품은 없는 자리다.'}));
 M.relayEntry.objects.push(prop('relay-clock-note','side-table',18,14,'대기 의자 옆 작은 보관 쪽지',{decor:5,w:16,back:18,front:8,description:'시계는 분실물함에 있고, 이 작은 탁자에는 낡은 보관 쪽지만 따로 남아 있다.'}));
 const shelf=M.relayArchive.objects.find(o=>o.id==='relay-shelf-c');shelf.description='서가 옆 벽에는 유난히 반사광이 세다. 책등의 먼지는 그대로인데, 빛 속에서 세로 이음새만 사라져 보인다.';
 M.relayArchive.objects.push(door('quiet-hidden-door',20,5.5,'서가 옆 보존실 점검문','relayQuiet',[12,17],{visibleWhen:'secretShelfOpen',doorType:'service'}));
 const quiet=M.relayQuiet=map('relayQuiet','2F · 작은 보존실',25,22,'wood',[[5,5,15,12],[10,16,5,3]]);quiet.chapter=2;quiet.rooms=[{x:5,y:5,w:15,h:11,name:'주민 방송 소자료 보존'},{x:10,y:16,w:5,h:3,name:'서가 옆 점검문'}];
 quiet.objects.push(door('quiet-return',12,19,'대조 기록동으로','relayArchive',[20,8]));
 quiet.objects.push(prop('quiet-shelf','shelf',9,6.5,'주민 안내 방송 묶음',{regional:7,w:26,back:25,front:9,description:'비상 통화와 분리해 둔 주민 안내 연습 자료. 여기에 사건의 통화 원본은 없다.'}),prop('quiet-personal-drawer','side-table',15,10,'보존 봉투를 둔 작은 탁자',{decor:5,w:16,back:18,front:8,description:'개인 물품 반환용 봉투. 바깥에는 서윤의 이름이 작게 쓰여 있다.'}),prop('quiet-chair','chair',15,12,'열람 의자',{w:13,back:13,front:8,description:'작은 탁자 앞에 놓인 낡은 의자.'}),prop('quiet-curtain','curtain',18,4.5,'빛바랜 차광 커튼',{decor:1,mount:true,facing:'north',solid:false,description:'낮빛이 종이를 바래게 하지 않도록 닫아 둔 커튼.'}));

}
