const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const pages={'/':'exports/Stiva-Preview.html','/gift':'dist/index.html','/studio':'exports/Stiva-Studio.html'};
http.createServer((req,res)=>{
 const key=req.url.split('?')[0];
 if(!Object.hasOwn(pages,key))return res.writeHead(404).end();
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});
 fs.createReadStream(path.join(__dirname,pages[key])).pipe(res)
}).listen(4173,'127.0.0.1',()=>console.log('Preview http://127.0.0.1:4173/   Timed gift /gift   Editor /studio'));
