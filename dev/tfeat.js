// 병력 흐름 그래프 · 속도 2·3배 · 미니맵 그리기 오류 없음 (SAVE=저장 파일 ST=스테이지)
// 미니맵 위치·클릭 이동은 화면 크기가 필요해서 브라우저에서 확인
const g=G;global.setTimeout=()=>0;const fs=require('fs');const sv=JSON.parse(fs.readFileSync(process.env.SAVE,'utf8'));
const st=+(process.env.ST||47);
g.applySave(JSON.parse(JSON.stringify(sv)));g.S.stage=st;g.S.sd=null;g.ensureStage();g.goTo(2);g.goTo(3);
g.setZoom(3);g.drawMinimap();g.startBattle();const B=g.B;console.log('속도', B.speed, [2,3].includes(B.speed));
for(let k=0;k<1800&&!B.over;k++){g.stepSim(1/30);if(k%60===0)g.histSample()}
g.drawMinimap();console.log('기록', B.hist.length);
const svg=g.histSVG();console.log('그래프', svg.includes('polyline'), svg.length>200);
while(!B.over)g.stepSim(1/30);g.showResult(B.res.win,B.res.why);console.log('결과', JSON.stringify(B.res), '마지막 기록', JSON.stringify(B.hist[B.hist.length-1]));
