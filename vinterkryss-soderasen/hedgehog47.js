"use strict";
(()=>{
// The die stream is checked before the first move and replayed after a retry.
const trails=[
 ['Bokbacken',20,9,'FLFS.L!F.LFSF!FLSF.LF',4],
 ['Bäcken',20,10,'FLS.FL!FL.FSLF!LFS.FL!F.L',5],
 ['Frostängen',20,12,'LFSF.LF!SL.FFL!FL.SFLF!F.LS.F',5],
 ['Kallkällan',20,14,'FL.SFLF!LFS.LF!SFL.FSL!LF.FSL!FLF',6],
 ['Första snön',21,16,'SFL.FSL!LF.SFLF!FSL.FL!FLFS.LF!SL.FLF',7]
];
const names={F:'food',L:'leaf',S:'shelter','!':'event','.':'plain'};
const weather=[['Kall vind','Det blåser över den öppna marken.'],['Kallt regn','Regnet kyler igelkotten.'],['Frostnatt','Frosten kryper in under buskarna.'],['Snöby','Vinden driver in snö från fältet.']];
function board(l){
 const [name,power,base,str,bill]=trails[l],cells=['start',...Array.from(str,c=>names[c]),'home'],end=cells.length-1;
 const barriers=cells.flatMap((k,i)=>k==='event'?[i]:[]);const goal=s=>barriers.find(x=>x>s.p)??end;
 const night=s=>Math.max(2,base-s.leaves*5);
 const initial=()=>({p:0,e:power,leaves:0,cover:false,t:0});
 function options(s,die){
  if(s.e<=0||s.p===end)return [];
  const stop=goal(s),dest=[...new Set([Math.max(1,die-1),die,die+1].map(n=>Math.min(stop,s.p+n)))];
  return dest.map(p=>{
   const kind=cells[p],steps=p-s.p,e=s.e-steps;
   const v={p,e,leaves:s.leaves,cover:s.cover,t:s.t+1};
   if(e>0){
    if(kind==='food')v.e+=6;
    if(kind==='leaf')v.leaves++;
    if(kind==='shelter')v.cover=true;
   }
   return {v,p,kind,steps};
  })
 }
 function resolve(v){
  if(v.e<=0||cells[v.p]!=='event')return [v];
  if(v.cover)return [{...v,cover:false}];
  return [{...v,e:v.e-bill},...(v.leaves?[{...v,leaves:v.leaves-1}]:[])];
 }
 const win=s=>s.p===end&&s.e>night(s);
 return {l,name,power,base,bill,cells,end,goal,night,initial,options,resolve,win,barriers}
}
// Twenty verified dice sequences per trail. Retrying keeps the dice, so a new plan is possible.
const runs=[["2414566125336122335251","4643611133415245633261","3254235642533552264216","3244514524441641224114","2444225535365632543626","2335363354451546554543","2316516415245662265152","3255424421426545124633","3653216146266262363153","4315433251425633645222","4653321132611344546632","3315462622553451211512","2543166212451316616354","2411643663644244324545","3233216455153436522451","4341256143663243511454","3122622164232315463346","4365511166522421144364","4451115366516333463163","2334452331361223121125"],["25142244343433653424516453","56314224221335645553433542","56122442624363251111334661","22421521662142623245122541","23562236251544415431566426","21332416643562244544251413","43521414225242442512661415","55132114656543545132543633","23425424326544622233353552","23352525322644151333453321","51211332265313614246414451","44313442223642134641321343","25421146512514335134152564","22562622325251452146155456","22321654135662525362335331","54222315211163661664431613","24316323635416466226253564","51135116213541165552535632","44331234141615526656444533","52142523125624545431616421"],["356635152213145414636553121442","422352165355514223432611443622","213661264411532214131266366154","436325514226533142246322561121","435315424416156612322166231113","513625511264144533662254631145","431445151453433566424225662563","431142256434163361544241343524","343313516644451442154613314243","211661664152456633131426334326","355214533163243125221144216353","366511251133651245136411561652","364531113334455353154511216445","234622625212416414121156541344","445521261215535564166434311216","355513225623152443233333131321","536211325562462132234163132542","316215346153435264315123325516","413613525513152214126562623215","553132432241242456623365615651"],["2562332135543221362314541141655612","2345541145513143543632361263546224","5432534361212425541656325244124563","2134423212565456126331662654155134","5512251631252642214542424425514454","2363141526155235341654214465515214","2142312651265331454452611143534442","5126343134434631324512461355434542","5236144115244446126553462566623134","2442212266564445245126621231225642","4244533341233114235531564151454346","2611463236612231661534334552431643","5314343313531626251622543214454314","2642524426111613412365614523154323","4115525562211166362111645434334632","2651411454221451564152316323124235","2334242514261645532555224466324633","2633442625611215122314366246563421","5414414616111115316545221425215541","2241612255263424641563412153211455"],["44256244231124361511215136354365325543","23315434253355363564363353632426321355","55122245322611416213133166264312656165","25314542222535454555214253635621144213","53346141523216322663625352545522322134","36353531613215142511265232263453435161","56152222332435415662144615616654221235","55432331322161226313421313415432461231","21511435462436134256634351455311256241","46132534413421452315211216163125311435","35113344345153312636541344113236643642","36632265331611116456536141423224665554","25244521262566264555542314234166331221","23316446323333552653326315565425261312","52644116121451663431245431214334622421","53124512633114631165445636625332113134","34354441532142152335635425514221113231","21124643141164455535563665535626322243","21446143131436344311235215563136114635","43125323165521364533625166163631254511"]];
if(typeof module==='object'&&module.exports){module.exports={board,runs};return}
const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const hedgehog='<svg aria-hidden="true" viewBox="0 0 200 130"><ellipse cx="97" cy="113" rx="83" ry="10" fill="#261b0f" opacity=".4"/><g fill="#482d21"><ellipse cx="59" cy="107" rx="21" ry="9"/><ellipse cx="144" cy="109" rx="18" ry="8"/></g><path fill="#dbad72" stroke="#492817" stroke-width="5" d="M17 89Q45 16 107 26Q143 27 164 63L190 78Q174 103 122 105Q35 115 17 89"/><path fill="#563222" stroke="#392015" stroke-width="5" d="M15 94Q-5 20 84 13Q129 10 152 41Q121 41 103 96Q47 111 15 94"/>'+each(39,i=>{const a=(i%10)/10*2.55+3.03,r=1-Math.floor(i/10)*.19,x=81+66*Math.cos(a)*r,y=86+66*Math.sin(a)*r;return '<path transform="translate('+x+' '+y+') rotate('+(a*57.3+58)+')" d="M-6 12L0 -11L6 12" fill="'+['#be8751','#95603f','#73472f'][i%3]+'"/><path transform="translate('+x+' '+y+') rotate('+(a*57.3+58)+')" d="M-2 -3L0 -11L2 -3" fill="#ffe1a2"/>'})+'<circle cx="123" cy="55" r="13" fill="#78412a" stroke="#e4b589" stroke-width="4"/><path fill="#f6d6a2" d="M114 95Q121 68 143 59L182 83Q146 109 114 95"/><circle cx="145" cy="69" r="9" fill="#1a1c18"/><circle cx="148" cy="66" r="3" fill="white"/><ellipse cx="187" cy="78" rx="10" ry="8" fill="#211913"/></svg>';

const die=n=>'<svg viewBox="0 0 50 50" aria-hidden="true"><rect x="2" y="2" width="46" height="46" rx="10" fill="#fff5cf" stroke="#7e5427" stroke-width="2"/>'+[[12,12],[38,38],[38,12],[12,38],[12,25],[38,25],[25,25]].map(([x,y],i)=>(i===6?n%2:n>=2*(1+Math.floor(i/2)))?'<circle cx="'+x+'" cy="'+y+'" r="4" fill="#663e28"/>':'').join('')+'</svg>';
const labels={food:'Mat +6',leaf:'Löv',shelter:'Skydd',event:'Väder',plain:'Stig',home:'Boet'};
let attempt;
window.Hedgehog47=function({stage,pad,aside,dialog,level,button,finish,message}){
 const m=board(level),{cells,end}=m,art=window.Hedgeboard49(level,cells),icon=window.Hedgeboard49.icon;
 if(attempt?.level!==level)attempt={level,rolls:runs[level][Math.floor(Math.random()*runs[level].length)]};
 const rolls=attempt.rolls,slow=!matchMedia('(prefers-reduced-motion: reduce)').matches;
 let s=m.initial(),cancelled=false,busy=false,history=[],targets=[],mode='ready',dieValue=0;
 const timers=new Set(),after=(ms,fn)=>{const id=setTimeout(()=>{timers.delete(id);if(!cancelled&&dialog.open)fn()},slow?ms:0);timers.add(id)};
 stage.className='hedge49';stage.style.backgroundImage='none';
 stage.innerHTML='<div class="h49hud"></div><div class="h49land">'+art.svg+'</div><div class="h49key">'+['food','leaf','shelter','event'].map((k,i)=>'<span>'+icon(k)+['Mat +6','Löv till boet','Skydd','Väderstopp'][i]+'</span>').join('')+'</div>';
 const q=x=>stage.querySelector(x),svg=q('.h49map'),hud=q('.h49hud');
 const make=(name,cl)=>{let n=document.createElementNS('http://www.w3.org/2000/svg',name);n.setAttribute('class',cl);svg.append(n);return n};
 const halos=make('g','h49halos'),pet=make('g','h49pet');
 pet.innerHTML='<circle r="37" fill="#fff8d4" stroke="#193c34" stroke-width="5"/><g>'+hedgehog.replace('<svg ','<svg x="-39" y="-26" width="78" height="52" ')+'</g>';
 function place(p){const [x,y]=art.points[p];pet.setAttribute('transform','translate('+x+' '+y+')');pet.lastElementChild.setAttribute('transform',p&&x<art.points[p-1][0]?'scale(-1 1)':'scale(1 1)')}
 function stats(){
  const fields=[['Ruta',s.p+' / '+end],['Energi',s.e],['Löv',s.leaves],['Skydd',s.cover?'Ja':'Nej'],['Natten kostar',m.night(s)]];
  hud.innerHTML=fields.map(([k,v])=>'<span>'+k+' <b>'+v+'</b></span>').join('')
 }
 function clear(){pad.replaceChildren();halos.replaceChildren();targets=[]}
 function action(name,fn,cls=''){const b=button(name,()=>{if(!cancelled&&!busy)fn()});b.className=cls;return b}
 function dieLine(n){let el=document.createElement('div');el.className='h49die';el.innerHTML=die(n)+'<b>Du slog '+n+'</b>';pad.append(el);return el}
 function allowUndo(){if(history.length)action('Ångra drag',undo,'h49undo')}
 function undo(){
  if(busy||!history.length)return;
  s=history.pop();place(s.p);stats();showMoves();
  message('Samma slag. Välj en annan ruta.')
 }
 function nextWeather(){let k=m.goal(s);return k===end?'Nästa stopp är boet. Ha mer än '+m.night(s)+' energi kvar där.':'Väder på ruta '+k+'. '+(s.cover?'Du har skydd.':'Utan skydd kostar det '+m.bill+' energi eller ett löv.')}
 function ready(note){
  mode='ready';busy=false;clear();stats();
  aside.textContent=s.p?nextWeather():'Nå boet på ruta '+end+' och klara natten. Varje steg kostar 1 energi. Du får gå så långt som tärningen visar eller ett steg kortare eller längre.';
  const roll=action('Slå tärningen',throwDie,'h49roll');roll.innerHTML=die(dieValue||5)+'<span>Slå tärningen</span>';
  allowUndo();message(note||'Mat ger energi. Löv sänker nattens kostnad med upp till 5. Skydd hjälper vid nästa utropstecken.');
 }
 function throwDie(){
  if(mode!=='ready'||busy)return;
  busy=true;mode='rolling';clear();
  const n=Number(rolls[s.t]);let count=0;message('Tärningen rullar…');
  function spin(){if(slow&&count++<5){pad.replaceChildren();dieLine((n+count)%6+1).classList.add('rolling');after(60,spin)}else showMoves()}
  spin()
 }
 function showMoves(){
  busy=false;mode='choose';clear();dieValue=Number(rolls[s.t]);dieLine(dieValue);
  targets=m.options(s,dieValue);
  const stop=m.goal(s),limit=stop-s.p<dieValue+1,where=stop===end?'boet':'väderrutan';
  const choices=targets.map(mv=>mv.steps);
  const list=choices.length===3?choices[0]+', '+choices[1]+' eller '+choices[2]:choices.join(' eller ');
  aside.textContent=limit
    ? (choices.length===1?'Gå '+list+' steg. ':'Välj '+list+' steg. ')+'Du kommer högst till '+where+' på ruta '+stop+'.'
    : 'Välj '+list+' steg. Du får ändra slaget med ett steg. Tryck på en markerad ruta.';
  pad.querySelector('.h49die').setAttribute('role','status');
  for(const [idx,mv] of targets.entries()){
   const {p,kind,steps}=mv,[x,y]=art.points[p];
   const b=action('Ruta '+p+' · '+labels[kind],()=>walk(mv),'h49go');b.dataset.destination=p;
   const exact=steps===dieValue;
   b.classList.toggle('h50exact',exact);b.dataset.steps=steps;
   b.innerHTML='<span><b>'+steps+' steg</b> '+labels[kind]+'</span><small>Ruta '+p+' · −'+steps+' energi</small>';
   b.setAttribute('aria-label',steps+' steg'+(exact?', enligt slaget':'')+'. Ruta '+p+', '+labels[kind]+'. Kostar '+steps+' energi.');
   const g=document.createElementNS('http://www.w3.org/2000/svg','g');
   g.innerHTML='<circle cx="'+x+'" cy="'+y+'" r="38" fill="transparent" stroke="#172f34" stroke-width="10"/><circle cx="'+x+'" cy="'+y+'" r="38" stroke="#ffdc57" stroke-width="6" fill="transparent"/>';
   if(exact)g.lastElementChild.setAttribute('stroke','#78f6dc');
   g.onclick=()=>b.click();halos.append(g);
   b.onmouseenter=b.onfocus=()=>g.classList.add('lit');b.onmouseleave=b.onblur=()=>g.classList.remove('lit')
  }
  allowUndo();message(nextWeather())
 }
 function lose(text){busy=false;mode='end';clear();stats();aside.textContent='Försök igen med samma tärningsslag. Nu kan du planera en annan väg.';finish(false,text)}
 function walk(mv){
  if(mode!=='choose'||busy)return;
  const prev=s;history.push(prev);busy=true;mode='moving';clear();
  aside.textContent='Igelkotten går till ruta '+mv.p+'.';message('Ett steg kostar en energipoäng.');
  function step(){
   s={...s,p:s.p+1,e:s.e-1};place(s.p);stats();
   if(s.e<=0)return lose('Energin tog slut på ruta '+s.p+'. Försök nå en mask tidigare.');
   if(s.p<mv.p)return after(130,step);
   s=mv.v;busy=false;stats();land(mv.kind,prev)
  }
  step()
 }
 function land(kind,prev){
  if(kind==='home'){
   mode='night';clear();aside.textContent='Framme! Löven isolerar boet. Du behöver minst en energipoäng kvar i gryningen.';
   message('Du har '+s.e+' energi. Natten kostar '+m.night(s)+'.');
   action('Prova natten',night,'h49roll');allowUndo();return
  }
  if(kind==='event'){
   mode='weather';clear();
   const [title,body]=weather[m.barriers.indexOf(s.p)];
   aside.textContent=title+'. '+body;const results=m.resolve(s);
   const proceed=(i,note)=>{s=results[i];if(s.e<=0){s.e=0;return lose('Kylan tog den sista energin. Sök skydd innan vädret ändras.')}ready(note)};
   if(s.cover){
    message('Skyddet håller dig varm. Du förlorar ingen extra energi.');
    action('Använd skyddet',()=>proceed(0,'Du klarade vädret i skydd. Nu är skyddet förbrukat.'))
   }else{
    message(s.leaves?'Behåll löven till boet eller kryp in i dem nu.':'Utan skydd eller löv behöver igelkotten använda extra energi för att hålla värmen.');
    action('Använd '+m.bill+' energi',()=>proceed(0,'För att hålla värmen använde du '+m.bill+' energi.'));
    if(s.leaves)action('Använd ett löv',()=>proceed(1,'Lövet skyddade dig. Du har '+s.leaves+' kvar till boet.'))
   }
   allowUndo();return
  }
  ready(({food:'Du hittade en mask! Du fick 6 energi.',leaf:'Du fick ett löv. Natten kostar nu '+m.night(s)+' energi.',shelter:prev.cover?'Du har redan skydd. Det räcker till nästa väderstopp.':'Du har skydd vid nästa väderstopp.',plain:'På stigen hittade du inget. Titta efter mat eller löv på nästa del.'})[kind])
 }
 function night(){
  if(mode!=='night')return;
  busy=true;clear();stage.classList.add('h49dark');
  const cost=m.night(s),a=s.e,ok=m.win(s);let i=0;
  function tick(){
   s={...s,e:Math.max(0,a-Math.ceil(cost*++i/4))};stats();message('Natten i boet · Energi kvar '+s.e);
   if(i<4&&s.e>0)return after(340,tick);
   after(380,()=>{
    if(!ok)return lose('Du nådde boet men behövde '+(cost-a+1)+' energi till för att klara natten. Samla mer mat eller fler löv.');
    stage.classList.remove('h49dark');mode='end';attempt=null;
    aside.textContent='Gryning i '+m.name+'! Du nådde boet med '+a+' energi och '+s.leaves+' löv. Natten kostade '+cost+'.';
    finish(true,'Igelkotten klarade natten med '+s.e+' energi kvar.')
   })
  }tick()
 }
 const keys=e=>{
  if(cancelled||busy||!dialog.open||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
  let b=null;
  if(mode==='choose'&&/^[1-7]$/.test(e.key))b=pad.querySelector('[data-steps="'+e.key+'"]');
  if((e.key===' '||e.key==='Enter')&&mode==='ready'&&!e.target?.closest?.('button'))b=pad.querySelector('.h49roll');
  if(b){e.stopPropagation();e.preventDefault();b.click()}
 };
 dialog.addEventListener('keydown',keys,true);
 place(0);stats();ready();dialog.querySelector('#jround').textContent='Bana '+(level+1)+' av 5 · '+m.name;
 return ()=>{cancelled=true;for(const id of timers)clearTimeout(id);dialog.removeEventListener('keydown',keys,true);halos.replaceChildren()}
};
})();
