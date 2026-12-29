const fs=require('fs'), path=require('path');
const dir=__dirname,read=name=>fs.readFileSync(path.join(dir,name),'utf8');
const out=path.join(dir,'..','exports');fs.mkdirSync(out,{recursive:true});
const config=JSON.parse(read('config.json'));config.letter=read('letter.txt');
const music=path.join(dir,'..','music');
function mp3(name){
 const file=path.join(music,name);
 return fs.existsSync(file)?'data:audio/mpeg;base64,'+fs.readFileSync(file).toString('base64'):'';
}
config.letterSong=mp3('letter.mp3');
config.voice=mp3('voice.mp3');
config.tapes.forEach((t,i)=>{
 const src=mp3('tape-'+(i+1)+'.mp3');
 if(src)t.songs.push({name:t.name,src});
});
console.log('Letter song:',config.letterSong?'embedded':'optional music/letter.mp3 missing');
const safe=o=>JSON.stringify(o).replaceAll('<','\\u003c');
const html=read('structure.html').replace('__STYLE__',()=>read('look.css')+read('celebration.css')).replace('__CAKE__',()=>read('cake.html')).replace('__JS__',()=>read('tape.js')+'\n'+read('show.js')+'\n'+read('bloom.js')+'\n'+read('celebration.js'));
const complete=html.replace(/src="(bg|bouquet|letter)\.png"/g,(_,name)=>'src="data:image/png;base64,'+fs.readFileSync(path.join(dir,name+'.png')).toString('base64')+'"');
const write=(name,txt)=>fs.writeFileSync(path.join(out,name),txt);
const dist=path.join(dir,'..','dist');
fs.mkdirSync(dist,{recursive:true});
// Fast mobile build: keep assets as separate cacheable/streamable files in dist/
const distConfig={...config,letterSong:fs.existsSync(path.join(music,'letter.mp3'))?'music/letter.mp3':'',voice:fs.existsSync(path.join(music,'voice.mp3'))?'music/voice.mp3':''};
distConfig.tapes=config.tapes.map((t,i)=>({...t,songs:fs.existsSync(path.join(music,'tape-'+(i+1)+'.mp3'))?[{name:t.name,src:'music/tape-'+(i+1)+'.mp3'}]:[]}));
for(const img of ['bg.png','bouquet.png','letter.png'])fs.copyFileSync(path.join(dir,img),path.join(dist,img));
const distMusic=path.join(dist,'music');fs.mkdirSync(distMusic,{recursive:true});
for(const f of fs.readdirSync(music)){if(f.endsWith('.mp3'))fs.copyFileSync(path.join(music,f),path.join(distMusic,f))}
fs.writeFileSync(path.join(dist,'index.html'),html.replace('__CONFIG__',()=>safe(distConfig)));
console.log('dist/index.html',fs.statSync(path.join(dist,'index.html')).size,'bytes (fast asset build)');
write('Stiva-Gift.html',complete.replace('__CONFIG__',()=>safe(config)));
write('Stiva-Preview.html',complete.replace('__CONFIG__',()=>safe({...config,preview:'open'})));
write('Stiva-Studio.html',read('editor.html').replace('__DATA__',()=>safe(config)).replace('__TEMPLATE__',()=>safe(complete)));
for(let f of ['Stiva-Studio.html','Stiva-Gift.html']){
 const s=fs.readFileSync(path.join(out,f),'utf8');
 for(let m of s.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)){
   if(m[1].includes('application/json'))JSON.parse(m[2]);else new Function(m[2]);
 }
 console.log(f,s.length)
}
