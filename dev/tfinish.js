// 적이 2명만 남으면 대기 분대도 나가서 마무리
const g=G;global.setTimeout=()=>0;
g.newGame();g.ensureStage();g.S.money=300;
for(let i=0;i<8;i++)g.act('buy',{t:'inf',n:'5'});
g.goTo(2);g.S.squads.forEach(s=>{s.after='defend';s.flags=[]});
g.S.money=0;g.goTo(4);
const en=g.B.side[1];en.forEach((u,i)=>{if(i>=2){u.alive=false;u.hp=0}});
let k=0;while(!g.B.over&&k<12000){g.stepSim(1/30);k++}
console.log('적 처음',en.length,'| 분대 명령',g.B.squads.filter(s=>s.side===0).map(s=>s.after).join(','),'| 끝',g.B.over,'시간',Math.round(g.B.time/2),'초 | 적 왕관',Math.round(g.F.crowns[1].hp));
