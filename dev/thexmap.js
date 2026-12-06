const g=G;global.setTimeout=()=>0;
const fs=require('fs');const sv=JSON.parse(fs.readFileSync(process.env.SAVE,'utf8'));
const st=+process.env.ST,px=+process.env.PX,py=+process.env.PY,TT=+process.env.TT;
g.applySave(JSON.parse(JSON.stringify(sv)));g.S.stage=st;g.S.sd=null;g.S.money=0;g.ensureStage();
g.S.squads.forEach((q,i)=>{if(q.placed&&!g.validPlace(q,q.x,q.y,0,i)){const p=g.findNear(q,i,12);if(p){q.x=p[0];q.y=p[1]}else q.placed=false}});
g.S.step=3;g.startBattle();const B=g.B,F=g.F;let k=0;
while(!B.over&&B.time/2<TT){g.stepSim(1/30);k++}
const ch=t=>({0:'.'}[t]??String(t));
const near=B.units.filter(u=>u.alive&&Math.abs(u.x-px)<8&&Math.abs(u.y-py)<6);
let out='';for(let y=Math.floor(py)-6;y<=Math.floor(py)+6;y++){let row='';for(let x=Math.floor(px)-9;x<=Math.floor(px)+9;x++){
  const us=near.filter(u=>Math.floor(u.x)===x&&Math.floor(u.y)===y);
  row+=us.length?(us.some(u=>u.type==='hex')?'H':us[0].side?'e':'p'):ch(F.T[x+y*F.cols]);}out+=y+'\t'+row+'\n'}
console.log(out);
const hx=near.filter(u=>u.type==='hex');
for(const u of hx){const s=u.sq;console.log('hex',u.side,u.x.toFixed(2),u.y.toFixed(2),'r',u.r.toFixed(2),'cur',s.cur&&[s.cur.x.toFixed(1),s.cur.y.toFixed(1)],'flags',s.flags.length,'after',s.after,'tgt',u.target&&(u.target.castle?'castle':u.target.type),'direct',u.direct,'march',s.march)}
console.log('T codes: LAKE',g.T_LAKE,'WALL',g.T_WALL,'CASTLE',g.T_CASTLE);
