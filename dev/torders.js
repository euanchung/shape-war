// 깃발·명령 검사: 꽂은 순서대로 · 깃발 가는 동안 적 무시 · 병사마다 따로 다음 깃발 · 돌격(우선 대상만) · 반격 전환 · 방어 자리 지킴 · 작전 패널 버튼
const g=G;global.setTimeout=()=>0;const fs=require('fs');const sv=JSON.parse(fs.readFileSync(process.env.SAVE,'utf8'));
let seed=+(process.env.SEED||3);Math.random=()=>{seed=(seed*1103515245+12345)>>>0;return ((seed>>>8)&0xffffff)/16777216};
g.applySave(JSON.parse(JSON.stringify(sv)));g.S.stage=+(process.env.ST||47);g.S.sd=null;g.ensureStage();g.goTo(2);g.quickReady();g.autoPlan();
const F=g.F,sq=g.S.squads.filter(q=>q.placed&&g.sumc(q.comp));
if(sq.length<4){console.log('분대가 4개보다 적음',sq.length);}
// 적 병종 중 가장 많은 원거리(없으면 아무거나)
const ec={};F.enemySquads.forEach(q=>Object.keys(q.comp).forEach(t=>ec[t]=(ec[t]||0)+q.comp[t]));
const pt=['archer','cat','cav','tank','inf','hex','ninja'].find(t=>ec[t]>0);
// 분대 0: 먼 깃발 A → 가까운 깃발 B (옛 방식이면 B부터 감)
const c0=g.squadCenter(sq[0],0),A={x:c0.x+14,y:Math.min(F.rows-2,c0.y+6)},Bf={x:c0.x+5,y:c0.y};
const ok=p=>{const t=F.T[Math.floor(p.x)+Math.floor(p.y)*F.cols];return t!==1&&t!==2&&t!==3};
sq[0].flags=[ok(A)?A:{x:c0.x+12,y:c0.y},Bf];sq[0].after='attack';
sq[1].after='rush';sq[1].priority=[pt];sq[1].flags=[];
if(sq[2]){sq[2].after='counter';sq[2].flags=[]}
if(sq[3]){sq[3].after='defend';sq[3].flags=[]}
// 작전 패널 버튼
g.goTo(3);g.setSel(g.S.squads.indexOf(sq[1]));let html=g.panelPlan();
const ui1=/data-act="mode"/.test(html)&&!/<select/.test(html)&&(html.match(/data-act="prio"/g)||[]).length===10;
g.act('prio',{v:'cav'});const ui2=sq[1].priority.join()===[pt,'cav'].filter((v,i,a)=>a.indexOf(v)===i).join();g.act('prio',{v:'cav'});
const ui3=sq[1].priority.join()===pt;g.act('mode',{v:'rush'});
console.log('패널: 버튼만',ui1,'· 여러 개 고르기',ui2,'· 다시 눌러 끄기',ui3);
g.S.step=3;g.startBattle();const B=g.B;
const bs=B.squads.filter(s=>s.side===0),[s0,s1,s2,s3]=bs;
const first=s0.flags[0];let orderOK=0,orderBad=0,flagFight=0,spread=0,rushBad=0,rushTgt=0,counterAt=-1,defMax=0,k=0;
const fiPrev=new Map();s0.units.forEach(u=>fiPrev.set(u,0));
while(!B.over&&k<9000){g.stepSim(1/30);k++;
  for(const u of s0.units){if(!u.alive)continue;
    if(fiPrev.get(u)===0&&u.fi>=1){const d=Math.hypot(u.x-first.x,u.y-first.y);if(d<=s0.packR+2)orderOK++;else orderBad++}
    fiPrev.set(u,u.fi)}
  for(const s of bs)for(const u of s.units)if(u.alive&&u.fi<s.nf&&u.target)flagFight++;
  {const fis=new Set(s0.units.filter(u=>u.alive).map(u=>u.fi));if(fis.size>1)spread++}
  const enemyP=B.side[1].some(e=>e.alive&&e.type===pt);
  if(s1&&enemyP)for(const u of s1.units)if(u.alive&&u.target){rushTgt++;if(!u.target.castle&&u.target.type!==pt)rushBad++}
  if(s2&&counterAt<0&&s2.after==='attack')counterAt=Math.round(B.time/2);
  if(s3&&s3.after==='defend'&&s3.rally)for(const u of s3.units)if(u.alive){const d=Math.hypot(u.x-s3.rally.x,u.y-s3.rally.y)-s3.packR;if(d>defMax)defMax=d}
}
console.log(`우선 대상 ${pt} · 끝 ${B.over} ${B.res?JSON.stringify(B.res):''} 시간 ${Math.round(B.time/2)}초`);
console.log(`깃발 순서: 첫 깃발에서 다음으로 ${orderOK}명 · 엉뚱한 곳 ${orderBad}명 ${orderOK>0&&orderBad===0?'OK':'⚠'}`);
console.log(`깃발 가는 동안 싸움 ${flagFight} ${flagFight===0?'OK':'⚠'} · 병사마다 다른 깃발에 있던 스텝 ${spread} ${spread>0?'OK':'⚠'}`);
console.log(`돌격: 표적 ${rushTgt}번 중 우선 대상 아닌 것 ${rushBad} ${rushBad===0?'OK':'⚠'}`);
console.log(`반격 → 공격 전환 ${counterAt}초 ${counterAt>=0?"OK":"(적이 안 옴)"} · 방어 자리에서 가장 멀리 ${defMax.toFixed(1)}칸 (다른 분대가 밀고 지나가면 멀어졌다가 돌아옴)`);
