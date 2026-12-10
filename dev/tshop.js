// 모집 화면: +1/+5/+25/최대, −1/−5/−25/전부, 숫자로 바로 정하기 (돈 넘으면 살 수 있는 만큼, 줄이면 전액 환불)
const g=G;global.setTimeout=()=>0;g.newGame();g.ensureStage();const S=g.S;S.money=1000;const c=1;
const t='inf',cost=g.panelShop&&require('assert');
const C=()=>[S.army.inf,S.money];const log=[];const chk=(nm,ok)=>{log.push(`${nm} ${ok?'OK':'⚠'}`)};
const m0=S.money;g.act('buy',{t,n:'25'});chk('+25',S.army.inf===25);const pr=(m0-S.money)/25;
g.act('sell',{t,n:'5'});chk('−5',S.army.inf===20&&S.money===m0-20*pr);
g.act('sell',{t,n:'25'});chk('−25 (20명뿐)',S.army.inf===0&&S.money===m0);
g.act('buy',{t,n:'max'});const mx=Math.floor(m0/pr);chk('최대',S.army.inf===mx&&S.money===m0-mx*pr);
g.act('sell',{t,n:'all'});chk('전부',S.army.inf===0&&S.money===m0);
g.setArmy(t,'37');chk('숫자 37',S.army.inf===37&&S.money===m0-37*pr);
g.setArmy(t,'12');chk('숫자 12 (줄이기)',S.army.inf===12&&S.money===m0-12*pr);
g.setArmy(t,'999999');chk('숫자 너무 큼 → 최대',S.army.inf===mx);
g.setArmy(t,'-5');chk('음수 → 0',S.army.inf===0&&S.money===m0);
g.setArmy(t,'abc');chk('글자 무시',S.army.inf===0);
const h=g.panelShop();chk('버튼 −1 −5 −25 전부',/>−1</.test(h)&&/>−5</.test(h)&&/>−25</.test(h)&&/>전부</.test(h)&&/data-act="typecnt"/.test(h));
g.battleSfx();g.sfx('buy');chk('소리 함수 오류 없음',true);
console.log(log.join(' · '));
