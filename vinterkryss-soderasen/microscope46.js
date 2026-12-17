"use strict";
// One local SVG clock controls the lens, tissue and gas particles.
window.zoom46=function(art){
 const media=art.querySelector('#media-open'),box=document.createElement('div'),tools=document.createElement('div');
 box.className='scope46';tools.className='scopeTools46';
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const path=[];
 const gas=(i,oxygen)=>{
  const right=oxygen!==(i%5===0), y=104+(i*61%199)+(oxygen?0:30);
  const pts=Array.from({length:31},(_,j)=>{
   const a=(right?j:30-j)/30;
   return [48+620*a+21*Math.sin(j*4.3+i),y+17*Math.sin(j*4.7+i*2)+7*Math.cos(j*2.7)];
  });
  path.push({pts,start:i*.83+(oxygen?0:2.6),period:5.5+i%3*.54});
  return '<g class="particle">'+(oxygen?'<circle r="8" fill="#00658e" stroke="white" stroke-width="2"/>':'<path d="M0 -10L10 0L0 10L-10 0Z" fill="#ad3b1e" stroke="white" stroke-width="2"/>')+'</g>'
 };
 box.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 474" aria-hidden="true">
 <defs><clipPath id="scope-lens"><circle cx="317" cy="218" r="4" class="aperture"></circle></clipPath>
 <linearGradient id="tissue"><stop stop-color="#9ad6dc"/><stop offset=".39" stop-color="#d5efec"/><stop offset=".4" stop-color="#fcdea1"/><stop offset=".65" stop-color="#ffd4aa"/><stop offset=".66" stop-color="#ffcebd"/><stop offset="1" stop-color="#eda6a2"/></linearGradient></defs>
 <image href="assets/r45/f2.jpg" width="720" height="474" preserveAspectRatio="xMidYMid slice"/><g clip-path="url(#scope-lens)">
 <g transform="translate(317 218)"><g class="camera"><image href="assets/r45/f2.jpg" x="-317" y="-218" width="720" height="474" preserveAspectRatio="xMidYMid slice"/></g></g>
 <g class="section" opacity="0">
 <rect width="720" height="474" fill="url(#tissue)"/>
 <path d="M291 0Q273 54 287 123T284 255T288 374V474H451V0" fill="#f3d9b8" stroke="#997354" stroke-width="4"/>
 ${repeat(3,j=>repeat(9,i=>'<g transform="translate('+(310+j*50+4*Math.sin(i))+','+(i*53+j%2*20)+')"><rect x="-24" y="-25" width="48" height="50" rx="14" fill="'+['#fff1c8','#f3cda9','#e9b693'][j]+'" stroke="#b48164" stroke-width="1.6"/><ellipse rx="9" ry="6" fill="#b1796a"/></g>'))}
 <path d="M476 0Q450 85 466 164T465 336T472 474H720V0" fill="#fac5bd" stroke="#af605a" stroke-width="9"/>
 ${repeat(8,i=>'<g transform="translate('+(526+118*(i%2))+' '+(85+i*44)+') rotate('+(27*Math.sin(i*9))+')"><ellipse rx="43" ry="23" fill="#ce716b" stroke="#b24949" stroke-width="2"/><ellipse rx="17" ry="9" fill="#8a4148"/></g>')}
 ${repeat(12,i=>gas(i,true)+gas(i,false))}
 <g font-family="system-ui,sans-serif" font-weight="700" font-size="29" text-anchor="middle" fill="#153f48">
 <rect width="720" height="64" fill="#f6fbf7" opacity=".92"/><text x="135" y="43">Vatten</text><text x="368" y="43">Hud</text><text x="593" y="43">Blodkärl</text>
 <rect y="372" width="720" height="102" fill="#fffdf5"/><circle cx="77" cy="401" r="10" fill="#00658e"/><text x="140" y="412">Syre</text><path d="M219 402H564m-18 -14l18 14l-18 14" stroke="#00658e" stroke-width="7" stroke-linejoin="round" fill="none"/>
 <path d="M477 444H139m18 -14l-18 14l18 14" stroke="#ad3b1e" stroke-width="7" stroke-linejoin="round" fill="none"/><path d="M505 433l11 11l-11 11l-11 -11Z" fill="#ad3b1e"/><text x="605" y="454">Koldioxid</text></g></g></g>
 <circle cx="317" cy="218" r="5" stroke="white" stroke-width="4" fill="none" class="aperture"></circle></svg>`;
 media.append(box);
 tools.innerHTML='<div><button type="button">Pausa</button><button type="button">Visa snitt</button><button type="button">Börja om</button></div><p>Modell av gasutbytet genom huden. Molekylerna rör sig åt båda hållen. Pilarna visar åt vilket håll flest passerar. Storlekarna är förenklade.</p>';
 art.append(tools);
 const svg=box.firstElementChild,[pause,show,restart]=tools.querySelectorAll('button');
 const aperture=svg.querySelectorAll('.aperture'),camera=svg.querySelector('.camera'),section=svg.querySelector('.section'),particles=svg.querySelectorAll('.particle');
 const times=[0,1.53,3.74,5.44,14.45,16.49,17];
 let t=0,last=0,frame=null;
 function paint(){
  let j=0;while(j<times.length-2&&t>times[j+1])j++;
  const v=(t-times[j])/(times[j+1]-times[j]),ease=v*v*(3-2*v);
  const mix=nums=>nums[j]+(nums[j+1]-nums[j])*ease;
  const r=mix([4,38,116,520,520,38,4]),alpha=mix([0,0,.3,1,1,0,0]);
  aperture.forEach(el=>el.setAttribute('r',r));
  camera.setAttribute('transform','scale('+mix([1,1.4,4,12,12,1.3,1])+')');
  section.setAttribute('opacity',alpha);
  if(!alpha)return;
  particles.forEach((g,k)=>{
   const {pts,start,period}=path[k],tau=((t+start)%period)/period;
   const it=tau*30,n=Math.min(29,Math.floor(it)),f=it-n;
   const [x,y]=pts[n],[u,v]=pts[n+1];
   g.setAttribute('transform','translate('+(x+f*(u-x)).toFixed(2)+' '+(y+f*(v-y)).toFixed(2)+')');
   g.setAttribute('opacity',Math.min(1,12*tau,12*(1-tau)));
  });
 }
 function tick(now){
  if(!box.isConnected||art.closest('[hidden]')){frame=null;return}
  if(!last)last=now;
  if(now-last>=25){
   t=(t+Math.min(.1,(now-last)/1000))%17;last=now;
   if(media.getClientRects().length)paint()
  }
  frame=requestAnimationFrame(tick);
 }
 function stop(){if(frame!==null)cancelAnimationFrame(frame);frame=null;pause.textContent='Spela'}
 function run(){if(frame!==null)return;last=0;pause.textContent='Pausa';frame=requestAnimationFrame(tick)}
 pause.onclick=()=>frame===null?run():stop();
 show.onclick=()=>{stop();t=9;paint()};
 restart.onclick=()=>{stop();t=0;paint();run()};
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)show.click();else restart.click();
};
