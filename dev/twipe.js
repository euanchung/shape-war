// 적 전멸 후 대기 분대도 왕관으로 가는지
const g=G;global.setTimeout=()=>0;
g.newGame();g.ensureStage();g.S.money=300;
for(let i=0;i<6;i++)g.act('buy',{t:'inf',n:'5'});
g.goTo(2);g.S.squads.forEach(s=>{s.after='defend';s.flags=[]});
g.S.money=0;g.goTo(4);
g.B.side[1].forEach(u=>{u.alive=false;u.hp=0});
const k1=g.F.crowns[1].hp;let k=0;while(!g.B.over&&k<12000){g.stepSim(1/30);k++}
console.log('분대 명령',g.B.squads.filter(s=>s.side===0).map(s=>s.after).join(','),'| 적 왕관',k1,'→',Math.round(g.F.crowns[1].hp),'| 끝',g.B.over,'시간',Math.round(g.B.time/2),'초');
