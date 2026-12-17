"use strict";
(()=>{
 const icon=(v,d)=>'<svg aria-hidden="true" viewBox="'+v+'">'+d+'</svg>';
 const bug=icon('0 0 26 26','<g stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"><path d="M5 8l3 3M21 8l-3 3M4 15h18M5 22l4-4M21 22l-4-4M8 2l5 6 5-6"/><ellipse cx="13" cy="15" rx="6.5" ry="8.5" fill="#82c782"/><path d="M13 8v15M7 12h12"/><circle cx="13" cy="7" r="3" fill="currentColor"/></g>');
 const moon=icon('0 0 27 27','<path fill="#ffdc91" d="M18 2A12 12 0 1 0 26 18A12 12 0 0 1 18 2"/><path fill="#ffefc0" d="m20 5 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z"/>');
 const bird=icon('0 0 132 82',`
 <defs><linearGradient id="gc47body" x2=".3" y2="1"><stop stop-color="#686c32"/><stop offset=".48" stop-color="#b3ae6b"/><stop offset=".82" stop-color="#f0e7c9"/><stop offset="1" stop-color="#b8a575"/></linearGradient></defs>
 <g fill="none" stroke="#683c29" stroke-width="2" stroke-linecap="round"><path d="M69 59l-3 12-8 2m8-2 9 2m5-15 5 13-6 2m6-2 8 1"/></g>
 <path d="M50 50 5 64l6-6-5-5 51-15" fill="#485044" stroke="#293f30" stroke-width="2"/>
 <path d="m10 57 44-11" stroke="#c4c89a" stroke-width="1.4"/>
 <path d="M30 47Q50 18 75 18C92-6 121 8 117 32Q113 68 76 67Q49 65 30 47" fill="url(#gc47body)" stroke="#424835" stroke-width="1.6"/>
 <path d="M77 24Q97 11 116 23C119 39 105 46 95 45Q84 41 77 24" fill="#e6dbb0"/>
 <path d="M72 22Q91-6 115 16L112 21Q93 13 72 22" fill="#202721"/>
 <path d="M75 17Q95-5 111 13Q95 8 75 17" fill="#ffd23d"/>
 <circle fill="#fff6d7" cx="103" cy="26" r="8"/><circle cx="103" cy="26" r="5.8" fill="#131f21"/><circle cx="105" cy="24" r="1.85" fill="white"/>
 <path fill="#1c282b" d="M115 26l16 3-17 4Z"/>
 <g class="gcWing"><path d="M80 30Q51 22 24 54Q81 56 80 30" fill="#485546" stroke="#394236" stroke-width="1.5"/>
 <path d="M65 42 28 52M65 37 29 50M65 33 34 47" stroke="#999f62" stroke-width="2"/>
 <path d="M41 39q13 3 17 10M55 32q11 3 14 10" stroke="#fff6dc" stroke-width="4" fill="none"/>
 <path fill="#838b38" d="M42 35Q65 21 81 31L76 38Z"/></g>`);
 const css=`
 #journey section.goldcrest47{container-type:size;background-color:#214b52;isolation:isolate;overflow:hidden}
 .goldcrest47 .gcWorld{height:100%;width:100%;position:absolute;inset:0;font:700 clamp(13px,min(2.45cqw,3.6cqh),24px)/1.15 system-ui;color:#f8fbf6;user-select:none}
 .goldcrest47 .gcSky{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
 .goldcrest47 .gcSpot svg{width:1.12em;height:1.2em;display:inline-block;flex:none}
 #journey section.goldcrest47 button.gcSpot{position:absolute;display:flex;align-items:center;justify-content:center;transform:translate(-50%,-50%);font:inherit;line-height:1;box-sizing:border-box;white-space:nowrap}
 .goldcrest47 .gcSpot span{display:flex;align-items:center;gap:.1em}
 .goldcrest47 .gcBird{position:absolute;pointer-events:none;filter:drop-shadow(0 2px 2px #102f3a99) drop-shadow(0 0 3px #fff9d9)}
 .goldcrest47 .gcBird svg{width:100%;height:auto;display:block;overflow:visible}
 .goldcrest47 .gcBird.gcLeft svg{transform:scaleX(-1)}
 .goldcrest47 .gcFlying .gcWing{transform-origin:75px 34px;animation:gcBeat47 .13s alternate infinite ease-in-out}
 @keyframes gcBeat47{from{transform:rotate(-52deg)}to{transform:rotate(72deg)}}
 @media(prefers-reduced-motion:reduce){.goldcrest47 .gcFlying .gcWing{animation:none}}`;
 const x=i=>[17,50,83][i];
 function sky(rows,y){
   let seed=23;const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
   let art=`<svg class="gcSky" viewBox="0 0 1000 660" preserveAspectRatio="none" aria-hidden="true">
   <defs><linearGradient id="gcSky47" x2="0" y2="1"><stop stop-color="#526f86"/><stop offset=".46" stop-color="#e9bd96"/><stop offset=".77" stop-color="#b8cbd0"/><stop offset="1" stop-color="#628294"/></linearGradient>
   <linearGradient id="gcWood47"><stop stop-color="#372f30"/><stop offset=".45" stop-color="#715341"/><stop offset="1" stop-color="#94725c"/></linearGradient>
   <g id="gcSprig47"><path d="M0 0Q45 5 88 34" fill="none" stroke="#324a3d" stroke-width="4"/>`;
   for(let i=0;i<16;i++){const a=i*5,b=a*.17+a*a*.0023;art+='<path d="M'+a+' '+b+'l19 22m-19-22 27 11m-27-11 29 2m-29-2 22 -9" stroke="'+['#183f3f','#386152','#45715c'][i%3]+'" stroke-width="3" fill="none" stroke-linecap="round"/>'}
   art+='</g></defs><rect width="1000" height="660" fill="url(#gcSky47)"/><circle cx="872" cy="152" r="58" fill="#ffecc1" opacity=".84"/>';
   for(let j=0;j<3;j++){
    art+='<g fill="'+['#859aa1','#476c79','#27515c'][j]+'" opacity=".68">';
    for(let a=-20;a<1060;a+=19+rnd()*38){const b=170+j*105+rnd()*190;art+='<path transform="translate('+a+' '+b+')" d="M0 0l-32 104 16-7-32 84 20-11-32 116 20-12-12 251h99l-9-245 21 7-35-118 20 12-28-83 13 7Z"/>'}
    art+='</g>';
   }
   art+='<path fill="url(#gcWood47)" d="M480 0H520L565 660H435Z"/>';
   for(let i=0;i<45;i++){const b=rnd()*670,a=500+(rnd()-.5)*(36+b*.11);art+='<path d="M'+a+' '+b+'l-5 25 4 18-3 11" stroke="#301f1e" opacity=".28" stroke-width="4" fill="none"/>'}
   for(let i=0;i<=rows.length;i++){
    const b=y(i)*6.6+22;
    for(let flip of [-1,1]){
     art+='<g transform="translate(500 '+b+') scale('+flip+' 1)"><path d="M0 3Q115 -6 261 3T493 -22Q390 28 250 19T0 23" fill="#594137"/>';
     for(let a=6;a<445;a+=35){
      let t=9+Math.sin(a/80)*5-12*(a/450)**4;
      art+='<use href="#gcSprig47" transform="translate('+a+' '+t+') rotate('+(rnd()*34-16)+') scale('+(rnd()*.32+.88)+')"/>';
     }
     art+='<path d="M16 5Q140 -1 252 7T470 -10" stroke="#bdd3d6" stroke-linecap="round" stroke-width="11" fill="none"/><path d="M22 1Q140 -6 252 3T464 -13" fill="none" stroke="#f6fcf7" stroke-width="8" stroke-linecap="round"/>';
     art+='</g>';
    }
   }
   for(let i=0;i<140;i++)art+='<circle cx="'+rnd()*1000+'" cy="'+rnd()*660+'" r="'+(rnd()*2+.6)+'" fill="#fff" opacity=".65"/>';
   return art+'</svg>';
 }
 const days=[
  // seconds, coldest temperature, base overnight use, wind direction and gust strength
  [21,-4,52,[2,3,2], [4,1,5,4,0,4,5,1,3]],
  [20,-6,57,[-3,-4,3], [5,1,4,3,0,5,4,1,4]],
  [19,-8,62,[4,-3,-5,3], [1,1,5,1,0,4,4,1,1]],
  [18,-11,67,[-4,5,3,-5], [5,1,1,4,0,1,1,1,4]],
  [17,-14,72,[5,-5,4,-5,6], [1,1,4,4,0,1,1,1,5]]
 ];
 const row=i=>Math.floor(i/3),col=i=>i%3;
 const py=r=>33+25*r;
 const locations=['uppe till vänster','upptill vid stammen','uppe till höger','till vänster','på nattkvisten','till höger','nere till vänster','nedtill vid stammen','nere till höger'];
 const exposure=(i,w)=>i===4?0:col(i)===1 ? .14 :(col(i)===(w>0?0:2)?1:.39)*[1.16,1,.81][row(i)];
 const rate=(i,w,t)=>.56+.055*(-t)+exposure(i,w)*Math.abs(w)*(.48-.026*t);
 const cost=(day,i)=>day[2]+Math.round(exposure(i,day[3].at(-1))*(19+4*Math.abs(day[3].at(-1))));
 const one=v=>v.toFixed(1).replace('.',',');
 const arcadeCSS=`
 .goldcrest47 .gcStrip{display:flex;align-items:center;justify-content:space-around;gap:.2em;position:absolute;left:0;right:0;background:#0a2838ed;color:#fff;white-space:nowrap;height:10%;padding:0 .25em;font-variant-numeric:tabular-nums;font-size:clamp(12px,min(2.28cqw,3.7cqh),22px)}
 .goldcrest47 .gcTop{top:0}.goldcrest47 .gcBottom{bottom:0}
 .goldcrest47 .gcBar{position:absolute;left:0;top:10%;height:1%;background:#ffd065}
 .goldcrest47 .gcDim{position:absolute;inset:0;background:#021635;opacity:0;pointer-events:none}
 .goldcrest47 .gcWorld .gcBird{width:clamp(43px,min(15cqw,17cqh),176px);transform:translate(-50%,-84%)}
 #journey section.goldcrest47 button.gcSpot{min-width:clamp(90px,20cqw,194px);min-height:clamp(37px,9cqh,60px);border:2px solid #e6f4ec;border-radius:1.6em;background:#123642ef;color:white;box-shadow:0 2px 6px #082635aa;padding:.16em .4em;font-size:.93em;gap:.25em}
 #journey section.goldcrest47 button.gcSpot:hover,#journey section.goldcrest47 button.gcSpot:focus-visible{background:#245764;box-shadow:0 0 0 3px #ffd96c}
 #journey section.goldcrest47 button.gcSpot[data-now]{border-color:#ffd34e;box-shadow:0 0 14px 3px #ffd96c;background:#563814}
 #journey section.goldcrest47 button.gcSpot[data-hot]{background:#753f2b}
 #journey section.goldcrest47 button.gcSpot[data-now][data-hot]{background:#854112}
 .goldcrest47 .gcTrail>button.gcSpot:disabled{opacity:1!important;cursor:default!important}
 .goldcrest47 button.gcSpot span+span{border:0;padding:0}
 .goldcrest47 .gcTrail .gcWindCost{color:#ffdfac;font-size:.88em}
 .goldcrest47 .gcCenter{color:#fff9d8}
 .goldcrest47 .gcState{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);padding:.62em 1em;background:#0e303ff5;border-radius:15px;text-align:center;font-size:1.1em;box-shadow:0 6px 24px #07253678;pointer-events:none}
 .goldcrest47 .gcState:empty{display:none}
 .goldcrest47 .gcFeast{position:absolute;top:0;right:-18%;border-radius:8px;background:#effbad;color:#103929;box-shadow:0 2px 5px #0005;padding:.15em .35em}
 .goldcrest47 .gcSafe{color:#bcf190}.goldcrest47 .gcWarn{color:#ffcc96}
 .goldcrest47 .gcWind{position:absolute;inset:11% 0 10%;overflow:hidden;pointer-events:none}
 .goldcrest47 .gcWind i{position:absolute;width:15%;border-radius:10px;height:2px;background:linear-gradient(90deg,transparent,#f0fbff);animation:gcSnow47 linear infinite}
 @keyframes gcSnow47{from{left:-18%}to{left:115%}}
 .goldcrest47 .gcStopped i{animation-play-state:paused}
 @container (max-width:480px){.goldcrest47 .gcStrip{font-size:clamp(10px,2.95cqw,14px)}#journey section.goldcrest47 button.gcSpot{min-width:27cqw;min-height:31px;font-size:clamp(11px,3.5cqw,14px);padding:.12em}}
 @media(prefers-reduced-motion:reduce){.goldcrest47 .gcWind i{animation:none}}
 `;
 window.Goldcrest47=function({stage,pad,message,finish,aside,button,dialog}){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const round=(dialog||stage.closest?.('dialog'))?.querySelector('#jround');
  let d=0,day,mode='ready',power=38,dawn=38,at=4,elapsed,wind,temp,food,cooldown,eating,flight,feast,nightTime,fromEnergy,nightBill;
  let raf=0,stamp=null,disposed=false,lastHUD='',phase=-1,tag='';
  stage.className='goldcrest47';stage.style.backgroundImage='none';
  stage.innerHTML='<style>'+css+arcadeCSS+'</style><div class="gcWorld">'+sky([0,0],py)+'<div class="gcDim"></div><div class="gcWind"></div><div class="gcTrail"></div><div class="gcBird" aria-hidden="true">'+bird+'<b class="gcFeast" hidden></b></div><div class="gcStrip gcTop"></div><div class="gcBar"></div><div class="gcStrip gcBottom"></div><div class="gcState"></div></div>';
  const get=s=>stage.querySelector('.gc'+s),body=get('Bird'),badge=get('Feast'),trail=get('Trail'),skyWind=get('Wind'),banner=get('State'),top=get('Top'),bottom=get('Bottom'),dim=get('Dim'),bar=get('Bar');
  const points=Array.from({length:9},(_,i)=>{
   const b=document.createElement('button');b.type='button';b.className='gcSpot';
   b.style.left=x(col(i))+'%';b.style.top=py(row(i))+'%';b.onclick=()=>move(i);
   trail.append(b);return b
  });
  const dayCount=()=>{if(round)round.textContent='Dygn '+(d+1)+' av 5'};
  function drawWind(){
   skyWind.style.transform=wind<0?'scaleX(-1)':'none';
   skyWind.innerHTML=Array.from({length:Math.abs(wind)*4},(_,j)=>'<i style="top:'+((j*41+13)%100)+'%;animation-duration:'+one(5.7/Math.abs(wind)).replace(',','.')+'s;animation-delay:-'+(j*.37)+'s"></i>').join('');
  }
  function refresh(force=false){
   let active=mode==='play',dark=mode==='night'||mode==='won',pause=mode==='pause',locked=!active;
   let t=dark?day[1]:temp;
   const rest=dark?nightBill:cost(day,at),energy=Math.ceil(power),late=elapsed>=day[0]*.55;
   const key=[mode,Math.floor(elapsed*10),energy,at,wind,flight?1:0,feast>0].join('|');
   if(!force&&lastHUD===key)return;
   lastHUD=key;
   const forecast=energy-rest;
   top.innerHTML='<span>Energi '+energy+'</span><span>'+(dark?'Natt':(late?'Kväll':'Dag')+' · '+Math.max(0,Math.ceil(day[0]-elapsed))+' s')+'</span><span>'+Math.round(t)+' °C</span><span>Vind '+(wind>0?'→':'←')+' '+Math.abs(wind)+' m/s</span>';
   bar.style.width=Math.max(0,power)+'%';
   bottom.innerHTML=dark?'<span>Nattkostnad '+rest+'</span><span>Energi kvar '+energy+'</span>':'<span>Nu −'+one(rate(at,wind,temp))+'/s</span><span>Här i natt −'+rest+'</span><span class="'+(forecast>0?'gcSafe':'gcWarn')+'">'+(forecast>0?'Kvar '+forecast:'Behöver '+(1-forecast)+' till')+'</span>';
   badge.hidden=feast<=0||dark;skyWind.classList.toggle('gcStopped',locked);
   points.forEach((b,i)=>{
    const loss=rate(i,wind,temp),hot=loss>=2.4,isHere=i===at;
    b.toggleAttribute('data-hot',hot);b.toggleAttribute('data-now',isHere);b.disabled=locked;
    const desc=i===4?'Nattkvist i lä':food[i]+' småkryp, förlust '+one(loss)+' per sekund';
    const title=locations[i]+', '+desc+', nattkostnad '+cost(day,i);
    if(b.title!==title){
     b.title=title;b.setAttribute('aria-label',title);
     b.innerHTML=i===4?'<span class="gcCenter">'+moon+'Nattkvist</span>':'<span>'+bug+food[i]+'</span><span class="gcWindCost">−'+one(loss)+'/s</span>';
    }
   });
   if(mode==='play'&&sleep){
    sleep.disabled=!!flight||forecast<=0;
    const label=forecast>0?(at===4?'Sov nu':'Sov här · −'+rest):power>day[2]?'Välj mer lä':'Samla mer mat';
    if(sleep.textContent!==label)sleep.textContent=label;
    const status=flight?'':at===4&&forecast>0?'safe':at===4?'seek':forecast>0?'enough':power>day[2]?'home':food[at]?'eat':'empty';
    if(status&&tag!==status){
     tag=status;
     message(({safe:'Du har tillräckligt för natten. Sov nu eller samla mer till morgonen.',seek:'Flyg ut till småkrypen. På kvisten med månen kostar natten '+day[2]+' energi.',enough:'Du kan sova här. Vid månen går det bara åt '+day[2]+'. Jämför med vad en flygtur kostar.',home:'Du har nog för natten vid månen, men själva flygturen kostar också energi. Ät lite till om du har tid.',eat:'Du äter. Titta på energin och jämför med nattkostnaden vid månen, '+day[2]+'.',empty:'Grenen är tom. Flyg till fler kryp eller sök lä vid månen. Där kostar natten '+day[2]+'.'})[status]);
    }
   }
  }
  function perch(i){
   body.style.left=x(col(i))+'%';body.style.top=(py(row(i))-5)+'%';
  }
  function move(i){
   if(mode!=='play'||flight||i===at||i<0||i>8)return;
   const dc=col(i)-col(at),dr=row(i)-row(at);
   power-=Math.max(Math.abs(dc),Math.abs(dr));eating=0;feast=0;
   if(power<=0)return fail('Flygturen tog din sista energi.');
   body.classList.toggle('gcLeft',dc<0);body.classList.add('gcFlying');
   flight={from:at,to:i,age:0,duration:reduced ? .06 : .22+.08*Math.hypot(dc,dr)};
   refresh(true);
  }
  function weather(){
   const part=elapsed/day[0],winds=day[3];
   temp=-(d*.75+1)+(day[1]+1+d*.75)*Math.min(1,.22*part+.78*Math.pow(part,2));
   const idx=Math.min(winds.length-1,Math.floor(winds.length*part));
   if(idx!==phase){phase=idx;wind=winds[idx];drawWind()}
   dim.style.opacity=.05+.68*part*part;
  }
  function stop(){cancelAnimationFrame(raf);raf=0;stamp=null}
  function resetFlight(){body.classList.remove('gcFlying');flight=null;perch(at)}
  function prepare(){
   stop();day=days[d];mode='ready';dayCount();power=dawn;at=4;elapsed=0;phase=-1;eating=0;feast=0;tag='';
   food=day[4].slice();cooldown=food.map(()=>0);resetFlight();weather();banner.textContent='';pad.replaceChildren();
   aside.textContent='Klara fem nätter i granen. Klicka på en gren eller använd piltangenterna. Stanna för att äta. På varje gren ser du antalet kryp och hur mycket energi fågeln förlorar per sekund.';
   button('Starta dygn '+(d+1),start);
   message((d?'Två kryp i gryningen gav ny energi. ':'')+'Natten kostar minst '+day[2]+'. Du har '+day[0]+' sekunder. Mot kvällen blir det kallare. Sov i lä vid månen eller på en annan gren om energin räcker.');
   refresh(true);
  }
  let sleep,pauseBtn,prior;
  function start(){
   if(disposed)return;
   stop();mode='play';tag='';pad.replaceChildren();banner.textContent='';
   aside.textContent='Stanna för att äta. Ett kryp ger upp till 8 poäng. En flygtur kostar 1 eller 2 poäng. Kylan ökar mot kvällen. Vid månen kostar natten '+day[2]+'. När tiden går ut sover du där du landar.';
   sleep=button('Sov nu',()=>{if(mode==='play'&&!flight&&power>cost(day,at))night()});
   pauseBtn=button('Pausa',pause);
   refresh(true);raf=requestAnimationFrame(loop);
  }
  function pause(){
   if(disposed)return;
   if(mode==='pause'){
    if(document.hidden)return;
    mode=prior;banner.textContent='';pauseBtn.textContent='Pausa';refresh(true);
    raf=requestAnimationFrame(loop);return;
   }
   if(mode!=='play'&&mode!=='night')return;
   prior=mode;mode='pause';stop();sleep.disabled=true;pauseBtn.textContent='Fortsätt';
   banner.textContent='Paus';skyWind.classList.add('gcStopped');
  }
  function night(){
   mode='night';resetFlight();nightTime=0;fromEnergy=power;nightBill=cost(day,at);
   wind=day[3].at(-1);sleep.disabled=true;drawWind();dim.style.opacity=.76;
   banner.textContent='Natt '+(d+1)+' · '+day[1]+' °C';
   message(at===4?'Du sover i lä vid stammen.':'Här kyler vinden fågeln. Natten kostar '+(nightBill-day[2])+' mer än vid stammen.');refresh(true);
  }
  function fail(reason){
   stop();mode='lost';resetFlight();power=0;pad.replaceChildren();banner.textContent='Energin tog slut';
   button('Försök igen på dygn '+(d+1),()=>{prepare();start()});
   aside.textContent='Du får börja om på samma dygn. Nätterna du klarat finns kvar.';
   message(reason+' Stanna och ät på sidan med lägre förlust. Flyg sedan in till månen.');refresh(true);
  }
  function dawnBreak(){
   stop();mode='won';refresh(true);banner.textContent='Natt '+(d+1)+' av 5 klar!';
   if(d===4){aside.textContent='Du överlevde fem kalla nätter i granen.';finish(true,'Du klarade fem vinternätter! I lä går det åt mindre energi för att hålla värmen.');return}
   dawn=Math.min(100,power+16);pad.replaceChildren();aside.textContent='Du klarade natten med '+Math.ceil(power)+' energi kvar. Småkrypen fylls på och fågeln äter två i gryningen.';
   message('Nästa natt blir det '+days[d+1][1]+' °C. I lä vid månen behövs mer än '+days[d+1][2]+' energi.');
   button('Starta dygn '+(d+2),()=>{d++;prepare();start()});
  }
  function loop(now){
   if(disposed||!dialog.open||!['play','night'].includes(mode))return;
   if(document.hidden){pause();return}
   const dt=stamp===null?0:Math.max(0,Math.min(.12,(now-stamp)/1000));stamp=now;
   if(mode==='night'){
    nightTime+=dt;power=Math.max(0,fromEnergy-nightBill*Math.min(1,nightTime/1.75));
    if(power<=0)return fail('Natten på den här grenen kostade '+nightBill+' poäng.');
    if(nightTime>=1.75)return dawnBreak();
   }else{
    elapsed=Math.min(day[0],elapsed+dt);weather();feast-=dt;
    power-=rate(at,wind,temp)*dt;
    if(power<=0)return fail('Du hann inte äta tillräckligt.');
    if(flight){
     const f=flight,p=Math.min(1,(f.age+=dt)/f.duration),start=f.from,end=f.to;
     body.style.left=(x(col(start))*(1-p)+x(col(end))*p)+'%';
     body.style.top=(py(row(start))*(1-p)+py(row(end))*p-5-4*Math.sin(p*Math.PI))+'%';
     if(p===1){at=end;resetFlight();eating=0}
    }else if(food[at]>0&&power<99){
     eating+=dt;
     if(eating>=.67){eating-=.67;food[at]--;if(!food[at])cooldown[at]=7;
      const gain=Math.min(8,100-power);power+=gain;badge.textContent='+'+Math.round(gain);feast=.47}
    }
    for(let i=0;i<9;i++)if(i!==at&&cooldown[i]>0&&(cooldown[i]-=dt)<=0)food[i]=day[4][i];
    if(elapsed>=day[0]&&!flight)night();
   }
   refresh();raf=requestAnimationFrame(loop);
  }
  function onKey(e){
   if(disposed||!dialog.open||e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey)return;
   if(e.key==='p'||e.key==='P'){if(!e.repeat)pause();return}
   if(!e.key.startsWith('Arrow')||mode!=='play')return;
   e.preventDefault();
   if(e.repeat)return;
   if(e.key==='ArrowUp'&&row(at)>0)move(at-3);
   if(e.key==='ArrowDown'&&row(at)<2)move(at+3);
   if(e.key==='ArrowLeft'&&col(at)>0)move(at-1);
   if(e.key==='ArrowRight'&&col(at)<2)move(at+1);
  }
  function hidden(){if(document.hidden&&(mode==='play'||mode==='night'))pause()}
  document.addEventListener('keydown',onKey);document.addEventListener('visibilitychange',hidden);
  prepare();
  return ()=>{disposed=true;stop();document.removeEventListener('keydown',onKey);document.removeEventListener('visibilitychange',hidden);points.forEach(b=>{b.disabled=true;b.onclick=null});skyWind.classList.add('gcStopped')};
 };
})();
