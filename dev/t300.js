const g=G;const HT={};const oq=document.querySelector;document.querySelector=s=>{if(s==='#modal'||s==='#dlg'){return new Proxy(oq(s),{set:(o,k,v)=>{if(k==='innerHTML')HT[s]=v;return true},get:(o,k)=>k==='innerHTML'?HT[s]||'':k==='querySelector'?(q=>q==='.mbox'?new Proxy(oq(q),{set:(o2,k2,v2)=>{if(k2==='innerHTML')HT[s]=v2;return true}}):oq(q)):o[k]})}return oq(s)};const H=s=>HT[s]||'';
console.log('랭크:',[1,8,9,15,16,40,41,60,61,90,91,120,121,150,151,190,191,230,231,260,261,280,281,300,301].map(s=>s+'='+g.rankOf(s).label).join(' '));
// 스테이지 300에서 이기기
g.newGame();g.S.stage=300;g.S.army.inf=40;g.ensureStage();
console.log('st300 field',g.F.cols,'crown',g.F.crowns[0].maxHp,'rank',g.rankOf(g.rankSt()).label);
g.act('quickgo',{});g.S.step=3;g.act('attack',{});g.B.res={win:true,why:'crown'};g.B.over=true;
g.showResult(true,'crown');
console.log('after win: stage',g.S.stage,'clear',g.S.clear,'rank',g.rankOf(g.rankSt()).label,'ach st201',!!g.S.ach.st201,'modal has 전체 클리어',/전체 클리어/.test(H('#modal')));
g.S.step=1;g.ensureStage();console.log('replay stage',g.S.stage,'crown(챌린저)',g.F.crowns[0].maxHp);
// 두 번째 승리: 그대로 300
g.act('quickgo',{});g.S.step=3;g.act('attack',{});g.B.res={win:true,why:'crown'};g.B.over=true;g.showResult(true,'crown');
console.log('2nd win stage',g.S.stage,'allclear msg again',/전체 클리어/.test(H('#modal')));
// 저장 왕복 + 옛 저장(스테이지 350)
const d=JSON.parse(JSON.stringify(g.saveData()));g.newGame();g.applySave(d);console.log('roundtrip clear',g.S.clear,g.S.stage);
d.stage=350;d.clear=false;g.applySave(d);console.log('old 350 ->',g.S.stage,g.S.clear);
g.openProfile();console.log('profile ok',/300 클리어/.test(H('#dlg')));
console.log('ACH',g.ACH.length);
