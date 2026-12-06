// (시간은 모두 화면 시계 기준 = 시뮬레이션 시간 ÷ 2)
// 새 게임부터 50판 캠페인: 돈을 병종 비율대로 다 쓰고 ⚡자동 준비 → 공격. 제한 시간 없이 끝날 때까지 시간 측정
global.setTimeout=()=>0;global.clearTimeout=()=>{};
const g=G,N=+(process.env.GAMES||50);
const MIX={inf:0.28,tank:0.18,archer:0.2,cav:0.12,ninja:0.06,cat:0.09,hex:0.07};
const COST={inf:1,tank:3,archer:5,cav:4,ninja:7,cat:10,hex:15};
function shop(){const S=g.S;let m=S.money;
  for(const t of ['hex','cat','ninja','archer','cav','tank']){const k=Math.floor(m*MIX[t]/COST[t]);S.army[t]+=k;m-=k*COST[t]}
  S.army.inf+=m;S.money=0}
g.newGame();g.ensureStage();
const rows=[];
for(let i=0;i<N;i++){
  shop();const st=g.S.stage;
  g.act('quickgo',{});const up0=g.S.squads.filter(q=>!q.placed&&g.sumc(q.comp)).length,up1=g.F.enemySquads.filter(q=>!q.placed).length;g.S.step=3;g.act('attack',{});
  const B=g.B,F=g.F;let n=0,wipe=null;
  while(!B.over&&n<30*1500){g.stepSim(1/30);n++;if(wipe===null&&B.alive&&(!B.alive[0]||!B.alive[1]))wipe=B.time/2}
  const r=B.res||{win:false,why:'cap'};
  rows.push({i:i+1,st,t:B.time/2,win:r.win,why:r.why,wipe,u0:B.side[0].length,u1:B.side[1].length,cols:F.cols,hp:F.crowns[0].maxHp,
    s0:B.side[0].filter(u=>u.alive).length,s1:B.side[1].filter(u=>u.alive).length,up0,up1});
  const x=rows[rows.length-1];
  console.log(`#${String(x.i).padStart(2)} st${String(st).padStart(2)} ${String(x.cols).padStart(3)}칸 ${String(x.u0).padStart(4)}vs${String(x.u1).padStart(4)} 왕관HP ${x.hp} → ${x.win?'승':'패'} ${x.why.padEnd(9)} ${x.t.toFixed(0).padStart(4)}s (전멸 ${x.wipe===null?'-':x.wipe.toFixed(0)+'s'}, 왕관단계 ${x.wipe===null?'-':(x.t-x.wipe).toFixed(0)+'s'}) 생존 ${x.s0}/${x.s1}${x.up0||x.up1?` ⚠미배치 ${x.up0}/${x.up1}`:''}`);
  g.showResult(r.win,r.why);g.S.step=1;g.ensureStage();
}
const ts=rows.map(r=>r.t),avg=ts.reduce((a,b)=>a+b,0)/ts.length,sorted=[...ts].sort((a,b)=>a-b);
const q=p=>sorted[Math.min(sorted.length-1,Math.floor(p*sorted.length))];
console.log(`\n판 수 ${rows.length} · 승 ${rows.filter(r=>r.win).length} · 평균 ${avg.toFixed(1)}s (${(avg/60).toFixed(2)}분) · 중앙값 ${q(0.5).toFixed(0)}s · 90% ${q(0.9).toFixed(0)}s · 최대 ${sorted[sorted.length-1].toFixed(0)}s`);
const lim=Math.round(avg/60)*60;console.log(`반올림 → ${lim/60}분 · 이 제한을 넘는 판: ${ts.filter(t=>t>lim).length}/${ts.length}`);
const cp=rows.filter(r=>r.wipe!==null).map(r=>r.t-r.wipe);console.log(`왕관 단계(한쪽 전멸 → 왕관 파괴) 평균 ${(cp.reduce((a,b)=>a+b,0)/cp.length).toFixed(1)}s`);
console.log('이유별:',JSON.stringify(rows.reduce((o,r)=>(o[r.why]=(o[r.why]||0)+1,o),{})));

const hist={};ts.forEach(t=>{const m=Math.floor(t/60);hist[m]=(hist[m]||0)+1});console.log('분 단위 분포:',Object.keys(hist).map(m=>m+'~'+(+m+1)+'분 '+hist[m]+'판').join(', '));
for(const L of [lim,lim+60,lim+120])console.log(L/60+'분 제한이면 넘는 판:',ts.filter(t=>t>L).length);