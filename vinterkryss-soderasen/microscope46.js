"use strict";
// One local SVG clock controls the lens, tissue and gas particles.
window.zoom46=function(art){
 const media=art.querySelector('#media-open'),box=document.createElement('div'),tools=document.createElement('div');
 box.className='scope46';tools.className='scopeTools46';
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const timing='dur="17s" repeatCount="indefinite" keyTimes="0;.09;.22;.32;.85;.97;1"';
 const lens='<animate attributeName="r" '+timing+' values="4;38;116;520;520;38;4"/>';
 const gas=(i,oxygen)=>{
  const right=oxygen!==(i%5===0), y=104+(i*61%199)+(oxygen?0:30);
  const pts=Array.from({length:31},(_,j)=>{
   let a=(right?j:30-j)/30;
   return (48+620*a+21*Math.sin(j*4.3+i)).toFixed(1)+' '+(y+17*Math.sin(j*4.7+i*2)+7*Math.cos(j*2.7)).toFixed(1);
  }).join(';');
  return '<g><animateTransform attributeName="transform" type="translate" values="'+pts+'" begin="-'+(i*.83+(oxygen?0:2.6))+'s" dur="'+(5.5+i%3*.54)+'s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" begin="-'+(i*.83+(oxygen?0:2.6))+'s" dur="'+(5.5+i%3*.54)+'s" repeatCount="indefinite"/>'+(oxygen?'<circle r="8" fill="#00658e" stroke="white" stroke-width="2"/>':'<path d="M0 -10L10 0L0 10L-10 0Z" fill="#ad3b1e" stroke="white" stroke-width="2"/>')+'</g>'
 };
 box.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 474" aria-hidden="true">
 <defs><clipPath id="scope-lens"><circle cx="317" cy="218" r="5">${lens}</circle></clipPath>
 <linearGradient id="tissue"><stop stop-color="#9ad6dc"/><stop offset=".39" stop-color="#d5efec"/><stop offset=".4" stop-color="#fcdea1"/><stop offset=".65" stop-color="#ffd4aa"/><stop offset=".66" stop-color="#ffcebd"/><stop offset="1" stop-color="#eda6a2"/></linearGradient></defs>
 <image href="assets/r45/f2.jpg" width="720" height="474" preserveAspectRatio="xMidYMid slice"/><g clip-path="url(#scope-lens)">
 <g transform="translate(317 218)"><g><animateTransform attributeName="transform" type="scale" ${timing} values="1;1.4;4;12;12;1.3;1"/><image href="assets/r45/f2.jpg" x="-317" y="-218" width="720" height="474" preserveAspectRatio="xMidYMid slice"/></g></g>
 <g opacity="0"><animate attributeName="opacity" ${timing} values="0;0;.3;1;1;0;0"/>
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
 <circle cx="317" cy="218" r="5" stroke="white" stroke-width="4" fill="none">${lens}</circle></svg>`;
 media.append(box);
 tools.innerHTML='<div><button type="button">Pausa</button><button type="button">Visa snitt</button><button type="button">Börja om</button></div><p>Modell av gasutbytet genom huden. Molekylerna rör sig åt båda hållen. Pilarna visar åt vilket håll flest passerar. Storlekarna är förenklade.</p>';
 art.append(tools);
 const svg=box.firstElementChild,[pause,show,restart]=tools.querySelectorAll('button');
 let desired=null;
 const seek=seconds=>{
  desired=seconds;
  svg.setCurrentTime?.(seconds);
  // A freshly inserted SVG acquires its time origin when the document paints.
  if(svg.getCurrentTime&&Math.abs(svg.getCurrentTime()-seconds)>.1){
   requestAnimationFrame(()=>{if(svg.isConnected&&desired===seconds)svg.setCurrentTime(seconds)})
  }
 };
 const stop=()=>{svg.pauseAnimations?.();pause.textContent='Spela'};
 const run=()=>{desired=null;svg.unpauseAnimations?.();pause.textContent='Pausa'};
 pause.onclick=()=>svg.animationsPaused?.()?run():stop();
 show.onclick=()=>{stop();seek(9)};
 restart.onclick=()=>{run();seek(0)};
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)show.click();
};
