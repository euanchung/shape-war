// 직접 편성·배치 도구: 되돌리기, 여러 분대 고르기, 방향키 이동, 앞줄 맞추기, 위아래 고르게, 합치기, 복제, 대형 돌리기, 여러 분대 깃발
const g=G;global.setTimeout=()=>0;g.newGame();g.S.stage=30;g.ensureStage();
g.S.army.inf=200;g.S.army.archer=120;g.S.army.tank=40;
g.goTo(2);g.act('sqn',{v:1});g.act('sqn',{v:1});g.act('autoform',{});
const S=g.S,pl=()=>S.squads.map(q=>q.placed?1:0).join('');
console.log('squads',S.squads.length,'placed',pl(),'undo stack',g.UNDO.st.length);
// 되돌리기
const before=JSON.stringify(S.squads);g.setSel(0);g.act('empty',{});
console.log('empty -> comp0',Object.values(S.squads[0].comp).reduce((a,b)=>a+b,0),'undo',g.UNDO.st.length);
g.undoDo(false);console.log('undo restores',JSON.stringify(S.squads)===before,'redo',g.UNDO.re.length);
g.undoDo(true);console.log('redo empties again',g.sumc(S.squads[0].comp)===0);g.undoDo(false);
// 여러 분대 고르기
g.setSel(0);g.toggleSel(1);g.toggleSel(2);console.log('selIds',g.selIds().join(','));
// 방향키 이동
const ys=S.squads.map(q=>q.y);g.nudge(-1,0);g.nudge(0,1);const moved=S.squads.every((q,i)=>!q.placed||q.y===ys[i]+1);
console.log('nudge down ok',moved||'(blocked → 그대로)',S.squads.every((q,i)=>!q.placed||g.validPlace(q,q.x,q.y,0,i)));
// 앞줄 맞추기
g.groupFront();const fr=S.squads.filter(q=>q.placed).map(q=>q.x+g.formation(q.comp,q.cols,1).w);
console.log('fronts',fr.map(v=>v.toFixed(1)).join(','),'all valid',S.squads.every((q,i)=>!q.placed||g.validPlace(q,q.x,q.y,0,i)));
// 위아래 고르게
g.groupSpread();console.log('spread ys',S.squads.map(q=>q.y).join(','),'rows',g.F.rows,'all valid',S.squads.every((q,i)=>!q.placed||g.validPlace(q,q.x,q.y,0,i)));
// 대형 돌리기
const q0=S.squads[0],f0=g.formation(q0.comp,q0.cols,1);g.setSel(0);g.selSet.clear();g.rotateSel();const f1=g.formation(q0.comp,q0.cols,1);
console.log('rotate',f0.c+'x'+f0.r,'->',f1.c+'x'+f1.r,'placed',q0.placed);
// 복제 (미편성 병사 없음 → 안 됨, 더 사면 됨)
let n=S.squads.length;g.dupSquad(0);console.log('dup without pool',S.squads.length===n);
S.army.inf+=300;S.army.archer+=300;S.army.tank+=100;g.dupSquad(0);console.log('dup with pool',S.squads.length===n+1,'same comp',JSON.stringify(S.squads[n].comp)===JSON.stringify(S.squads[0].comp),'placed',S.squads[n].placed);
// 합치기
n=S.squads.length;const tot=S.squads.reduce((s,q)=>s+g.sumc(q.comp),0);g.setSel(0);g.selSet.clear();g.toggleSel(1);g.act('gmerge',{});
console.log('merge',n,'->',S.squads.length,'soldiers kept',S.squads.reduce((s,q)=>s+g.sumc(q.comp),0)===tot);
// 여러 분대 깃발 (대형 유지)
g.goTo(3);const ids=S.squads.map((q,i)=>i).filter(i=>S.squads[i].placed);g.setSel(ids[0]);g.selSet.clear();ids.slice(1).forEach(i=>g.toggleSel(i));
const p={x:g.F.cols*0.5,y:g.F.rows*0.5},fp=ids.map(i=>g.groupFlagPos(i,p)),pi=ids.indexOf(g.selSquad);
const c0=g.squadCenter(S.squads[ids[0]],0);console.log('group flags',fp.map(f=>f.x.toFixed(1)+'/'+f.y.toFixed(1)).join(' '),'primary at click',fp[pi].x===p.x&&fp[pi].y===p.y);
// 단계 이동해도 되돌리기 유지, 모집으로 가면 비움
console.log('undo in step3',g.UNDO.st.length>0);g.goTo(1);console.log('undo cleared at step1',g.UNDO.st.length===0);
// 마우스 정보 그리기 (오류 없이)
g.goTo(2);g.setHover({x:S.squads[0].x+0.5,y:S.squads[0].y+0.5});g.drawHoverTip();g.setHover({x:g.F.enemySquads[0].x+0.5,y:g.F.enemySquads[0].y+0.5});g.drawHoverTip();console.log('hover tip ok');
console.log('panel ok',g.panelSquads().includes('직접 배치 단축키'),g.panelPlan().includes('되돌리기'));
