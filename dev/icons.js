// 앱 아이콘(icon-192.png · icon-512.png) 만들기 — 외부 라이브러리 없이 직접 그려 PNG로 저장
// node dev/icons.js  (저장소 맨 위에 만듦)
const zlib=require('zlib'),fs=require('fs'),path=require('path');
function png(W,H,px){const raw=Buffer.alloc((W*4+1)*H);for(let y=0;y<H;y++){raw[y*(W*4+1)]=0;px.copy(raw,y*(W*4+1)+1,y*W*4,(y+1)*W*4)}
  const crc=b=>{let c=~0;for(const x of b){c^=x;for(let k=0;k<8;k++)c=c&1?(c>>>1)^0xedb88320:c>>>1}return ~c>>>0};
  const chunk=(t,d)=>{const l=Buffer.alloc(4);l.writeUInt32BE(d.length);const td=Buffer.concat([Buffer.from(t),d]);const c=Buffer.alloc(4);c.writeUInt32BE(crc(td));return Buffer.concat([l,td,c])};
  const ih=Buffer.alloc(13);ih.writeUInt32BE(W,0);ih.writeUInt32BE(H,4);ih[8]=8;ih[9]=6;ih[10]=0;ih[11]=0;ih[12]=0;
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',zlib.deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))])}
const inPoly=(x,y,P)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [xi,yi]=P[i],[xj,yj]=P[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c};
const hex=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
function draw(N){const px=Buffer.alloc(N*N*4),SS=4;
  // 모양 (0~1 좌표): 둥근 네모 바탕 → 금 왕관 → 파랑 동그라미 · 빨강 세모 · 노랑 네모
  const crown=[[.2,.5],[.16,.2],[.33,.36],[.5,.12],[.67,.36],[.84,.2],[.8,.5]];
  const layers=[
    [(x,y)=>{const r=.18,dx=Math.max(0,Math.abs(x-.5)-(.5-r)),dy=Math.max(0,Math.abs(y-.5)-(.5-r));return dx*dx+dy*dy<=r*r},(x,y)=>{const t=y;return [20+t*10,30+t*8,48-t*18]}],
    [(x,y)=>inPoly(x,y,crown)||(x>=.2&&x<=.8&&y>=.5&&y<=.58),()=>hex('#ffc83d')],
    [(x,y)=>(x-.3)**2+(y-.75)**2<=.13**2,()=>hex('#3b7ddd')],
    [(x,y)=>inPoly(x,y,[[.5,.6],[.65,.88],[.35,.88]]),()=>hex('#e0483e')],
    [(x,y)=>x>=.6&&x<=.82&&y>=.64&&y<=.86,()=>hex('#ffd34d')]];
  for(let py=0;py<N;py++)for(let pxl=0;pxl<N;pxl++){let r=0,g=0,b=0,a=0;
    for(let sy=0;sy<SS;sy++)for(let sx=0;sx<SS;sx++){const x=(pxl+(sx+.5)/SS)/N,y=(py+(sy+.5)/SS)/N;let col=null;
      for(const [hit,c] of layers)if(hit(x,y))col=c(x,y);if(col){r+=col[0];g+=col[1];b+=col[2];a+=255}}
    const n=SS*SS,o=(py*N+pxl)*4,k=a?255/a:0;px[o]=Math.round(r*k);px[o+1]=Math.round(g*k);px[o+2]=Math.round(b*k);px[o+3]=Math.round(a/n)}
  return png(N,N,px)}
for(const n of [192,512])fs.writeFileSync(path.join(__dirname,'..','icon-'+n+'.png'),draw(n));
console.log('icons ok');
