// 큰 전투 속도·결과 측정: SAVE 진도를 ST 스테이지로 놓고 난수를 고정해 끝까지 돌림 → 걸린 시간과 결과 지문(hash)
// 최적화 전후 지문이 같으면 전투 결과가 완전히 같다는 뜻
const g=G;global.setTimeout=()=>0;
if(process.env.LOD==='0')g.setLod(false);   // LOD=0: 큰 전투 간소화 끄고 (예전과 똑같은 계산) 지문 비교
const fs=require('fs');const sv=JSON.parse(fs.readFileSync(process.env.SAVE,'utf8'));
const st=+(process.env.ST||80),maxK=+(process.env.K||99999);
let seed=12345;Math.random=()=>{seed=(seed*1103515245+12345)>>>0;return ((seed>>>8)&0xffffff)/16777216};
g.applySave(JSON.parse(JSON.stringify(sv)));g.S.stage=st;g.S.sd=null;g.S.money=0;g.ensureStage();
g.S.squads.forEach((q,i)=>{if(q.placed&&!g.validPlace(q,q.x,q.y,0,i)){const p=g.findNear(q,i,12)||g.findNear(q,i,60,1);if(p){q.x=p[0];q.y=p[1]}else q.placed=false}});
console.log('placed',g.S.squads.map(q=>q.placed?1:0).join(''),'field',g.F.cols+'x'+g.F.rows);
g.S.step=3;g.startBattle();const B=g.B;const n0=B.units.length;
const now=()=>Number(process.hrtime.bigint())/1e6;
const t0=now();let k=0,slow=0;const marks=[];
while(!B.over&&k<maxK){const a=now();g.stepSim(1/30);const d=now()-a;if(d>slow)slow=d;k++;if(k%300===0)marks.push(Math.round(d*10)/10)}
const ms=now()-t0;
let h=0;for(const u of B.units){h=(h*31+Math.round(u.x*1000)+Math.round(u.y*1000)*7+Math.round(u.hp*100)*13+(u.alive?1:0))>>>0}
console.log(`stage ${st} units ${n0} [${B.side.map(s=>s.length)}] steps ${k} total ${Math.round(ms)}ms avg ${(ms/k).toFixed(2)}ms max ${slow.toFixed(1)}ms`);
console.log('every300',marks.join(' '));
console.log(`res ${JSON.stringify(B.res)} alive ${B.side.map(s=>s.filter(u=>u.alive).length)} hash ${h}`);
