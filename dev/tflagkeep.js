const g=G;global.setTimeout=()=>0;
g.newGame();g.ensureStage();g.S.money=200;
for(let i=0;i<8;i++)g.act('buy',{t:'inf',n:'5'});
g.goTo(2);const q=g.S.squads.find(s=>g.sumc(s.comp));q.flags=[{x:20,y:5},{x:-3,y:2}];
g.S.money=0;g.goTo(4);let k=0;while(!g.B.over&&k<12000){g.stepSim(1/30);k++}
console.log('battle over',g.B.over,'win?',g.B.res&&g.B.res.win,'stage now',g.S.stage);
g.ensureStage();console.log('flags after next stage',JSON.stringify(q.flags));
