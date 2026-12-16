"use strict";
(()=>{
 const games={GRANFRÖ:["Följ vinden","e3"],UTTER:["Mellan två bäckar","e0"],NÄBB:["Sex sätt att äta","j1"],ENERGIBUDGET:["Före frosten","e1"],VÄRMEFÖRLUST:["Nattkvisten","a3"]};
 const old=window.WinterPuzzles,dlg=document.createElement('dialog');
 dlg.id='journey';dlg.setAttribute('aria-labelledby','jname');document.body.append(dlg);
 dlg.innerHTML='<header><h2 id="jname"></h2><strong id="jround"></strong><button class="exit">Tillbaka till krysset</button></header><div class="jbody"><section></section><aside><p></p><div class="jcontrols"></div><output aria-live="polite"></output></aside></div>';
 const $=s=>dlg.querySelector(s),stage=$('section'),pad=$('.jcontrols'),note=$('output');
 let key,level,award,dispose,over,anim,act,run;
 const names=Object.keys(games),img=id=>'assets/r45/'+id+'.jpg';
 const button=(s,f)=>{let b=document.createElement('button');b.textContent=s;b.onclick=f;pad.append(b);return b};
 function cancel(){cancelAnimationFrame(anim);dispose?.();act=run=dispose=null}
 function message(s){note.textContent=s}
 function finish(ok,text){
  cancel();pad.replaceChildren();message(text);
  if(!ok){button('Försök igen',start).focus();return}
  if(level<2){button('Till bana '+(level+2),()=>{level++;start()}).focus();return}
  over=true;award?.(key);
  message(text+' Ditt ord är '+key+'.');button('Tillbaka till krysset',()=>dlg.close()).focus()
 }
 function start(){
  cancel();over=false;pad.replaceChildren();stage.replaceChildren();message('');dlg.scrollTop=0;
  $('#jname').textContent=games[key][0];$('#jround').textContent='Bana '+(level+1)+' av 3';stage.className='';stage.style.backgroundImage='url('+img(games[key][1])+')';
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
 function river(){
  let x=5,y=0,t=0,hits=0,shield=0,started=false;const top=5+2*level,rows=[];
  $('aside p').textContent='Ta dig till bäcken högst upp. Vänta på gräset mellan körfälten. Pilarna flyttar dig ett steg. Tre krockar ger ett nytt försök.';
  scene('<div class="road"></div>');let road=$('.road');
  for(let i=0;i<=top;i++){
   let row=document.createElement('div');road.append(row);row.style.bottom=(i*100/(top+1))+'%';row.style.height=(100/(top+1))+'%';
   if(i===0||i===top){row.className="creek";continue}
   if(i%3===0){row.className="bank";continue}
   row.className='lane';
   for(let j=0;j<2;j++){const car=document.createElement('i');row.append(car);car.style.backgroundColor=['#aa4939','#f2c163','#48849a'][(i+j)%3];rows.push({i,car,offset:(i*3+j*7)%14,v:(i%2===0?-1:1)*(1.6+.48*level+.24*(i%4))})}
  }
  let ot=document.createElement('div');ot.className='ot';ot.innerHTML='<svg viewBox="0 0 64 82" height="100%" width="100%" aria-hidden="true"><g fill="#764329" stroke="#432b23" stroke-width="2.3"><path d="M22 25Q10 10 8 20L16 35L12 55L19 56L25 50Q40 63 18 79Q44 75 40 52L52 57L48 33Q63 12 51 17L43 24Q32 15 22 25Z"/><ellipse cx="32" cy="18" rx="18" ry="15"/><circle cx="15" cy="19" r="4"/><circle cx="49" cy="19" r="4"/></g><path d="M24 36Q19 47 33 50Q43 47 40 32" fill="#935937"/><g fill="#261e1e"><ellipse cx="32" cy="10" rx="10" ry="6" fill="#edce99"/><ellipse cx="32" cy="6" rx="5" ry="3"/><circle cx="23" cy="15" r="3"/><circle cx="41" cy="15" r="3"/></g><path d="M26 9L9 4M26 11L8 10M38 9L55 4M38 11L56 10" stroke="#f6eada" fill="none"/></svg>';road.append(ot);
  function place(){ot.style.left=(x+.5)*100/11+'%';ot.style.bottom=(y+.5)*100/(top+1)+'%';ot.style.opacity=shield>0?.6:1}
  function draw(){
   place();for(const {i,car,offset,v} of rows){
    const a=((offset+t*v)%14+14)%14-1.5;car.style.left=a/11*100+'%';car.style.transform=v>0?'':'scaleX(-1)';
    if(i===y&&Math.abs(a-x-.5)<1.16&&!shield){hits++;x=5;y=0;shield=1;place();message('Tillbaka vid bäcken. '+(3-hits)+' liv kvar.');if(hits>=3){finish(false,'Följ en lucka och vänta på gräsremsan.');return}}
   }
  }
  act=k=>{if(!['↑','↓','←','→'].includes(k))return;started=true;x=Math.min(10,Math.max(0,x+(k==='→')-(k==='←')));y=Math.max(0,y+(k==='↑')-(k==='↓'));shield=0;draw();if(y===top)finish(true,'Framme! En strandremsa under en bro kan låta en utter följa vattnet förbi vägen.')};
  for(const k of ['↑','←','↓','→'])button(k,()=>act?.(k)).setAttribute('aria-label',({'↑':'Framåt','↓':'Backa','←':'Vänster','→':'Höger'})[k]);
  pad.classList.add('arrows');dispose=()=>pad.classList.remove('arrows');message('3 liv · Använd knapparna eller piltangenterna.');tick(dt=>{t+=dt;shield=Math.max(0,shield-dt);draw()})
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
   for(let i of shuffle(pool)){let b=document.createElement('button');b.innerHTML='<img src="'+img(foods[i][0])+'" alt="Fågel '+(stage.childElementCount+1)+'">';stage.append(b);
    b.onclick=()=>{if(i!==target){b.disabled=true;message(foods[i][1]+'. '+foods[i][3]+' Försök igen.');return}
     for(let c of stage.children)c.disabled=true;b.className="picked";let text=foods[i][1]+'. '+foods[i][3];if(++score===total)finish(true,text);else{message(text);button('Nästa jämförelse',()=>{message('');round()}).focus()}}
   }
  }round()
 }
 function nest(){
  let energy=6,leaves=0,turn=0;const budgets=[[5,5,5],[6,4,6],[6,6,5,5]][level],worms=[[4,3,2],[3,5,2],[6,2,5,2]][level],limit=worms.length;
  function show(){
   const cost=budgets.reduce((s,n)=>s+Math.max(1,n-leaves),0);
   stage.innerHTML='<div class="ledger">Fettreserv <b>'+energy+'</b><br>Lövlager <b>'+leaves+'</b><br>Nattens kostnad <b>'+cost+'</b></div>';
   $('aside p').textContent='Nattens timmar kostar '+budgets.join(' + ')+' energipoäng före skydd. Varje lövlager sparar en poäng per timme, ner till en poäng. Du behöver minst en poäng kvar i gryningen.';
   pad.replaceChildren();
   if(turn===limit){finish(energy>cost,'I gryningen har du '+(energy-cost)+' poäng. '+(energy>cost?'Boet bromsar värmeförlusten.':'Se när det lönar sig att hämta löv i stället för mat.'));return}
   message('Val '+(turn+1)+' av '+limit+' · Mat ger i tur och ordning '+worms.join(', ')+' poäng. Du kan bära ett lövlager i stället.');
   button('Leta mat · +'+worms[turn],()=>{energy+=worms[turn++];show()});button('Hämta löv',()=>{leaves++;turn++;show()})
  }show()
 }
 function branch(){
  const wind=[[1,3,1,2,4],[3,1,4,2,5,1],[1,5,2,4,1,6,2]][level],goal=[7,10,13][level];let i=0,e=5,food=0;
  function show(){
   pad.replaceChildren();stage.innerHTML='<div class="ledger">Energi <b>'+e+'</b><br>Småkryp <b>'+food+' / '+goal+'</b><br>Flygturer kvar <b>'+(wind.length-i)+'</b></div><div class="twigs">'+wind.map((w,k)=>'<b class="'+(k===i?'current':k<i?'past':'')+'">'+w+'</b>').join('')+'</div>';
   if(e<=0||i===wind.length){finish(e>0&&food>=goal,e<=0?'Energin tog slut i vinden.':food<goal?'Du behöver fler småkryp före solnedgången.':'Nattkvisten är nådd med energi kvar!');return}
   $('aside p').textContent='Varje flygtur för dig en gren närmare nattkvisten. Siffrorna visar hur mycket energi du förlorar i vinden. Varje flygtur kostar dessutom en poäng. Mat ger en poäng per kryp. Ha energi kvar och samla minst '+goal+' kryp.';
   message('På nästa yttergren kostar vinden '+wind[i]+' poäng. I lä kostar den en poäng.');
   for(const outside of [false,true])button(outside?'Yttergren · 3 kryp':'I lä · 1 kryp',()=>{let n=outside?3:1;e+=n-(outside?wind[i]:1)-1;food+=n;i++;show()})
  }show()
 }
 dlg.addEventListener('keydown',e=>{let k={ArrowRight:'→',ArrowUp:'↑',ArrowLeft:'←',ArrowDown:'↓'}[e.key];if(k&&act){e.preventDefault();if(!e.repeat)act(k)}});
 $('.exit').onclick=()=>dlg.close();dlg.onclose=cancel;
 window.WinterPuzzles=Object.freeze({has:k=>names.includes(k)||old.has(k),name:k=>games[k]?.[0]||old.name(k),open(k,f){if(!names.includes(k))return old.open(k,f);if(dlg.open)return;key=k;award=f;level=0;window.dispatchEvent(new Event('winter-arcade-open'));dlg.showModal();start()},hide(){cancel();if(dlg.open)dlg.close();old.hide()},clear(){this.hide();old.clear()}})
})();
