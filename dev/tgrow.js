// 분대가 커져도(병사 추가) 근처 빈 곳으로 옮겨져 배치가 유지되는지
const g=G;g.newGame();g.S.stage=20;g.ensureStage();g.S.step=2;
g.S.army.cat=300;g.S.army.tank=60;
const a=g.mkSquad();a.comp.cat=100;a.cols=10;g.S.squads=[a];
const b=g.mkSquad();b.comp.tank=60;b.cols=6;g.S.squads.push(b);
a.x=1;a.y=1;a.placed=g.validPlace(a,1,1,0,0);
const fa=g.formation(a.comp,a.cols,1);b.x=1;b.y=Math.ceil(1+fa.h+1);b.placed=g.validPlace(b,b.x,b.y,0,1);
console.log('placed before',a.placed,b.placed);
a.comp.cat=300;const t0=Date.now();g.afterFormChange(a);
console.log('after grow placed',a.placed,'valid',a.placed&&g.validPlace(a,a.x,a.y,0,0),'pos',a.x,a.y,'ms',Date.now()-t0);
