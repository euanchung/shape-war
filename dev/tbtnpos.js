// 전투 패널: 조작 버튼이 전황 상자(높이가 바뀜)보다 위에 있는지
const g=G;g.newGame();g.ensureStage();g.S.money=0;g.act('quickgo',{});g.S.step=3;g.act('attack',{});
const h=g.panelBattle();console.log('skip before bstats',h.indexOf('data-act="skip"')<h.indexOf('id="bstats"'),'spd before bstats',h.indexOf('data-act="spd"')<h.indexOf('id="bstats"'),'surrender after',h.indexOf('surrender')>h.indexOf('id="bstats"'));
