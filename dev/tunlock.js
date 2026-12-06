const g=G;const HT={};const oq=document.querySelector;document.querySelector=s=>{if(s==='#modal'){return new Proxy(oq(s),{set:(o,k,v)=>{if(k==='innerHTML')HT[s]=v;return true},get:(o,k)=>k==='innerHTML'?HT[s]||'':o[k]})}return oq(s)};
g.newGame();g.ensureStage();g.S.money=100;
console.log('unlockAt',['inf','tank','archer','cav','ninja','cat','hex'].map(t=>t+'@'+g.unlockAt(t)).join(' '));
g.act('buy',{t:'tank',n:'1'});g.act('buy',{t:'inf',n:'5'});console.log('st1 buy tank blocked:',g.S.army.tank===0,'inf',g.S.army.inf,'money',g.S.money);
const sh=g.panelShop();console.log('shop locked cards',(sh.match(/card locked/g)||[]).length,'tank buy button?',/data-act="buy" data-t="tank"/.test(sh));
for(let st=1;st<=8;st++){const c=g.enemyArmy(st,{inf:30,tank:0,archer:0,cav:0,ninja:0,cat:0,hex:0},50);console.log('enemy st'+st,Object.entries(c).filter(e=>e[1]).map(e=>e.join(':')).join(' '))}
g.act('quickgo',{});g.S.step=3;g.S.money=0;g.act('attack',{});g.B.res={win:true,why:'crown'};g.B.over=true;g.showResult(true,'crown');
console.log('after st1 win: stage',g.S.stage,'tank unlocked',g.isUnlocked('tank'),'modal 새 병종',/새 병종 해제: 탱커/.test(HT['#modal']||''));
g.S.step=1;g.ensureStage();g.act('buy',{t:'tank',n:'1'});console.log('st2 tank bought',g.S.army.tank);
// 잠긴 병종을 가진 옛 저장: 팔기만 가능
g.S.stage=1;g.S.army.hex=3;const sh2=g.panelShop();console.log('locked hex sell btn',/data-act="sell" data-t="hex"/.test(sh2),'hex buy btn',/data-act="buy" data-t="hex"/.test(sh2));
