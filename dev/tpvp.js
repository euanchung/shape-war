global.setTimeout=()=>0;global.clearTimeout=()=>{};
const g=G;const run=()=>{let n=0;while(!g.B.over&&n<30*400){g.stepSim(1/30);n++}return n};
(async()=>{
g.newGame();g.S.stage=12;Object.assign(g.S.army,{inf:80,tank:15,archer:20,cav:10,ninja:4,cat:3,hex:2});g.S.money=500;g.ensureStage();g.act('quickgo',{});
const stageCols=g.F.cols,army0=JSON.stringify(g.S.army);
// 1) 공정전 (연습 상대)
await g.startPvp('fair');
console.log('fair: PV',g.PV.mode,g.PV.ghost,'money',g.S.money,'army',g.sumc(g.S.army),'hex unlocked',g.isUnlocked('hex'),'cols',g.F.cols,'crowns',g.F.crowns.map(k=>k.maxHp).join('/'),'enemy',g.sumc(g.F.ecomp),'castles',g.F.castles.filter(k=>!k.crown).length);
console.log('  saveData keeps real army:',JSON.stringify(g.saveData().army)===army0,'money',g.saveData().money);
for(const [t,n] of [['inf','40'],['archer','12'],['tank','8'],['cat','3'],['hex','2']])for(let i=0;i<+n;i++)g.act('buy',{t,n:'1'});
console.log('  bought',g.sumc(g.S.army),'left',g.S.money);
g.act('quickgo',{});g.act('attack',{});console.log('  step',g.S.step,'units',g.B.side[0].length,'vs',g.B.side[1].length);
run();const r1=g.B.res;g.showResult(r1.win,r1.why);console.log('  result',JSON.stringify(r1),'fw/fl',g.S.pvp.fw,g.S.pvp.fl,'back money',g.PV.back.money);
g.endPvp();console.log('  after end: PV',g.PV,'army same',JSON.stringify(g.S.army)===army0,'money',g.S.money,'cols back',g.F.cols===stageCols,'step',g.S.step,'F.pvp',g.F.pvp);
// 2) 랭크전 (연습 상대)
await g.startPvp('rank');
console.log('rank ghost: step',g.S.step,'placed',g.S.squads.filter(q=>q.placed&&g.sumc(q.comp)).length,'/',g.S.squads.filter(q=>g.sumc(q.comp)).length,'cols',g.F.cols,'crowns',g.F.crowns.map(k=>k.maxHp).join('/'));
g.act('quickgo',{});g.act('attack',{});run();const r2=g.B.res;const pts0=g.S.pvp.pts;g.showResult(r2.win,r2.why);
console.log('  result',r2.win,r2.why,'pts unchanged (practice)',g.S.pvp.pts===pts0,'w/l',g.S.pvp.w,g.S.pvp.l);g.endPvp();
// 3) 진짜 상대 문서 (서버 대신 직접): 내 부대를 뒤집어서 상대로
const snap=g.armySnap();console.log('snap',snap.n,'squads',snap.squads.length,'v',snap.v);
await g.startPvp('rank',{uid:'u2',id:'tester2',rank:2,pts:1100,stage:20,rankArmy:snap});
const es=g.F.enemySquads;console.log('mirror: enemy squads',es.length,'placed',es.filter(q=>q.placed).length,'valid',es.filter((q,i)=>g.validPlace(q,q.x,q.y,1,i)).length,'opp',g.PV.opp.id,'crowns',g.F.crowns.map(k=>k.maxHp).join('/'));
console.log('  enemy x range',Math.min(...es.map(q=>q.x)).toFixed(1),'-',Math.max(...es.map(q=>q.x)).toFixed(1),'cols',g.F.cols,'zoneE',g.F.zoneE.join('-'));
g.act('quickgo',{});g.act('attack',{});run();const r3=g.B.res;const p0=g.S.pvp.pts;g.showResult(r3.win,r3.why);
console.log('  result',r3.win,r3.why,'pts',p0,'->',g.S.pvp.pts,'w/l',g.S.pvp.w,g.S.pvp.l,'rec top',JSON.stringify(g.S.rec.list[0]));
g.endPvp();
// 4) 공정전 진짜 상대 (진 포함)
const fsnap={n:60,v:300,comp:{inf:60,tank:0,archer:0,cav:0,ninja:0,cat:0,hex:0},squads:[{comp:{inf:30},cols:3,fx:0.1,fy:0.3,priority:'none',after:'charge',flags:[]},{comp:{inf:30},cols:3,fx:0.32,fy:0.6,priority:'none',after:'charge',flags:[{fx:0.5,fy:0.5}]}],camps:[{n:10,cols:2,fx:0.3,fy:0.55}]};
await g.startPvp('fair',{uid:'u3',id:'tester3',rank:0,pts:1000,fairArmy:fsnap,hasFair:true});
console.log('fair real: camps',JSON.stringify(g.F.enemyCamps.map(c=>[c.x,c.y,c.placed])),'squads placed',g.F.enemySquads.filter(q=>q.placed).length,'flags',JSON.stringify(g.F.enemySquads[1].flags));
g.endPvp();
g.openPvp();await g.openRanking();console.log('lobby/ranking ok; shop info len',(()=>{return 1})());
console.log('ensure stage ok',g.F.stage===g.S.stage,g.F.cols===stageCols);
})().catch(e=>console.log('ERR',e.stack));
