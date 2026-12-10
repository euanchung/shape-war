// 합체 병사 힘 재기(균형 맞추기용): DUEL="inf*200:inf1*20" (우리:적)를 열린 곳에서 싸움 → 남은 힘(병사 몫×체력 비율). 선택: SPM·SPR·AOEF·CDM·GTX·HPM·ATM로 값 바꿔 보기
// SAVE=저장파일 ST=12 DUEL=... node dev/harness.js index.html dev/tduel.js
const g=G;global.setTimeout=()=>0;const fs=require('fs');const sv=JSON.parse(fs.readFileSync(process.env.SAVE,'utf8'));
let seed=+(process.env.SEED||1);Math.random=()=>{seed=(seed*1103515245+12345)>>>0;return ((seed>>>8)&0xffffff)/16777216};
g.applySave(sv);g.S.stage=+(process.env.ST||12);g.S.sd=null;g.ensureStage();
const parse=s=>{const c=g.zero();s.split('+').forEach(p=>{const [t,n]=p.split('*');c[t]=+n});return c};
const [A,Bs]=process.env.DUEL.split(':'),ca=parse(A),cb=parse(Bs);
const cols=c=>Math.max(1,Math.round(Math.sqrt(g.sumc(c)/2)));
const q=g.mkSquad();q.comp=ca;q.cols=cols(ca);g.S.army=Object.assign(g.zero(),ca);g.S.squads=[q];g.S.camps=[g.mkCamp()];g.autoDeploy(g.S.squads,0,false);
const F=g.F;F.enemySquads=[{comp:cb,cols:cols(cb),x:0,y:0,placed:false,flags:[],priority:[],after:'attack',role:'front'}];g.S.sd.enemySquads=F.enemySquads;g.deployEnemy(F.enemySquads);
for(const t of g.ALLT){const d=g.TYPES[t],b=g.TYPES[d.base],m=d.tier;if(!m)continue;
  if(process.env.HPM)d.hp=b.hp*(+process.env.HPM)**m;if(process.env.ATM)d.atk=b.atk*(+process.env.ATM)**m;if(process.env.NOSPILL)d.tier=0;if(process.env.CDM)d.cd=b.cd*(+process.env.CDM);if(process.env.GTX&&m>1)d.cd*=(+process.env.GTX)**(m-1)}
if(process.env.SPM)g.setSpe(+process.env.SPM,+process.env.SPR,+process.env.AOEF||0);
g.S.step=3;g.startBattle();const B=g.B;B.esk=null;B.sk=null;
const pow=s=>B.side[s].reduce((a,u)=>a+(u.alive?Math.max(0,u.hp)/u.d.hp*g.TW[u.type]:0),0),p0=[pow(0),pow(1)];
let k=0;while(k<9000&&B.side[0].some(u=>u.alive)&&B.side[1].some(u=>u.alive)&&!B.over){g.stepSim(1/30);k++}
const p1=[pow(0),pow(1)];
console.log('duel',process.env.DUEL,'t',Math.round(B.time),'left',(p1[0]/p0[0]*100).toFixed(0)+'%',(p1[1]/p0[1]*100).toFixed(0)+'%',B.over?'(over '+JSON.stringify(B.res)+')':'');
