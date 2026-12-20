import {caseMap,caseEntry,caseReturn,caseHallReturn,houseMap,houseReturn} from './field-case.js?v=b4d8ef2e9d3e';
export function addShadowSpaces(M,map,prop,door){
 const archive=M[caseMap]=map(caseMap,'B1 · 폐쇄 설비 전실',28,26,'stone',[
  [9,17,9,6],[12,13,3,5],[18,20,2,2],[20,20,6,5],
  [5,10,6,7],[11,13,1,3],
  [16,10,7,7],[15,13,1,3],
 ]);
 archive.chapter=1;archive.utilityWall=true;
 archive.rooms=[
  {x:18,y:20,w:8,h:5,name:'B1 · 옛 돌문턱'},
  {x:9,y:18,w:9,h:5,name:'B1 · 폐쇄 설비 전실'},
  {x:12,y:13,w:3,h:5,name:'B1 · 점검 통로'},
  {x:5,y:10,w:6,h:7,name:'B1 · 야간 당직실'},
  {x:16,y:10,w:7,h:7,name:'B1 · 통신 조작실'},
 ];
 const exhibit=(id,kind,x,y,name,caseAction,caseArt,w,extra={})=>archive.objects.push(prop(id,kind,x,y,name,{
  caseAction,caseArt,w,back:14,front:6,solid:true,reach:46,caseFacing:kind==='desk'||kind==='chair'?'around':'north',...extra,
 }));
 archive.objects.push(door('case-hall-return',8.5,20.6,'그림자가 열었던 문 · 후면 관리 복도로','serviceHall',caseHallReturn,{stopPursuit:true,doorType:'service',facing:'east'}));
 archive.objects.push(door('case-return',13,23,'퇴역 설비실로','oldBoiler',caseReturn,{stopPursuit:true,doorType:'service'}));
 archive.objects.push(door('survey-access',13.5,12.5,'침하 조사 구역으로','subsidence',[12,16],{facing:'north',doorType:'service',stopPursuit:true,reach:54}));
 const survey=M.subsidence=map('subsidence','B1 · 침하 조사 구역',24,23,'concrete',[[5,10,6,4],[10,7,9,9],[10,16,4,2]]);
 survey.chapter=1;survey.utilityWall=true;
 const sample={caseArt:0,solid:true,caseFacing:'north',back:13,front:8,reach:50};
 const falseDoor={falseGate:true,caseFacing:'north',mount:true,facing:'north',solid:false,reach:57,w:29};
 const reflection=M.surveyMirror=map('surveyMirror','B1 · 침하 조사 구역',24,23,'concrete',[[10,7,9,9]]);
 reflection.chapter=1;reflection.utilityWall=true;
 reflection.objects.push(
  door('reflection-out',11.25,7,'젖은 발자국이 이어지는 문','subsidence',[17.75,8.55],{...falseDoor,stopPursuit:true}),
  prop('reflection-level','detail',17.6,8,'거꾸로 선 측량기',{...sample,surveyCopy:'level',w:15}),
  prop('reflection-stone','detail',14,8.3,'물에 잠긴 기초석',{...sample,surveyCopy:'stone',w:31}),
  prop('reflection-book','desk',11.3,13.5,'대피 확인 명부',{...sample,surveyCopy:'review',w:28})
 );
 survey.objects.push(
  door('reflection-in',17.75,7,'벽에 없던 문','surveyMirror',[11.25,8.55],{...falseDoor,visibleWhen:'surveyViewed',stopPursuit:true}),
  door('survey-yard',4.5,12,'점검문 · 건조 마당으로','rearCourt',[26,12],{facing:'east',doorType:'fire',stopPursuit:true}),
  door('survey-archive',12,18,'점검 통로 · 폐쇄 설비 전실로',caseMap,[13.5,14.6],{doorType:'service',stopPursuit:true}),
  prop('survey-level','detail',11.4,8,'침하 측량기',{...sample,caseAction:'level',w:15}),
  prop('survey-stone','detail',15,8.3,'못 자국이 세 개 난 기초석',{...sample,caseAction:'stone',w:31}),
  prop('case-nameplate','detail',17.7,13.5,'헝겊에 싸인 나무 문패',{...sample,caseAction:'nameplate',w:19})
 );
 exhibit('case-old-site','desk',11.45,17.9,'옛 집터의 사진과 서윤의 메모','oldSite',4,19);
 exhibit('case-white-thread','cabinet',24.8,20.8,'흰 실이 든 반짇고리','whiteThread',1,15);
 archive.objects.push(prop('case-threshold','detail',22,20,'돌문턱 위의 옛 대문',{caseAction:'threshold',ritualArt:true,solid:false,reach:61,mount:true,facing:'north',caseFacing:'north'}));
 exhibit('case-dispatch','detail',18.18,9.94,'구조대 현장 인수표','dispatch',2,18,{mount:true,facing:'north',solid:false});

 exhibit('case-cassette','detail',17.2,14.35,'R-24 카세트 케이스','cassette',4,14);
 exhibit('case-watch-chair','chair',7.6,13.2,'당직실의 나무 의자','chair',3,18,{roomHauntProp:'chair',back:9,front:6,reach:62});
 exhibit('case-watch-clock','detail',7.6,9.55,'당직실 벽시계','clock',5,11,{roomHauntProp:'clock',mount:true,facing:'north',solid:false});
 exhibit('case-report','cabinet',5.95,10.75,'사고 종결서 보관장','report',1,20);
 exhibit('case-door','detail',9.45,9.94,'전실 양면 사진 게시판','door',2,21,{solid:false,mount:true,facing:'north'});
 exhibit('case-review','desk',9.45,15.9,'기록 정리 작업대','review',3,30);
 exhibit('case-mijeong','desk',6,15.4,'초동 진술 열람대','mijeong',4,22);
 exhibit('case-log','monitor',19.65,10.7,'조작 기록 출력 단말','log',5,24);
 exhibit('case-dohyun','desk',21.8,10.7,'설비 소견 파일대','dohyun',6,22);
 exhibit('case-movement','cabinet',16.85,10.7,'출입 기록 보관장','movement',7,22);
 exhibit('case-audio','player',19.7,14.35,'비상 내선 재생기 R-24','audio',8,25);
 exhibit('case-switch','panel',23,12.65,'내선 보존 회선 선택반','switch',9,11,{solid:false,mount:true,facing:'west',caseFacing:'west'});
 exhibit('case-deletion','cabinet',22,15.4,'수정 이력 철제 서가','deletion',10,25);
 const house=M[houseMap]=map(houseMap,'문턱 너머 · 물 잠긴 옛집',34,26,'wood',[
  [5,18,22,4],[23,9,4,10],[12,9,12,4],[12,5,5,5],
  [5,12,6,5],[7,16,3,3],[13,16,6,3],[17,7,5,3],
 ]);
 house.chapter=1;
 house.rooms=[
  {x:5,y:12,w:6,h:6,name:'서쪽 온돌방'},
  {x:13,y:16,w:6,h:2,name:'물에 잠긴 섬돌'},
  {x:17,y:7,w:5,h:2,name:'안채 툇마루'},
  {x:5,y:18,w:22,h:4,name:'빗물이 흐르는 뒷마당'},
  {x:23,y:9,w:4,h:9,name:'장독대 옆 돌담 길'},
  {x:12,y:9,w:12,h:4,name:'대청마루'},
  {x:12,y:5,w:5,h:5,name:'열린 대문'},
 ];
 house.objects.push(
  prop('house-wardrobe','cabinet',5.96,12.75,'나비장',{ondol:'wardrobe',w:21,back:15,front:8,description:'문 안쪽에 세로로 물때가 졌다. 어른 키를 넘은 자리까지 손톱이 긁고 지나갔다.'}),
  prop('house-quilt','rack',10,13,'마른 이불',{ondol:'quilt',w:21,back:13,front:8,description:'베개 한쪽이 천천히 눌렸다. 방금 누가 머리를 뉘인 것처럼.'}),
  prop('house-shoes','detail',7.35,18.25,'흰 고무신',{ondol:'shoes',solid:false,reach:38}),
  prop('house-wick','detail',8.78,13.35,'창가의 놋등잔',{houseLamp:true,reach:62,w:17,back:11,front:6,solid:true}),
  prop('house-room-screen','detail',8,11.96,'온돌방 창호',{housePaper:true,decorativeOnly:true,solid:false}),
  prop('house-stone-jars','rack',17.85,16.9,'잠긴 장독',{houseCrocks:true,w:19,back:12,front:6,decorativeOnly:true}),
  prop('house-water','detail',14.7,17,'처마 밑 돌확',{houseBasin:true,w:18,back:11,front:5,reach:61}),
  door('house-crossing',14.5,4.5,'옛집 대문',caseMap,houseReturn,{facing:'north',doorType:'service',stopPursuit:true}),
  prop('house-lantern-yard','detail',22.1,17.8,'돌담 아래 등잔',{houseLamp:true,solid:false,decorativeOnly:true}),
  prop('house-lantern-maru','detail',22.4,8.7,'마루 끝 등잔',{houseLamp:true,solid:false,decorativeOnly:true}),
  prop('house-lantern-gate','detail',16.6,5,'대문 등잔',{houseLamp:true,solid:false,decorativeOnly:true}),
  prop('house-crocks','rack',25.8,13.6,'돌담 아래 장독',{houseCrocks:true,w:10,back:13,front:9,decorativeOnly:true}),
  prop('house-crocks-south','rack',19.8,21.6,'깨진 작은 장독',{houseCrocks:true,w:11,back:10,front:8,decorativeOnly:true}),
  prop('house-basin','detail',21.4,18.6,'마당 돌확',{houseBasin:true,w:18,back:11,front:6,reach:57}),
  prop('house-paper','detail',19.4,7.03,'마루에 붙은 창호지',{housePaper:true,solid:false,reach:58,mount:true,facing:'north'})
 );
 const m=M.oldBoiler=map('oldBoiler','B1 · 퇴역 설비실과 옛 인계 전실',36,29,'concrete',[[5,5,11,11],[14,12,10,4],[22,7,8,13],[24,19,6,6]]);
 m.chapter=1;m.utilityWall=true;m.rooms=[{x:5,y:5,w:11,h:11,name:'퇴역 보일러 · 차단된 설비 구역'},{x:14,y:12,w:10,h:4,name:'옛 통신 인계 전실'},{x:22,y:7,w:8,h:13,name:'후면 점검실'},{x:24,y:19,w:6,h:6,name:'건조 마당 점검계단'}];
 const put=(id,kind,x,y,name,extra={})=>m.objects.push(prop(id,kind,x,y,name,extra));
 // One-tile door in a partition; an L-shaped approach keeps the cabinet out of view.
 for(let y=7;y<=19;y++)m.grid[y][22]=2;m.grid[14][22]=1;
 put('stair-book','detail',25.42,21.4,'계단 옆 서윤의 수첩',{caseAction:'stairBook',charmArt:2,solid:false,reach:64});

 put('stair-bell','detail',18.6,12.25,'문틀에 걸린 놋방울',{caseAction:'returnBell',charmArt:1,mount:true,solid:false,reach:80});
 put('shadow-inner-door','door',22.5,14.5,'옛 인계 전실 문',{internalDoor:true,solid:true,cells:[[22,14]],facing:'east',doorType:'service',w:13,h:20});
 m.objects.push(door('shadow-court-back',27,25,'점검계단 · 건조 마당으로','rearCourt',[18,7],{kind:'stairs',label:'건조 마당 ↑'}));
 M.rearCourt.objects.push(door('court-shadow-stair',18,4.5,'옛 설비실 점검계단','oldBoiler',[27,23],{kind:'stairs',stopPursuit:true,label:'옛 설비실 ↓'}));
 // The condemned asbestos room remains sealed; the dry service entrance leads
 // only to the decommissioned equipment and handover vestibule on this side.
 M.serviceHall.objects.push(prop('case-route-slip','detail',9.3,6.88,'벽에 남은 야간 인계 쪽지',{
  caseAction:'foreshadow',caseArt:0,caseFacing:'north',mount:true,facing:'north',w:12,solid:false,reach:49,
 }));
 const wall=M.serviceHall.objects.find(o=>o.id==='service-condemned');
 Object.assign(wall,{name:'벽돌 사이의 옛 출입구',shadowEntry:true,reach:105});delete wall.exploreSealed;
 wall.description='벽돌 사이로 물이 조금씩 배어 나온다. 손을 대자 안쪽에서 세 번, 손끝을 마주 두드렸다.';
 m.objects.push(door('shadow-archive-access',5.5,12,'낡은 철문',caseMap,caseEntry,{reach:88,facing:'east',doorType:'service',stopPursuit:true}));

 put('shadow-boiler-a','rack',8,6.5,'철거를 기다리는 소형 보일러',{smallBoiler:true,w:30,back:31,front:10,description:'가스 밸브가 봉인되고 주 전원이 분리된 퇴역 설비. 불을 붙이거나 다시 돌릴 수 없다.'});
 put('shadow-boiler-b','rack',13,6.5,'분리된 순환 펌프',{smallPump:true,w:22,back:24,front:10,description:'배관 끝에 마개가 씌워져 있다. 펌프 아래 받침은 벽 쪽에 고정돼 있다.'});
 put('shadow-carbon-envelope','detail',9,9,'미정의 옛 통신 인계 봉투',{caseAction:'carbon',caseArt:4,w:13,h:8,solid:false});
 put('shadow-linen-kit','cabinet',10.55,5.77,'배관 아래 천 보수함',{roomCabinet:'storage',facing:'north',w:17,back:22,front:8,reach:46,recoveryItem:'knotThreadCase',description:'배관 손잡이를 감던 낡은 천 뭉치. 안쪽 주머니에 매듭실 한 타래가 말려 있다.'});
 put('shadow-pipe','detail',10.55,4.25,'봉인된 배관과 수압계',{storyArt:5,mount:true,facing:'north',solid:false,decorativeOnly:true});
 put('shadow-circuit','panel',15.05,4.94,'인계함 전원 차단 스위치',{caseAction:'keyPower',mount:true,solid:false,facing:'north',caseFacing:'north',w:14,reach:52});
 put('shadow-latch','panel',5,8.35,'인계함 수동 걸쇠',{caseAction:'keyLatch',mount:true,solid:false,facing:'east',w:11,reach:44});
 put('shadow-carbon-cabinet','cabinet',6,4.94,'벽에 고정된 옛 열쇠 인계함',{caseAction:'returnCharm',mount:true,solid:false,facing:'north',caseFacing:'north',roomCabinet:'keys',w:18,reach:53});
 put('shadow-workbench','desk',26,8,'정비 작업대 · 공구 서랍',{caseAction:'wrenchDrawer',caseFacing:'around',standardDesk:true,w:28,back:20,front:10,description:'분리한 접점과 피복을 벗긴 통신선을 작은 트레이에 나눠 두었다. 보일러 부품과 서류는 섞여 있지 않다.'});
 put('shadow-toolcart','rack',28.5,12,'봉인함 B',{exploreArt:2,w:17,back:20,front:8,description:'투명 확인창이 달린 소형 비품 봉인함. 안은 비어 있다. 옆면에 ‘카세트는 전실 재생기 옆으로 옮김’이라고 적혀 있다.'});
 put('shadow-folded-cloth','detail',25,17,'기름 묻은 정비 천',{laundryTile:5,solid:false,decorativeOnly:true,floorCloth:true});
 put('shadow-hide','desk',26,17,'점검 책상 아래',{standardDesk:true,hide:true,hideKind:'desk',w:24,back:20,front:10,description:'가림판 아래로 몸을 낮출 수 있다.'});
 put('shadow-stair-plan','detail',29.5,21,'설비실 피난·점검도',{facilityFrame:6,mount:true,facing:'west',solid:false,description:'점검실 책상 오른쪽으로 올라가 왼쪽 인계 전실 문을 연다. 통로 끝 보일러실의 서쪽 철문이 폐쇄 설비 전실로 통한다. 누군가 같은 길을 붉은 실로 덧대 놓았다.'});
 M.basement.objects.push(prop('basement-name-envelope','cabinet',10,9,'계절옷 보관 봉투',{roomCabinet:'storage',facing:'north',w:19,back:20,front:8,description:'겨울옷만 따로 넣어 둔 천 보관함. 공구와 전기 부품은 없는 자리다.'}));
 M.relayEntry.objects.push(prop('relay-clock-note','side-table',18,14,'대기 의자 옆 작은 보관 쪽지',{decor:5,w:16,back:18,front:8,description:'시계는 분실물함에 있고, 이 작은 탁자에는 낡은 보관 쪽지만 따로 남아 있다.'}));
 const shelf=M.relayArchive.objects.find(o=>o.id==='relay-shelf-c');shelf.description='서가 옆 벽에는 유난히 반사광이 세다. 책등의 먼지는 그대로인데, 빛 속에서 세로 이음새만 사라져 보인다.';
 M.relayArchive.objects.push(door('quiet-hidden-door',20,5.5,'서가 옆 보존실 점검문','relayQuiet',[12,17],{visibleWhen:'secretShelfOpen',doorType:'service'}));
 const quiet=M.relayQuiet=map('relayQuiet','2F · 작은 보존실',25,22,'wood',[[5,5,15,12],[10,16,5,3]]);quiet.chapter=2;quiet.rooms=[{x:5,y:5,w:15,h:11,name:'주민 방송 소자료 보존'},{x:10,y:16,w:5,h:3,name:'서가 옆 점검문'}];
 quiet.objects.push(door('quiet-return',12,19,'대조 기록동으로','relayArchive',[20,8]));
 quiet.objects.push(prop('quiet-shelf','shelf',9,6.5,'주민 안내 방송 묶음',{regional:7,w:26,back:25,front:9,description:'비상 통화와 분리해 둔 주민 안내 연습 자료. 여기에 사건의 통화 원본은 없다.'}),prop('quiet-personal-drawer','side-table',15,10,'보존 봉투를 둔 작은 탁자',{decor:5,w:16,back:18,front:8,description:'개인 물품 반환용 봉투. 바깥에는 서윤의 이름이 작게 쓰여 있다.'}),prop('quiet-chair','chair',15,12,'열람 의자',{w:13,back:13,front:8,description:'작은 탁자 앞에 놓인 낡은 의자.'}),prop('quiet-curtain','curtain',18,4.5,'빛바랜 차광 커튼',{decor:1,mount:true,facing:'north',solid:false,description:'낮빛이 종이를 바래게 하지 않도록 닫아 둔 커튼.'}));

}
