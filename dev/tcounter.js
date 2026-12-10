// 반격 명령: 지키다가 적이 30% 이하로 줄면 돌격으로 바뀌는지, 시간 초과 전에 끝나는지
const g=G;global.setTimeout=()=>0;
g.newGame();g.S.stage=9;g.S.money=0;g.S.army={inf:51,tank:45,archer:46,cav:10,ninja:0,cat:25,hex:0};g.S.sd=null;g.ensureStage();
g.act('quickgo',{});
const run=after=>{g.S.squads.forEach(q=>{q.after=after;q.flags=[]});g.S.step=3;g.act('attack',{});let t=0,sw=-1;
  while(!g.B.over&&t<20000){g.stepSim(1/30);t++;if(sw<0&&g.B.squads.some(s=>s.side===0&&s.after==='attack'))sw=Math.round(g.B.time/2)}
  const al=s=>g.B.side[s].filter(u=>u.alive).length;
  return `${after}: 결과 ${g.B.res&&g.B.res.win?'승':'패'}(${g.B.res&&g.B.res.why}) 시간 ${Math.round(g.B.time/2)}초 우리 ${al(0)} 적 ${al(1)} 돌격 전환 ${sw}초`};
for(let k=0;k<2;k++){g.B=null;console.log(run("defend"));g.B=null;console.log(run("counter"))}

