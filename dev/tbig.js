// 큰 지도 전투 속도 확인 (예: SAVE=저장파일 ST=113 node dev/harness.js index.html dev/tbig.js)
// 브라우저처럼 빠른 모집·자동 작전으로 준비하고, 같은 난수로 처음 300스텝(전투 시간 10초)을 잼.
// 길찾기 표를 버리고 다시 만들기를 반복하면 한 스텝이 100ms를 넘음 → '느림' 표시
const g=G;global.setTimeout=()=>0;const fs=require('fs');const sv=JSON.parse(fs.readFileSync(process.env.SAVE,'utf8'));
const st=+(process.env.ST||113),K=+(process.env.K||300);
let seed=12345;Math.random=()=>{seed=(seed*1103515245+12345)>>>0;return ((seed>>>8)&0xffffff)/16777216};
g.applySave(JSON.parse(JSON.stringify(sv)));g.S.stage=st;g.S.sd=null;g.ensureStage();g.goTo(2);g.quickReady();g.autoPlan();
g.S.step=3;g.startBattle();const B=g.B;const t0=Date.now();let k=0;while(!B.over&&k<K){g.stepSim(1/30);k++}
const ms=(Date.now()-t0)/k;
console.log(`스테이지 ${st} 지도 ${g.F.cols}x${g.F.rows} 병사 ${B.units.length} · 한 스텝 ${ms.toFixed(1)}ms · 길찾기 표 ${g.F.flow.size}장 ${ms>100?'⚠ 느림':'OK'}`);
