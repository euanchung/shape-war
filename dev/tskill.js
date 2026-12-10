// 지휘관 기술 8가지: 효과·재사용 대기·레벨 수치·강화 가격·적 지휘관 사용 · 오류 없이 끝까지
// SAVE=저장 파일 ST=스테이지들
const g=G;global.setTimeout=()=>0;const fs=require('fs');
let seed=7;Math.random=()=>{seed=(seed*1103515245+12345)>>>0;return ((seed>>>8)&0xffffff)/16777216};
const sv=JSON.parse(fs.readFileSync(process.env.SAVE,'utf8'));
const s1=g.skStat('horn',1),s20=g.skStat('horn',20);
console.log('나팔 Lv1',s1.T/2,'초 Lv20',s20.T/2,'초 · 화살비 피해 Lv1',g.skStat('arrow',1).dmg,'Lv20',g.skStat('arrow',20).dmg.toFixed(0),
  '· 가격 화살비 1→2',g.skPrice('arrow',1),'19→20',g.skPrice('arrow',19),'번개 19→20',g.skPrice('chain',19),'· 전체 합',g.SKK.reduce((a,k)=>{let t=0;for(let l=1;l<20;l++)t+=g.skPrice(k,l);return a+t},0));
for(const st of (process.env.ST||'84,113').split(',').map(Number)){
  const d=JSON.parse(JSON.stringify(sv));d.stage=st;d.sd=null;d.skl={arrow:5,horn:3};g.applySave(d);g.ensureStage();g.goTo(2);g.goTo(3);g.startBattle();
  const B=g.B;const used={},eUsed=new Set(),t0=Date.now();let again=null,hit={};
  const eskRd0=B.esk?Object.fromEntries(Object.entries(B.esk).map(([k,v])=>[k,v.rd])):{};
  const dense=()=>{const es=B.side[1].filter(u=>u.alive);let best=es[0],bn=0;for(const u of es.slice(0,300)){const n=es.filter(e=>Math.hypot(e.x-u.x,e.y-u.y)<6).length;if(n>bn){bn=n;best=u}}return best};
  for(let i=0;i<30000&&!B.over;i++){g.stepSim(1/30);
    if(i>=900&&i%300===0&&B.sk){for(const k of g.SKK){if(!B.sk[k]||!g.skReady(k))continue;const p=k==='heal'?B.side[0].find(u=>u.alive):dense();if(!p)continue;
        const hp0=B.side[1].reduce((a,u)=>a+(u.alive?u.hp:0),0);const ok=g.useSkill(k);const ok2=ok||g.useSkill(k,p.x,p.y);
        if(ok2){used[k]=(used[k]||0)+1;if(k==='arrow'&&again===null)again=g.useSkill('arrow',p.x,p.y)}
        for(let j=0;j<90&&!B.over;j++)g.stepSim(1/30);i+=90;const hp1=B.side[1].reduce((a,u)=>a+(u.alive?u.hp:0),0);if(!hit[k])hit[k]=Math.round(hp0-hp1)}}
    if(B.esk)for(const k in B.esk)if(B.esk[k].rd!==eskRd0[k])eUsed.add(k);
  }
  console.log(`stage ${st} 끝 ${B.over} ${JSON.stringify(B.res)} · 우리 기술 사용`,JSON.stringify(used),'· 재사용 대기 중 다시 쓰기 막힘',again===false,
    '· 적 체력 감소(공격 기술)',JSON.stringify(hit),'· 적 지휘관 기술',[...eUsed].join(','),'(가진 것',B.esk?Object.keys(B.esk).length:0,') ms',Date.now()-t0);
  g.showResult(B.res.win,B.res.why);
}
g.goTo(1);console.log('기술 강화 화면',/data-act="skup"/.test(g.skillShop()),'skillBox 비움',g.skillBox()==='');
