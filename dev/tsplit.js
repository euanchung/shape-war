// 분대 나누기 · 배치 자동 보정 · 끝까지 빨리
const g=G;global.setTimeout=()=>0;
g.newGame();g.ensureStage();g.S.money=500;
for(let i=0;i<8;i++)g.act('buy',{t:'inf',n:'5'});
g.goTo(2);
const q=g.S.squads.find(s=>g.sumc(s.comp)>0);const i=g.S.squads.indexOf(q);
q.priority='cav';q.after='counter';
const before=g.sumc(q.comp),n0=g.S.squads.length;
g.splitSquad(i);
const nq=g.S.squads[g.S.squads.length-1];
console.log('나누기: 분대 수',n0,'→',g.S.squads.length,'| 원래',before,'→',g.sumc(q.comp),'+',g.sumc(nq.comp),'| 명령 복사',nq.priority,nq.after,'| 새 분대 배치',nq.placed,'유효',g.validPlace(nq,nq.x,nq.y,0,g.S.squads.length-1));
// 1명짜리 + 1명짜리 조합도 나뉘는지
const s2=g.mkSquad();s2.comp.tank=1;s2.comp.inf=0;g.S.army.inf=(g.S.army.inf||0);
// 살짝 겹친 위치는 가까운 빈자리로
const a=g.S.squads[i];const p=g.findNear(a,i,3);console.log('findNear 현재 자리 유효하면 그대로',p&&p[0]===a.x&&p[1]===a.y);
const b=g.S.squads[g.S.squads.length-1];const ox=b.x,oy=b.y;b.x=a.x;b.y=a.y+g.formation(a.comp,a.cols,1).h-1;   // 원래 분대와 1칸 겹치게
console.log('겹친 자리 유효?',g.validPlace(b,b.x,b.y,0,g.S.squads.length-1),'→ 보정 자리',JSON.stringify(g.findNear(b,g.S.squads.length-1,3)));
b.x=ox;b.y=oy;
// 끝까지 빨리 (frame 대신 직접 반복)
g.S.money=0;g.goTo(4);console.log("전투 시작",!!g.B);
g.act('skip',{});console.log('skip 켜짐',g.B.skip);
let k=0;while(!g.B.over&&k<20000){g.stepSim(1/30);k++}
console.log('전투 끝',g.B.over,'steps',k);
