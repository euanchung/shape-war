const g=G,sum=g.sumc,desc=q=>Object.entries(q.comp).filter(e=>e[1]).map(e=>e[0]+e[1]).join('+')+(q.placed?'@'+q.x+','+q.y:' (미배치)');
// 1) 새 병사 자동 편입
g.newGame();g.ensureStage();g.S.money=200;
g.act('buy',{t:'inf',n:'5'});g.act('buy',{t:'inf',n:'5'});g.act('buy',{t:'archer',n:'1'});g.act('buy',{t:'tank',n:'5'});g.act('buy',{t:'cav',n:'5'});
console.log('편입:',g.S.squads.map(desc).join(' | '),'남은 병사',sum(g.poolCounts()));
// 2) 역할별 편성 + 원클릭 (스테이지 7, 진 포함)
g.newGame();g.S.stage=7;Object.assign(g.S.army,{inf:60,tank:12,archer:14,cav:8,ninja:2,cat:2,hex:2});g.S.money=0;g.S.campCells=30;g.ensureStage();
g.act('step',{v:'2'});g.act('quick',{});
console.log('원클릭 분대:',g.S.squads.map(q=>g.squadRole(q.comp)+':'+desc(q)).join(' | '));
console.log('진:',g.S.camps.map(c=>c.n+'칸 '+(c.placed?`@${c.x},${c.y} ${c.cols}열`:'미설치')).join(' | '),'zoneP',g.F.zoneP[1]);
console.log('진 위 분대 있음?',g.S.squads.some(q=>q.placed&&q.x+1>g.F.zoneP[1]));
// 3) 자동 작전
g.act('step',{v:'3'});g.act('autoplan',{});console.log('step',g.S.step,'작전:',g.S.squads.map(q=>g.squadRole(q.comp)+' 🚩'+q.flags.map(f=>f.x.toFixed(0)+','+f.y.toFixed(0)).join('/')+' 우선 '+q.priority).join(' | '));
// 4) 대형 버튼
g.act('step',{v:'2'});g.act('sel',{i:'0'});for(const v of ['line','square','column']){g.act('preset',{v});console.log('preset',v,'cols',g.S.squads[0].cols,'n',sum(g.S.squads[0].comp),'placed',g.S.squads[0].placed)}
// 5) 진 전부 다시 설치
g.act('mode',{v:'camp'});g.act('autocampall',{});console.log('다시 설치:',g.S.camps.map(c=>c.n+'칸'+(c.placed?'✓':'✗')).join(' '));g.panelCamps();g.panelSquads();g.panelShop();g.panelPlan();g.draw();
// 6) 원클릭 → 작전 화면
g.newGame();g.S.stage=3;Object.assign(g.S.army,{inf:30,archer:6,tank:3});g.ensureStage();g.act('quickgo',{});console.log('quickgo step',g.S.step,'flags',g.S.squads.map(q=>q.flags.length).join(','));
// 7) 빈 군대
g.newGame();g.ensureStage();console.log('빈 군대 quick:',g.quickReady());
