const g=G;global.setTimeout=()=>0;
g.newGame();g.ensureStage();g.S.stage=30;g.S.money=1000;
g.act('buy',{t:'cat',n:'25'});console.log('cat+25',g.S.army.cat,'money',g.S.money);
g.act('buy',{t:'tank',n:'max'});console.log('tank max',g.S.army.tank,'money',g.S.money);
const sh=g.panelShop();console.log('+100 btn',/data-n="100"/.test(sh),'max btn',/data-n="max"/.test(sh));
