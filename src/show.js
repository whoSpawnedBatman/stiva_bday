'use strict';
const cfg=JSON.parse(document.getElementById('settings').textContent);
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const icon=id=>'<svg class="ico" aria-hidden="true" viewBox="'+(id==='tape'?'0 0 32 24':'0 0 24 24')+'"><use href="#ic-'+id+'"/></svg>';
const audio=$('#audio'),voice=$('#voice'),popup=$('#popup'),content=$('#content'),intro=$('#intro');
const tapes=cfg.tapes,queue=tapes.flatMap((t,i)=>t.songs.map(song=>({...song,tape:i})));
const card=$('#tapeMount'),colour=['#ef9ba4','#a09ed5','#86bdbb','#d694bd','#e5ae72','#c8b7d9'];
const reduce=false;
let opened=false,scene='intro',timer,current=-1,muted=false,ctx,chn=0,started=false,blown=false,keepAudio=false,bad=0;
function shape(node,txt,cl){const el=document.createElement(node);if(txt!=null)el.textContent=txt;if(cl)el.className=cl;return el}
function put(...nodes){content.append(...nodes)}
function btn(txt,fn,c='primary'){const b=shape('button',txt,c);b.onclick=fn;return b}
function note(txt){const msg=$('#toast');msg.textContent=txt;msg.hidden=false;clearTimeout(chn);chn=setTimeout(()=>msg.hidden=true,4500)}
function reveal(){if(!popup.open)popup.showModal()}
function clear(){content.replaceChildren()}
function later(fn,delay){const mark=epoch;setTimeout(()=>{if(mark===epoch)fn()},reduce?0:delay)}
let epoch=0;
const title=n=>String(n+1).padStart(2,'0');
const paint=(n,side)=>cassette(title(n),side,'Tape '+title(n),colour[n]);
all('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon));
card.innerHTML=cassette('01','A','For Stiva');
if(cfg.voice){voice.src=cfg.voice;$('#voiceTape').innerHTML=cassette('♡','B','Just us','#c384a5')}
$('#bouquet').append($('#flowers').cloneNode(false));$('#bouquet img').removeAttribute('id');
for(let i=0;i<42;i++){
 const p=shape('b');p.style.cssText='left:'+Math.random()*98+'%;top:'+Math.random()*99+'%;animation-delay:-'+Math.random()*11+'s;animation-duration:'+(4+Math.random()*7)+'s';$('#air').append(p)
}
const unseal=Date.parse('2026-12-29T00:00:00Z');
let preludeDone=false,preludeStarted=false;
function finishPrelude(){
 if(preludeDone)return;
 preludeDone=true;
 openMusic(true);
 const p=$('#prelude');
 if(!p||p.hidden)return;
 p.classList.add('fade-out');
 setTimeout(()=>{p.hidden=true;p.classList.remove('fade-out')},850);
}
function runPrelude(){
 if(preludeStarted||preludeDone)return;
 preludeStarted=true;
 const p=$('#prelude'),num=$('#preludeClock b'),msg=$('#preludeMsg');
 if(!p){preludeDone=true;return}
 p.hidden=false;
 let step=3;
 num.textContent='0'+step;
 const fast=setInterval(()=>{
  step--;
  num.classList.remove('pop');void num.offsetWidth;num.classList.add('pop');
  num.textContent='0'+Math.max(0,step);
  if(step<=0){
   clearInterval(fast);
   setTimeout(()=>{
    $('#preludeClock').hidden=true;
    msg.hidden=false;
    msg.classList.add('show');
    const auto=setTimeout(finishPrelude,2800);
    p.addEventListener('click',()=>{clearTimeout(auto);finishPrelude()},{once:true});
   },360);
  }
 },420);
}
function unlockNow(){
 opened=true;
 const lock=$('#lock');if(lock)lock.hidden=true;
 $('#unlocked').hidden=false;$('nav').hidden=false;
 if(queue.length)$('#tip').textContent='Headphones on, birthday girl.';
 runPrelude();
}
unlockNow();
function clickFx(duration=.09){
 if(muted)return;
 try{
 const ac=ctx??=new (window.AudioContext||window.webkitAudioContext)();ac.resume();
 const n=Math.round(ac.sampleRate*duration),buf=ac.createBuffer(1,n,ac.sampleRate),v=buf.getChannelData(0);
 let prev=0;for(let i=0;i<n;i++){prev=.63*prev+.37*(Math.random()*2-1);v[i]=prev*.34*Math.exp(-6*(i%n)/n)}
 let src=ac.createBufferSource();src.buffer=buf;src.connect(ac.destination);src.start()
 }catch{}
}
function sound(){
 $('#sound').innerHTML=icon(muted?'mute':'vol');
 $('#sound').setAttribute('aria-label',muted?'Unmute':'Mute');
 audio.muted=voice.muted=muted;
 if(letterMusic)letterMusic.muted=muted
}
$('#sound').onclick=()=>{muted=!muted;sound();clickFx()};
function playing(){
 const active=!audio.paused;
 document.body.classList.toggle('running',active||!voice.paused||(!queue.length&&started&&scene==='intro'));
 $('#toggle').innerHTML=icon(active?'pause':'play');
 $('#toggle').setAttribute('aria-label',active?'Pause':'Play')
}
let fade=1;
function volume(){audio.volume=fade*Number($('#volume').value)/100}
function fadeIn(){
 if(fade>=1)return;
 const start=performance.now();
 function rise(now){
  if(audio.paused||fade>=1){fade=1;volume();return}
  fade=Math.min(1,Math.max(0,(now-start)/1400));volume();
  if(fade<1)requestAnimationFrame(rise)
 }
 requestAnimationFrame(rise)
}
$('#volume').oninput=()=>{if(muted){muted=false;sound()}volume()};
function play(){
 if(!voice.paused)voice.pause();
 audio.play().catch(e=>{if(e.name==='NotAllowedError')note('Tap play to start the music.');playing()})
}
function loadTrack(n){
 if(!queue.length)return;
 current=(n+queue.length)%queue.length;
 const s=queue[current];audio.src=s.src;audio.muted=muted;volume();$('#now').textContent=s.name||tapes[s.tape].name;$('#seek').value=0;
 $('#player').hidden=false;document.body.classList.add('playlist');
 if(started||scene!=='intro')card.innerHTML=paint(s.tape,'A');
 play()
}
audio.onplay=playing;audio.onpause=playing;audio.onplaying=()=>{bad=0;playing();fadeIn()};
audio.onended=()=>loadTrack(current+1);
audio.onerror=()=>{if(!audio.getAttribute('src'))return;if(++bad<queue.length)loadTrack(current+1);else{bad=0;note('This browser couldn’t play the audio. You can keep exploring.')}};
audio.ontimeupdate=()=>{if(audio.duration)$('#seek').value=1000*audio.currentTime/audio.duration};
$('#seek').oninput=e=>{if(isFinite(audio.duration))audio.currentTime=audio.duration*e.target.value/1000};
$('#toggle').onclick=()=>audio.paused?play():audio.pause();
$('#next').onclick=()=>loadTrack(current+1);
voice.onplay=()=>{keepAudio=!audio.paused;audio.pause();playing()};
voice.onpause=playing;voice.onended=()=>{if(keepAudio)play();keepAudio=false;playing()};
voice.onerror=()=>{if(cfg.voice)note('This voice note couldn’t play here. Try a different browser.')};
let letterMusic,letterGain,restoreTape=false,letterStarted=false,letterFadeDone=false,lastSave=0;
const unlockEvents=['pointerdown','keydown'];
const SONG_TIME_KEY='stiva-letter-time';
function saveSongTime(){
 try{if(letterMusic&&isFinite(letterMusic.currentTime)&&letterMusic.currentTime>0)sessionStorage.setItem(SONG_TIME_KEY,String(letterMusic.currentTime))}catch{}
}
function loadSongTime(){
 try{const t=parseFloat(sessionStorage.getItem(SONG_TIME_KEY)||'0');return isFinite(t)&&t>0?t:0}catch{return 0}
}
function fadeLetterGain(){
 if(!ctx||!letterGain||ctx.state!=='running')return;
 if(letterFadeDone)return;
 letterFadeDone=true;
 const now=ctx.currentTime;
 letterGain.gain.cancelScheduledValues(now);
 letterGain.gain.setValueAtTime(0,now);
 letterGain.gain.linearRampToValueAtTime(.4,now+(loadSongTime()>0?1.5:4));
}
function removeUnlock(){unlockEvents.forEach(ev=>window.removeEventListener(ev,tryAutoMusic))}
function tryAutoMusic(){
 if(ctx&&ctx.state==='suspended')ctx.resume().then(()=>{if(letterMusic&&!letterMusic.paused){letterStarted=true;fadeLetterGain();removeUnlock()}}).catch(()=>{});
 if(!letterMusic||letterMusic.paused||!letterStarted)openMusic(true);
}
function openMusic(silent=false){
 if(!cfg.letterSong)return;
 $('#player').hidden=true;
 try{
  ctx??=new (window.AudioContext||window.webkitAudioContext)();
  if(ctx.state==='suspended'){
   ctx.resume().then(()=>{if(letterMusic&&!letterMusic.paused){letterStarted=true;fadeLetterGain();removeUnlock()}}).catch(()=>{});
  }
  if(letterMusic&&!letterMusic.paused){
   if(ctx.state==='running'){letterStarted=true;fadeLetterGain();removeUnlock()}
   return;
  }
  restoreTape=!audio.paused;
  audio.pause();
  if(!letterMusic){
   letterMusic=new Audio(cfg.letterSong);
   letterMusic.loop=true;
   letterGain=ctx.createGain();
   letterGain.gain.value=0;
   ctx.createMediaElementSource(letterMusic).connect(letterGain).connect(ctx.destination);
   letterMusic.onplaying=()=>{
    if(ctx.state==='running'){letterStarted=true;fadeLetterGain();removeUnlock()}
   };
   letterMusic.ontimeupdate=()=>{
    const now=Date.now();
    if(now-lastSave>1000){lastSave=now;saveSongTime()}
   };
   const saved=loadSongTime();
   if(saved>0){
    const seek=()=>{try{if(isFinite(letterMusic.duration)&&saved<letterMusic.duration)letterMusic.currentTime=saved}catch{}};
    if(letterMusic.readyState>=1)seek();else letterMusic.addEventListener('loadedmetadata',seek,{once:true});
   }
  }
  letterMusic.muted=muted;
  letterMusic.play().then(()=>{
   if(ctx.state==='running'){letterStarted=true;fadeLetterGain();removeUnlock()}
  }).catch(e=>{if(!silent&&e?.name!=='NotAllowedError')note('This browser couldn’t play the letter music.')});
 }catch{if(!silent)note('Letter music is unavailable in this browser.')}
}
if(cfg.letterSong){
 unlockEvents.forEach(ev=>window.addEventListener(ev,tryAutoMusic,{passive:true}));
 window.addEventListener('pagehide',saveSongTime);
 window.addEventListener('beforeunload',saveSongTime);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)saveSongTime();else if(letterMusic&&!letterMusic.paused&&ctx&&ctx.state==='suspended')tryAutoMusic()});
 openMusic(true);
}
function go(to){
 if(!opened)return;
 if(popup.open)popup.close();epoch++;stopListening();stopShow();
 if(scene==='secret'&&to!=='secret'){voice.pause();if(keepAudio)play();keepAudio=false}
 scene=to;
 for(let e of all('main>section'))e.hidden=e.id!==to;
 document.body.classList.toggle('story',to!=='intro');
 if(to==='intro'){
  started=false;intro.classList.remove('loaded');$('#greeting').hidden=true;$('#unlocked').hidden=false;
  card.innerHTML=cassette('01','A','For Stiva');$('#start').disabled=false;audio.pause();current=-1;
  $('#player').hidden=true;document.body.classList.remove('playlist')
 }
 if(to==='wish'){blown=false;$('#cake').classList.remove('out');$('#blow').textContent='Blow out the candle';$('#micHint').textContent='Optional · Sound stays on this device.'}
 if(to==='end')burst();
 playing();window.scrollTo(0,0);
 const h=$('#'+to+' h2')||$('h1');h.tabIndex=-1;h.focus({preventScroll:true})
}
all('[data-go]').forEach(b=>b.onclick=()=>{clickFx();go(b.dataset.go)});
$('#start').onclick=()=>{
 if(!opened||started)return;
 clickFx();$('#start').disabled=true;started=true;
 intro.classList.add('loaded');$('#unlocked').hidden=true;
 if(queue.length){fade=.04;loadTrack(0)}
 else if(cfg.letterSong)openMusic(true);
 playing();later(()=>clickFx(.16),625);
 later(()=>{$('#greeting').hidden=false;celebrate();},940);
};
$('#close').onclick=()=>popup.close();
popup.onclose=()=>{destroySpotifyControllers();popup.classList.remove('tape-modal','gold-tape');clear()};
popup.onclick=e=>{if(e.target===popup){const r=popup.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)popup.close()}};
$('#menu').onclick=()=>{
 clear();put(shape('h3','Chapters'));
 const map={intro:'Press play',garden:'The lily garden',shelf:'The mixtapes',wish:'Make a wish',envelope:'Your letter',...(cfg.voice?{secret:'A hidden track'}:{}),end:'Your bouquet'};
 Object.entries(map).forEach(([id,t])=>put(btn(t,()=>go(id),'chapter')));reveal()
};
const read=new Set(),coords=[[29,29],[75,35],[49,51],[25,73],[70,76]];
function progress(){$('#progress').textContent=read.size===5?'All five notes found ♡':read.size+' of 5 notes opened'}
progress();
cfg.notes.forEach((n,i)=>{
 let b=btn('',()=>openBud(i,b),'bud');b.setAttribute('aria-label',n[0]);b.style.left=coords[i][0]+'%';b.style.top=coords[i][1]+'%';$('#buds').append(b)
});
function openBud(i,b){
 clickFx(.24);read.add(i);b.classList.add('read');progress();clear();
 put(shape('h3',cfg.notes[i][0]),shape('p',cfg.notes[i][1],'copy'),btn('Back to the garden',()=>popup.close()));reveal()
}
let spotifyApi=null,spotifyApiWaiters=[],spotifyApiLoading=false;
let spotifyControllers=[],activeSpotify=new Set(),spotifyPausedBg=false,tapeSession=0;
function pauseBgForSpotify(){
 if(letterMusic&&!letterMusic.paused){
  spotifyPausedBg=true;
  saveSongTime();
  letterMusic.pause();
 }
}
function resumeBgAfterSpotify(){
 if(spotifyPausedBg&&activeSpotify.size===0){
  spotifyPausedBg=false;
  if(voice.paused)openMusic(true);
 }
}
function destroySpotifyControllers(){
 tapeSession++;
 spotifyControllers.forEach(c=>{try{c.destroy?.()}catch{}});
 spotifyControllers=[];
 activeSpotify.clear();
 resumeBgAfterSpotify();
}
function loadSpotifyApi(cb){
 if(spotifyApi){cb(spotifyApi);return}
 spotifyApiWaiters.push(cb);
 if(spotifyApiLoading)return;
 spotifyApiLoading=true;
 const prev=window.onSpotifyIframeApiReady;
 window.onSpotifyIframeApiReady=API=>{
  spotifyApi=API;
  if(typeof prev==='function')try{prev(API)}catch{}
  const list=spotifyApiWaiters.splice(0);
  list.forEach(fn=>fn(API));
 };
 const s=document.createElement('script');
 s.src='https://open.spotify.com/embed/iframe-api/v1';
 s.async=true;
 document.head.appendChild(s);
}
loadSpotifyApi(()=>{});
function spotifyTrackId(raw){
 if(!raw||typeof raw!=='string')return '';
 const s=raw.trim();
 if(!s)return '';
 const uri=s.match(/^spotify:track:([A-Za-z0-9]{15,30})$/i);
 if(uri)return uri[1];
 try{
  const u=new URL(s);
  if(u.hostname!=='open.spotify.com'&&u.hostname!=='play.spotify.com')return '';
  const m=u.pathname.match(/^\/(?:intl-[a-z-]+\/)?(?:embed\/)?track\/([A-Za-z0-9]{15,30})\/?$/i);
  return m?m[1]:'';
 }catch{return ''}
}
function spotifyEmbedUrl(raw){
 const id=spotifyTrackId(raw);
 return id?'https://open.spotify.com/embed/track/'+id+'?utm_source=generator&theme=0':'';
}
function tapeInfo(i){
 destroySpotifyControllers();
 const mySession=tapeSession;
 clear();clickFx();
 audio.pause();
 popup.classList.add('tape-modal');
 popup.classList.toggle('gold-tape',i===5);
 const tape=tapes[i];
 const flip=shape('div',null,'flip-card');flip.id='detailTape';
 const inner=shape('div',null,'flip-inner');
 const front=shape('div',null,'flip-face flip-front');front.innerHTML=paint(i,'A');
 const back=shape('div',null,'flip-face flip-back');back.innerHTML=paint(i,'B');
 inner.append(front,back);flip.append(inner);
 const heading=shape('h3',tape.name,'tape-title');
 const copy=shape('p',tape.note,'copy tape-note');
 put(flip,heading,copy);
 const tracks=Array.isArray(tape.tracks)?tape.tracks:[];
 if(tracks.length){
  const list=shape('div',null,'tape-players');
  for(const track of tracks){
   const id=spotifyTrackId(track?.url);
   const embed=id?'https://open.spotify.com/embed/track/'+id+'?utm_source=generator&theme=0':'';
   if(id){
    const holder=shape('div',null,'spotify-slot');
    list.append(holder);
    const mountFallback=()=>{
     if(mySession!==tapeSession||holder.childElementCount)return;
     const frame=document.createElement('iframe');
     frame.className='spotify-embed';
     frame.src=embed;
     frame.width='100%';
     frame.height='152';
     frame.title=track.title||tape.name;
     frame.loading='lazy';
     frame.allow='encrypted-media; fullscreen; picture-in-picture';
     holder.append(frame);
    };
    const mountApi=API=>{
     if(mySession!==tapeSession)return;
     holder.replaceChildren();
     API.createController(holder,{uri:'spotify:track:'+id,width:'100%',height:152,theme:0},controller=>{
      if(mySession!==tapeSession){try{controller.destroy?.()}catch{}return}
      spotifyControllers.push(controller);
      const iframe=holder.querySelector('iframe');
      if(iframe){iframe.className='spotify-embed';iframe.title=track.title||tape.name;iframe.allow='encrypted-media; fullscreen; picture-in-picture'}
      controller.addListener('playback_update',e=>{
       if(mySession!==tapeSession)return;
       const paused=e?.data?.isPaused;
       if(paused===false){
        activeSpotify.add(id);
        spotifyControllers.forEach(other=>{if(other!==controller)try{other.pause?.()}catch{}});
        pauseBgForSpotify();
       }else if(paused===true){
        activeSpotify.delete(id);
        if(activeSpotify.size===0)resumeBgAfterSpotify();
       }
      });
     });
    };
    if(spotifyApi){
     mountApi(spotifyApi);
    }else{
     mountFallback();
     loadSpotifyApi(API=>{if(mySession===tapeSession)mountApi(API)});
    }
   }else{
    const slot=shape('div',null,'spotify-placeholder');
    slot.append(shape('span',track?.title||tape.name,'track-name'));
    slot.append(shape('small','Spotify track link pending'));
    list.append(slot);
   }
  }
  put(list);
 }
 queue.forEach((s,j)=>{if(s.tape===i)put(btn('▷  '+s.name,()=>{loadTrack(j);popup.close()},'chapter'))});
 put(btn('Back to the tapes',()=>popup.close(),'link'));
 reveal();
 requestAnimationFrame(()=>requestAnimationFrame(()=>flip.classList.add('is-flipped')));
}
tapes.forEach((t,i)=>{let b=btn('',()=>tapeInfo(i),'');b.innerHTML=paint(i,'A');b.append(shape('span',t.name));$('#collection').append(b)});
$('#library').onclick=()=>go('shelf');
function burst(){
 if(reduce)return;
 for(let i=0;i<52;i++){
 const p=shape('b',i%4?'✦':'♥');
 p.style.cssText='left:'+Math.random()*100+'%;font-size:'+(10+Math.random()*17)+'px;--x:'+(Math.random()*24-12)+'vw;--r:'+Math.random()*680+'deg;color:'+['#ffbbbb','#fff0de','#ffc777','#ed92a3'][i%4]+';animation-duration:'+(2.3+Math.random()*1.9)+'s;animation-delay:'+Math.random()*.8+'s';
 p.onanimationend=()=>p.remove();$('#confetti').append(p)
 }
}
for(let i=0;i<10;i++){
 const t=Math.PI*2*i/10,x=180+97*Math.cos(t),y=158+25*Math.sin(t);
 $('#berries').insertAdjacentHTML('beforeend','<g transform="translate('+x+' '+y+')"><path d="M0 0q-3-12 7-18" fill="none"/><circle r="10" fill="#d92748"/><circle cx="-3" cy="-3" r="2.5" stroke="none" fill="#ffa9b6"/></g>')
}
let stream=null,watch=0,deadline=0,request=0,listen=false,micResume=false;
function stopListening(){
 request++;listen=false;
 if(stream)stream.getTracks().forEach(t=>t.stop());
 stream=null;cancelAnimationFrame(watch);clearTimeout(deadline);
 $('#mic').textContent='Blow into your microphone';
 if(micResume)play();micResume=false
}
window.addEventListener('pagehide',()=>{micResume=false;stopListening()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&listen){stopListening();$('#micHint').textContent='Microphone off.'}});
$('#mic').onclick=async()=>{
 if(blown)return;
 if(listen){stopListening();$('#micHint').textContent='Microphone off.';return}
 listen=true;const key=++request;
 try{
 $('#mic').textContent='Cancel microphone';$('#micHint').textContent='Waiting for microphone permission…';
 const ac=ctx??=new (window.AudioContext||window.webkitAudioContext)();await ac.resume();
 if(key!==request)return;
 const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
 if(request!==key||scene!=='wish'||blown){s.getTracks().forEach(t=>t.stop());return}
 stream=s;micResume=!audio.paused;audio.pause();
 await ac.resume();
 const a=ac.createAnalyser();a.fftSize=1024;a.smoothingTimeConstant=.35;
 ac.createMediaStreamSource(stream).connect(a);
 const v=new Uint8Array(a.fftSize),f=new Uint8Array(a.frequencyBinCount);
 let count=0,frames=0,baseSum=0,base=2.5;
 $('#micHint').textContent='Blow gently near your phone’s mic…';
 deadline=setTimeout(()=>{stopListening();$('#micHint').textContent='Didn’t catch a blow — try again or tap the candle.'},20000);
 function check(){
  if(!stream)return;
  a.getByteTimeDomainData(v);
  let sum=0;for(let b of v)sum+=(b-128)**2;
  const rms=Math.sqrt(sum/v.length);
  a.getByteFrequencyData(f);
  let low=0;for(let i=0;i<16;i++)low+=f[i];
  const lowAvg=low/16;
  frames++;
  if(frames<=12){baseSum+=rms;base=Math.max(1.8,baseSum/frames);watch=requestAnimationFrame(check);return}
  const threshold=Math.max(3.8,base*2.1);
  const hit=rms>threshold||(rms>base*1.5&&lowAvg>45);
  count=hit?count+1:Math.max(0,count-1);
  if(count>=4)extinguish();else watch=requestAnimationFrame(check)
 }
 check()
 }catch{if(key===request){stopListening();$('#micHint').textContent='Microphone unavailable. Tap the candle instead.'}}
};
function extinguish(){
 if(blown)return;blown=true;stopListening();clickFx(.85);$('#cake').classList.add('out');
 $('#blow').textContent='Wish sent ♡';$('#micHint').textContent='';burst();later(()=>go('envelope'),1600)
}
$('#cake').onclick=$('#blow').onclick=extinguish;
$('#openSeal').onclick=$('#openLetter').onclick=()=>{clickFx(.45);go('letter')};
const paragraphs=cfg.letter.trim().split(/\r?\n\s*\r?\n/);
$('#salutation').textContent=paragraphs.shift();
for(const line of paragraphs) $('#words').append(shape('p',line.trim()));
$('#last').onclick=()=>go(cfg.voice?'secret':'end');
$('#save').onclick=async()=>{
 try{
 await Promise.all([$('#flowers').decode(),$('#landscape').decode()]);
 const c=shape('canvas');c.width=1080;c.height=1600;const g=c.getContext('2d');
 g.fillStyle='#14122d';g.fillRect(0,0,1080,1600);
 g.drawImage($('#landscape'),-655,0,2390,1600);
 g.fillStyle='#100b225e';g.fillRect(0,0,1080,1600);g.strokeStyle='#ffd7ad';g.lineWidth=2;g.strokeRect(42,42,996,1516);
 g.textAlign='center';g.fillStyle='#ffdcaf';g.font='30px Georgia,serif';g.fillText('2 9   D E C E M B E R   2 0 2 6',540,145);
 g.font='italic 90px Georgia,serif';g.fillStyle='#ffdfd3';g.fillText('For Stiva ♡',540,290);
 g.drawImage($('#flowers'),156,343,768,960);
 g.fillStyle='#fff3e2';g.font='italic 49px Georgia,serif';g.fillText('Until I can give you real ones.',540,1400);
 g.font='36px Georgia,serif';g.fillText('Happy birthday, Stiva.',540,1480);
 const image=shape('img');image.id='postcard';image.src=c.toDataURL('image/png');image.alt='Your birthday bouquet';
 const a=shape('a','Download image','primary');a.href=image.src;a.download='Lilies-for-Stiva.png';
 clear();put(image,a,shape('p','You can also press and hold the image to save it.','tiny'));reveal()
 }catch{note('Open the single-file gift in your browser to save the bouquet.')}
};
