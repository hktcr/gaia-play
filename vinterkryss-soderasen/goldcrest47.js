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
 function sky(){
   let seed=23;const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
   let art=`<svg class="gcSky" viewBox="0 0 1000 660" preserveAspectRatio="none" aria-hidden="true">
   <defs><linearGradient id="gcSky47" x2="0" y2="1"><stop stop-color="#526f86"/><stop offset=".46" stop-color="#e9bd96"/><stop offset=".77" stop-color="#b8cbd0"/><stop offset="1" stop-color="#628294"/></linearGradient>
   <linearGradient id="gcWood47"><stop stop-color="#372f30"/><stop offset=".45" stop-color="#715341"/><stop offset="1" stop-color="#94725c"/></linearGradient>
   <g id="gcSprig47"><path d="M0 0Q45 5 88 34" fill="none" stroke="#324a3d" stroke-width="4"/>`;
   for(let i=0;i<16;i++){const a=i*5,b=a*.17+a*a*.0023;art+='<path d="M'+a+' '+b+'l19 22m-19-22 27 11m-27-11 29 2m-29-2 22 -9" stroke="'+['#183f3f','#386152','#45715c'][i%3]+'" stroke-width="3" fill="none" stroke-linecap="round"/>'}
   art+='</g></defs><rect width="1000" height="660" fill="url(#gcSky47)"/><circle cx="872" cy="152" r="58" fill="#ffecc1" opacity=".61"/>';
   for(let j=0;j<3;j++){
    art+='<g fill="'+['#859aa1','#476c79','#27515c'][j]+'" opacity=".68">';
    for(let a=-20;a<1060;a+=19+rnd()*38){const b=170+j*105+rnd()*190;art+='<path transform="translate('+a+' '+b+')" d="M0 0l-32 104 16-7-32 84 20-11-32 116 20-12-12 251h99l-9-245 21 7-35-118 20 12-28-83 13 7Z"/>'}
    art+='</g>';
   }
   art+='<path fill="url(#gcWood47)" d="M480 0H520L565 660H435Z"/>';
   for(let i=0;i<45;i++){const b=rnd()*670,a=500+(rnd()-.5)*(36+b*.11);art+='<path d="M'+a+' '+b+'l-5 25 4 18-3 11" stroke="#301f1e" opacity=".28" stroke-width="4" fill="none"/>'}
   for(let i=0;i<3;i++){
    const b=[134,281,494][i];
    for(let flip of [-1,1]){
     art+='<g transform="translate(500 '+b+') rotate('+(flip*[9,-6,-8][i])+') scale('+flip*[.73,.93,1][i]+' 1)"><path d="M0 3Q115 -6 261 3T493 -22Q390 28 250 19T0 23" fill="#594137"/>';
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
 // x and y are coordinates in a 1000 by 600 flight space. Time is in seconds.
 const days=[
  {light:26,cold:-4,night:54,wind:[2,3,2]},
  {light:24,cold:-6,night:60,wind:[-3,-4,3]},
  {light:22,cold:-8,night:65,wind:[4,-3,-5,3]},
  {light:21,cold:-11,night:71,wind:[-4,5,3,-5]},
  {light:19,cold:-14,night:77,wind:[5,-5,4,-5,6]}
 ];
 const clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,hi));
 const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const roosts=[{x:500,y:411},{x:190,y:175},{x:810,y:175}];
 const anchors=[[89,74],[302,66],[443,119],[692,64],[917,58],[81,265],[299,254],[710,246],[918,287],[166,360],[369,354],[634,344],[823,382],[87,522],[310,494],[661,518],[921,511]];
 function spawn(day,dawn){
  const spec=days[day],last=spec.wind.at(-1);
  const sites=roosts.map(({x,y},i)=>({x,y,bill:spec.night+(i===0?0:(x<500)===(last>0)?20:10)}));
  const food=anchors.flatMap(([u,v],i)=>{
   if(day>=2&&[2,10,11].includes(i)&&i!==[2,10,11][(day+1)%3])return [];
   if(day===4&&[1,12].includes(i))return [];
   const flip=day%2?1000-u:u;
   return [{u:flip,v:v+Math.sin(day*2+i)*day*6,phase:i*2.4+day,delay:0}];
  });
  const s={spec,sites,day,food,t:0,power:dawn,x:500,y:287,vx:0,vy:0,dir:1,anchor:null,hold:0,caught:0,loss:0};
  weather(s);for(const f of food)position(f,s);return s;
 }
 function position(f,s){
  const t=f.phase+s.t*(1.25+s.day*.16);
  f.x=f.u+Math.sin(t)*19+Math.cos(t*.43)*11;
  f.y=f.v+Math.cos(1.27*t)*(10+s.day*2);
 }
 function weather(s){
  const {wind,cold,light}=s.spec,a=s.t/light;
  s.temp=-1-s.day*.7+(cold+1+s.day*.7)*(.3*a+.7*a*a);
  const idx=Math.min(wind.length-1,Math.floor(wind.length*a));
  s.wind=wind[idx];
  const exposure=clamp((Math.abs(s.x-500)-85)/290,0,1);
  const lee=(s.x<500)===(s.wind>0)?1:.58;
  const gust=.8+.43*Math.sin(s.t*2.4+s.y/87)+.23*Math.cos(s.t*4.6);
  s.push=s.wind*gust*exposure*lee;
 }
 function fly(s,dt,keys,aim,onCatch){
  s.t=Math.min(s.spec.light,s.t+dt);weather(s);
  let h=+keys.right-keys.left,v=+keys.down-keys.up;
  if(aim){h=(aim.x-s.x)/57;v=(aim.y-s.y)/57}
  const len=Math.max(1,Math.hypot(h,v));
  const thrust=410,blend=1-Math.exp(-dt*13);
  s.vx+=(thrust*h/len+s.push*26-s.vx)*blend;
  s.vy+=(thrust*v/len-s.vy)*blend;
  if(Math.abs(s.vx)>38)s.dir=Math.sign(s.vx);
  s.x=clamp(s.x+s.vx*dt,41,959);s.y=clamp(s.y+s.vy*dt,39,558);
  const speed=Math.hypot(s.vx,s.vy),effort=Math.min(1,speed/thrust);
  s.loss=.55+.067*(-s.temp)+.55*effort+Math.abs(s.push)*.63;
  s.power-=dt*s.loss;
  if(s.power<=0)return 'empty';
  for(const f of s.food){
   position(f,s);
   if(f.delay>0){f.delay-=dt;continue}
   if(distance(s,f)<45){
    f.delay=9;s.caught++;const before=Math.ceil(s.power);
    s.power=Math.min(100,s.power+10);
    onCatch(f,Math.ceil(s.power)-before);
   }
  }
  const here=s.sites.find(p=>distance(s,p)<62);
  if(here!==s.anchor){s.hold=0;s.anchor=here}
  // Holding a course or just passing through a moon must never put the bird to sleep.
  if(here&&s.power>here.bill&&speed<125&&(!aim||distance(here,aim)<69)&&!Object.values(keys).some(Boolean)){
   s.hold+=dt;
   s.x+=(here.x-s.x)*dt*8;s.y+=(here.y-s.y)*dt*8;
  }else s.hold=0;
  if(s.hold>=.9||s.t>=s.spec.light)return here?'land':'late';
 }
 const meter=(key,label)=>'<div class="gcMeter"><span></span><div role="meter" aria-label="'+label+'" aria-valuemin="0" aria-valuemax="100" class="gcTrack"><i class="gc'+key+'"></i>'+(key==='Bar'?'<b class="gcMark"></b>':'')+'</div></div>';
 const css=`
 #journey section.goldcrest47{container-type:size;background:#163648;color:#fff;overflow:hidden;isolation:isolate;display:grid;grid-template-rows:auto minmax(0,1fr) auto;font:650 clamp(14px,min(2.1cqw,3.4cqh),22px)/1.2 system-ui;font-variant-numeric:tabular-nums}
 .goldcrest47 .gcTop,.goldcrest47 .gcBottom{display:flex;align-items:center;justify-content:space-between;gap:.4em;padding:.58em .88em;white-space:nowrap;background:linear-gradient(100deg,#123744,#205359)}
 .goldcrest47 .gcTop{display:grid;grid-template-columns:1.2fr .96fr 1fr;font-size:clamp(13px,2.1cqw,19px);gap:1.1em;padding:.5em .85em .6em}
 .goldcrest47 .gcTrack{position:relative;margin-top:.34em;height:.62em;border-radius:9px;background:#031e28;box-shadow:0 0 0 1px #ffffff35}
 .goldcrest47 .gcTrack i{display:block;height:100%;border-radius:inherit;background:#ffcf64}
 .goldcrest47 .gcTrack .gcEnough{background:#72edb3}
 .goldcrest47 .gcTrack .gcLight{background:#a3daff}
 .goldcrest47 .gcTrack .gcHurry{background:#ff9b68}
 .goldcrest47 .gcTrack .gcDraft{background:#ffa57a}
 .goldcrest47 .gcMark{position:absolute;top:-.16em;height:.94em;width:3px;transform:translateX(-50%);background:#fff;border-radius:2px;box-shadow:0 0 0 1px #132e46}
 .goldcrest47 .gcBottom{gap:.4em;flex-wrap:wrap;justify-content:space-evenly}
 #journey .jbody:has(.goldcrest47) aside{gap:8px}
 #journey .jbody:has(.goldcrest47) aside p{line-height:1.38}
 #journey .jbody:has(.goldcrest47) output{padding:10px}
 @media(max-height:690px){#journey .jbody:has(.goldcrest47) aside{font-size:15px}}
 @container (max-width:535px){.goldcrest47 .gcTop{grid-template-columns:1.24fr .98fr 1fr;gap:.62em;white-space:normal}.goldcrest47 .gcMeter{display:flex;flex-direction:column;justify-content:space-between;height:100%}}

 .goldcrest47 .gcBottom{font-size:.9em}.goldcrest47 .gcBottom b{color:#ffe599}
 .goldcrest47 .gcField{position:relative;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;cursor:crosshair}
 .goldcrest47 .gcField *{pointer-events:none}
 .goldcrest47 .gcSky,.goldcrest47 .gcDim,.goldcrest47 .gcWind{position:absolute;inset:0;width:100%;height:100%}
 .goldcrest47 .gcDim{background:linear-gradient(#0d2349,#073345);opacity:.12}
 .goldcrest47 .gcWind{overflow:hidden}
 .goldcrest47 .gcWind i{position:absolute;width:13%;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,#fff);animation:gcSnow49 linear infinite}
 @keyframes gcSnow49{from{left:-15%}to{left:112%}}
 .goldcrest47 .gcRoost,.goldcrest47 .gcMidge,.goldcrest47 .gcBird,.goldcrest47 .gcGain,.goldcrest47 .gcBeacon{position:absolute;transform:translate(-50%,-50%)}
 .goldcrest47 .gcRoost{padding:.25em .42em;background:#10333fef;border:2px solid #ffdc94;display:flex;align-items:center;gap:.22em;box-shadow:0 3px 9px #061b3390;border-radius:2em;color:#fff4c6}
 .goldcrest47 .gcRoost svg{display:block;width:1.24em;height:1.24em}
 .goldcrest47 .gcRoost.gcOpen{border-color:#dcffb0;background:#0b6744;box-shadow:0 0 .6em .2em #b7ff74af;color:white}
 .goldcrest47 .gcRoost.gcOpen:after{content:'✓'}
 .goldcrest47 .gcMidge{width:clamp(22px,min(4cqw,6cqh),45px);aspect-ratio:1;color:#231e15;background:radial-gradient(#fffede,#ffe082 70%,#ffb441);border:2px solid #fff4b2;box-shadow:0 0 .5em #ffe88c,0 2px 6px #071812;display:grid;place-items:center;border-radius:100%}
 .goldcrest47 .gcMidge svg{display:block;width:90%;height:90%}
 .goldcrest47 .gcMidge[hidden],.goldcrest47 .gcBeacon[hidden]{display:none}
 .goldcrest47 .gcBird{width:clamp(46px,min(10.6cqw,17cqh),132px);filter:drop-shadow(0 3px 2px #112d34ad) drop-shadow(0 0 3px #fff6d9)}
 .goldcrest47 .gcBird svg{display:block;width:100%;height:auto;overflow:visible}
 .goldcrest47 .gcFlap .gcWing{transform-origin:75px 34px;animation:gcBeat49 .12s alternate infinite ease-in-out}
 @keyframes gcBeat49{from{transform:rotate(-41deg)}to{transform:rotate(88deg)}}
 .goldcrest47 .gcBeacon{border:2px dashed #fff;box-shadow:0 0 0 1px #123a4a88;width:2em;height:2em;border-radius:100%}
 .goldcrest47 .gcGain{font:bold 1.25em system-ui;color:#fff7a8;text-shadow:0 1px 4px #04121b,0 -1px 4px #04121b;animation:gcCatch49 .8s both ease-out}
 @keyframes gcCatch49{0%{opacity:1;transform:translate(-50%,-50%) scale(.75)}45%{transform:translate(-50%,-135%) scale(1.1)}100%{opacity:0;transform:translate(-50%,-170%)}}
 .goldcrest47 .gcState{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;background:#0d2f3eeb;color:#fff9dc;border:1px solid #fff3b6aa;font-size:1.18em;line-height:1.35;box-shadow:0 6px 24px #0013268c;border-radius:16px;padding:.62em 1em}
 .goldcrest47 .gcState:empty{display:none}
 .goldcrest47 .gcRest *{animation-play-state:paused!important}
 .goldcrest47 .gcLand{position:absolute;top:110%;left:0;width:100%;height:.34em;background:#effd9e;border-radius:1em;transform-origin:left}
 @container (max-width:535px){.goldcrest47 .gcTop,.goldcrest47 .gcBottom{font-size:clamp(10px,3cqw,15px);padding:.7em .4em}.goldcrest47 .gcRoost{font-size:12px}}
 @media(prefers-reduced-motion:reduce){.goldcrest47 .gcWind i,.goldcrest47 .gcWing{animation:none}}
 `;
 window.Goldcrest47=function({stage,pad,message,finish,aside,button,dialog}){
  stage.className='goldcrest47';stage.style.backgroundImage='none';
  stage.innerHTML='<style>'+css+'</style><div class="gcTop">'+meter('Bar','Energi')+meter('Light','Återstående tid')+meter('Draft','Vindens påverkan')+'</div><div class="gcField" aria-label="Flyg genom småkrypen. Landa vid en grön måne.">'+sky()+'<div class="gcDim"></div><div class="gcWind"></div><div class="gcTargets"></div><i class="gcBeacon" hidden></i><div class="gcBird" aria-hidden="true">'+bird+'<b class="gcLand"></b></div><div class="gcState"></div></div><div class="gcBottom"><span></span><b></b><span></span></div>';
  const get=q=>stage.querySelector('.gc'+q),round=dialog.querySelector('#jround'),field=get('Field'),targets=get('Targets'),body=get('Bird'),wing=body.querySelector('svg'),bar=get('Bar'),banner=get('State'),wind=get('Wind'),dim=get('Dim'),beacon=get('Beacon'),land=get('Land'),top=get('Top').querySelectorAll("span"),light=get("Light"),draft=get("Draft"),mark=get("Mark"),bottom=get('Bottom').children;
  let day=0,dawn=34,s,mode='ready',raf=0,stamp=null,closed=false,gust,tag='',prior,nightTime,fromEnergy,pauseBtn,aim,pointer;
  const keys={right:false,left:false,up:false,down:false};
  const clear=()=>{for(const k of Object.keys(keys))keys[k]=false;aim=pointer=null;beacon.hidden=true};
  const stop=()=>{cancelAnimationFrame(raf);raf=0;stamp=null;clear();body.classList.remove('gcFlap');field.classList.add('gcRest')};
  const place=(el,p)=>{el.style.left=p.x/10+'%';el.style.top=p.y/6+'%'};
  const make=(type,html,p)=>{const el=document.createElement('div');el.className='gc'+type;el.innerHTML=html;place(el,p);targets.append(el);return el};
  const put=(el,txt)=>{if(el.textContent!==txt)el.textContent=txt};
  function setMeter(el,percent,hint){
   const n=clamp(percent,0,100),track=el.parentElement;
   el.style.width=n+'%';
   if(track.getAttribute('aria-valuenow')!==String(Math.round(n)))track.setAttribute('aria-valuenow',String(Math.round(n)));
   if(track.getAttribute('aria-valuetext')!==hint)track.setAttribute('aria-valuetext',hint);
  }
  function render(){
   const dark=mode==='night'||mode==='won'||(mode==='pause'&&prior==='night');
   if(gust!==s.wind){
    gust=s.wind;wind.style.transform=gust<0?'scaleX(-1)':'none';
    wind.innerHTML=Array.from({length:Math.abs(gust)*4},(_,j)=>'<i style="top:'+((j*41+13)%100)+'%;animation-duration:'+5.4/Math.abs(gust)+'s;animation-delay:-'+(j*.31)+'s"></i>').join('');
   }
   dim.style.opacity=dark?.74:.08+.55*(s.t/s.spec.light)**2;
   place(body,s);
   const angle=clamp(s.vy*.05,-22,22);
   wing.style.transform='scaleX('+s.dir+') rotate('+angle+'deg)';
   land.style.transform='scaleX('+Math.min(1,s.hold/.9)+')';
   for(const f of s.food){f.el.hidden=dark||f.delay>0;if(!f.el.hidden)place(f.el,f)}
   for(const p of s.sites)p.el.classList.toggle('gcOpen',s.power>p.bill&&!dark);
   const need=(dark?s.anchor.bill:s.spec.night)+1,left=Math.ceil(s.spec.light-s.t);
   const extra=dark?s.anchor.bill-s.spec.night:Math.abs(s.push)*.63;
   const exposure=dark?extra/20:extra/(6*1.46*.63);
   const rate=n=>n.toFixed(1).replace('.',',');
   const phase=dark?(mode==='won'?'Gryning':'Natt kvar'):'Ljus kvar '+left+' s';
   const air=dark?(extra?'Vind +'+extra:'I lä'):extra<.05?'I lä':'Vind −'+rate(extra)+'/s';
   const power=Math.ceil(s.power);
   put(top[0],'Energi '+power+(dark?' / 100':' · Mål '+need));
   put(top[1],phase);
   put(top[2],air);
   mark.style.left=need+'%';mark.hidden=dark;
   bar.classList.toggle('gcEnough',!dark&&power>=need);
   light.classList.toggle('gcHurry',!dark&&left<=6);
   setMeter(bar,s.power,power+' av 100'+(dark?'':'. Minst '+need+' för natten i lä.'));
   setMeter(light,100*(dark?1-nightTime/1.8:1-s.t/s.spec.light),phase);
   setMeter(draft,100*exposure,dark?extra+' extra under natten':rate(extra)+' extra energi per sekund');
   put(bottom[0],Math.round(dark?s.spec.cold:s.temp)+' °C · '+(s.wind>0?'→ ':'← ')+Math.abs(s.wind)+' m/s');
   put(bottom[1],dark?'Natt −'+s.anchor.bill:s.hold?'Landar …':s.power>s.spec.night?'Till en grön måne':'Kryp '+s.caught+' · Ät fler');
   put(bottom[2],dark?'Gryning '+Math.max(0,Math.ceil(fromEnergy-s.anchor.bill)):'Totalt −'+rate(s.loss)+'/s');
   if(mode!=='play')return;
   const status=s.anchor&&s.power>s.anchor.bill?'stop':s.power>s.spec.night?'land':s.t>s.spec.light*.65?'dusk':'eat';
   if(tag!==status){
    tag=status;message(({stop:'Stanna vid månen. Släpp pilarna och vänta tills strecket under fågeln är fyllt.',land:'Nu kan du sova. Flyg till en grön måne med en bock. Vid stammen går det åt minst energi.',dusk:'Snart mörkt! Sikta på krypen nära stammen och håll koll på tiden.',eat:'Den orange stapeln visar hur mycket extra energi vinden tar varje sekund. Nära stammen är det lä.'})[tag]);
   }
  }
  function prepare(){
   stop();mode='ready';s=spawn(day,dawn);tag='';round.textContent='Dygn '+(day+1)+' av 5';
   s.loss=.55+.067*(-s.temp);
   targets.replaceChildren();banner.textContent='';pad.replaceChildren();
   for(const p of s.sites)p.el=make('Roost',moon+p.bill,p);
   for(const f of s.food)f.el=make('Midge',bug,f);
   aside.textContent='Överlev fem nätter. Flyg med pilarna eller klicka i granen. Fånga lysande kryp tills energin når det vita strecket. Varje kryp ger upp till 10 energi.';
   button('Starta dygn '+(day+1),start);
   message('Landa vid en grön måne före mörkret. Stanna där en sekund. Siffran är nattens kostnad. Vid stammen är det lä och energin räcker längst.');
   render();
  }
  function start(){
   if(closed||mode!=='ready')return;
   mode='play';field.classList.remove('gcRest');body.classList.add('gcFlap');pad.replaceChildren();
   aside.textContent='Fånga kryp och landa vid en grön måne innan ljuset tar slut. Stanna där en sekund. Det vita strecket visar hur mycket energi du behöver vid stammen.';
   pauseBtn=button('Pausa',pause);render();raf=requestAnimationFrame(frame);
  }
  function pause(){
   if(closed||!dialog.open)return;
   if(mode==='pause'){
    if(document.hidden)return;
    mode=prior;banner.textContent='';pauseBtn.textContent='Pausa';field.classList.remove('gcRest');body.classList.toggle('gcFlap',mode==='play');
    render();raf=requestAnimationFrame(frame);return;
   }
   if(mode!=='play'&&mode!=='night')return;
   prior=mode;mode='pause';stop();pauseBtn.textContent='Fortsätt';banner.textContent='Paus';
  }
  function lose(reason){
   stop();mode='lost';pad.replaceChildren();banner.textContent='Försök igen';
   button('Försök igen på dygn '+(day+1),()=>{prepare();start()});
   aside.textContent='Du får börja om på samma dygn. Nätterna du klarat finns kvar.';
   message(reason);render();
  }
  function night(){
   mode='night';clear();body.classList.remove('gcFlap');nightTime=0;fromEnergy=s.power;
   s.wind=s.spec.wind.at(-1);s.hold=0;s.x=s.anchor.x;s.y=s.anchor.y-49;s.vy=0;
   banner.textContent='Natt '+(day+1)+' · '+s.spec.cold+' °C';
   message(s.anchor===s.sites[0]?'Du sover i lä vid stammen.':'Den här kvisten är mer utsatt för vinden. Natten kostar '+(s.anchor.bill-s.spec.night)+' mer än vid stammen.');
  }
  function next(){
   stop();mode='won';render();banner.textContent='Natt '+(day+1)+' av 5 klar!';
   if(day===4){aside.textContent='Du överlevde fem nätter i granen.';finish(true,'Du klarade fem vinternätter! I lä går det åt mindre energi för att hålla värmen.');return}
   dawn=Math.min(42,s.power+18);pad.replaceChildren();
   aside.textContent='Du vaknar med '+Math.ceil(s.power)+' energi kvar. Ett par småkryp i gryningen fyller på inför nästa dygn.';
   message('Nästa natt blir det '+days[day+1].cold+' °C. Vid stammen behöver du minst '+(days[day+1].night+1)+' energi.');
   button('Starta dygn '+(day+2),()=>{day++;prepare();start()});
  }
  function caught(f,points){
   const plus=make('Gain',points?'+'+points:'Fullt',f);
   plus.addEventListener('animationend',()=>plus.remove(),{once:true});
  }
  function frame(now){
   if(closed||!dialog.open||!['play','night'].includes(mode))return;
   if(document.hidden){pause();return}
   let dt=stamp===null?0:clamp((now-stamp)/1000,0,.12);stamp=now;
   if(mode==='night'){
    nightTime+=dt;s.power=Math.max(0,fromEnergy-s.anchor.bill*Math.min(1,nightTime/1.8));
    if(s.power<=0)return lose('På den här kvisten behövdes mer än '+s.anchor.bill+' energi. Försök hinna in till stammen.');
    if(nightTime>=1.8)return next();
   }else{
    while(dt>0){
     const h=Math.min(dt,1/90);dt-=h;
     const result=fly(s,h,keys,aim,caught);
     if(result==='empty')return lose('Energin tog slut. Fånga småkrypen och ta vägen genom lä vid stammen.');
     if(result==='late')return lose('Mörkret kom innan du hann till en nattkvist. Flyg till en grön måne lite tidigare.');
     if(result==='land'){night();break}
    }
   }
   render();raf=requestAnimationFrame(frame);
  }
  const arrows={arrowright:'right',d:'right',arrowleft:'left',a:'left',arrowup:'up',w:'up',arrowdown:'down',s:'down'};
  function key(e){
   if(closed||!dialog.open||e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;
   const k=e.key.toLowerCase();
   if(k==='p'&&e.type==='keydown'&&!e.repeat){pause();return}
   if(mode!=='play'||!Object.hasOwn(arrows,k))return;
   e.preventDefault();e.stopPropagation();keys[arrows[k]]=e.type==='keydown';
   if(keys[arrows[k]]){aim=pointer=null;beacon.hidden=true}
  }
  function steer(e){
   if(mode!=='play'||e.isPrimary===false)return;
   if(e.type==='pointerdown'){
    if(e.button!==0)return;
    clear();pointer=e.pointerId;field.setPointerCapture?.(pointer);
   }
   if(e.pointerId!==pointer)return;
   const r=field.getBoundingClientRect();
   aim={x:clamp((e.clientX-r.left)*1000/r.width,41,959),y:clamp((e.clientY-r.top)*600/r.height,39,558)};
   const moon=s.sites.find(p=>distance(aim,p)<58);
   if(moon)aim={x:moon.x,y:moon.y};
   place(beacon,aim);beacon.hidden=false;
   if(e.type==='pointerup')pointer=null;
  }
  function blur(){if(mode==='play'||mode==='night')pause()}
  function hide(){if(document.hidden)blur()}
  const events=[[document,'keydown',key],[document,'keyup',key],[document,'visibilitychange',hide],[window,'blur',blur],[field,'pointerdown',steer],[field,'pointermove',steer],[field,'pointerup',steer],[field,'pointercancel',clear]];
  events.forEach(([el,type,fn])=>el.addEventListener(type,fn));prepare();
  return ()=>{closed=true;stop();events.forEach(([el,type,fn])=>el.removeEventListener(type,fn))};
 };
})();
