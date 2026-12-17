"use strict";
(()=>{
 // Road model: cells and fixed 60 Hz ticks, independent of display size/frame rate.
 const roadLevels=[
  {name:'Skogsvägen',bands:[2],rate:1.8,cars:2,width:1.38,lives:3,exit:[0,10]},
  {name:'Vägen vid åkern',bands:[4],rate:2.23,cars:2,width:1.48,lives:3,exit:[0,10]},
  {name:'Kvällstrafiken',bands:[2,3],rate:2.74,cars:3,width:1.43,lives:3,exit:[0,10]},
  {name:'Den stora vägen',bands:[4,4],rate:3.14,cars:3,width:1.51,lives:2,exit:[6,9]},
  {name:'Sista luckan',bands:[5,4],rate:3.5,cars:3,width:1.61,lives:2,exit:[1,3]}
 ];
 function roadPlan(level){
  const spec=roadLevels[level],lanes=[], track=14;
  let row=1;
  spec.bands.forEach((count,j)=>{
   for(let k=0;k<count;k++,row++){
    const velocity=(row%2?-1:1)*(spec.rate+.09*((row*7)%5));
    const cars=Array.from({length:spec.cars},(_,i)=>({offset:(row*2.37 + i*track/spec.cars+(i===1&&level>=3?.59:0))%track,v:velocity}));
    lanes[row]={width:spec.width,cars};
   }
   if(j<spec.bands.length-1)row++;
  });
  return {lanes,top:row,spec};
 }
 const carX=(car,t)=>((car.offset+t*car.v/60)%14+14)%14-1.5;
 const collides=(plan,x,y,t,margin=0)=>Boolean(plan.lanes[y]?.cars.some(c=>Math.abs(carX(c,t)-(x+.5))<plan.lanes[y].width/2+.29+margin));
 const directions={'↑':[0,1],'↓':[0,-1],'←':[-1,0],'→':[1,0]};
 const isExit=(plan,x,y)=>y===plan.top&&x>=plan.spec.exit[0]&&x<=plan.spec.exit[1];
 function roadStep(plan,x,y,k){
  const [dx,dy]=directions[k]??[0,0];
  const nx=Math.min(10,Math.max(0,x+dx)),ny=Math.min(plan.top,Math.max(0,y+dy));
  return ny===plan.top&&!isExit(plan,nx,ny)?[x,y]:[nx,ny];
 }
 if(typeof module==='object'&&module.exports){module.exports={roadPlan,carX,collides,roadStep,isExit};return}
 const games={GRANFRÖ:["Följ vinden","e3"],UTTER:["Mellan två bäckar","e0"],NÄBB:["Sex sätt att äta","j1"],ENERGIBUDGET:["Före frosten","e1"],VÄRMEFÖRLUST:["Nattkvisten","a3"]};
 const old=window.WinterPuzzles,dlg=document.createElement('dialog');
 dlg.id='journey';dlg.setAttribute('aria-labelledby','jname');document.body.append(dlg);
 dlg.innerHTML='<header><h2 id="jname"></h2><strong id="jround"></strong><button class="exit">Tillbaka till krysset</button></header><div class="jbody"><section></section><aside><p></p><div class="jcontrols"></div><output aria-live="polite"></output></aside></div>';
 const $=s=>dlg.querySelector(s),stage=$('section'),pad=$('.jcontrols'),note=$('output');
 let key,level,award,dispose,over,anim,act,run;
 const levelCount=()=>key==='UTTER'?roadLevels.length:key==='VÄRMEFÖRLUST'?1:key==='ENERGIBUDGET'?5:3;
 const names=Object.keys(games),img=id=>'assets/r45/'+id+'.jpg';
 const button=(s,f)=>{let b=document.createElement('button');b.textContent=s;b.onclick=f;pad.append(b);return b};
 function cancel(){document.querySelector('#birdView47[open]')?.close();cancelAnimationFrame(anim);dispose?.();act=run=dispose=null}
 function message(s){note.textContent=s}
 function finish(ok,text){
  cancel();pad.replaceChildren();message(text);
  if(!ok){button('Försök igen',start).focus();return}
  if(level+1<levelCount()){button('Till bana '+(level+2),()=>{level++;start()}).focus();return}
  over=true;award?.(key);
  message(text+' Ditt ord är '+key+'.');button('Tillbaka till krysset',()=>dlg.close()).focus()
 }
 function start(){
  cancel();over=false;pad.replaceChildren();stage.replaceChildren();message('');dlg.scrollTop=0;
  dlg.dataset.mode=key==='NÄBB'?'beaks':key==='ENERGIBUDGET'||key==='VÄRMEFÖRLUST'?'strategy':'classic';
  $('#jname').textContent=games[key][0];$('#jround').textContent=key==='VÄRMEFÖRLUST'?'Dygn 1 av 5':'Bana '+(level+1)+' av '+levelCount();stage.className='';stage.style.backgroundImage='url('+img(games[key][1])+')';
  [wind,river,bills,nest,branch][names.indexOf(key)]()
 }
 function tick(frame){let last=0;const next=t=>{const dt=last?Math.min(.045,(t-last)/1000):0;last=t;if(!dlg.open)return;anim=requestAnimationFrame(next);if(!document.hidden)frame(dt)};anim=requestAnimationFrame(next)}
 function scene(html){stage.innerHTML=html;stage.className="jsnow"}
 function wind(){
  let t=0,h=0,d=0,high=true,seed=false,speed=0,tilt=0;
  const goal=[17,23,26][level],gust=x=>3.8+2.7*Math.sin(x*1.1)+level*.6*Math.sin(x*2.3);
  $('aside p').textContent='Nå minst '+goal+' meter. Välj starthöjd och följ vindmätaren. I modellen kan du styra vingen. En öppen vinge bromsar fallet. Fäll in den när du vill falla snabbare.';
  stage.style.backgroundImage='url('+img('i3')+')';
  const spruce='<svg class="spruce" viewBox="0 0 120 300" preserveAspectRatio="none" aria-hidden="true"><path stroke="#76533c" stroke-width="9" d="M56 26v274"/>'+[5,4,3,2,1,0].map(i=>'<g transform="translate(56 '+(8+i*32)+') scale('+(0.4+.12*i)+')"><path fill="#1e4847" d="M0 -6Q-16 42 -55 90L-21 82L-35 97L0 85L27 96L19 82L60 91Q14 42 0-6"/><path fill="#397061" d="M0 -6Q-9 29 -47 77L-20 68L-25 80L0 67Z"/><path fill="#ecf6f8" d="M0 -6Q-8 22 -33 54L-8 40L0 47L8 42L31 55Q9 27 0 -6"/></g>').join('')+'</svg>';
  scene(spruce+(level?'<div class="gust45">←　←　←　←　←</div>':'')+'<svg viewBox="0 0 64 64" class="wing" aria-hidden="true"><path d="M13 54Q12 9 59 4C62 35 36 55 13 54Z" fill="#f3cf7b" stroke="#854527" stroke-width="2.8"/><path d="M14 50Q30 23 59 4M17 48Q42 33 56 12M16 49Q23 18 53 7" stroke="#af7641" stroke-width="1.4" fill="none"/><path fill="#56362b" stroke="#f9de98" d="M24 39C34 50 17 66 7 57Q0 43 24 39Z"/></svg><div class="windhud"></div><div class="jgoal" style="left:'+ (10+goal*1.65)+'%">⚑</div><div class="measure"></div>');
  const wing=$('.wing'),hud=$('.windhud');
  const choice=button('Hög kotte · 12 m',()=>{high=!high;choice.textContent=high?'Hög kotte · 12 m':'Låg kotte · 8 m'});
  const launch=button('Släpp fröet',()=>{if(!seed){seed=true;choice.disabled=true;launch.textContent='Fäll in vingen';message("Tryck igen för att växla mellan öppen och infälld vinge.")}else{tilt=1-tilt;launch.textContent=tilt?'Öppna vingen':'Fäll in vingen'}});
  tick(dt=>{
   t+=dt;speed=gust(t);
   if(!seed)h=high?12:8;
   else{const band=level&&h>4&&h<7;speed=band?(level===1?-2:-4):speed;h-=dt*(tilt?4.4:1.25);d+=speed*dt*(tilt?.37:1)}
   wing.style.left=10+d*1.65+'%';wing.style.bottom=10+h*5+'%';wing.style.transform='rotate('+(seed?t*310:0)+'deg) scaleX('+(tilt?.45:1)+')';
   hud.textContent=(speed<0?'← Motvind ':'→ Medvind ')+Math.abs(speed).toFixed(1)+' m/s · '+d.toFixed(1)+' m';
   $('.measure').textContent='Marken     ·     '+Math.max(0,h).toFixed(1)+' m kvar till landning';
   if(level&&!seed&&!note.textContent)message("Motvind mellan 7 och 4 meters höjd. Försök passera snabbt.");
   if(h<=0)finish(d>=goal,'Du nådde '+d.toFixed(1)+' m. '+(d<goal?'Prova en hög kotte och öppna vingen i medvind.':'Ett långsamt fall i medvind ger lång spridning.'))
  })
 }
  // Aerial road scene. Vehicle body width follows the collision model.
 function carArt(i,j){
  const [body,light,dark]=[['#ce4d37','#ff9e67','#80352d'],['#308598','#81d4d7','#164e68'],['#e8a439','#ffe399','#a75a27'],['#678f63','#a0c98a','#385743'],['#eae8db','#fff','#8e9baa'],['#896697','#c4a3d0','#594563']][(i*5+j*3+level)%6],wagon=(i+j)%3===0;
  return '<svg viewBox="0 0 160 74" preserveAspectRatio="none" aria-hidden="true">'+
   '<g fill="#1a2228"><rect x="21" y="3" width="26" height="68" rx="4"/><rect x="116" y="3" width="26" height="68" rx="4"/></g>'+
   '<path fill="'+dark+'" stroke="#1f2a32" stroke-width="2" d="M3 17Q6 6 20 5H124Q155 6 158 24V50Q155 70 124 69H20Q3 69 3 57Z"/>'+
   '<path fill="'+body+'" d="M6 18Q9 8 23 8H129Q154 10 155 26V49Q152 65 129 66H20Q6 65 6 56Z"/>'+
   '<path fill="none" stroke="'+light+'" stroke-width="3" opacity=".85" d="M9 20Q9 10 26 10H127Q149 11 153 25"/>'+
   '<path fill="#132c3a" d="M'+(wagon?14:25)+' 15Q67 8 106 14Q117 17 119 37Q118 55 106 60Q73 65 '+(wagon?14:25)+' 59Q18 39 '+(wagon?14:25)+' 15Z"/>'+
   '<path fill="#36617a" d="M94 15L106 17Q123 36 106 57L94 59Q100 38 94 15Z"/><path fill="#a9d5dd" opacity=".74" d="M96 20L107 17L114 31L98 38ZM97 42L115 34V40L97 49Z"/>'+
   '<rect x="'+(wagon?32:43)+'" y="16" width="'+(wagon?62:51)+'" height="42" rx="7" fill="'+body+'" stroke="'+dark+'" stroke-width="2"/>'+
   '<path fill="none" stroke="'+light+'" stroke-width="2" stroke-linecap="round" d="M46 19H88M120 20L143 22M120 54L143 52"/>'+
   (wagon?'<path stroke="#2b3b44" stroke-width="3" d="M34 18H92M34 56H92"/><path stroke="#c7d6da" stroke-width="3" d="M43 15V59M80 15V59"/>':'<path fill="#accdd7" opacity=".62" d="M28 19L41 26V38L26 32Z"/>')+
   '<path stroke="'+dark+'" stroke-width="6" stroke-linecap="round" d="M96 11L93 4M96 63L93 70"/><path stroke="#fff8c8" stroke-width="5" stroke-linecap="round" d="M146 17L152 25M146 57L152 49"/><path stroke="#ff5854" stroke-width="6" stroke-linecap="round" d="M8 16V25M8 50V58"/><path stroke="#e7e8de" stroke-width="3" d="M5 32V43M156 32V43"/></svg>'
 }
 function brook(upper){
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const surface=repeat(52,k=>{const a=(k*173+17)%1000,b=7+(k*31)%86;return '<path stroke="'+(k%3?'#bcf6f5':'#052d47')+'" stroke-width="'+(1+k%2)+'" opacity=".42" stroke-linecap="round" fill="none" d="M'+a+' '+b+'q12 -4 24 0t24 0"/>'});
  const bank=repeat(26,i=>'<g transform="translate('+i*41+' '+(98-(i*7)%8)+')"><ellipse rx="32" ry="'+(14+i%4)+'" fill="#5e7a7d"/><ellipse cy="-5" rx="30" ry="'+(11+i%5)+'" fill="#eef9fd"/><ellipse cx="-7" cy="-9" rx="13" ry="3" fill="#fff"/></g>');
  const reeds=repeat(14,i=>'<g transform="translate('+((i*307+71)%1000)+' 84) scale('+(0.55+.16*(i%3))+')"><path stroke="#8a6036" stroke-width="3" fill="none" d="M-9 4L-14 -16M-6 3L2 -30M-1 4L11 -17M4 4L24 -11"/><path stroke="#e1b35d" stroke-width="4" d="M-14 -15L-16 -21M2 -26L4 -33M11 -17L15 -22"/></g>');
  return '<svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">'+surface+'<g '+(upper?'':'transform="translate(0 100) scale(1 -1)"')+'>'+bank+reeds+'</g></svg>'
 }
 const otterArt='<svg viewBox="0 0 88 108" aria-hidden="true"><g stroke="#321f19" stroke-width="2.7" fill="#76442d" stroke-linejoin="round">'+
 '<path d="M31 48Q4 41 9 30Q14 26 19 33L38 33M57 48Q84 41 79 30Q73 25 69 33L50 33M36 66Q30 83 22 78Q17 74 26 63M51 65Q58 84 65 78Q68 70 61 61"/>'+
 '<path d="M31 28C22 40 19 68 32 76C38 81 48 88 40 96Q35 102 27 104Q64 108 55 78C75 60 62 38 58 28Z" fill="#885037"/><ellipse cx="44" cy="55" rx="12" ry="16" fill="#c27f48" stroke="none"/>'+
 '<circle cx="20" cy="15" r="8"/><circle cx="68" cy="15" r="8"/><path fill="#955837" d="M14 29Q15 4 44 4T74 29Q71 47 44 45T14 29Z"/></g>'+
 '<path fill="#f5d39d" d="M19 30Q28 30 33 25Q44 20 55 25Q60 30 69 30Q57 53 31 41Q21 37 19 30Z"/><g fill="#201e20"><circle cx="29" cy="21" r="4"/><circle cx="59" cy="21" r="4"/><path d="M36 26Q44 21 52 26Q44 37 36 26"/></g><path fill="none" stroke="#442f23" stroke-width="2" d="M44 30V33Q39 39 35 34M44 33Q48 39 53 34"/><g fill="#fff"><circle cx="30" cy="20" r="1.55"/><circle cx="60" cy="20" r="1.55"/></g><path fill="none" stroke-linecap="round" stroke="#fff8de" stroke-width="1.8" d="M30 30L4 25M29 33L2 35M30 36L10 42M58 30L84 25M59 33L86 35M58 36L78 42"/></svg>';
 function river(){
  const plan=roadPlan(level),{top,spec,lanes}=plan,rows=[];
  let x=5,y=0,t=0,hits=0,credit=0,lastMove=-10,paused=false;
  dlg.dataset.mode='river';
  $('#jround').textContent+=' · '+spec.name;
  $('aside p').textContent='Nå bäcken högst upp. Använd piltangenterna, WASD eller knapparna. Titta efter en lucka innan du lämnar stranden.'+(spec.bands.length>1?' Du kan stanna på gräset.':'')+(level>=3?' Sikta på den ljusa öppningen.':'');
  scene('<div class="road"></div>');const road=$('.road');
  stage.tabIndex=0;stage.setAttribute('aria-label','Utterspelets bana. Använd piltangenterna eller WASD.');
  for(let i=0;i<=top;i++){
   const row=document.createElement('div');road.append(row);row.style.bottom=(i*100/(top+1))+'%';row.style.height=(100/(top+1))+'%';
   if(i===0||i===top){
    row.className='creek'+(i===top?' upper':'');row.innerHTML=brook(i===top);
    if(i===top){const gap=document.createElement('span');gap.innerHTML='<b>↑ MÅL</b>';gap.className=level>=3?'narrow':'wide';gap.style.cssText='left:'+spec.exit[0]/11*100+'%;width:'+(spec.exit[1]-spec.exit[0]+1)/11*100+'%';row.append(gap)}
    continue
   }
   if(!lanes[i]){row.className='bank';row.innerHTML='<svg viewBox="0 0 1000 70" preserveAspectRatio="none" aria-hidden="true">'+Array.from({length:84},(_,j)=>'<path d="M'+(j*179%1000)+' '+(15+j*7%49)+'l-4-8 6 6 2-11 1 10 7-7-4 10Z" fill="'+['#416441','#86a566','#bfbd7f'][j%3]+'" opacity=".7"/>').join('')+'</svg>';continue}
   row.className='lane';row.innerHTML='<span>'+(lanes[i].cars[0].v>0?'›':'‹')+'</span>';
   lanes[i].cars.forEach((vehicle,j)=>{const car=document.createElement('i');row.append(car);car.style.width=lanes[i].width/11*100+'%';car.innerHTML=carArt(i,j);rows.push({car,vehicle})})
  }
  let ot=document.createElement('div');ot.className='ot';ot.innerHTML=otterArt;road.append(ot);
  ot.style.height=94/(top+1)+'%';
  function place(){ot.style.left=(x+.5)*100/11+'%';ot.style.bottom=(y+.5)*100/(top+1)+'%'}
  function draw(){
   place();for(const {car,vehicle} of rows){car.style.left=carX(vehicle,t)/11*100+'%';car.style.transform=vehicle.v>0?'':'scaleX(-1)'}
  }
  function crash(){
   hits++;x=5;y=0;lastMove=t;place();ot.animate?.([{opacity:.22},{opacity:1}],{duration:225,iterations:2});
   if(hits>=spec.lives){finish(false,'Prova samma bana igen. Följ en lucka med blicken innan du går ut på vägen.');return true}
   message('Tillbaka vid bäcken. '+(spec.lives-hits)+' liv kvar.');return false
  }
  act=k=>{
   if(paused||!directions[k]||t-lastMove<10)return;
   const priorY=y;[x,y]=roadStep(plan,x,y,k);lastMove=t;
   if(k==='↑'&&priorY===top-1&&y===priorY&&level>=3)message('Gå i sidled till den ljusa strandöppningen.');
   if(isExit(plan,x,y)){draw();finish(true,level+1===levelCount()?'Framme! En strandremsa under en bro kan låta en utter följa vattnet förbi vägen.':'Framme vid nästa bäck!');return}
   if(collides(plan,x,y,t)&&crash())return;draw()
  };
  for(const k of ['↑','←','↓','→'])button(k,()=>act?.(k)).setAttribute('aria-label',({'↑':'Framåt','↓':'Backa','←':'Vänster','→':'Höger'})[k]);
  const pause=button('Pausa',()=>{paused=!paused;pause.textContent=paused?'Fortsätt':'Pausa';stage.classList.toggle('resting',paused);message((spec.lives-hits)+' liv kvar. '+(paused?'Trafiken är pausad.':'Se upp för bilarna.'))});pause.className='roadPause';
  pad.classList.add('arrows');dispose=()=>{pad.classList.remove('arrows');stage.classList.remove('resting');stage.removeAttribute('tabindex');stage.removeAttribute('aria-label')};
  message(spec.lives+' liv · Du kan vänta vid bäcken så länge du vill.');
  draw();stage.focus({preventScroll:true});
  tick(dt=>{if(paused)return;credit+=dt*60;while(credit>=1){credit--;t++;if(collides(plan,x,y,t)&&crash())return}draw()});

 }
 const foods=[
 ['j1','Stenknäck','Knäcka en hård kärna','Den korta, grova näbben tål högt tryck.'],
 ['j3','Trädkrypare','Nå ett kryp i en trång barkspringa','En smal böjd spets når in i en springa.'],
 ['j2','Gräsand','Sila smådjur ur vattnet','Den breda näbben har tunna skivor längs kanterna.'],
 ['d1','Mindre korsnäbb','Bända upp kottfjäll','Spetsarna korsas och fungerar som kilar.'],
 ['h2','Större hackspett','Mejsla hål i hård ved','En rak, kraftig näbb kan hugga i trä.'],
 ['h4','Sparvhök','Slita loss kött från ett byte','En vass krok griper tag och river.']];
 function shuffle(a){a=a.slice();for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 function bills(){
  const pool=shuffle(level===0?[0,1,2]:level===1?[1,3,4,5]:[0,1,2,3,4,5]),queue=shuffle(pool),total=level+2;
  stage.style.backgroundImage="none";stage.className="bills";let score=0;
  function round(){
   let target=queue[score];$('aside p').textContent=(score+1)+' av '+total+' · '+(level===2?['Körsbärsstenar ligger under ett träd. Vem kan krossa dem?','En insekt gömmer sig i en liten spricka. Vem når den utan att hacka?','Det vimlar av smådjur i det grunda vattnet. Vem kan sila fram dem?','Granens frön ligger bakom sega fjäll. Vem kan bända isär dem?','En larv finns djupt inne i träet. Vem kan hacka sig fram?','En fågel har fångat ett byte. Vem kan riva loss kött?'][target]:foods[target][2]+'. Vilken fågel är bäst rustad för det?');
   stage.replaceChildren();pad.replaceChildren();
   stage.dataset.size=pool.length;
   message('Välj en fågel genom att trycka på bilden. Med förstoringsglaset kan du titta närmare först.');
   for(let i of shuffle(pool)){
    const letter=String.fromCharCode(65+stage.childElementCount),card=document.createElement('div'),b=document.createElement('button'),zoom=document.createElement('button');
    const id=foods[i][0],src=['j2','d1','j3','h2'].includes(id)?'assets/r49/'+id+'.jpg':img(id);
    card.className='birdCard';card.append(b,zoom);stage.append(card);
    b.className='birdPick';b.setAttribute('aria-label','Välj fågel '+letter);
    b.innerHTML='<img src="'+src+'" alt="Fågel '+letter+'"><span>'+letter+'</span>';
    zoom.className='birdZoom';zoom.setAttribute('aria-label','Förstora fågel '+letter);zoom.title='Förstora fågel '+letter;
    zoom.innerHTML='<svg viewBox="0 0 28 28" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="M17 17L25 25M7 11H15M11 7V15"/></svg>';
    zoom.onclick=()=>{
     const view=document.createElement('dialog');
     view.id='birdView47';view.setAttribute('aria-label','Förstoring av fågel '+letter);
     view.innerHTML='<div><b>Fågel '+letter+'</b><button type="button" autofocus>Tillbaka till bilderna</button></div><img src="'+src+'" alt="Fågel '+letter+' i större format">';
     view.querySelector('button').onclick=()=>view.close();
     view.onclose=()=>{view.remove();if(zoom.isConnected&&dlg.open)zoom.focus({preventScroll:true})};
     document.body.append(view);view.showModal();
    };
    b.onclick=()=>{
     if(i!==target){b.disabled=true;b.querySelector('span').textContent=letter+' ×';message(foods[i][1]+'. '+foods[i][3]+' Försök igen.');return}
     for(let c of stage.querySelectorAll('.birdPick'))c.disabled=true;
     b.classList.add('picked');b.querySelector('span').textContent=letter+' ✓';
     let text=foods[i][1]+'. '+foods[i][3];
     if(++score===total)finish(true,text);else{message(text);button('Nästa jämförelse',round).focus()}
    }
   }
   if(score||level)stage.querySelector('.birdPick').focus({preventScroll:true})
  }round()
 }
 function strategy(render){stage.style.backgroundImage='none';dispose=render({stage,pad,message,finish,level,aside:$('aside p'),button,dialog:dlg})}
 function nest(){strategy(window.Hedgehog47)}
 function branch(){strategy(window.Goldcrest47)}
 window.addEventListener('keydown',e=>{
  if(!dlg.open||!act||key!=='UTTER'||e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;
  const k={ArrowRight:'→',ArrowUp:'↑',ArrowLeft:'←',ArrowDown:'↓',d:'→',w:'↑',a:'←',s:'↓'}[e.key?.length===1?e.key.toLowerCase():e.key];
  if(!k)return;e.preventDefault();e.stopPropagation();act(k);
 },true);
 $('.exit').onclick=()=>dlg.close();dlg.onclose=()=>{if(!dlg.open)cancel()};
 window.WinterPuzzles=Object.freeze({has:k=>names.includes(k)||old.has(k),name:k=>games[k]?.[0]||old.name(k),open(k,f){if(!names.includes(k))return old.open(k,f);if(dlg.open)return;key=k;award=f;level=0;window.dispatchEvent(new Event('winter-arcade-open'));dlg.showModal();start()},hide(){cancel();if(dlg.open)dlg.close();old.hide()},clear(){this.hide();old.clear()}})
})();
