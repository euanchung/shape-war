// 지형 검사: 스테이지 1~300의 전쟁터를 만들어 봄 — 바이옴, 새 지형이 열리는 스테이지에 꼭 나오는지, 지형끼리 겹치지 않는지(2칸 띄움),
// 양쪽이 이어져 있는지, 성 모양·수비대, 만드는 데 걸린 시간 (새 게임 상태로: node dev/harness.js index.html dev/tterrain.js, 범위는 A=1 Z=300)
const g=G;global.setTimeout=()=>0;g.newGame();
const t0=Date.now(),bio={},bad=[],shapes={},gar=[];let maxMs=0,touch=0,miss=[];
const A=+(process.env.A||1),Z=+(process.env.Z||300);
for(let st=A;st<=Z;st++){g.S.stage=st;g.S.sd=null;const t1=Date.now();g.ensureStage();const F=g.F,ms=Date.now()-t1;if(ms>maxMs)maxMs=ms;
  bio[F.bio]=(bio[F.bio]||0)+1;
  if(!g.connected())bad.push(st+':끊김');
  const nw=g.TERR_NEW.find(o=>o.at===st);if(nw&&!F.kinds.includes(nw.k))miss.push(st+':'+nw.k+'('+F.bio+')');
  // 서로 다른 지형이 맞닿은 곳 (강·길끼리, 성 수비대 칸 제외)
  const {cols,rows,T}=F;let tc=0;
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const t=T[x+y*cols];if(!t||t===6)continue;
    for(const [dx,dy] of [[1,0],[0,1]]){const nx=x+dx,ny=y+dy;if(nx>=cols||ny>=rows)continue;const u=T[nx+ny*cols];
      if(u&&u!==t&&u!==6&&!((t===8||t===13)&&(u===8||u===13)))tc++}}
  if(tc)touch++;
  for(const k of F.castles){if(k.crown)continue;const n=k.rects.length;shapes[n]=(shapes[n]||0)+1;gar.push(k.gar.length+':'+k.gar.map(q=>q.t).join(','))}
}
console.log('stages',A,'-',Z,'ms',Date.now()-t0,'max per stage',maxMs);
console.log('biomes',JSON.stringify(bio));
console.log('castle rect counts',JSON.stringify(shapes),'sample garrisons',gar.slice(0,3).join(' | '),gar.slice(-2).join(' | '));
console.log('touching stages',touch,'not connected',bad.length?bad.join(' '):'none','missing new terrain',miss.length?miss.join(' '):'none');
let sched='';let prev='';for(let st=1;st<=300;st++){const b=g.biomeOf(st);if(b!==prev){sched+=st+':'+b+' ';prev=b}}console.log('schedule',sched);
