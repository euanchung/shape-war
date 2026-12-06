// 적 배치·작전 지문(fingerprint): 바뀌면 안 됨. 우리 분대는 고정 방식으로 배치
const g=G,out=[];
for(const st of [1,2,3,4,5,6,7,8,10,12,15]){
  g.newGame(); g.S.stage=st; g.S.army.inf=20+st*4; g.S.army.tank=st; g.S.army.archer=Math.floor(st/2)+1; g.S.army.cav=st>3?3:0; g.S.army.cat=st>6?2:0; g.S.money=10;
  g.ensureStage();
  const mk=(c,cols)=>{const q=g.mkSquad();Object.assign(q.comp,c);q.cols=cols;return q};
  g.S.squads=[mk({inf:g.S.army.inf,tank:g.S.army.tank},3),mk({archer:g.S.army.archer},2)];
  if(g.S.army.cav)g.S.squads.push(mk({cav:3},2));if(g.S.army.cat)g.S.squads.push(mk({cat:2},1));
  g.S.squads.forEach((q,i)=>{let ok=false;for(let x=g.F.zoneP[1]-1;x>=0&&!ok;x--)for(let y=Math.floor(i*g.F.rows/g.S.squads.length);y<g.F.rows&&!ok;y++)if(g.validPlace(q,x,y,0,i)){q.x=x;q.y=y;q.placed=true;ok=true}});
  const pl=g.S.squads.filter(q=>q.placed&&g.sumc(q.comp));
  g.planEnemy(pl);
  out.push(st+' '+g.F.cols+' P:'+g.S.squads.map(q=>q.x+','+q.y+','+(q.placed?1:0)).join(' ')+' E:'+g.F.enemySquads.map(q=>[q.role,q.x,q.y,q.placed?1:0,q.flags.map(f=>f.x.toFixed(2)+','+f.y.toFixed(2)).join('/'),q.priority,q.after].join(':')).join(' | '));
}
console.log(out.join('\n'));
