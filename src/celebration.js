let showFrame=0,skyShow;
function stopShow(){
 cancelAnimationFrame(showFrame);
 if(skyShow)skyShow.remove();
 skyShow=null;
}
function celebrate(){
 stopShow();
 if(reduce||typeof requestAnimationFrame!=='function')return;
 const canvas=skyShow=shape('canvas');
 canvas.id='skyShow';canvas.setAttribute('aria-hidden','true');
 intro.append(canvas);
 const g=canvas.getContext('2d');
 if(!g)return;
 const colors=['#ffe6a9','#ff9fae','#ffe8db','#d7bcff','#ffc074'];
 let w,h,start,previous,step=0;
 const sparks=[],random=Math.random;
 const resize=()=>{
  const d=Math.min(window.devicePixelRatio||1,2);
  w=window.innerWidth;h=window.innerHeight;
  canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);
  g.setTransform(d,0,0,d,0,0);
 };
 resize();
 const cues=[[0,.14,.29,0],[.43,.85,.23,1],[1.26,.09,.54,3],[1.75,.91,.50,0],[2.1,.50,.14,2],[2.4,.16,.18,1],[2.5,.83,.17,0],[3.8,.12,.42,0],[4.3,.88,.36,1]];
 function bloom(x,y,c){
  const n=w<560?39:68;
  for(let i=0;i<n;i++){
   const a=2*Math.PI*i/n+random()*.03;
   const speed=Math.min(w*.42,h*.31)*(i%3===0?.45:.82+random()*.25);
   sparks.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life:1+random()*.8,t:0,color:colors[i%6?c:2],phase:a})
  }
 }
 function petals(){
  for(let i=0;i<(w<560?46:80);i++){
   const side=i%2?1:-1;
   sparks.push({x:side>0?0:w,y:h*(.56+random()*.26),vx:side*w*(.065+random()*.27),vy:-h*(.37+random()*.58),life:2.6+random()*1.6,t:0,phase:i*1.1,color:colors[i%5],petal:true})
  }
 }
 function draw(now){
  if(canvas!==skyShow)return;
  if(w!==window.innerWidth||h!==window.innerHeight)resize();
  if(start===undefined)start=previous=now;
  const t=(now-start)/1000,dt=Math.min(.05,(now-previous)/1000);
  previous=now;
  if(t>8.2){stopShow();return}
  while(step<cues.length&&t>=cues[step][0]){
   const [,x,y,c]=cues[step++];
   bloom(x*w,y*h,c);if(step===1||step===5)petals()
  }
  g.clearRect(0,0,w,h);
  g.lineCap='round';
  for(let i=sparks.length-1;i>=0;i--){
   const p=sparks[i];p.t+=dt;
   if(p.t>=p.life||p.y>h+30){sparks.splice(i,1);continue}
   const f=p.t/p.life,damp=Math.exp(-dt*(p.petal?.64:1.72));
   p.vx*=damp;p.vy=p.vy*damp+dt*(p.petal?h*.61:82);
   p.x+=p.vx*dt;p.y+=p.vy*dt;
   g.globalAlpha=Math.min(1,(1-f)*1.65)*(.84+.16*Math.sin(p.phase+p.t*16));
   if(p.petal){
    const a=p.phase+p.t*3;
    g.fillStyle=p.color;
    g.beginPath();g.ellipse(p.x+Math.sin(a)*12,p.y,5.7,1+2.4*Math.abs(Math.cos(a)),a,0,Math.PI*2);g.fill()
   }else{
    g.strokeStyle=p.color;g.lineWidth=1.1+1.3*(1-f);
    g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.vx*.055,p.y-p.vy*.055);g.stroke()
   }
  }
  if(sparks.length||step<cues.length)showFrame=requestAnimationFrame(draw);else stopShow()
 }
 showFrame=requestAnimationFrame(draw)
}
$('#sparkName').onclick=()=>{if(reduce)note('Happy birthday, Stiva ♡');else celebrate()};
