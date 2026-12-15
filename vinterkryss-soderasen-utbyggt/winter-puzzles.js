"use strict";
(()=>{
 const $=id=>document.getElementById(id), modal=$("puzzle"),stage=$("p-stage"),tools=$("p-tools"),status=$("p-status");
 const {draw,woods,twig,fruit}=WinterCards;
 const book={
  ISOLERING:{id:"tower",name:"Snötornet",place:"Vid sorkgången",text:"Täck sorkgången med de tre snöskivorna. Flytta bara den översta skivan. Du får använda stenen, men aldrig lägga en större skiva på en mindre.",done:"Nu har sorken ett snötäcke. Luften mellan snökornen bromsar värmeförlusten så att sorken lättare håller värmen. Det kallas isolering."},
  LUND:{id:"pairs",name:"Trädens memory",place:"I gläntan",text:"Para ihop ett blad med en frukt från samma träd. Välj ett grönt och ett brunt kort. Hitta alla åtta par för att få korsordsordet.",done:"Alla åtta par är på plats! Nu söker vi namnet på den lilla skogen. Den kallas en lund. Skogslinden är ett av träden i den."},
  NÄRINGSKEDJA:{id:"chain",name:"Vem åt vad?",place:"I skogsbrynet",text:"Ordna bilderna i fältboken. Pilen ska gå från det som blir uppätet till den som äter. Börja med växten.",done:"Gräs → åkersork → kattuggla är en näringskedja. I väven går flera sådana kedjor ihop. Följ pilarna från gräset så ser du flera vägar som energin kan ta."}
 };
 const species=[
  ["heart","wing","Hjärtformat blad","Små nötter vid ett blad som liknar en vinge","Bladet liknar ett hjärta. Vid skaftet når ofta ena sidan längre ner än den andra. De små frukterna hänger i en grupp vid ett ljust blad som liknar en vinge.","Skogslind"],
  ["oak","acorns","Kort skaft och runda bladflikar","Ekollon med skålar på ett långt skaft","Bladet har rundade flikar och ett mycket kort skaft. Ollonen sitter tillsammans på ett långt skaft.","Skogsek"],
  ["beech","cup","Ovalt blad med vågig kant","Bokollon i ett taggigt hölje","Bladkanten är vågig. I det taggiga höljet ligger normalt två trekantiga bokollon.","Bok"],
  ["maple","keys","Ett blad med fem spetsiga huvudflikar","Två vingade delfrukter","Spetsiga flikar på ett sammanhängande blad. De två vingarna på frukten står brett isär.","Skogslönn"],
  ["ash","ashkeys","Sammansatt blad med spetsiga småblad","Knippen av långa vingade nötter","Spetsiga småblad i par och ett i toppen. De smala, vingade frukterna hänger i knippen.","Ask"],
  ["rowan","berries","Många sågade småblad i par och ett i spetsen","Orangeröda rönnbär i klungor","Många småblad med sågad kant. De orangeröda frukterna har en liten stjärna i toppen.","Rönn"],
  ["birdcherry","cherries","Sågtandat blad med två röda körtlar på skaftet","Mörkröda körsbär med långa skaft","Leta efter två röda körtlar på bladskaftet. Körsbären hänger på långa, tunna skaft.","Fågelbär"],
  ["chestnut","capsule","Sju småblad som utgår från samma punkt","En grön, taggig kapsel med ett brunt frö","Fem till sju småblad sitter som fingrar på en hand. Det blanka bruna fröet ligger i en taggig kapsel.","Hästkastanj"]
 ];
 const count=species.length;
 const treeName=id=>species[id][5];
 const orders=[["grass","hare","fox"],["birch","caterpillar","tit","hawk"]];
 const labels={grass:"Gräs",hare:"Hare",fox:"Räv",birch:"Björklöv",caterpillar:"Fjärilslarv",tit:"Talgoxe",hawk:"Sparvhök"};
 const posts=["Granen","Stenen","Sorkgången"],sizes=["","skiva 1","skiva 2","skiva 3","skiva 4"];
 const range=n=>Array.from({length:n},(_,i)=>i);
 function shuffle(arr){
  const copy=arr.slice();for(let j=copy.length-1;j;j--){const i=Math.floor(Math.random()*(j+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
  if(copy.every((x,i)=>x===arr[i]))copy.push(copy.shift());return copy;
 }
 function init(k){
  const def=book[k],common={id:def.id,pick:-1,done:false,moves:0,log:[]};
  if(def.id==="tower")return {...common,discs:3,stacks:[[3,2,1],[],[]]};
  if(def.id==="pairs"){
   const a=shuffle(range(count)),b=shuffle(range(count));
   if(a.every((v,i)=>v===b[i]))b.push(b.shift());
   return {...common,cards:[...a,...b],up:[],found:[],guide:false};
  }
  return {...common,row:shuffle(orders[0]),level:0,passed:false};
 }
 const tip="Tryck först på en skiva och sedan på en plats eller dra skivan dit.";
 const matchHint="I fältnyckeln kan du se bilderna i större format.";
 const chainHint="Byt plats på två bilder genom att trycka på dem eller dra den ena till den andra.";
 const games=new Map();
 let key=null,s=null,reward=null,drag=null,ghost=null,lastClick=0;
 function say(text,warn=false){
  status.textContent=text;status.classList.toggle("warn",warn);
 }
 function action(label,fn,primary=false){
  const b=document.createElement("button");b.type="button";b.textContent=label;b.className=primary?"primary":"";b.onclick=fn;tools.append(b);return b;
 }
 function refresh(focus=-1){
  stopDrag();
  const def=book[key];stage.className="p-"+def.id;stage.dataset.discs=s.discs||"";
  tools.replaceChildren();stage.replaceChildren();
  $("p-sub").textContent=def.place;
  $("p-title").textContent=def.name;
  modal.dataset.view=s.done?"reward":isWeb()?"web":s.id;
  $("p-story").hidden=s.done;
  if(!$("p-story").hidden&&$("p-reading").textContent!==$("readingtext").textContent)$("p-reading").textContent=$("readingtext").textContent;
  if(s.done&&!$("narration").paused)$("p-audio").click();
  $("p-instruction").textContent=s.discs===4?def.text.replace("tre snöskivorna","fyra snöskivorna"):def.text;
  if(s.done){
   $("p-instruction").textContent=def.done;
   $("p-meter").textContent="Klart ✓";
   stage.className="p-complete";
   const visual=s.id==="tower"?woods:s.id==="pairs"?species.map((a,i)=>'<div class="p-answerpair"><span>'+draw(a[0])+draw(a[1])+'</span>'+a[5]+'</div>').join(""):"";
   stage.innerHTML='<div class="p-prize '+s.id+'">'+visual+'</div><p>Ditt ord</p><strong>'+key.toLocaleLowerCase("sv")+'</strong>';
   if(isWeb())stage.querySelector(".p-prize").append(diagram(true));
   say(s.id==="tower"?"Du klarade det på "+s.moves+" drag. Minsta möjliga är "+(s.discs===4?"15.":"7."):s.id==="pairs"?"Åtta par på "+s.moves+" försök.":"Två kedjor och en väv med tio pilar. Alla stämmer med fältboken. Djuren kan äta annat också.");
   const back=action("Tillbaka till ordet",()=>modal.close(),true);action("Spela igen",reset);
   if(s.id==="tower")action("Prova fyra skivor",()=>{s=init(key);s.discs=4;s.stacks[0].unshift(4);games.set(key,s);refresh(0);say("Extra utmaning. Ditt ord är redan sparat. "+tip);});
   back.focus({preventScroll:true});modal.scrollTop=0;return;
  }
  if(s.id==="tower")tower();else if(s.id==="pairs")memory();else chain();
  if(focus>=0)stage.querySelector('[data-pick="'+focus+'"]')?.focus({preventScroll:true});
 }
 function reset(){
  const bonus=s.discs===4&&!s.done;s=init(key);if(bonus){s.discs=4;s.stacks[0].unshift(4);}games.set(key,s);refresh(0);say(s.id==="tower"?tip:s.id==="pairs"?matchHint:chainHint);
 }
 function complete(){
  if(s.done||!modal.open)return;
  s.done=true;if(s.discs!==4)reward?.(key);refresh();
 }
 function instructionMove(a,b){
  const d=a.at(-1),e=b.at(-1);return d!==undefined&&(e===undefined||e>d);
 }
 function movable(stacks,i,j){
  return i!==j&&instructionMove(stacks[i],stacks[j]);
 }
 function move(stacks,i,j){
  const t=stacks.map(a=>a.slice());t[j].push(t[i].pop());return t;
 }
 function nextMove(stacks){
  const todo=[[stacks,null]],seen=new Set();
  for(const [a,first] of todo){
   const code=JSON.stringify(a);if(seen.has(code))continue;seen.add(code);
   if(a[2].length===stacks.flat().length)return first;
   for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(movable(a,i,j))todo.push([move(a,i,j),first||[i,j]]);
  }
 }
 function tower(){
  $("p-meter").textContent=s.moves+" drag";
  const bg=document.createElement("div");bg.className="p-woods";bg.innerHTML=woods.replace("<svg ",'<svg preserveAspectRatio="none" ');stage.append(bg);
  for(const [i,pile] of s.stacks.entries()){
   const b=document.createElement("button");b.type="button";b.dataset.pick=i;b.className="snowpost";
   b.setAttribute("aria-label",posts[i]+(pile.length?", nerifrån och upp, "+pile.map(n=>sizes[n]).join(", "):", tom"));
   b.setAttribute("aria-pressed",String(s.pick===i));
   b.innerHTML='<span class="marker"></span><span class="cakes">'+pile.map(n=>'<span class="cake n'+n+'"><i></i><b>'+n+'</b></span>').join("")+'</span><span class="place">'+posts[i]+(i===2?" ⚑":"")+'</span>';
   stage.append(b);
  }
  action("Ångra",()=>{if(s.log.length){s.stacks=s.log.pop();s.moves--;s.pick=-1;refresh();say("Senaste draget är ångrat.")}}).disabled=!s.log.length;
  action("Tips",()=>{const [a,b]=nextMove(s.stacks);s.pick=a;refresh(a);say("Flytta den markerade skivan till "+posts[b].toLowerCase()+".")});
  action("Börja om",reset);
 }
 function relocate(i,j){
  if(i===j){s.pick=-1;refresh(j);say(tip);return}
  if(!movable(s.stacks,i,j)){
   s.pick=s.stacks[i].length?i:-1;refresh(i);say(s.pick<0?"Det finns ingen skiva här.":"Skivan är för stor. Välj en annan plats.",true);return;
  }
  s.log.push(s.stacks);s.stacks=move(s.stacks,i,j);s.moves++;s.pick=-1;
  if(s.stacks[2].length===s.discs){complete();return}
  refresh(j);say("Skivan ligger nu vid "+posts[j].toLowerCase()+".");
 }
 function memory(){
  $("p-meter").textContent=s.found.length+"/"+count+" par · "+s.moves+" försök";
  if(s.guide){
   $("p-instruction").textContent="Fältnyckel · Jämför bladen och frukterna.";
   const box=document.createElement("section");box.className="p-guide";box.setAttribute("aria-label","Fältnyckel");
   box.innerHTML=species.map((t,i)=>'<div><figure><span>'+draw(t[0])+draw(t[1])+'</span><figcaption>'+t[5]+'</figcaption></figure><p>'+t[4]+'</p></div>').join("");
   stage.append(box);
   action("Tillbaka till korten",()=>{s.guide=false;refresh(s.up.at(-1)??s.cards.findIndex(id=>!s.found.includes(id)));say(matchHint);modal.scrollTop=0;},true);
   const exit=document.createElement("button");exit.type="button";exit.textContent="Till korten";exit.className="guide-back";exit.onclick=()=>tools.firstElementChild.click();stage.prepend(exit);
   say("Bilderna visar kännetecken. Storlekarna är inte jämförbara.");
   return;
  }
  for(const [i,n] of s.cards.entries()){
   const pair=species[n],side=i<count?0:1,matched=s.found.includes(n),face=matched||s.up.includes(i);
   const b=document.createElement("button");b.type="button";b.className="tr-card "+(side?"fruit":"leaf")+(face?" up":"")+(matched?" found":"");
   const back=(side?"Frukt ":"Blad ")+(i%count+1);
   b.dataset.pick=i;b.disabled=matched;b.setAttribute("aria-pressed",String(face));
   b.setAttribute("aria-label",back+(face?", "+treeName(n)+", "+pair[side+2]:"")+(matched?", par hittat":""));
   b.innerHTML=(face?draw(pair[side]):side?fruit:twig)+'<span>'+(face?treeName(n):back)+'</span>';
   stage.append(b);
  }
  if(s.up.length===2)action("Vänd tillbaka",()=>{const j=s.up[0];s.up=[];refresh(j);say(matchHint)});
  action("Visa fältnyckeln",()=>{s.guide=true;refresh();modal.scrollTop=0;$("p-title").focus({preventScroll:true})});
  action("Blanda om",reset);
 }
 function flip(i){
  if(s.guide||s.found.includes(s.cards[i]))return;
  if(s.up.length===2)s.up=[];
  if(s.up.includes(i))return;
  if(s.up.length&&(i<count)===(s.up[0]<count)){
   say(i<count?"Välj nu en frukt bland de bruna korten.":"Välj nu ett blad bland de gröna korten.",true);return;
  }
  s.up.push(i);
  if(s.up.length===1){refresh(i);say(species[s.cards[i]][i<count?2:3]+". "+(i<count?"Hitta frukten.":"Hitta bladet."));return}
  s.moves++;
  if(s.cards[s.up[0]]===s.cards[i]){
   s.found.push(s.cards[i]);s.up=[];
   if(s.found.length===count){complete();return}
   refresh(s.cards.findIndex(n=>!s.found.includes(n)));say("Ett par! "+species[s.cards[i]][4]);
  }else{refresh(i);say("Olika träd. Välj ett nytt kort för att fortsätta.",true)}
 }
 // Each edge represents one observation in the fictional field notes, never the entire diet.
 const wildlife=["fox","owl","tit","hare","vole","caterpillar","grass","apple","birch"];
 const webNames=["Rödräv","Kattuggla","Talgoxe","Fälthare","Åkersork","Fjärilslarv","Gräs","Äppelträd","Björk"];
 const observations=[
  {text:"I februari såg vi haren gnaga på äppelträdets kvistar. Under snön åt sorken bark från stammen.",links:["7:3","7:4"]},
  {text:"När snön smälte såg vi både fältharar och åkersorkar äta gräs.",links:["6:3","6:4"]},
  {text:"I rävens spillning hittade vi päls från båda. I ugglans spyboll låg ben från den mindre av dem.",links:["3:0","4:0","4:1"]},
  {text:"I maj åt frostfjärilens larver blad på båda trädslagen.",links:["7:5","8:5"]},
  {text:"Talgoxen plockade en larv från bladet och svalde den.",links:["5:2"]}
 ];
 const required=observations.flatMap(row=>row.links);
 const isWeb=()=>s.id==="chain"&&s.level===2;
 const webHelp="Tryck först på maten och sedan på den som åt. Upprepa för att ta bort pilen.";
 const edgeText=e=>e.split(":").map(i=>webNames[i]).join(" → ");
 const completeWeb=arr=>arr.length===required.length&&required.every(e=>arr.includes(e));
 function diagram(solved=false){
  const grid=document.createElement("div");grid.className="web-grid";
  wildlife.forEach((v,i)=>{
   const b=document.createElement(solved?"div":"button");b.className="web-card";
   if(!solved){
    b.type="button";b.dataset.pick=i;b.setAttribute("aria-pressed",String(s.pick===i));
    const links=s.edges.filter(k=>k.startsWith(i+":")).map(k=>webNames[+k[2]]);
    b.setAttribute("aria-label",webNames[i]+(links.length?", pil till "+links.join(" och "):""));
   }
   b.innerHTML=draw(v)+"<span>"+webNames[i]+"</span>";grid.append(b);
  });
  const seg=s.edges.map(k=>{
   const [a,b]=k.split(":").map(Number),xa=100+200*(a%3),xb=100+200*(b%3),dir=Math.sign(xb-xa),y=156*Math.floor(a/3);
   const d="M"+(xa+dir*48)+" "+(y-3)+" L"+(xb-dir*48)+" "+(y-63);
   return '<path d="'+d+'" stroke="#f7fcf6" stroke-width="10"/><path d="'+d+'" marker-end="url(#web-tip)"/>';
  }).join("");
  grid.insertAdjacentHTML("beforeend",'<svg class="web-ink" viewBox="0 0 600 400" preserveAspectRatio="none" focusable="false" aria-hidden="true"><defs><marker id="web-tip" markerWidth="16" markerHeight="16" markerUnits="userSpaceOnUse" refX="12" refY="8" orient="auto"><path d="M0 0L15 8 0 16 3 8Z" fill="#145949"/></marker></defs><g stroke="#145949" stroke-width="4" fill="none" stroke-linecap="round">'+seg+'</g></svg>');
  return grid;
 }
 function web(){
  stage.className="p-web";
  $("p-sub").textContent="Sida 3 av 3 · Äppelhagen";
  $("p-title").textContent="Knyt ihop näringsväven";
  $("p-meter").textContent=s.edges.length+" av "+required.length+" pilar";
  $("p-instruction").textContent="Följ fältboken. Tryck först på maten och sedan på den som åt, eller dra en pil mellan dem.";
  const notes=document.createElement("section");notes.className="web-notes";
  notes.innerHTML="<h3>Äppelhagen från februari till maj</h3><ol>"+observations.map((o,i)=>'<li'+(i===s.mark?' class="web-mark"':'')+'>'+o.text+'</li>').join("")+"</ol>";
  stage.append(notes,diagram());
  action("Kontrollera",()=>{
   s.pick=-1;s.mark=-1;
   if(completeWeb(s.edges)){complete();return}
   const extra=s.edges.find(e=>!required.includes(e));
   if(extra){refresh();say(edgeText(extra)+". Den pilen saknar stöd i fältboken. Tryck på samma två bilder igen för att ta bort den.",true);return}
   s.mark=observations.findIndex(o=>o.links.some(k=>!s.edges.includes(k)));
   refresh();say("Det saknas minst en pil. Läs anteckning "+(s.mark+1)+" igen.",true);
  },true);
  action("Ångra",()=>{if(s.log.length){s.edges=s.log.pop();s.pick=s.mark=-1;refresh();say(webHelp)}}).disabled=!s.log.length;
  action("Rensa pilar",()=>{if(s.edges.length){s.log.push(s.edges);s.edges=[];s.pick=s.mark=-1;refresh();say(webHelp)}}).disabled=!s.edges.length;
 }
 function connect(a,b){
  s.pick=s.mark=-1;
  if(a===b){refresh(a);say(webHelp);return}
  if(Math.floor(a/3)!==Math.floor(b/3)+1){
   refresh(a);say("Här går pilarna en rad uppåt. Välj först maten och sedan den som åt.",true);return;
  }
  const link=a+":"+b,removing=s.edges.includes(link);
  if(!removing&&s.edges.length===required.length){refresh();say("Du har lagt tio pilar. Kontrollera väven eller ta bort en pil.",true);return}
  s.log.push(s.edges);
  s.edges=removing?s.edges.filter(e=>e!==link):[...s.edges,link];
  refresh(a);say((removing?"Pil borttagen. ":"")+edgeText(link)+". "+(s.edges.length===required.length?"Kontrollera väven.":"Välj mat för nästa pil."));
 }
 function nextSheet(){
  if(!s.passed||s.level>=2)return;
  s.level++;s.passed=false;s.pick=s.mark=-1;s.log=[];
  if(isWeb())s.edges=[];else s.row=shuffle(orders[1]);
  refresh();say(isWeb()?webHelp:chainHint);modal.scrollTop=0;$("p-title").focus({preventScroll:true});
 }
 function chain(){
  if(isWeb()){web();return}
  $("p-meter").textContent="Sida "+(s.level+1)+" av 3";
  const label=document.createElement("p");label.className="p-season";label.textContent=s.level?"Juni · I björkens krona":"December · På ängen";stage.append(label);
  const row=document.createElement("div");row.className="foodrow";stage.append(row);
  for(const [i,id] of s.row.entries()){
   if(i){const arrow=document.createElement("span");arrow.className="p-arrow";arrow.textContent="→";arrow.setAttribute("aria-label","äts av");row.append(arrow)}
   const b=document.createElement("button");b.type="button";b.dataset.pick=i;b.className="foodcard";
   b.setAttribute("aria-label","Plats "+(i+1)+", "+labels[id]);b.setAttribute("aria-pressed",String(s.pick===i));b.disabled=s.passed;
   b.innerHTML=draw(id)+"<span>"+labels[id]+"</span>";row.append(b);
  }
  if(s.passed){
   action(s.level?"Till näringsväven":"Till nästa sida",nextSheet,true).focus({preventScroll:true});return;
  }
  action("Kontrollera",()=>{
   const at=s.row.findIndex((v,i)=>v!==orders[s.level][i]);
   if(at===-1){
    s.passed=true;s.pick=-1;refresh();say(s.level?"Rätt! Från björklövet går energin via larven och talgoxen till sparvhöken. Nu väntar äppelhagen.":"Just det! Haren äter gräs och räven kan äta haren. Öppna sommarsidan.");
   }else{
    s.pick=-1;refresh(at);say(at===0?"Börja där växten fångar solens energi.":at===1?"Vad kan äta "+labels[s.row[0]].toLowerCase()+"? Lägg det direkt efter växten.":"Vilken av fåglarna tar larver och vilken jagar fåglar?",true);
   }
  },true);
  action("Ångra",()=>{if(s.log.length){s.row=s.log.pop();s.pick=-1;refresh();say(chainHint)}}).disabled=!s.log.length;
 }
 function swap(i,j){
  if(s.passed)return;
  if(i!==j){s.log.push(s.row.slice());[s.row[i],s.row[j]]=[s.row[j],s.row[i]]}
  s.pick=-1;refresh(j);say("Följ pilarna. Varje pil betyder ”äts av”.");
 }
 function choose(j){
  if(s.done)return;
  if(s.id==="pairs"){flip(j);return}
  if(isWeb()){
   if(s.pick!==-1){connect(s.pick,j);return}
   if(j<3){say("Börja med det som blir uppätet. Välj en växt eller en växtätare.",true);return}
   s.pick=j;s.mark=-1;refresh(j);say("Välj den som åt. Du valde "+webNames[j]+".");return;
  }
  if(s.pick!==-1){(s.id==="tower"?relocate:swap)(s.pick,j);return}
  if(s.id==="tower"&&!s.stacks[j].length){say("Välj först en plats med en snöskiva.",true);return}
  s.pick=j;refresh(j);say(s.id==="tower"?"Var ska den översta skivan ligga?":"Vilken bild ska den byta plats med?");
 }
 function stopDrag(){ghost?.remove();drag=null;ghost=null}
 stage.addEventListener("pointerdown",e=>{
  const b=e.target.closest("[data-pick]");if(!b||b.disabled||s.done||s.id==="pairs"||s.passed||e.button!==0||!e.isPrimary||drag)return;
  lastClick=0;const i=+b.dataset.pick;if(s.id==="tower"&&!s.stacks[i].length)return;
  drag={i,p:e.pointerId,x:e.clientX,y:e.clientY,node:b};b.setPointerCapture?.(e.pointerId);
 });
 stage.addEventListener("pointermove",e=>{
  if(!drag||e.pointerId!==drag.p)return;
  if(!ghost){
   if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7)return;
   const source=s.id==="tower"?drag.node.querySelector(".cake:last-child"):drag.node;
   ghost=source.cloneNode(true);ghost.removeAttribute("data-pick");ghost.setAttribute("aria-hidden","true");ghost.classList.add("p-ghost");
   const r=source.getBoundingClientRect();ghost.style.width=r.width+"px";ghost.style.height=r.height+"px";modal.append(ghost);
  }
  ghost.style.left=e.clientX+"px";ghost.style.top=e.clientY+"px";
 });
 stage.addEventListener("pointerup",e=>{
  if(!drag||drag.p!==e.pointerId)return;
  if(!ghost){stopDrag();return}
  e.preventDefault();lastClick=performance.now()+240;
  const from=drag.i,b=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-pick]");stopDrag();
  if(b&&stage.contains(b))(isWeb()?connect:s.id==="tower"?relocate:swap)(from,+b.dataset.pick);
  else if(isWeb()){s.pick=-1;refresh(from);say(webHelp)}
 });
 for(const type of ["pointercancel","lostpointercapture"])stage.addEventListener(type,e=>{if(drag&&drag.p===e.pointerId)stopDrag()});
 stage.addEventListener("click",e=>{
  const b=e.target.closest("[data-pick]");if(!b||b.disabled||(e.detail&&performance.now()<lastClick))return;
  choose(+b.dataset.pick);
 });
 stage.addEventListener("keydown",e=>{
  const i=e.target.closest("[data-pick]");if(!i)return;
  if(s.id==="chain"&&s.level===1&&window.matchMedia?.("(max-width:415px)").matches){
   const grid={ArrowLeft:[-1,0,3,-1],ArrowRight:[1,-1,-1,2],ArrowUp:[-1,-1,1,0],ArrowDown:[3,2,-1,-1]};
   const j=grid[e.key]?.[+i.dataset.pick];if(j==null)return;
   e.preventDefault();if(j>=0)stage.querySelector('[data-pick="'+j+'"]')?.focus();return;
  }
  const stride=isWeb()?3:s.id==="pairs"?4:0;
  const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-stride,ArrowDown:stride}[e.key];if(!delta)return;
  e.preventDefault();let j=+i.dataset.pick+delta;
  while(j>=0&&j<stage.querySelectorAll("[data-pick]").length){const b=stage.querySelector('[data-pick="'+j+'"]');if(b&&!b.disabled){b.focus();break}j+=delta}
 });
 $("p-close").onclick=()=>modal.close();
 modal.addEventListener("close",()=>{if(modal.open)return;stopDrag();
  const el=s?.done?$("pattern").querySelector("input:not([readonly])"):null;
  if(!$("winter-game").hidden)(el||$("game-start")).focus();
 });
 modal.addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault();e.stopPropagation();modal.close()}});
 globalThis.WinterPuzzles=Object.freeze({
  has:k=>Object.hasOwn(book,k),name:k=>book[k]?.name,
  open(k,fn){
   if(!Object.hasOwn(book,k)||modal.open)return;
   window.dispatchEvent(new Event("winter-arcade-open"));key=k;reward=fn;lastClick=0;
   s=games.get(k);if(!s||s.done){s=init(k);games.set(k,s)}
   if(s.id==="pairs")s.guide=false;modal.showModal();refresh();say(s.id==="tower"?tip:s.id==="pairs"?matchHint:isWeb()?webHelp:s.passed?"Sidan är klar. Fortsätt till nästa sida.":chainHint);modal.scrollTop=0;$("p-title").focus({preventScroll:true});
  },
  hide(){if(modal.open)modal.close();stopDrag();reward=null;},
  clear(){this.hide();games.clear();s=null;key=null;stage.replaceChildren();tools.replaceChildren()}
 });
})();
