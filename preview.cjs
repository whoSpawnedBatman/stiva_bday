const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const types={'.html':'text/html; charset=utf-8','.png':'image/png','.mp3':'audio/mpeg','.js':'application/javascript','.css':'text/css'};
const pages={'/':'dist/index.html','/gift':'dist/index.html','/studio':'exports/Stiva-Studio.html'};
http.createServer((req,res)=>{
 const key=req.url.split('?')[0];
 const file=Object.hasOwn(pages,key)?path.join(__dirname,pages[key]):path.join(__dirname,'dist',key.replace(/^\/+/,''));
 if(!fs.existsSync(file)||!fs.statSync(file).isFile())return res.writeHead(404).end();
 const ext=path.extname(file);
 const stat=fs.statSync(file);
 const headers={'Content-Type':types[ext]||'application/octet-stream','Cache-Control':ext==='.html'?'no-store':'public, max-age=86400','Accept-Ranges':'bytes'};
 if(ext==='.mp3'&&req.headers.range){
  const m=/bytes=(\d+)-(\d*)/.exec(req.headers.range);
  if(m){const start=Number(m[1]),end=m[2]?Number(m[2]):stat.size-1;res.writeHead(206,{...headers,'Content-Range':`bytes ${start}-${end}/${stat.size}`,'Content-Length':end-start+1});return fs.createReadStream(file,{start,end}).pipe(res)}
 }
 res.writeHead(200,{...headers,'Content-Length':stat.size});
 fs.createReadStream(file).pipe(res)
}).listen(4173,'127.0.0.1',()=>console.log('Preview http://127.0.0.1:4173/   Timed gift /gift   Editor /studio'));
