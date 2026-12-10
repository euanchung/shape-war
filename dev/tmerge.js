// 합체: 합치기·풀기가 병력(병사 몫)을 그대로 지키는지, 분대 구성이 이어지는지, 적 합체, 전투에서 합체 병사가 끼지 않는지
// SAVE=저장파일 ST=스테이지 node dev/harness.js index.html dev/tmerge.js
const g=G;global.setTimeout=()=>0;const fs=require('fs');const sv=JSON.parse(fs.readFileSync(process.env.SAVE,'utf8'));
let seed=7;Math.random=()=>{seed=(seed*1103515245+12345)>>>0;return ((seed>>>8)&0xffffff)/16777216};
g.applySave(sv);g.S.stage=+(process.env.ST||84);g.S.sd=null;g.ensureStage();
const S=g.S,ok=(c,m)=>console.log((c?'OK  ':'BAD ')+m);
const w0=g.sumw(S.army),v0=g.ALLT.reduce((a,t)=>a+S.army[t]*g.TYPES[t].cost,0),n0=g.sumc(S.army);
const asg=()=>{const a=g.zero();S.squads.forEach(q=>g.ALLT.forEach(t=>a[t]+=q.comp[t]||0));return a};
const consistent=()=>{const a=asg();return g.ALLT.every(t=>a[t]<=S.army[t]&&S.army[t]>=0)};
const k1=g.mergeUnits('inf',1,3);ok(k1===3&&S.army.inf1>=3,'보병 10×3 → 파워 보병 3 ('+k1+')');
ok(g.sumw(S.army)===w0,'병력(병사 몫) 그대로 '+g.sumw(S.army)+' = '+w0);ok(consistent(),'분대 배정이 가진 병사를 넘지 않음');
g.act('mrgall',{});const n1=g.sumc(S.army);
ok(g.sumw(S.army)===w0,'모두 합체 뒤에도 병력 그대로 · 개체 '+n0+' → '+n1);ok(consistent(),'모두 합체 뒤 분대 배정 정상');
ok(g.ALLT.reduce((a,t)=>a+S.army[t]*g.TYPES[t].cost,0)===v0,'가치(가격 합) 그대로');
const tm=S.army.tank2?2:1,sp=g.splitUnits('tank',tm,1);ok(sp===1&&g.sumw(S.army)===w0&&consistent(),g.TYPES['tank'+tm].name+' 1 → 아래 단계 10 풀기');
const placed=S.squads.filter(q=>q.placed&&g.sumc(q.comp)).length,all=S.squads.filter(q=>g.sumc(q.comp)).length;console.log('    배치된 분대',placed,'/',all);
const h=g.mergeBox();ok(h.includes('합체')&&h.includes('data-act="mrg"'),'합체 상자 그리기');
// 적 합체
const ec=g.F.enemySquads.reduce((a,q)=>a+g.sumc(q.comp),0),ew=g.F.enemySquads.reduce((a,q)=>a+g.sumw(q.comp),0);
console.log('    적 개체',ec,'· 병사 몫',ew,'· 원래',g.sumc(g.F.ecomp));ok(ec<=g.sumc(g.F.ecomp)*0.5||+process.env.ST<29,'큰 적군은 합체해서 개체 수 줄임');
// 전투: 합체 병사가 벽·호수에 들어가지 않는지
g.autoDeploy(S.squads,0,false);S.step=3;g.startBattle();const B=g.B,F=g.F;let bad=0,steps=0;
const blocked=(u)=>{const cl=!!u.d.climb,x=Math.floor(u.x),y=Math.floor(u.y);const t=F.T[x+y*F.cols];return t===1||t===3||(t===2&&!cl)};
const t0=Date.now();while(!B.over&&B.time<400){g.stepSim(1/30);steps++;if(steps%5===0)for(const u of B.units)if(u.alive&&u.d.tier&&!u.gar&&blocked(u))bad++}
const big=B.units.filter(u=>u.d.tier);console.log('    전투 끝',JSON.stringify(B.res),'큰 병사',big.length,'살아남음',big.filter(u=>u.alive).length,'시간',Math.round(B.time/2)+'초');
ok(B.over,'전투가 끝남 · '+(Date.now()-t0)+'ms · 스텝 '+steps);ok(bad===0,'큰 병사가 막힌 칸(호수·성·벽)에 들어간 횟수 '+bad);
