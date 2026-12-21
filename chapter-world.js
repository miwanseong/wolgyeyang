// Chapter two is a separate location. Its records and power system never reuse
// the apartment's fuse, locker or shutter actions.
export function addRelayChapter(M,map,prop,door){
 const rooms={
  relayEntry:['02 · 산북중계소 / 접수동',52,36,'stone',[[4,23,43,6],[8,7,13,15],[25,7,18,15],[41,29,6,3],[4,17,4,8]]],
  relayArchive:['02 · 산북중계소 / 대조 기록동',58,38,'wood',[[4,24,49,6],[5,6,17,17],[29,6,21,17],[46,30,7,4],[51,18,5,10]]],
  relayPlant:['02 · 산북중계소 / 지하 냉각 설비',58,38,'concrete',[[4,24,49,6],[5,6,17,17],[29,6,21,17],[46,30,7,4],[7,29,14,6]]],
  relaySignal:['02 · 산북중계소 / 비상 송출층',56,40,'carpet',[[4,26,47,5],[5,7,17,18],[26,7,22,18],[43,31,8,4],[7,30,13,7]]],
 };
 rooms.relayYard=['02 · 산북중계소 / 외부 진입 마당',40,32,'concrete',[[4,5,32,23]]];
 for(const [id,[name,w,h,floor,rects]]of Object.entries(rooms)){M[id]=map(id,name,w,h,floor,rects);M[id].chapter=2;}
 function put(m,id,kind,x,y,name,extra={}){const o=prop(id,kind,x,y,name,extra);M[m].objects.push(o);return o;}
 function leaf(m,id,x,y,name){
  M[m].grid[y][x]=1;
  put(m,id,'door',x+.5,y+.5,name,{internalDoor:true,cells:[[x,y]],facing:'north',doorType:'service',solid:true,defaultOpen:false});
 }
 function link(m,id,x,y,name,to,spawn,extra={}){M[m].objects.push(door(id,x,y,name,to,spawn,{doorType:'fire',...extra}));}
 function detail(m,id,index,x,y,name,description,extra={}){return put(m,id,'detail',x,y,name,{details:index,w:16,back:22,front:12,description,...extra});}
 function wall(m,id,index,x,y,name,description,extra={}){return detail(m,id,index,x,y,name,description,{mount:true,solid:false,facing:'north',...extra,...(extra.decor!==undefined?{details:undefined}:{})});}
 function furniture(m,id,kind,x,y,name,description,extra={}){return put(m,id,kind,x,y,name,{description,...extra});}
 function action(m,id,kind,x,y,name,chapterAction,description,extra={}){return furniture(m,id,kind,x,y,name,description,{chapterAction,...extra});}
 function hide(m,x,y){const vent=m==='relayPlant'||m==='relaySignal';furniture(m,m+'-hide',vent?'cabinet':'desk',x,y,vent?'정비용 환풍구':'가림판이 있는 작업 책상',vent?'나사 두 개가 풀린 점검 덮개. 안쪽 통로는 몸 하나가 겨우 들어간다. 누가 보는 앞에서 들어가면 덮개를 열고 따라올 것이다.':'책상 아래 가림판 뒤로 몸을 낮출 수 있다. 시선을 끊고 들어가야 한다.',{hide:true,hideKind:vent?'vent':'desk',w:vent?15:28,back:vent?10:22,front:vent?9:10});}
 function shelf(m,id,x,y,col=0){furniture(m,id,'shelf',x,y,'번호별 기록 서가','사건 번호별로 정리된 문서. 통로를 비워 두고 벽을 따라 배치했다.',{regional:7,w:28,back:28,front:10});}
 furniture('relayEntry','relay-inspection-lens','desk',36,18,'당직실 검사 도구함','검사용 확대경과 열쇠 점검표.',{equipment:'lens',facilityFrame:7,w:24,back:20,front:10});
 furniture('relayPlant','relay-circuit-tester','desk',42,17,'절연 공구 트레이','도현의 비접촉 회로 시험기. 측정 도구를 빌릴 수 있다.',{equipment:'tester',facilityFrame:5,w:24,back:20,front:10});
 for(const [i,label] of ['A','B','C'].entries())furniture('relayPlant','relay-test-'+label,'panel',33+i*2,21,'시험 접점 '+label,'복귀용 저전압 시험 접점.',{testContact:label,w:10,back:12,front:8});
 wall('relayPlant','relay-contact-diagram',6,34,5.5,'저전압 점검대 결선도','A는 보호 기준 접점, C는 복귀 감시 접점으로 같은 감시 회로에 있다. B는 별도 시험 입력이다. 두 감시선이 이어져야 공구 트레이 확인등이 켜진다.',{contactClue:'contactDiagramSeen'});
 detail('relayPlant','relay-contact-fault',6,44,17,'최근 점검지 · 입력 역류','점검일11월2일. 시험 입력B에 역류가 남아 분리 유지. 보호 기준A와 복귀 감시C를 연결한 상태에서 확인 신호를 시험할 것. 본 설비 전원과 분리된 점검대다.',{contactClue:'contactFaultSeen',w:10,back:8,front:5});
 // Reception: two enclosed offices open onto a wide, furnished waiting corridor.
 leaf('relayEntry','relay-reception-door',14,22,'접수실 방화문');M.relayEntry.objects.at(-1).doorType='fire';
 leaf('relayEntry','relay-duty-door',32,22,'당직실 방화문');M.relayEntry.objects.at(-1).doorType='fire';
 // A private sleeping room is separated from the public duty/tea space.
 for(let x=25;x<=33;x++)M.relayEntry.grid[15][x]=2;
 for(let y=15;y<=21;y++)M.relayEntry.grid[y][33]=2;
 leaf('relayEntry','relay-sleep-inner-door',30,15,'당직 침상실 안쪽 문');
 leaf('relayEntry','relay-duty-common-door',39,22,'당직 휴게·탕비실 문');

 link('relayEntry','relay-entry-archive',14,6,'연결 통로 · 기록동','relayArchive',[49,32],{requires:'relayBadge'});
 link('relayEntry','relay-entry-plant',32,9,'내려가는 계단 · 설비동','relayPlant',[49,32],{kind:'stairs',label:'B1 ↓'});
 action('relayEntry','relay-register','desk',13,11,'해린의 야간 인계대','register','인수 대상: 월계동 신고 접수 원본. 기록동 출입증은 인계대 서랍에 남겨 두었다.',{w:38,back:30,front:14});
 detail('relayEntry','relay-register-printer',4,18,11,'접수실 프린터','23:41 접수 / 23:43 취소 / 23:47 원격 잠금 유지. 세 장 모두 월계아파트 지하 화재로 분류돼 있다.');
 wall('relayEntry','relay-entry-board',5,12,6.5,'시설 구역 안내','1층 안내·접수 / 북측 연결 통로 기록동 / 당직실 계단 지하 설비동. 직원 전용 구역은 출입증을 제시하십시오.');
 furniture('relayEntry','relay-entry-chair','chair',13,13,'접수대 회전 의자','의자는 바깥 문을 등지고 있다.',{swivel:true,w:12,h:10});
 shelf('relayEntry','relay-entry-files',18,17,0);
 wall('relayEntry','relay-entry-curtain',0,18,6.5,'접수실 암막 커튼','유리에 산길 대신 현관 복도가 비친다.',{decor:0,fixture:'curtain'});
 action('relayEntry','relay-duty-note','desk',30.5,13,'미정의 당직 수첩','dutyNote','02:13. 원본 대조 동행 확인. 서하가 해린에게 연락했고 미정·도현이 함께 도착했다.',{w:38,back:30,front:14});
 furniture('relayEntry','relay-duty-sofa','bench',30.5,18,'당직용 긴 의자','접힌 담요가 하나. 서윤이 잠들었던 자리가 아니라, 서윤을 기다리던 자리다.',{w:39,back:24,front:10});
 detail('relayEntry','relay-duty-linen',9,36,18,'갈아 놓은 침구','담요는 마른 상태인데, 밑에 남은 자국만 젖어 있다.');
 detail('relayEntry','relay-duty-coat',0,39,10,'미정의 외투 걸이','산길에서 입었던 외투. 주머니에는 여섯 이름을 적은 종이 조각이 있다.',{w:12});
 wall('relayEntry','relay-duty-intercom',3,38,6.5,'내선 수화기','수화기 속에서 종이가 넘어가는 소리만 난다.');
 hide('relayEntry',39,17);
 for(const [x,id]of [[10,'a'],[23,'b'],[36,'c']])furniture('relayEntry','relay-wait-'+id,'bench',x,27,'벽 쪽 대기 의자','각 의자 아래의 먼지 자국이 바깥 문에서 기록동으로 이어진다.',{w:37,back:18,front:10});
 detail('relayEntry','relay-entry-umbrella',1,44,27,'젖은 우산꽂이','동행자들이 접어 둔 우산. 받침 트레이에 빗물이 모여 있다.');
 // Archive: raw intake and return-channel records are on different sides.
 leaf('relayArchive','relay-raw-door',15,23,'접수 기록실 문');
 leaf('relayArchive','relay-audit-door',39,23,'대조 청취실 문');
 link('relayArchive','relay-archive-back',49,34,'연결 통로 · 접수동','relayEntry',[14,8]);
 for(const [x,y,col,id]of [[9,8,0,'a'],[13,8,1,'b'],[18,8,2,'c'],[9,17,0,'d'],[18,17,2,'e']])shelf('relayArchive','relay-shelf-'+id,x,y,col);
 action('relayArchive','relay-incoming','desk',13,12,'23:41 · 최초 접수지','incoming','서윤의 신고 원본. 방화문 개방 요청이 접수되었다.',{facilityFrame:2,w:29,back:27,front:13});
 wall('relayArchive','relay-raw-label',5,12,5.5,'접수 원본 분류표','원본은 접수 시각대로 분류한다. 통화 내용과 처리 결과를 같은 것으로 취급하지 말 것.');
 action('relayArchive','relay-cancel','player',33,10,'23:43 · 취소 통화 데크','cancel','서하의 음성이 담긴 취소 통화. 전화가 끝나도 회선은 닫히지 않았다.',{facilityFrame:3,w:31,back:30,front:16});
 action('relayArchive','relay-override','monitor',44,10,'23:47 · 원격 회신 단말','override','정우의 원격 잠금 유지 확인. 「취소」와 「잠금 유지」는 별개의 처리였다.',{regional:1,w:24,back:30,front:12});
 action('relayArchive','relay-compare','monitor',38,18,'원본 녹음 파일 색인 단말','compare','접수·취소·잠금 회신의 파일 번호를 조회하는 단말. 누락된 녹음의 저장 위치를 찾는다.',{regional:1,w:24,back:28,front:14});
 detail('relayArchive','relay-audit-printer',4,44,18,'대조 출력기','대조를 마친 기록만 복제한다. 지워진 줄도 여백에 함께 인쇄된다.');
 action('relayArchive','relay-erasure','detail',31,18,'해린의 수정 이력 서랍','erasure','수정 이력지에는 지운 문장이 그대로 남았다.',{details:6,w:22,back:22,front:12});
 wall('relayArchive','relay-archive-curtain',0,34,5.5,'청취실 두꺼운 커튼','커튼은 소리를 가리지 못한다.',{decor:0,fixture:'curtain'});
 detail('relayArchive','relay-archive-reel',7,45,14,'분리된 청취 케이블','입력과 출력 케이블에 같은 이름표가 달렸다.');
 furniture('relayArchive','relay-listen-chair','chair',38,20,'대조대 의자','의자가 천천히 입구를 향한다.',{swivel:true,w:12,h:10});
 hide('relayArchive',47,20);
 wall('relayPlant','relay-handle-spec',6,10,5.5,'순환 밸브 설비 대장','현재 순환 밸브는12mm 구동축 모델.16mm 수선품은 폐기 대기. 축 단면은 실제 밸브에서 확인할 것. 이 대장은 규격만 기록하며 모양이 다른 예비품도 같은 정비대에 반납된다.',{contactClue:'handleSpecSeen'});
 // Machinery: a mechanical cooling valve and a two-stage electrical transfer.
 leaf('relayPlant','relay-cooling-door',15,23,'냉각 순환실 방화문');
 leaf('relayPlant','relay-switch-door',39,23,'전원 절체실 방화문');
 link('relayPlant','relay-plant-back',49,32,'계단 · 접수동','relayEntry',[32,9],{kind:'stairs',label:'접수동 ↑'});
 link('relayPlant','relay-plant-signal',39,8,'계단 · 송출층','relaySignal',[47,33],{kind:'stairs',label:'송출층 ↑'});
 action('relayPlant','relay-handwheel','desk',10,10,'정비대의 수동 핸들','wheel','분리 보관한 냉각 밸브 핸들. 연결 축의 사각 홈과 맞는다.',{w:31,back:24,front:12,chapterVisual:'wheel-source'});
 action('relayPlant','relay-cooling','rack',18,16,'핸들이 빠진 냉각 순환 밸브','cooling','빈 밸브 축이 배관 앞에 보인다. 억지로 전원을 올리기 전에 순환 밸브를 열어야 한다.',{regional:6,w:30,back:27,front:13,chapterVisual:'valve'});
 detail('relayPlant','relay-mop',2,7,19,'누수 정리 도구','양동이에 떨어지는 물방울과 배관 안쪽 소리가 반 박자 어긋난다.');
 wall('relayPlant','relay-cooling-guide',5,12,5.5,'절체 순서 안내','① 냉각 밸브 개방 ② 기존 입력 분리 ③ 비상 회선 투입. 기존 입력을 분리하지 않으면 과거 회신이 계속 되돌아온다.');
 action('relayPlant','relay-isolator','panel',33,11,'기존 입력 분리 스위치','isolate','아파트 쪽 회신선을 먼저 분리해야 한다.',{technical:7,w:22,back:36,front:14,chapterVisual:'isolator'});
 action('relayPlant','relay-transfer','panel',44,11,'비상 회선 절체 제어반','transfer','냉각과 분리 상태를 확인한 뒤 투입한다. 퓨즈를 끼우는 장치가 아니다.',{technical:7,w:22,back:36,front:14,chapterVisual:'power'});
 action('relayPlant','relay-pressure','desk',38,19,'도현의 설비 관찰지','pressure','회선이 살아 있을 때만 움직인 압력계의 기록.',{w:38,back:28,front:14});
 wall('relayPlant','relay-plant-vent',11,37,5.5,'비상 배기구','멈춘 날개 뒤에서 누군가 바닥을 긁는다.');
 hide('relayPlant',47,20);
 // Transmission floor: separate listening booth and equipment/control room.
 leaf('relaySignal','relay-booth-door',14,25,'최종 청취실 방음문');
 leaf('relaySignal','relay-control-door',37,25,'비상 송출실 방화문');
 link('relaySignal','relay-signal-back',47,33,'계단 · 설비동','relayPlant',[39,8],{kind:'stairs',label:'설비동 ↓'});
 link('relaySignal','relay-shortcut-out',32,6,'비상 연결문 · 접수동','relayEntry',[41,8],{unlockShortcut:true});
 link('relayEntry','relay-shortcut-in',41,6,'안쪽에서 잠긴 송출층 연결문','relaySignal',[32,8],{requires:'relayShortcut'});
 action('relaySignal','relay-last-voice','player',13,13,'통화 원본 재생기','lastVoice','건물에서 들은 녹음 이후의 목소리. 서윤은 신고가 취소된 뒤에도 회신을 기다렸다.',{facilityFrame:4,w:46,back:30,front:16});
 wall('relaySignal','relay-booth-curtain',0,13,6.5,'청취실 차음 커튼','문 밖의 소리를 가리기 위한 커튼. 안쪽 소리는 복도로 새고 있다.',{decor:0,fixture:'curtain'});
 furniture('relaySignal','relay-booth-chair','chair',13,16,'회신을 기다리는 의자','서윤이 앉았던 의자가 아니다. 서하가 앉을 자리다.',{swivel:true,w:12,h:10});
 detail('relaySignal','relay-mic-reel',7,18,19,'마이크 케이블','선은 제어실 벽 안쪽으로 이어진다.');
 for(const [x,id]of [[30,'a'],[34,'b'],[39,'c'],[44,'d']])furniture('relaySignal','relay-equipment-'+id,'panel',x,10,'비상 송출 장비 랙','서로 다른 회선 번호를 담당하는 랙. 초록 불빛 대신 작은 흰 표시등이 켜졌다.',{technical:7,w:20,back:36,front:12});
 wall('relaySignal','relay-final-receiver',3,12,6.5,'원본 청취실 내선 수화기','원본 청취실과 접수 당직석을 잇는 내선. 송출 장비나 편집 단말과는 별개다.');
 action('relaySignal','relay-transmitter','player',36,19,'원본 대조·내보내기 콘솔','transmit','원본·취소 이력·잠금 회신을 하나의 기록으로 송출한다.',{technical:6,w:46,back:30,front:16});
 action('relaySignal','relay-six-names','desk',44,19,'송출 확인 명부','names','서하, 서윤, 정우, 해린, 도현, 미정. 여섯 이름 중 비워 둔 칸은 없다.',{w:31,back:28,front:12});
 hide('relaySignal',47,23);
 put('relayEntry','relay-final-exit','exit',44.5,32.5,'중계소 남쪽 외부 출입문',{chapterAction:'leaveRelay',solid:false,doorType:'service'});
 // Outdoor forecourt is connected through a real side entrance, not a menu teleport.
 link('relayEntry','relay-entry-yard',4,25,'서쪽 출입구 · 외부 마당','relayYard',[33,15],{doorType:'service'});
 link('relayYard','relay-yard-entry',35,15,'안내·접수동 출입문','relayEntry',[6,25],{doorType:'service'});
 M.relayYard.outdoor=true;
 for(const [i,x]of [9,14,19].entries())furniture('relayYard','relay-yard-car-'+i,'car',x,10,'동행자의 주차 차량','해린·미정·도현이 타고 온 차량. 보행 진입로 밖의 주차 구획에 세워져 있다.',{yardVisual:'car',variant:i,w:46,back:90,front:12});
 furniture('relayYard','relay-yard-map','sign',30,13,'야간 접수 안내','산북 시설중계소\n야간 방문자는 안내·접수동에서 방문 목적을 말씀해 주십시오.\n관계자 외 기록동·설비동 출입 금지. 차량은 지정 구획에 주차해 주십시오.',{w:18,back:14,front:10,yardVisual:'sign'});
 furniture('relayYard','relay-yard-bus','sign',8,24,'진입 도로 · 버스 정류장 방향','서쪽 산길에서 왔다. 지금은 원본 대조를 마쳐야 한다. 돌아가는 길은 여기 남아 있다.',{w:16,back:12,front:10,yardVisual:'sign',chapterAction:'leaveRelay'});
 furniture('relayYard','relay-yard-bench','bench',12,20,'외부 휴게 의자','세 사람이 잠시 놓아 둔 장갑과 물병이 있다. 시설은 폐허가 아니라 야간 제한 운영 중이다.',{w:38,back:22,front:10});
 furniture('relayYard','relay-yard-service','cabinet',30,7,'외부 인입함','방수함의 덮개가 닫혀 있다. 출입구와 보행로를 피해 설치된 인입 배관.',{w:22,back:26,front:10,facility:7});
 M.relayYard.rooms.push({x:4,y:20,w:14,h:7,name:'외부 · 산길과 휴게 구역'},{x:24,y:10,w:11,h:9,name:'안내·접수동 현관 앞'});
 // Furniture is arranged as work and rest groups, leaving the door approaches clear.
 for(const [m,id,kind,x,y,name,description,extra]of [
  ['relayEntry','relay-reception-cabinet','cabinet',10,8,'인계 서류장','접수대에서 손을 뻗어 꺼낼 수 있도록 놓인 서류장.',{w:22,back:30,front:10}],
  ['relayEntry','relay-reception-lamp','detail',11,16,'접수실 독서등','인계 문서를 읽던 작은 독서 자리.',{details:8,w:12,back:16,front:10}],
  ['relayEntry','relay-reception-table','side-table',13,18,'인수 확인용 보조 탁자','서명을 기다리던 펜 받침만 남았다.',{decor:5,w:15,h:14}],
  ['relayEntry','relay-reception-seat','armchair',15,18,'인수 대기용 안락의자','접수대와 보조 탁자를 향해 놓인 의자.',{decor:6,w:18,back:22,front:12}],
  ['relayEntry','relay-duty-cabinet','cabinet',27,9,'당직 비품장','당직실 문 안쪽 벽을 따라 놓인 비품장.',{w:22,back:30,front:10}],
  ['relayEntry','relay-duty-table','side-table',34,18,'담요 옆 보조 탁자','식은 물컵 아래에 원형 먼지 자국이 남았다.',{decor:5,w:15,h:14}],
  ['relayEntry','relay-duty-lamp','detail',28,18,'당직실 스탠드','의자와 서류 사이를 비추던 조명.',{details:8,w:12,back:16,front:10}],
  ['relayArchive','relay-reading-desk','desk',11,20,'원본 열람 책상','서가에서 꺼낸 기록을 펼쳐 놓던 책상.',{w:31,back:28,front:12}],
  ['relayArchive','relay-reading-chair','chair',11,21.5,'열람 책상 의자','문서함이 아니라 열람대에 맞춰 놓인 의자.',{swivel:true,w:12,h:10}],
  ['relayArchive','relay-reading-lamp','detail',8.5,20,'열람 조명','깨진 전구 아래에만 종이 가루가 모였다.',{details:8,w:12,back:16,front:10}],
  ['relayArchive','relay-copy-cabinet','cabinet',21,13,'미대조 사본 서랍장','대조를 마치지 못한 사본은 이곳에 분리했다.',{w:22,back:30,front:10}],
  ['relayArchive','relay-deck-chair','chair',33,12.5,'취소 통화 청취 의자','데크 앞에 맞춰 놓인 의자. 케이블을 밟지 않게 통로에서 비켜 있다.',{swivel:true,w:12,h:10}],
  ['relayArchive','relay-audit-cabinet','cabinet',31,7,'회신 기록 보관장','원본 통화와 회신 기록을 서로 다른 보관장에 두었다.',{w:22,back:30,front:10}],
  ['relayPlant','relay-pipe-west','rack',8,8,'냉각 배관 분기','정비대 뒤 벽을 따라 이어진 순환 배관.',{regional:6,w:28,back:26,front:12}],
  ['relayPlant','relay-filter-rack','cabinet',21,9,'냉각 필터 보관장','교체 필터가 규격별로 정리돼 있다. 핸들은 서쪽 정비대에 있다.',{regional:7,w:28,back:28,front:10}],
  ['relayPlant','relay-maintenance-reel','detail',15,10,'정비용 케이블 릴','작업 구역 밖으로 밀어 둔 케이블 릴.',{details:7,w:18,back:20,front:10}],
  ['relayPlant','relay-service-bench','bench',10,18,'정비 대기용 긴 의자','공구함을 올리지 않은 대기용 의자.',{w:38,back:22,front:10}],
  ['relayPlant','relay-meter-chair','chair',38,21.5,'설비 기록대 의자','압력계 기록을 남기던 자리.',{swivel:true,w:12,h:10}],
  ['relaySignal','relay-console-side','desk',30,15,'송출 순서 기록대','회선 번호와 대조 결과를 옮겨 적던 보조 책상.',{w:31,back:28,front:12}],
  ['relaySignal','relay-console-chair','chair',30,17,'보조 기록대 의자','비상 송출 콘솔로 가는 중앙 통로는 비워 두었다.',{swivel:true,w:12,h:10}],
  ['relaySignal','relay-signal-monitor','monitor',44,15,'회신 상태 모니터','대기 중인 회선들이 같은 시각을 반복한다.',{regional:1,w:24,back:30,front:12}],
  ['relaySignal','relay-booth-bench','bench',9,21,'청취실 대기 의자','혼자 듣지 못할 때 곁에 앉으라고 놓은 의자.',{w:38,back:22,front:10}],
  ['relaySignal','relay-booth-coat','detail',18,9,'청취실 외투 걸이','여섯 사람 중 누구의 옷도 걸려 있지 않다.',{details:0,w:12,back:22,front:10}],
 ])furniture(m,id,kind,x,y,name,description,extra);
 wall('relayEntry','relay-reception-frame',0,15,6.5,'접수실 벽의 액자','유리에 서하의 모습만 흐리게 비친다.',{decor:7,hauntedPortrait:true});
 wall('relayPlant','relay-cooling-vent',11,18,5.5,'순환실 배기구','바람은 멈췄는데 안쪽에서 물소리가 난다.');
 wall('relaySignal','relay-channel-board',5,30,6.5,'송출 회선 배치도','회선은 번호별로 분리되어 있다. 기록을 지우는 대신 원본과 수정 이력을 함께 보낸다.');
 // Bent side galleries and a lower maintenance bay distinguish the silhouettes.
 wall('relayArchive','relay-archive-portrait',0,53,17.5,'문서 보존 구역 배치도','서가 사이의 작업 통로와 공조 장비 위치가 표시되어 있다.',{details:5});
 wall('relaySignal','relay-gallery-portrait',0,13,37.5,'야간 대피 동선도','외부 마당에서 동행자와 합류할 것. 피난 통로에는 장비를 적치하지 않는다.',{details:5,facing:'south'});
 wall('relayEntry','relay-portrait-notice',5,6,16.5,'인계 사진 보관 안내','사진의 눈이 나를 따라온다. 기록을 맞춘 뒤에도 여자가 안에 있는지 확인하고 싶지 않다.');
 detail('relayArchive','relay-gallery-box',6,54,22,'복원 대기 문서 상자','복원 번호가 찍힌 문서 상자. 밀판의 인쇄 번호는 왼쪽 위에서 오른쪽 아래로 읽는다.');
 furniture('relaySignal','relay-gallery-seat','bench',10,34,'초상 맞은편 긴 의자','앉은 사람의 윤곽만 먼지에서 지워졌다.',{w:38,back:18,front:10});
 wall('relayPlant','relay-sump-guide',5,12,35.5,'배관 점검도','점검판 좌상단 왼쪽으로 유입 → 아홉 관 순환 → 좌하단 아래로 배출. 열린 관 끝은 누수다.',{facing:'south'});
 detail('relayPlant','relay-sump-tools',2,9,33,'집수정 청소 도구','배수 트렌치 주변에만 바퀴 자국이 남아 있다.');
 wall('relayPlant','relay-locker-guide',5,17,5.5,'정비대 검증 표지','잠금함 A·B·C의 문장 중 정확히 하나만 참이다. 핸들 위치 하나를 가정하고 참인 문장을 세어 볼 것.');
 for(const [m,id,x,y]of [['relayEntry','relay-entry-clock',30,6.5],['relayArchive','relay-archive-clock',20,5.5],['relaySignal','relay-signal-clock',43,6.5]])wall(m,id,5,x,y,'멈춘 점검 시계','시계는02:13에 멎고 초침만 한 칸 되돌아간다. 원본 기록의 시각은 이 시계가 아니라 접수지에 남아 있다.',{wallClock:true,details:undefined});
 M.relayEntry.rooms.push({x:4,y:17,w:4,h:7,name:'꺾인 인계 사진 통로'});
 M.relayArchive.rooms.push({x:51,y:18,w:5,h:10,name:'동쪽 복원 사진 보관 통로'});
 M.relayPlant.rooms.push({x:7,y:30,w:14,h:5,name:'집수정 점검 구역'});
 M.relaySignal.rooms.push({x:7,y:31,w:13,h:6,name:'초상이 걸린 귀환 통로'});
 // Reception has one joined counter, not three disconnected office desks.
 for(const [x,index]of [[12,0],[16,2]])furniture('relayEntry','relay-counter-'+index,'counter',x,12,'안내 카운터 연결 구간','한 줄로 이어진 방문객 응대 면. 인계 서랍은 중앙에 있다.',{counter:index,partOf:'relay-register',w:31,back:31,front:14});
 const receptionChair=M.relayEntry.objects.find(o=>o.id==='relay-entry-chair');Object.assign(receptionChair,{x:14*32,y:9*32,description:'카운터 뒤 직원 작업석의 회전 의자.'});
 Object.assign(M.relayYard.objects.find(o=>o.id==='relay-yard-bench'),{parkingBench:true,description:'야외 금속 슬랫 벤치. 좌석 오른쪽에는 뚜껑을 닫은 물병, 중앙에는 작업 장갑과 비품 확대경, 아래에는 접힌 공구 조끼 주머니가 있다.'});
 furniture('relayYard','relay-yard-barrier','barrier',7,17,'차량 진입 차단기와 인터폰','방문 차량의 진입을 관리하는 차단기. 오른쪽 보행 통로는 별도로 열려 있다.',{parkingBarrier:true,w:40,back:28,front:12,solid:false});
 for(const [m,id,patch]of [
 ['relayEntry','relay-register',{facility:undefined,counter:1,x:14*32,y:12*32,w:31,back:31,front:14,name:'안내 데스크 · 인계 서랍과 시설 지도'}],
 ['relayEntry','relay-duty-sofa',{kind:'bed',name:'당직자용 단일 침대',description:'접수 당직자가 교대 때 사용하는 좁은 침대. 침구와 머리맡이 벽 쪽에 정돈되어 있다.',facility:1,x:29*32,y:19*32,w:25,back:58,front:14}],
 ['relayEntry','relay-duty-table',{facility:2,x:36*32,y:20*32,w:30,back:26,front:10,name:'당직실 탕비대'}],
 ['relayArchive','relay-shelf-a',{facility:3}],['relayArchive','relay-shelf-c',{facility:3}],
 ['relayArchive','relay-copy-cabinet',{facility:4,name:'문서 보존용 제습기',w:18,back:20,front:10}],
 ['relayPlant','relay-pipe-west',{facility:5,name:'순환 펌프',w:26,back:28,front:12}],
 ['relaySignal','relay-equipment-a',{facility:6,name:'송출 장비용 UPS 전원함'}],
 ['relaySignal','relay-equipment-d',{facility:7,name:'송출 회선 인입함'}],
 ['relayPlant','relay-pressure',{facility:8,name:'정비 계측대와 도현의 관찰지'}],
 ])Object.assign(M[m].objects.find(o=>o.id===id),patch);
 for(const id of ['relay-duty-linen','relay-duty-lamp'])M.relayEntry.objects=M.relayEntry.objects.filter(o=>o.id!==id);
 for(const id of ['relay-shelf-b','relay-shelf-d','relay-shelf-e'])M.relayArchive.objects=M.relayArchive.objects.filter(o=>o.id!==id);
 furniture('relayArchive','relay-left-shelving','shelf',5.7,14,'왼쪽 벽의 높은 보존 서가','옆면과 바닥에 드리운 그림자만 보이는 보존 서가. 서가 사이를 작업 통로로 남겨 두었다.',{w:13,back:45,front:16,shadowProfile:true});
 furniture('relayPlant','relay-left-tools','cabinet',5.7,14,'벽면 공구 보관장 옆면','출입문 앞을 비우고 벽에 붙인 공구장. 이 방향에서는 정면 문짝이 보이지 않는다.',{w:13,back:35,front:14,shadowProfile:true});
 M.relayEntry.rooms.push({x:8,y:7,w:13,h:15,name:'안내·접수실'},{x:25,y:7,w:18,h:15,name:'당직 휴게실 · 침상·탕비'});
 M.relayEntry.rooms.push({x:25,y:16,w:8,h:6,name:'문으로 분리된 당직 침상실'},{x:34,y:15,w:9,h:7,name:'당직 휴게·탕비실'});
 M.relayArchive.rooms.push({x:5,y:6,w:20,h:17,name:'원본 보존·열람실'},{x:29,y:6,w:21,h:17,name:'기록 대조·청취실'});
 M.relayPlant.rooms.push({x:5,y:6,w:20,h:17,name:'냉각 펌프·순환실'},{x:29,y:6,w:21,h:17,name:'전원 절체·정비실'});
 M.relaySignal.rooms.push({x:5,y:7,w:17,h:18,name:'원본 청취 부스'},{x:26,y:7,w:22,h:18,name:'송출 제어·장비실'});
 const work=M.relayPlant.objects.find(o=>o.id==='relay-handwheel');
 Object.assign(work,{module:{row:2,col:1,group:'relay-maintenance-work'},w:31,back:40,front:16});
 for(const [x,col]of [[8,0],[12,2]])furniture('relayPlant','relay-maintenance-end-'+col,'desk',x,10,'정비대 작업 공간','핸들 받침 양옆에 정비 도구를 정리한 작업대.',{module:{row:2,col,group:'relay-maintenance-work'},partOf:'relay-handwheel',w:31,back:40,front:16});
 for(const id of Object.keys(rooms).filter(id=>id!=='relayYard')){
  M[id].rooms.push({x:4,y:id==='relaySignal'?26:id==='relayEntry'?23:24,w:42,h:5,name:'방화문이 이어지는 연결 복도'});
  wall(id,id+'-extinguisher',11,id==='relayEntry'?22:6,id==='relaySignal'?25.5:id==='relayEntry'?22.5:23.5,'연결 복도 소화기함','압력계와 안전핀이 그대로다.',{technical:11,details:undefined});
 }
 // New routes have a purpose: records transport, pump service, and a quiet booth anteroom.
 function carve(m,x,y,w,h){for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++)M[m].grid[yy][xx]=1;}
 carve('relayArchive',21,16,9,3);
 for(const y of [16,18])M.relayArchive.grid[y][25]=2;
 put('relayArchive','relay-transport-door','door',25.5,17.5,'원본 운반 연결문',{internalDoor:true,cells:[[25,17]],facing:'west',doorType:'service',solid:true,defaultOpen:false});
 M.relayArchive.rooms.push({x:21,y:16,w:9,h:3,name:'원본 운반 연결 통로'});
 carve('relayPlant',22,20,4,3);carve('relayPlant',24,23,2,2);
 for(const y of [20,22])M.relayPlant.grid[y][22]=2;
 put('relayPlant','relay-pump-service-door','door',22.5,21.5,'펌프실 정비 우회문',{internalDoor:true,cells:[[22,21]],facing:'west',doorType:'service',solid:true,defaultOpen:false});
 M.relayPlant.rooms.push({x:22,y:20,w:4,h:5,name:'꺾인 펌프 정비 우회로'});
 for(let x=5;x<=21;x++)M.relaySignal.grid[19][x]=2;
 leaf('relaySignal','relay-quiet-inner-door',11,19,'청취 부스 안쪽 방음문');
 Object.assign(M.relaySignal.objects.find(o=>o.id==='relay-mic-reel'),{x:18*32,y:22*32});
 M.relaySignal.rooms.push({x:5,y:20,w:17,h:5,name:'청취 부스 전실'});
 for(const id of ['relayArchive','relayPlant','relaySignal']){const grid=M[id].grid;for(let y=1;y<grid.length-1;y++)for(let x=1;x<grid[y].length-1;x++)if(grid[y][x]===0&&[[0,1],[0,-1],[1,0],[-1,0]].some(([dx,dy])=>grid[y+dy][x+dx]===1))grid[y][x]=2;}
 Object.assign(M.relayEntry.objects.find(o=>o.id==='relay-counter-2'),{partOf:undefined,covertDrawer:true,name:'안내 데스크 · 해린의 개인 인계 서랍'});
 Object.assign(M.relayEntry.objects.find(o=>o.id==='relay-reception-cabinet'),{lostbox:true,hide:false,fixture:'lost-property',w:24,back:18,front:10,name:'접수실 분실물 인수함',description:'인계 서류장 아래 칸의 분실물 함. 인수표와 함께 점검용 시계를 보관했다.'});
 furniture('relaySignal','relay-headset-drawer','desk',8,22,'청취 장비 보관대','서랍에 여분 청취 헤드셋이 있다.',{equipment:'headset',standardDesk:true,w:25,back:22,front:10});
 detail('relayPlant','relay-work-vest',0,18,31,'정비용 조끼 걸이','안주머니가 있는 방음 작업 조끼.',{equipment:'vest'});
 detail('relayPlant','relay-pump-operation',5,16,15,'월계아파트 배수펌프 원격 운전 원장','2023.11.04 / B1 배수펌프23:40–23:50 정지. 중계소 자체 냉각펌프가 아니라 사고 현장의 원격 원장이다.',{pumpLog:true});
 furniture('relayArchive','relay-evidence-desk','desk',53,25,'복원 검토용 증거 탁자','기록물 봉투를 임시로 올려 두던 탁자. 기록은 휴대폰에 보관했다.',{w:27,back:24,front:12});

}
