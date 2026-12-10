// 물리 검사: 매 스텝 병사 몸 가운데가 막힌 칸(벽·호수·성, 벽 타는 닌자는 벽 제외)에 있거나
// 지난 스텝 위치에서 오는 길에 막힌 칸을 지나쳤는지 셈 (SAVE=저장파일 ST=스테이지 K=스텝 수)
const g=G;global.setTimeout=()=>0;const fs=require('fs');const sv=JSON.parse(fs.readFileSync(process.env.SAVE,'utf8'));
const st=+(process.env.ST||84),K=+(process.env.K||5400);
let seed=+(process.env.SEED||7);Math.random=()=>{seed=(seed*1103515245+12345)>>>0;return ((seed>>>8)&0xffffff)/16777216};
g.applySave(JSON.parse(JSON.stringify(sv)));g.S.stage=st;g.S.sd=null;g.ensureStage();g.goTo(2);g.quickReady();g.autoPlan();
g.S.step=3;g.startBattle();const B=g.B,F=g.F;
const blk=(x,y,cl)=>{const cx=Math.floor(x),cy=Math.floor(y);if(cx<0||cy<0||cx>=F.cols||cy>=F.rows)return true;const t=F.T[cx+cy*F.cols];return t===1||t===3||(t===2&&!cl)};
const crossed=(x0,y0,x1,y1,cl)=>{const n=Math.ceil(Math.hypot(x1-x0,y1-y0)/0.05);for(let i=1;i<=n;i++)if(blk(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,cl))return true;return false};
let inside=0,cross=0,worst=0,k=0;const px=new Float64Array(B.units.length),py=new Float64Array(B.units.length);
B.units.forEach((u,i)=>{px[i]=u.x;py[i]=u.y});
while(!B.over&&k<K){g.stepSim(1/30);k++;let here=0;
  B.units.forEach((u,i)=>{if(u.alive&&!u.gar){const cl=!!u.d.climb;if(blk(u.x,u.y,cl)){inside++;here++}else if(crossed(px[i],py[i],u.x,u.y,cl))cross++}px[i]=u.x;py[i]=u.y});
  if(here>worst)worst=here}
console.log(`stage ${st} units ${B.units.length} steps ${k} · 막힌 칸 안 (병사×스텝) ${inside} · 한 스텝 최대 ${worst} · 막힌 칸 통과 ${cross} ${inside+cross?'⚠':'OK'}`);
