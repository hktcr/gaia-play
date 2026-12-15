"use strict";
(()=>{
 const $=id=>document.getElementById(id), modal=$("puzzle"),stage=$("p-stage"),tools=$("p-tools"),status=$("p-status");
 const {draw,woods,twig,fruit}=WinterCards;
 const book={
  ISOLERING:{id:"tower",name:"Snötornet",place:"Vid sorkgången",text:"Flytta tornet från granen till sorkgången. Använd stenen som mellanplats. Du får bara flytta den översta skivan. En större skiva får aldrig ligga på en mindre.",done:"Nu har sorken ett snötäcke. Luften mellan snökornen bromsar värmeförlusten från marken. Det kallas isolering."},
  LIND:{id:"pairs",name:"Trädens memory",place:"I gläntan",text:"Vänd ett bladkort och ett fruktkort. Hör de till samma träd får de ligga kvar. Hitta alla fyra paren.",done:"I din hand har du frukter vid ett ljust stödblad. På sommarbilden syns ett hjärtformat blad med sned bas. Båda kommer från en lind."},
  NÄRINGSKEDJA:{id:"chain",name:"Vem åt vad?",place:"I skogsbrynet",text:"Ordna bilderna i fältboken. Pilen ska gå från det som blir uppätet till den som äter. Börja med växten.",done:"Du har följt två möjliga vägar för energi och ämnen genom skogen. En sådan följd kallas en näringskedja."}
 };
 const species=[
  ["heart","wing","Hjärtformat blad med sned bas","Runda frukter vid ett avlångt stödblad","Hjärtform och ljus vinge"],
  ["oak","acorns","Blad med rundade flikar","Ollon med små skålar","Runda flikar och ollon i skålar"],
  ["beech","cup","Ovalt blad med vågig kant","Trekantiga nötter i taggigt hölje","Vågig kant och trekantiga nötter"],
  ["maple","keys","Handflikigt blad med spetsar","Två vingade delfrukter","Spetsiga flikar och dubbla vingar"]
 ];
 const orders=[["grass","hare","fox"],["birch","caterpillar","tit","hawk"]];
 const labels={grass:"Gräs",hare:"Hare",fox:"Räv",birch:"Björklöv",caterpillar:"Fjärilslarv",tit:"Talgoxe",hawk:"Sparvhök"};
 const posts=["Granen","Stenen","Sorkgången"],sizes=["","liten","mellanstor","stor"];
 const range=n=>Array.from({length:n},(_,i)=>i);
 function shuffle(arr){
  const copy=arr.slice();for(let j=copy.length-1;j;j--){const i=Math.floor(Math.random()*(j+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
  if(copy.every((x,i)=>x===arr[i]))copy.push(copy.shift());return copy;
 }
 function init(k){
  const def=book[k],common={id:def.id,pick:-1,done:false,moves:0,log:[]};
  if(def.id==="tower")return {...common,stacks:[[3,2,1],[],[]]};
  if(def.id==="pairs"){
   const a=shuffle(range(4)),b=shuffle(range(4));
   if(a.every((v,i)=>v===b[i]))b.push(b.shift());
   return {...common,cards:[...a,...b],up:[],found:[],guide:false};
  }
  return {...common,row:shuffle(orders[0]),level:0,passed:false};
 }
 const tip="Tryck först på en skiva och sedan på en plats eller dra skivan dit.";
 const matchHint="Ta hjälp av fältnyckeln om du kör fast.";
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
  const def=book[key];stage.className="p-"+def.id;
  tools.replaceChildren();stage.replaceChildren();
  $("p-sub").textContent=def.place;
  $("p-title").textContent=def.name;
  $("p-instruction").textContent=def.text;
  if(s.done){
   $("p-instruction").textContent=def.done;
   $("p-meter").textContent="Klart ✓";
   stage.className="p-complete";
   const visual=s.id==="tower"?woods:s.id==="pairs"?species.map((a,i)=>'<div class="p-answerpair"><span>'+draw(a[0])+draw(a[1])+'</span>'+["Lind","Ek","Bok","Lönn"][i]+'</div>').join(""):draw("grass")+draw("hare")+draw("fox");
   stage.innerHTML='<div class="p-prize '+s.id+'">'+visual+'</div><p>Ditt ord</p><strong>'+key.toLocaleLowerCase("sv")+'</strong>';
   say(s.id==="tower"?"Du klarade det på "+s.moves+" drag. Minsta möjliga är sju.":s.id==="pairs"?"Fyra par på "+s.moves+" försök.":"Båda följderna stämmer.");
   const back=action("Tillbaka till ordet",()=>modal.close(),true);action("Spela igen",reset);
   back.focus({preventScroll:true});modal.scrollTop=0;return;
  }
  if(s.id==="tower")tower();else if(s.id==="pairs")memory();else chain();
  if(focus>=0)stage.querySelector('[data-pick="'+focus+'"]')?.focus({preventScroll:true});
 }
 function reset(){
  s=init(key);games.set(key,s);refresh(0);say(s.id==="tower"?tip:s.id==="pairs"?matchHint:chainHint);
 }
 function complete(){
  if(s.done||!modal.open)return;
  s.done=true;reward?.(key);refresh();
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
   if(a[2].length===3)return first;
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
  if(s.stacks[2].length===3){complete();return}
  refresh(j);say("Skivan ligger nu vid "+posts[j].toLowerCase()+".");
 }
 function memory(){
  $("p-meter").textContent=s.found.length+"/4 par · "+s.moves+" försök";
  for(const [i,n] of s.cards.entries()){
   const pair=species[n],side=i<4?0:1,matched=s.found.includes(n),face=matched||s.up.includes(i);
   const b=document.createElement("button");b.type="button";b.className="tr-card "+(side?"fruit":"leaf")+(face?" up":"")+(matched?" found":"");
   b.dataset.pick=i;b.disabled=matched;b.setAttribute("aria-pressed",String(face));
   b.setAttribute("aria-label",(side?"Frukt ":"Blad ")+(i%4+1)+(face?", "+pair[side+2]:"")+(matched?", par hittat":""));
   b.innerHTML=(face?draw(pair[side]):side?fruit:twig)+'<span>'+(matched?"✓ "+(s.found.indexOf(n)+1):face?"":(side?"Frukt ":"Blad ")+(i%4+1))+'</span>';stage.append(b);
  }
  if(s.guide){
   const box=document.createElement("aside");box.className="p-guide";box.setAttribute("aria-label","Fältnyckel");
   box.innerHTML=species.map(t=>'<div>'+draw(t[0])+draw(t[1])+'<span>'+t[4]+'</span></div>').join("");stage.append(box);
  }
  if(s.up.length===2)action("Vänd tillbaka",()=>{s.up=[];refresh();say(matchHint)});
  action(s.guide?"Dölj fältnyckeln":"Visa fältnyckeln",()=>{s.guide=!s.guide;refresh();if(s.guide)stage.querySelector(".p-guide").scrollIntoView({block:"nearest"})}).setAttribute("aria-expanded",String(s.guide));
  action("Blanda om",reset);
 }
 function flip(i){
  if(s.found.includes(s.cards[i]))return;
  if(s.up.length===2)s.up=[];
  if(s.up.includes(i))return;
  if(s.up.length&&Math.floor(i/4)===Math.floor(s.up[0]/4)){
   say(i<4?"Välj nu en frukt i nedre raden.":"Välj nu ett blad i övre raden.",true);return;
  }
  s.up.push(i);
  if(s.up.length===1){refresh(i);say(i<4?"Vilken frukt hör till bladet?":"Vilket blad hör till frukten?");return}
  s.moves++;
  if(s.cards[s.up[0]]===s.cards[i]){
   s.found.push(s.cards[i]);s.up=[];
   if(s.found.length===4){complete();return}
   refresh(s.cards.findIndex(n=>!s.found.includes(n)));say("Ett par! "+species[s.cards[i]][4]+" hör ihop.");
  }else{refresh(i);say("Olika träd. Välj nästa kort för att vända tillbaka de här två.",true)}
 }
 function chain(){
  $("p-meter").textContent="Sida "+(s.level+1)+" av 2";
  const label=document.createElement("p");label.className="p-season";label.textContent=s.level?"Juni · I björkens krona":"December · På ängen";stage.append(label);
  const row=document.createElement("div");row.className="foodrow";stage.append(row);
  for(const [i,id] of s.row.entries()){
   if(i){const arrow=document.createElement("span");arrow.className="p-arrow";arrow.textContent="→";arrow.setAttribute("aria-label","äts av");row.append(arrow)}
   const b=document.createElement("button");b.type="button";b.dataset.pick=i;b.className="foodcard";
   b.setAttribute("aria-label","Plats "+(i+1)+", "+labels[id]);b.setAttribute("aria-pressed",String(s.pick===i));b.disabled=s.passed;
   b.innerHTML=draw(id)+"<span>"+labels[id]+"</span>";row.append(b);
  }
  if(s.passed){
   action("Till nästa sida",()=>{s.level=1;s.row=shuffle(orders[1]);s.passed=false;s.pick=-1;s.log=[];refresh(0);say(chainHint)},true).focus({preventScroll:true});return;
  }
  action("Kontrollera",()=>{
   const at=s.row.findIndex((v,i)=>v!==orders[s.level][i]);
   if(at===-1){
    if(s.level===1){complete();return}
    s.passed=true;s.pick=-1;refresh();say("Just det! Haren äter gräs och räven kan äta haren. Öppna sommarsidan.");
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
  if(s.pick!==-1){(s.id==="tower"?relocate:swap)(s.pick,j);return}
  if(s.id==="tower"&&!s.stacks[j].length){say("Välj först en plats med en snöskiva.",true);return}
  s.pick=j;refresh(j);say(s.id==="tower"?"Var ska den översta skivan ligga?":"Vilken bild ska den byta plats med?");
 }
 function stopDrag(){ghost?.remove();drag=null;ghost=null}
 stage.addEventListener("pointerdown",e=>{
  const b=e.target.closest("[data-pick]");if(!b||b.disabled||s.done||s.id==="pairs"||e.button!==0||!e.isPrimary||drag)return;
  const i=+b.dataset.pick;if(s.id==="tower"&&!s.stacks[i].length)return;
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
  if(b&&stage.contains(b))(s.id==="tower"?relocate:swap)(from,+b.dataset.pick);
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
  const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-4,ArrowDown:4}[e.key];if(!delta)return;
  e.preventDefault();let j=+i.dataset.pick+delta;
  while(j>=0&&j<8){const b=stage.querySelector('[data-pick="'+j+'"]');if(b&&!b.disabled){b.focus();break}j+=delta}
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
   modal.showModal();refresh();say(s.id==="tower"?tip:s.id==="pairs"?matchHint:s.passed?"Första sidan är klar. Fortsätt till nästa sida.":chainHint);modal.scrollTop=0;$("p-title").focus({preventScroll:true});
  },
  hide(){if(modal.open)modal.close();stopDrag();reward=null;},
  clear(){this.hide();games.clear();s=null;key=null;stage.replaceChildren();tools.replaceChildren()}
 });
})();