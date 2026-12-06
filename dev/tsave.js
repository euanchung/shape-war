const g=G;
g.newGame();g.S.stage=4;g.S.money=77;g.S.army.inf=12;g.S.army.tank=3;g.ensureStage();g.act('step',{v:'2'});
const d=JSON.parse(JSON.stringify(g.saveData()));
console.log('saveData keys',Object.keys(d).join(','),'savedAt>0',d.savedAt>0);
g.newGame();g.ensureStage();console.log('after new game stage',g.S.stage,'money',g.S.money);
console.log('applySave',g.applySave(d),'stage',g.S.stage,'money',g.S.money,'army',g.S.army.inf,g.S.army.tank,'squads',g.S.squads.length,'autoJoin',g.S.autoJoin);
g.ensureStage();console.log('sd same stage',g.S.sd.stage,'enemy',g.sumc(g.F.ecomp));
console.log('bad save rejected',g.applySave({foo:1})===false, g.applySave(null)===false);
g.trumpet();console.log('trumpet no crash; storageOK',g.storageOK);
