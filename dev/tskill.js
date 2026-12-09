// 지휘관 기술·전장 상황: 오류 없이 끝까지, 화살비가 적을 맞히는지, 나팔·방패벽 효과, 적 지휘관 화살비
// SAVE=저장 파일 ST=스테이지들
const g=G;global.setTimeout=()=>0;const fs=require('fs');
let seed=7;Math.random=()=>{seed=(seed*1103515245+12345)>>>0;return ((seed>>>8)&0xffffff)/16777216};
const sv=JSON.parse(fs.readFileSync(process.env.SAVE,'utf8'));
for(const st of (process.env.ST||'81,83,84').split(',').map(Number)){
  const d=JSON.parse(JSON.stringify(sv));d.stage=st;d.sd=null;g.applySave(d);g.ensureStage();g.goTo(2);g.goTo(3);g.startBattle();
  const B=g.B,ev=B.ev;let rainHit=0,enemyRain=0,t0=Date.now();
  // 30초(시뮬 60)에 나팔·방패벽, 적이 가장 많은 곳에 화살비
  for(let i=0;i<20000&&!B.over;i++){g.stepSim(1/30);
    if(i===900){g.useSkill('horn');g.useSkill('shield');
      const es=B.side[1].filter(u=>u.alive);let best=es[0],bn=0;for(const u of es.slice(0,400)){const n=es.filter(e=>Math.hypot(e.x-u.x,e.y-u.y)<6).length;if(n>bn){bn=n;best=u}}
      const before=B.side[1].filter(u=>u.alive).length;g.useSkill('arrow');g.useSkill('arrow',best.x,best.y);
      for(let k=0;k<70;k++)g.stepSim(1/30);i+=70;rainHit=before-B.side[1].filter(u=>u.alive).length;
      console.log(`  t=${(B.time/2).toFixed(0)}s 화살비 조준점 주변 적 ${bn}명, 2초 동안 줄어든 적 ${rainHit}명, 남은 기술`,JSON.stringify(B.sk),'나팔 남음',((B.hornT-B.time)/2).toFixed(1))}
    if(B.rain.some(r=>r.side===1))enemyRain=1;
  }
  console.log('stage',st,'event',ev?ev.id:'-','over',B.over,'res',JSON.stringify(B.res),'enemy skill used',enemyRain||B.esk===0,'ms',Date.now()-t0);
  g.showResult(B.res.win,B.res.why);
}
console.log('skillBox',g.skillBox().length>0);
