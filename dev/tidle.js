// 돈을 많이 남기고 공격하면 경고 대화상자
const g=G;global.setTimeout=()=>0;
g.newGame();g.ensureStage();g.S.money=300;
for(let i=0;i<4;i++)g.act('buy',{t:'inf',n:'5'});
g.goTo(2);g.goTo(3);
console.log('남은 돈',g.S.money,'경고?',g.idleMoneyWarn());
g.act('attack',{});console.log('경고 뜨면 전투 시작 안 함 → B',!!g.B,'step',g.S.step);
g.S.money=10;g.act('attack',{});console.log('돈 적으면 바로 시작 → B',!!g.B);
