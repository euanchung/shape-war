// 자동 배치 비교: 같은 스테이지·같은 군대·같은 난수로 자동 준비(편성·배치·작전) 후 끝까지 싸움 → 승패·생존 비율
// ST="6,9,12" SEEDS=4 node dev/harness.js index.html dev/tdeploy.js   (다른 버전 index와 결과를 비교)
const g=G;global.setTimeout=()=>0;
const W={inf:3,tank:2,archer:3,cav:1.2,ninja:0.8,cat:1,hex:1},sts=(process.env.ST||'6,9,12,15,18,25,35,45').split(',').map(Number),NS=+(process.env.SEEDS||4);
let wins=0,tot=0,adv=0;const rows=[];
for(const st of sts){let line='st '+String(st).padStart(3)+':';
  for(let sd=1;sd<=NS;sd++){
    let seed=sd*7919+st;Math.random=()=>{seed=(seed*1103515245+12345)>>>0;return ((seed>>>8)&0xffffff)/16777216};
    g.newGame();g.S.stage=st;g.S.money=Math.round((40*Math.pow(st,1.45)+60)*(+(process.env.BUD||1)));
    const open=['inf','tank','archer','cav','ninja','cat','hex'].filter(t=>g.isUnlocked(t)),T=g.TYPES;
    for(let k=0;k<100000;k++){const ok=open.filter(t=>T[t].cost<=g.S.money);if(!ok.length)break;
      let best=ok[0],bs=-1;for(const t of ok){const sc=W[t]/(1+g.S.army[t]*T[t].cost);if(sc>bs){bs=sc;best=t}}
      const n=Math.max(1,Math.floor(g.S.money/T[best].cost/8));g.S.army[best]+=n;g.S.money-=n*T[best].cost}
    g.S.sd=null;g.ensureStage();g.quickReady();g.autoPlan();g.S.step=3;g.startBattle();const B=g.B;let k=0;
    while(!B.over&&k<12000){g.stepSim(1/30);k++}
    const r=B.res||{},a0=B.side[0].filter(u=>u.alive).length/B.side[0].length,a1=B.side[1].filter(u=>u.alive&&!u.gar).length/Math.max(1,B.side[1].filter(u=>!u.gar).length);
    tot++;if(r.win)wins++;adv+=a0-a1;line+=` ${r.win?'W':'l'}${Math.round(a0*100)}/${Math.round(a1*100)}`;g.B=null}
  console.log(line)}
console.log('wins',wins,'/',tot,'· 평균 (우리 생존 − 적 생존)',(adv/tot*100).toFixed(1)+'%p');
