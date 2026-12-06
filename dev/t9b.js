const g=G;
g.newGame(); g.S.stage=6; g.S.army.inf=30; g.S.army.archer=6; g.S.money=20; g.ensureStage();
console.log('st1 blocked', (g.act('campbuy',{n:'1'}),g.S.campCells)===0);g.S.stage=10;g.S.sd=null;g.ensureStage();console.log('enemy camps st10',g.F.enemyCamps.length);g.act('campbuy',{n:'2'}); g.act('step',{v:'2'}); g.act('mode',{v:'camp'}); g.act('cadd',{n:'999'});
let h=g.panelCamps(); console.log('panelCamps ok', h.length, 'campCells', g.S.campCells, 'camp0 n', g.S.camps[0].n);
const b=g.campBand(0),c=g.S.camps[0]; let placed=false;
for(let y=0;y<g.F.rows&&!placed;y++)for(let x=b[0];x<=b[1]&&!placed;x++)if(g.validCamp(c,x,y,0,0)){c.x=x;c.y=y;c.placed=true;placed=true}
g.afterCampChange(); g.draw(); console.log('camp placed',placed,c.x,c.y);
g.act('mode',{v:'squad'}); g.act('autoform',{}); console.log('squads', g.S.squads.map(q=>g.sumc(q.comp)+':'+q.placed));
g.panelShop(); g.panelSquads(); g.act('step',{v:'3'}); g.panelPlan(); g.draw();
g.act('attack',{}); for(let i=0;i<300;i++)g.stepSim(1/30); g.draw(); g.panelBattle(); console.log('battle running, step',g.S.step,'t',g.B.time.toFixed(1));
