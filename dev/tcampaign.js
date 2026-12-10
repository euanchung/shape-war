// 처음부터 스테이지를 이어서 깨 보는 시뮬레이션: 매 스테이지 돈을 병종에 나눠 쓰고(열린 병종만), MERGE=1이면 열리는 대로 모두 합체,
// 자동 준비(편성·진·배치·작전) 후 끝까지 싸움. 같은 스테이지에서 TRIES(기본 8)번 지면 멈춤
// N=60 MERGE=1 node dev/harness.js index.html dev/tcampaign.js
const g=G;global.setTimeout=()=>0;
let seed=+(process.env.SEED||11);Math.random=()=>{seed=(seed*1103515245+12345)>>>0;return ((seed>>>8)&0xffffff)/16777216};
const N=+(process.env.N||60),MERGE=process.env.MERGE==='1',W={inf:3,tank:2,archer:3,cav:1.2,ninja:0.8,cat:1,hex:1};
g.newGame();let lose=0,tot=0;const t0=Date.now(),log=[];
while(g.S.stage<=N){
  g.S.step=1;g.B&&(g.B.over=true);g.ensureStage();
  const open=['inf','tank','archer','cav','ninja','cat','hex'].filter(t=>g.isUnlocked(t)),T=g.TYPES,cnt=(a,t)=>g.cntB?g.cntB(a,t):a[t];
  for(let k=0;k<100000;k++){const ok=open.filter(t=>T[t].cost<=g.S.money);if(!ok.length)break;
    let best=ok[0],bs=-1;for(const t of ok){const own=cnt(g.S.army,t)*T[t].cost,sc=W[t]/(1+own);if(sc>bs){bs=sc;best=t}}
    const n=Math.max(1,Math.floor(g.S.money/T[best].cost/8));g.S.army[best]+=n;g.S.money-=n*T[best].cost}
  if(MERGE&&g.mergeUnits)g.act('mrgall',{});
  g.quickReady();g.autoPlan();g.S.step=3;g.startBattle();const B=g.B,F=g.F;let k=0;const t1=Date.now();
  while(!B.over&&k<12000){g.stepSim(1/30);k++}
  const res=B.res||{win:false,why:'stuck'},al=s=>B.side[s].filter(u=>u.alive).length,st=g.S.stage;
  const line=`st ${st} ${F.bio} ${res.win?'WIN ':'lose'} ${res.why} ${Math.round(B.time/2)}s ${Date.now()-t1}ms units ${B.units.length} alive ${al(0)}/${B.side[0].length} vs ${al(1)}/${B.side[1].length} money→${g.S.money}`;
  console.log(line);log.push(line);
  g.showResult(res.win,res.why);g.B=null;tot++;
  if(res.win)lose=0;else if(++lose>=+(process.env.TRIES||8)){console.log('STUCK at stage',st);break}
  if(g.S.stage>N)break;
}
console.log('done battles',tot,'stage',g.S.stage,'time',Math.round((Date.now()-t0)/1000)+'s');
