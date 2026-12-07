process.on('unhandledRejection',e=>{if(!(e&&e.code==='ERR_UNSUPPORTED_ESM_URL_SCHEME'))console.error(e)}); // Firebase SDK(https) import는 Node에서 실패 — 무시
const fs=require('fs');
const html=fs.readFileSync(process.argv[2],'utf8');
const code=html.split('<script>')[1].split('</script>')[0];
const el=()=>new Proxy(function(){},{get:(t,k)=>k==='getContext'?()=>new Proxy({}, {get:(t2,k2)=>k2==='measureText'?()=>({width:10}):()=>{} ,set:()=>true}):k==='classList'?{add(){},remove(){},toggle(){},contains(){return false}}:k==='style'?{}:k==='clientWidth'?1000:k==='clientHeight'?600:k==='addEventListener'?()=>{}:k==='getBoundingClientRect'?()=>({left:0,top:0}):el(),set:()=>true,apply:()=>el()});
global.document={querySelector:()=>el(),createElement:()=>el(),activeElement:{tagName:'BODY'}};
global.window={addEventListener(){},devicePixelRatio:1};
global.localStorage={getItem:()=>null,setItem(){}};
global.requestAnimationFrame=()=>{};global.setInterval=()=>{};global.performance={now:()=>0};global.confirm=()=>true;
const fn=new Function(code+'\n;return {get S(){return S},get B(){return B},get F(){return F},get PV(){return PV},startPvp,endPvp,openPvp,openRanking,armySnap,mirrorArmy,fairGhost,pvpShopInfo,pvpBar,saveData,newGame,buildField,ensureStage,rankSt,isUnlocked,unlockAt,panelShop,enemyArmy,MAX_STAGE,saveData,applySave,ACH,autoDeploy,startBattle,stepSim,sumc,mkSquad,splitSquad,afterFormChange,relocateNear,findNear,validPlace,formation,idleMoneyWarn,blockedCircle,mkCamp,validCamp,campBand,rebuildCampMaps,afterCampChange,validPlace,showResult,separate,buildGrid,terrainPush,think,updSquads,lineClear,moveTo,deployXRange,planEnemy,squadCenter,panelShop,panelSquads,panelCamps,panelPlan,panelBattle,draw,act,goTo,setEdit:v=>{editMode=v},setS:v=>{S=v},saveData,applySave,trumpet,smartForm,enlist,autoCamps,quickReady,autoPlan,deploySmart,squadRole,planSquads,poolCounts,get storageOK(){return storageOK},rankOf,presetSave,presetLoad,claimDaily,openProfile,openGuide,openLogin,titleBottom,checkAch,recordBattle,isBoss,stageBase,crownHp,get TT(){return TT},RANKS,ACH,showTitle,hideTitle,get TIME_LIMIT(){return TIME_LIMIT}};');
global.G=fn();
require(require("path").resolve(process.argv[3]));
