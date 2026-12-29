function lily(name,colour){
 const sparkles=Array.from({length:11},(_,i)=>'<circle cx="'+(Math.sin(i*13.1)*9)+'" cy="'+(-19-i*3.23)+'" r="'+(.69+.62*(i%3===0))+'" fill="#b12e62" opacity=".67"/>').join('');
 let petals='',stamen='';
 for(let i=0;i<6;i++){
 const a=(i%3)*120+60*(i>2)+25;
 petals+='<g transform="rotate('+a+')"><g class="petal" style="--delay:'+i*.07+'s"><path d="M0 1C-15-8-32-47-13-71Q-7-85-14-92Q-4-85 10-77C41-59 6-4 0 1" fill="url(#'+name+')" stroke="#fcd6cf" stroke-width=".9"/><path d="M0-2Q12-55-11-89" fill="none" stroke="#ffeebf" stroke-width="1.5"/>'+sparkles+'</g></g>';
 stamen+='<g transform="rotate('+(i*27-70)+')"><path d="M0 0Q-7-16 0-'+(30+i*2)+'" fill="none" stroke="#f8d786" stroke-width="1.6"/><ellipse cx="0" cy="-'+(30+i*2)+'" rx="5" ry="2.8" fill="#b24c26" stroke="#ffd394" stroke-width=".6"/></g>'
 }
 return '<svg aria-hidden="true" viewBox="-104 -104 208 208"><defs><linearGradient id="'+name+'" x1="0" x2=".64" y2="1"><stop stop-color="#fff7e3"/><stop offset=".48" stop-color="'+colour+'"/><stop offset=".86" stop-color="#ee6b91"/><stop offset="1" stop-color="#f8b65b"/></linearGradient></defs>'+petals+'<g class="stamen">'+stamen+'</g></svg>'
}
function grow(){
 const day=Math.max(0,Math.floor((Date.now()-unseal)/86400000));
 const place=$('#regrowth');
 const captions=['For today, a little more pink.','A flower for your next good day.','For all the things you’re looking forward to.','A lily for a slow morning.','You deserve flowers on ordinary days too.','One more, just because.','Look how much has grown.'];
 const count=Math.min(day,captions.length);
 if(!count)return;
 place.hidden=false;
 const b=shape('button',null,'daily');
 for(let i=0;i<count;i++){b.insertAdjacentHTML('beforeend',lily('return'+i,colour[i%6]))}
 b.setAttribute('aria-label','A new note from your garden');
 b.onclick=()=>{clear();put(shape('p',captions[count-1],'copy'),btn('Back to the garden',()=>popup.close()));reveal()};place.append(b)
}
grow();
const bloom=shape('div',null,'bloom');
bloom.innerHTML=lily('leftPetal','#fd9da9')+lily('rightPetal','#ffe4d9');
$('#deck').append(bloom)
