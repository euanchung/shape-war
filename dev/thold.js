// 방어·반격 제자리 지키기 · 전멸 뒤 성 공격 · 행군 목표 흔들림 점검
// ST=20 node dev/harness.js index.html dev/thold.js
const g=G;global.setTimeout=()=>0;const st=+(process.env.ST||20);
const setup=(mode,flag,stg=st)=>{let seed=stg*13;Math.random=()=>{seed=(seed*1103515245+12345)>>>0;return ((seed>>>8)&0xffffff)/16777216};
  g.newGame();g.S.stage=stg;g.S.money=Math.round(60*Math.pow(stg,1.45)+60);for(const t of ['inf','tank','archer','cav','ninja','cat'])if(g.isUnlocked(t)){const n=Math.floor(g.S.money/6/g.TYPES[t].cost);g.S.army[t]+=n;g.S.money-=n*g.TYPES[t].cost}
  g.S.sd=null;g.ensureStage();g.quickReady();g.autoPlan();
  g.S.squads.forEach(q=>{if(!q.placed)return;q.after=mode;if(flag){const fm=g.formation(q.comp,q.cols,1);q.flags=[{x:Math.min(g.F.zoneE[0]-12,q.x+fm.w/2+15),y:q.y+fm.h/2}]}else q.flags=[]});
  g.S.step=3;g.startBattle();return g.B};
const spread=q=>{const a=q.units.filter(u=>u.alive);if(a.length<4)return null;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,dh=0;for(const u of a){x0=Math.min(x0,u.x);x1=Math.max(x1,u.x);y0=Math.min(y0,u.y);y1=Math.max(y1,u.y);dh+=Math.hypot(u.x-u.hx,u.y-u.hy)}return{w:x1-x0,h:y1-y0,dh:dh/a.length,n:a.length}};
for(const [mode,flag] of [['defend',false],['defend',true],['counter',true]]){const B=setup(mode,flag),sq=B.squads.filter(q=>q.side===0&&!q.gar);
  const s0=sq.map(q=>{const a=q.units;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const u of a){x0=Math.min(x0,u.x);x1=Math.max(x1,u.x);y0=Math.min(y0,u.y);y1=Math.max(y1,u.y)}return{w:x1-x0,h:y1-y0}});
  for(let k=0;k<30*12;k++){if(B.over)break;g.stepSim(1/30)}   // 12초 (적이 오기 전)
  const r=sq.map((q,i)=>{const s=spread(q);return s?`${q.label}:${s.w.toFixed(0)}x${s.h.toFixed(0)}(처음 ${s0[i].w.toFixed(0)}x${s0[i].h.toFixed(0)}) 자리까지 ${s.dh.toFixed(1)}`:''}).filter(Boolean);
  console.log(mode+(flag?'+깃발':''),'12초 뒤 분대 크기·자리에서 평균 거리:',r.slice(0,6).join(' | '))}
// 전멸 뒤: 적 군대를 모두 없애고 성이 남아 있을 때 성을 치는지
{let B=null;for(const s of [st,20,25,33,41,48]){B=setup('attack',false,s);if(g.F.castles.some(k=>!k.crown&&k.alive&&k.side===1))break}
  for(const u of B.side[1])if(!u.gar){u.alive=false;u.hp=0}
  const cs=g.F.castles.filter(k=>!k.crown&&k.side===1),hp0=cs.map(k=>k.hp);let k=0;
  while(!B.over&&k<30*120){g.stepSim(1/30);k++}
  console.log('전멸 뒤: 성',cs.length,'개 체력',hp0.join(','),'→',cs.map(c=>c.alive?Math.round(c.hp):'무너짐').join(','),'| 결과',JSON.stringify(B.res),'시간',(k/30/2).toFixed(0),'초')}
