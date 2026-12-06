// 대방패(육각형) 끼임 진단: 움직이려 하는데(이동 누적 증가) 실제 위치는 거의 그대로인 경우
const g=G;global.setTimeout=()=>0;
const fs=require('fs');const sv=JSON.parse(fs.readFileSync(process.env.SAVE,'utf8'));
const stages=(process.env.ST||'25,26,27,28,29,30').split(',').map(Number);
let totalStuck=0,totalHex=0;
for(const st of stages){
  g.applySave(JSON.parse(JSON.stringify(sv)));g.S.stage=st;g.S.sd=null;g.S.money=0;g.ensureStage();
  g.S.squads.forEach((q,i)=>{if(q.placed&&!g.validPlace(q,q.x,q.y,0,i)){const p=g.findNear(q,i,12);if(p){q.x=p[0];q.y=p[1]}else q.placed=false}});
  g.S.step=3;g.startBattle();const B=g.B;
  const hex=B.units.filter(u=>u.type===(process.env.TYPE||'hex'));totalHex+=hex.length;
  const hist=new Map();const stuck=new Map();let k=0;
  while(!B.over&&k<12000){g.stepSim(1/30);k++;
    if(k%90===0){for(const u of hex){if(!u.alive)continue;const h=hist.get(u)||[];h.push({x:u.x,y:u.y,m:u.moved,t:B.time});if(h.length>4)h.shift();hist.set(u,h);
      if(h.length===4){const a=h[0],b=h[3];const disp=Math.hypot(b.x-a.x,b.y-a.y),tried=b.m-a.m;
        if(tried>3&&disp<0.6){const e=stuck.get(u)||{n:0,x:u.x,y:u.y,side:u.side,after:u.sq.after,tgt:!!u.target,t:Math.round(B.time/2)};e.n++;stuck.set(u,e)}}}}
  }
  const list=[...stuck.values()].filter(e=>e.n>=2);totalStuck+=list.length;
  console.log('stage',st,'hex',hex.length,'stuck',list.length,list.slice(0,6).map(e=>`side${e.side} (${e.x.toFixed(1)},${e.y.toFixed(1)}) t${e.t} ${e.after} tgt${e.tgt} near:${g.blockedCircle(e.x,e.y,1.3)?'terrain':'units'}`).join(' | '));
}
console.log('TOTAL stuck',totalStuck,'/',totalHex);
