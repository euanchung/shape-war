// 개발용: 이 폴더를 http://localhost:8123 으로 보여 주는 아주 작은 서버 (node dev/serve.js)
const http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),port=+process.env.PORT||8123;
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.md':'text/plain; charset=utf-8'};
http.createServer((req,res)=>{let p=decodeURIComponent(req.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';
  const f=path.join(root,p);if(!f.startsWith(root)){res.writeHead(403);return res.end()}
  fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);return res.end('not found')}res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b)})
}).listen(port,'127.0.0.1',()=>console.log('http://localhost:'+port));
