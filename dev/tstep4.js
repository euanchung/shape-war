// 4. 전투 버튼: 배치 없이 눌러도 갇히지 않는지
const g=G;global.setTimeout=()=>0;
g.newGame();g.ensureStage();
g.goTo(4);console.log('빈 군대에서 4 →  step',g.S.step,'B',!!g.B);
g.act('buy',{t:'inf',n:'5'});g.act('buy',{t:'inf',n:'5'});
g.goTo(4);console.log('모집만 하고 4 → step',g.S.step,'전투 시작',!!g.B,'배치된 분대',g.S.squads.filter(q=>q.placed).length);
// 전투가 없는데 4단계에 갇힌 옛 상태에서도 빠져나올 수 있는지
g.newGame();g.ensureStage();g.S.step=4;g.goTo(1);console.log('B 없이 4단계 → 1로', g.S.step);
