// 전투 계산 워커가 예전 방식(화면 스레드)과 똑같이 계산하는지 브라우저에서 확인
// 사용: node dev/serve.js 로 연 게임 페이지의 개발자 도구 콘솔에 이 파일 내용을 붙여넣고
//       await workerCheck('/.tmp/저장파일.json', [30,47,60])
// 같은 난수로 워커와 화면 스레드에서 각각 끝까지 돌려, 모든 병사의 위치·체력이 같으면 same:true
async function workerCheck(saveUrl,stages){
  const LCG="var __s=12345;Math.random=function(){__s=(Math.imul(__s,1664525)+1013904223)>>>0;return __s/4294967296};";
  const hashU=U=>{let h=2166136261;const b=new Uint8Array(U.buffer);for(let i=0;i<b.length;i++){h^=b[i];h=Math.imul(h,16777619)>>>0}return h};
  const d=await fetch(saveUrl).then(r=>r.json()),out=[],on0=SIM.on;
  for(const stage of stages){
    applySave(d);B=null;S.stage=stage;S.sd=null;ensureStage();goTo(2);quickReady();autoPlan();
    SIM.on=false;startBattle();B.paused=true;   // 기다리는 동안 화면 루프가 계산하지 않게
    const Bc=structuredClone(B);Bc.paused=false;const Fc=structuredClone(Object.assign({},F,{flow:new Map(),wideM:null,sat:null}));
    const w=new Worker(URL.createObjectURL(new Blob([LCG,SIM_SHIM,SIM_SRC,'\n;simWorkerMain();\n'],{type:'text/javascript'})));
    const wr=await new Promise(res=>{w.onmessage=e=>{if(e.data.t==='snap'&&e.data.over)res(e.data)};w.postMessage({t:'start',gen:1,F:Fc,B:Bc,stage,ctl:{speed:1,paused:false,skip:true}})});w.terminate();
    let s=12345;const orig=Math.random;Math.random=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
    while(!B.over)stepSim(1/30);Math.random=orig;
    const U=new Float32Array(B.units.length*6);B.units.forEach((u,i)=>{const o=i*6;U[o]=u.x;U[o+1]=u.y;U[o+2]=u.hp;U[o+3]=u.flash;U[o+4]=u.face;U[o+5]=u.alive?1:0});
    out.push({stage,same:hashU(wr.U)===hashU(U)&&JSON.stringify(wr.res)===JSON.stringify(B.res),time:B.time.toFixed(2)});
    B.resultShown=true;B=null;$('#modal').classList.add('hidden');
  }
  SIM.on=on0;console.table(out);return out;
}
