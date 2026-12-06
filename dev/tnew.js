global.setTimeout=()=>0;global.clearTimeout=()=>{};
const g=G;
console.log('랭크:',[1,5,6,10,11,18,25,26,41,61,81,101,131,161,176,191,200,201,500].map(s=>s+'='+g.rankOf(s).label+'/'+g.rankOf(s).slots+'/'+g.rankOf(s).crown).join(' '));
g.newGame();g.ensureStage();
console.log('crown st1',g.F.crowns.map(k=>k.maxHp+'@'+k.x0+','+k.y0).join(' '),'cols',g.F.cols,'rows',g.F.rows);
g.S.army.inf=30;g.S.money=0;g.act('quickgo',{});g.S.step=3;g.act('attack',{});
let n=0;while(!g.B.over&&n<30*900){g.stepSim(1/30);n++}
console.log('battle',g.B.res,'clock',(g.B.time/2).toFixed(1));
const before=g.S.money;g.showResult(g.B.res.win,g.B.res.why);
console.log('rec',JSON.stringify({w:g.S.rec.w,l:g.S.rec.l,crowns:g.S.rec.crowns,list:g.S.rec.list.length}),'ach',Object.keys(g.S.ach),'money',before,'->',g.S.money,'stage',g.S.stage);
g.S.step=1;g.ensureStage();
// 부대 저장
g.act('step',{v:'2'});const snap=JSON.stringify(g.S.squads.map(q=>[q.comp,q.cols,q.placed]));
g.presetSave(0);console.log('preset0',g.S.presets[0]&&g.S.presets[0].n,'명');
g.S.squads=[g.mkSquad()];g.presetLoad(0);console.log('load same?',JSON.stringify(g.S.squads.map(q=>[q.comp,q.cols,q.placed]))===snap, g.S.squads.map(q=>q.placed+':'+g.sumc(q.comp)).join(' '));
g.presetSave(5);console.log('slot5 저장 막힘(아이언=1칸):',!g.S.presets[5]);
// 출석
const m0=g.S.money;g.claimDaily();const m1=g.S.money;g.claimDaily();console.log('daily',m1-m0,'second',g.S.money-m1,'streak',g.S.daily.streak);
// 화면들
g.openProfile();g.openGuide(0);g.openGuide(3);g.openLogin('login');g.openLogin('signup');g.titleBottom();g.TT.mode='menu';g.titleBottom();
console.log('boss',[9,10,20].map(s=>s+':'+g.isBoss(s)+':'+g.stageBase(s)).join(' '),'TIME_LIMIT',g.TIME_LIMIT);
// 저장·불러오기에 새 필드
const d=g.saveData();g.newGame();g.applySave(JSON.parse(JSON.stringify(d)));console.log('roundtrip rec.w',g.S.rec.w,'presets',g.S.presets.length,'daily',g.S.daily.streak,'pvp',g.S.pvp.pts);
// 예전 저장(새 필드 없음)
const old=JSON.parse(JSON.stringify(d));delete old.rec;delete old.ach;delete old.presets;delete old.daily;delete old.pvp;g.applySave(old);console.log('old save ok',g.S.rec.w,Array.isArray(g.S.rec.list),g.S.pvp.pts);
