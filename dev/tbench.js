// 큰 전투 속도 측정: SAVE의 부대로 ST 스테이지들을 끝까지 돌리고 걸린 시간·결과 출력
const g=G;global.setTimeout=()=>0;
const fs=require('fs');const sv=JSON.parse(fs.readFileSync(process.env.SAVE,'utf8'));
const stages=(process.env.ST||'46').split(',').map(Number);
for(const st of stages){
  g.applySave(JSON.parse(JSON.stringify(sv)));g.S.stage=st;g.S.sd=null;g.S.money=0;g.ensureStage();
  g.S.squads.forEach((q,i)=>{if(q.placed&&!g.validPlace(q,q.x,q.y,0,i)){const p=g.findNear(q,i,12);if(p){q.x=p[0];q.y=p[1]}else q.placed=false}});
  g.S.step=3;g.startBattle();const B=g.B;const n0=B.units.length;
  const t0=Date.now();let k=0,slow=0,big=0;
  while(!B.over&&k<12000){const a=Date.now();g.stepSim(1/30);const d=Date.now()-a;if(d>slow)slow=d;k++}
  const ms=Date.now()-t0;
  console.log(`stage ${st} units ${n0} steps ${k} total ${ms}ms avg ${(ms/k).toFixed(2)}ms max ${slow}ms | res ${JSON.stringify(B.res)} alive ${B.side.map(s=>s.filter(u=>u.alive).length)}`);
}
