"use strict";
const descriptions=["Mörk fågel med vit bröstlapp vadar i en vinterbäck.","En fågel gömmer ett frö i en stam.","Ett enda tvådelat spår i snö utan måttskala.","Ett frö i en spricka på trädets yta.","En röd fågel arbetar med näbben mot en kotte.","En grankvist med smala gröna blad och en brun kotte.","En liten brun kärna med en tunn vinge under kotten.","Svampar på en sönderfallande stam.","En isbit vid vattenytan, sedd från sidan.","Ett litet djur tittar ut ur ett rör av sandkorn.","Gröna kuddar med skaft och sporkapslar.","Djurets tvådelade fötter sjunker ner i snön.","Årsringar i en stam framför ett grönt lövverk.","Två likadana kärl med olika mycket snö på locken.","Ett stoppur och en fågel vid en kotte.","Långa, spetsiga knoppar på en kal kvist.","Två frösamlingar. Använd talen i frågan.","En bäck mellan branta skogsklädda sidor.","Genomskärning av snö över gröna växter.","Blågrå fågel med svart ögonstreck på väg nedför en stam.","Ljuset faller på gröna bokblad i maj.","En våt stock vid bäcken och en torr under ett klippöverhäng.","En spetsig brun knopp med överlappande skydd.","En fallen stam med rotvälta.","Lövträd med kala grenar i en snöig sluttning."];
const photo=i=>"assets/nordiskt/"+String(i+1).padStart(2,"0")+".webp";
const scenes={
  bock:["Bland träden","Vinterljus mellan grå stammar och torra bruna blad i en bokskog."],
  back:["Vid bäcken","En mörk fågel med vit bröstlapp på en sten intill strömmande vatten med is vid kanterna."],
  forrad:["Vid stammen","En blågrå fågel med mörkt ögonstreck på en grov stam, med huvudet nedåt."],
  kotte:["Granens kottar","En rödtonad fink vid en gran med långa bruna kottar."],
  sno:["Spår i snön","En rad parade, spetsiga avtryck i ett tunt snötäcke."],
  ved:["Den fallna stammen","En liggande stock med mjuk ved, gröna kuddar och svampar intill löv på marken."]
};
const sources={
  bok:["Skogskunskap · Bok","https://www.skogskunskap.se/aga-skog/fakta-om-skogen/tradslag-i-vara-skogar/bok-fagus-sylvatica/"],
  knopp:["Washington State University · Basic Botany, avsnittet Buds (engelska)","https://extension.wsu.edu/pnw-gardeners-handbook/basic-botany/"],
  foto:["OpenStax · Overview of Photosynthesis (engelska)","https://openstax.org/books/biology-2e/pages/8-1-overview-of-photosynthesis"],
  park:["Sveriges nationalparker · Djur- och växtliv","https://www.sverigesnationalparker.se/upptack-nationalparkerna/soderasens-nationalpark/fakta-om-parken/djur--och-vaxtliv"],
  skar:["Länsstyrelsen Skåne · Värdefulla vatten (sök Skärån)","https://www.lansstyrelsen.se/skane/miljo-och-vatten/vattenforvaltning/vardefulla-vatten.html"],
  fakta:["Söderåsens nationalpark · Fakta om parken","https://www.sverigesnationalparker.se/upptack-nationalparkerna/soderasens-nationalpark/fakta-om-parken"],
  dipper:["RSPB · Dipper (engelska)","https://www.rspb.org.uk/birds-and-wildlife/dipper"],
  is:["OpenStax · Water, fig. 2.14 (engelska)","https://openstax.org/books/biology-2e/pages/2-2-water"],
  nrmf:["Naturhistoriska riksmuseet · Stannfåglar, faktakort s. 2","https://www.nrm.se/download/18.636b2f018bcc1c5544d69/1699971478826/Stannf%C3%A5glar%20-%20faktakort%20f%C3%B6r%20utskrift.pdf#page=2"],
  prudent:["Lunds universitet · Nötväckans förråd (originalstudiens sammanfattning, engelska)","https://www.lunduniversity.lu.se/publication/ce097790-2c45-40f1-829b-58a506cbc0ef"],
  kors:["SLU Artdatabanken · Mindre korsnäbbens flyttrörelser","https://www.slu.se/artdatabanken/arter-och-natur/artiklar/mindre-korsnabbens-flyttrorelser-avslojas-i-artportalen/"],
  spar:["Naturhistoriska riksmuseet · Djurspår i snö","https://www.nrm.se/fakta-om-naturen/djur/daggdjur/spar-efter-daggdjur/djurspar-i-sno"],
  snow:["NSIDC · Why Snow Matters (engelska)","https://nsidc.org/learn/parts-cryosphere/snow/why-snow-matters"],
  natura:["Länsstyrelsen · Bevarandeplan för Söderåsen (PDF, s. 30)","https://www.lansstyrelsen.se/download/18.51340eae1864b7149a8e707/1676556417201/S%C3%B6der%C3%A5sen%20uppdaterad%20bevarandeplan.pdf#page=30"]
};
const q=id=>document.getElementById(id);
const narration=q("narration"), buttonListen=q("listen");
function audioState(label,status,pressed=false){q("listenlabel").textContent=label;q("play").textContent=label;q("play").setAttribute("aria-pressed",String(pressed));q("play").title=status;q("time").textContent=status.startsWith("Ljudet")?status:"";q("listenstatus").textContent=status;buttonListen.setAttribute("aria-pressed",String(pressed))}
buttonListen.addEventListener("click",async()=>{
 if(!narration.paused){ narration.pause();audioState("Fortsätt","Pausad");return }
 const requested=narration.getAttribute("src");
 try {await narration.play(); if(narration.getAttribute("src")===requested&&!narration.paused)audioState("Pausa","Spelar upp frågan",true)}
 catch(e){if(narration.getAttribute("src")===requested&&e?.name!=="AbortError")audioState("Lyssna","Ljudet kunde inte spelas. Frågan går fortfarande att läsa.")}
});
narration.addEventListener("ended",()=>audioState("Lyssna igen","Uppläsningen är slut"));
narration.addEventListener("error",()=>audioState("Lyssna","Ljudet kunde inte hämtas."));

const {clues,width,height}=DATA, key="vinterspor:soderasen:v1";
const cells=new Map, seq=[], coords=x=>Array.from(x.a,(_,i)=>[x.r+x.d*i,x.c+(1-x.d)*i].join(":"));
const st={values:{},solved:[],math:{},active:0,filter:"",fit:false,drafts:{},numbers:{}};
const letter=s=>s.normalize("NFC").toLocaleUpperCase("sv").replace(/[^A-ZÅÄÖÉÜ]/g,"");
try{const old=JSON.parse(localStorage.getItem(key));if(old&&typeof old==="object"){st.drafts=old.drafts||{};st.numbers=old.numbers||{};st.values=old.values??{};st.solved=Array.isArray(old.solved)?old.solved:[];st.math=old.math??{};st.active=Number.isInteger(old.active)&&clues[old.active]?old.active:0}}catch{}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(st))}catch{}};
const spelling=x=>coords(x).map(k=>st.values[k]??"").join("");
const solved=x=>st.solved.includes(clues.indexOf(x))&&spelling(x)===x.a;
for(const [i,x] of clues.entries()) for(const [j,k] of coords(x).entries()){
  if(!cells.has(k))cells.set(k,{members:[],starts:[],want:x.a[j]});
  const c=cells.get(k);c.members.push(i);if(j===0)c.starts.push(i);
}
q("progress").max=clues.length;
for(const [k,[name]] of Object.entries(scenes)) q("scene").add(new Option(name,k));
const board=q("board");board.style.setProperty("--w",width);
for(let r=0;r<height;r++)for(let c=0;c<width;c++){
  const k=[r,c].join(":"), v=cells.get(k), el=document.createElement("div");
  if(!v){el.className="void";board.append(el);continue;}
  const t=document.createElement("input");t.inputMode="text";t.autocomplete="off";t.spellcheck=false;t.dataset.key=k;
  t.setAttribute("aria-label",v.members.map(i=>clues[i].i+" "+(clues[i].d?"lodrätt":"vågrätt")).join(" / ")+" · rad "+(r+1)+", kolumn "+(c+1));
  t.value=st.values[k]??"";el.className="tile";el.append(t);v.el=el;v.input=t;
  if(v.starts.length){const badge=document.createElement("span");badge.className="digit";badge.textContent=clues[v.starts[0]].i;el.append(badge);}
  let repeat=false;
  t.addEventListener("pointerdown",()=>{repeat=v.members.includes(st.active)&&document.activeElement===t});

  t.addEventListener("click",()=>{choose(v.members,repeat);t.select()});
  t.addEventListener("focus",()=>{if(!v.members.includes(st.active))choose(v.starts.length?v.starts:v.members,false)});
  t.addEventListener("input",()=>{if(locked(v)){t.value=v.want;step(k,1);return}delete st.drafts[st.active];t.value=letter(t.value).slice(-1);v.el.classList.remove("err");say(q("feedback"),"");say(q("gridnote"),"");st.values[k]=t.value;refresh(true);if(t.value)step(k,1)});
  t.addEventListener("keydown",ev=>{
    if(ev.key===" "&&v.members.length>1){ev.preventDefault();choose(v.members,true)}
    if(ev.key==="Enter"){ev.preventDefault();showBoard(false);q("word").focus()}
    if(ev.key==="Backspace"&&!t.value){ev.preventDefault();step(k,-1)}
    const a={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[ev.key];
    if(a){ev.preventDefault();cells.get([r+a[0],c+a[1]].join(":"))?.input.focus()}
  });
  board.append(el);
}
for(const [i,x] of clues.entries()){const btn=document.createElement("button");btn.type="button";btn.textContent=x.i+(x.d?" ↓ ":" → ")+x.title;btn.onclick=()=>open(i,true);q("sequence").append(btn);seq.push(btn)}
for(const [name,url] of new Map(Object.values(sources).map(z=>[z[0],z[1]]))){const li=document.createElement("li"),a=document.createElement("a");a.textContent=name;a.href=url;a.target="_blank";a.rel="noopener noreferrer";li.append(a);q("refs").append(li)}
function choose(av,repeat){let now=av.indexOf(st.active);const i=now<0?av[0]:repeat&&av.length>1?av[(now+1)%av.length]:st.active;open(i,false);}
function step(k,move){const a=coords(clues[st.active]);let pos=a.indexOf(k)+move;while(a[pos]&&locked(cells.get(a[pos])))pos+=move;const next=cells.get(a[pos]);if(next){next.input.focus();next.input.select();}}
function say(el,s,ok=null){el.textContent=s;el.className=ok===true?"good":ok===false?"bad":""}
function locked(v){return v.members.some(i=>solved(clues[i]))}
function patternFor(x){
 const draft=letter(q("word").value),row=q("pattern");
 row.replaceChildren();
 coords(x).forEach((k,i)=>{
  const box=document.createElement("span"),fixed=locked(cells.get(k));
  box.textContent=fixed?st.values[k]:draft[i]||st.values[k]||"";
  if(fixed)box.className="fixed";
  if(fixed&&draft[i]&&draft[i]!==st.values[k])box.classList.add("conflict");
  row.append(box)
 })
}
function wordView(x){
 q("word").value=solved(x)?x.a:st.drafts[st.active]??(spelling(x).length===x.a.length?spelling(x):"");
 patternFor(x)
}
function revealWord(){
 const box=board.parentElement, a=box.getBoundingClientRect(), x=clues[st.active];
 const b=cells.get(coords(x)[0]).el.getBoundingClientRect();
 const c=cells.get(coords(x).at(-1)).el.getBoundingClientRect();
 if(b.top<a.top+24||c.bottom>a.bottom)box.scrollTop+=b.top-a.top-40;
 if(b.left<a.left+22||c.right>a.right)box.scrollLeft+=b.left-a.left-38;
}
function refresh(fromGrid=false){
  const cur=clues[st.active], keys=new Set(coords(cur));
  for(const [k,v] of cells){v.el.classList.toggle("member",keys.has(k));v.el.classList.toggle("outside",!!st.filter&&!v.members.some(i=>clues[i].scene===st.filter));v.el.classList.toggle("current",k===cur.r+":"+cur.c);v.el.classList.toggle("done",locked(v));v.input.readOnly=locked(v);if(v.input.value!==(st.values[k]??""))v.input.value=st.values[k]??""}
  q("progress").value=clues.filter(solved).length;
  q("tally").textContent=q("progress").value+" av "+clues.length+" lösta";
  for(const [i,b] of seq.entries()){b.hidden=!!st.filter&&clues[i].scene!==st.filter;b.setAttribute("aria-current",String(i===st.active))}

  updateTrail(cur);q("explain").hidden=!solved(cur);
 q("word").readOnly=solved(cur);q("word").setAttribute("aria-description",coords(cur).map((k,i)=>locked(cells.get(k))?"Bokstav "+(i+1)+" är "+st.values[k]:"").filter(Boolean).join(". "));
 q("answer").classList.toggle("solved",solved(cur));
 q("cross").hidden=clues.every(solved);
 q("source").textContent=solved(cur)?"Källa":"Öppna källa";
 q("source").title=solved(cur)?sources[cur.ref][0]:"Öppna källan i en ny flik";
 q("activeword").textContent=cur.i+(cur.d?" ↓ ":" → ")+cur.title;
 q("gridnote").textContent="";
 if(fromGrid)wordView(cur);save();
}
function open(i,scroll=false){
 const x=clues[i];if(!x)return;
 if(q("overview").open)q("overview").close();
 if(scroll)showBoard(false);
 st.active=i;
 q("extra").hidden=![6,11].includes(i);
 if(!q("extra").hidden)q("detail").src=photo(i===6?4:2);
 
 const track="audio/q"+String(i+1).padStart(2,"0")+".mp3?v=4";
 if(narration.getAttribute("src")!==track){
   q("restart").hidden=q("speed").hidden=true;narration.pause(); narration.setAttribute("src",track); audioState("Lyssna",""); 
 }
 if(st.filter&&x.scene!==st.filter){st.filter="";q("scene").value=""}
 const media=q("sceneimg").parentElement;
 if(media.dataset.index!==String(i)){q("sceneimg").src=photo(i);media.dataset.index=String(i);media.dataset.scene=x.scene;media.classList.remove("playing")}
 q("preview").src=photo(i);q("preview").alt=descriptions[i];q("sceneimg").alt=descriptions[i];q("panel").dataset.scene=x.scene;q("motion").hidden=!["back","sno","bock"].includes(x.scene)||matchMedia("(prefers-reduced-motion: reduce)").matches;
 q("panel").scrollTop=0;q("question-meta").textContent=x.i+(x.d?" LODRÄTT":" VÅGRÄTT")+" · "+scenes[x.scene][0];
 q("media-title").textContent=x.i+(x.d?" lodrätt":" vågrätt")+" · "+x.title;
 q("question-title").textContent=x.title;q("question").textContent=x.q;

 q("source").href=sources[x.ref][1];
 wordView(x);q("caption").textContent=x.q;
 q("length").textContent=x.a.length+" bokstäver";
 q("hint").textContent=x.hint;q("why").textContent=x.why;q("hint").hidden=true;q("help").setAttribute("aria-expanded","false");if(i===16)q("hint").textContent="Två förhållanden är lika. Vad heter en sådan likhet? Ordet börjar på P.";
 q("panel").classList.toggle("mathView",x.num!==null);q("math").hidden=x.num===null;q("num").value=st.numbers[i]??st.math[i]??"";
 say(q("feedback"),"");say(q("numfeedback"),"");refresh();
 if(!cells.has(document.activeElement.dataset.key))revealWord();
}
function checkNumber(){
 const x=clues[st.active];if(x.num===null)return true;
 const val=q("num").value.trim().replace(",",".");const ok=/^\d+(?:\.\d+)?$/.test(val)&&Number(val)===x.num;
 say(q("numfeedback"),ok?"Det talet stämmer. Prova nu kryssordet.":"Inte riktigt. Se om ledtråden hjälper.",ok);if(ok){st.math[st.active]=val;save()}return ok;
}
q("num").oninput=()=>{st.numbers[st.active]=q("num").value;delete st.math[st.active];st.solved=st.solved.filter(i=>i!==st.active);say(q("numfeedback"),"");say(q("feedback"),"");refresh()};
q("word").oninput=()=>{st.drafts[st.active]=q("word").value;save();patternFor(clues[st.active]);say(q("feedback"),"")};
q("numcheck").onclick=checkNumber;
q("num").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();checkNumber()}};
q("answer").addEventListener("submit",e=>{
 e.preventDefault();const x=clues[st.active];
 if(x.num!==null&&!checkNumber()){q("num").focus();return;}
 const typed=letter(q("word").value);
 if(typed!==x.a){
 const clash=coords(x).findIndex((k,i)=>locked(cells.get(k))&&typed[i]!==st.values[k]);
 const msg=typed.length!==x.a.length?"Du har skrivit "+typed.length+" bokstäver. Ordet har "+x.a.length+".":clash>=0?"Bokstav "+(clash+1)+" behöver vara "+x.a[clash]+" för att passa i krysset.":"Försök igen. Du kan få en ledtråd ovanför svaret.";
 say(q("feedback"),msg,false);q("word").focus();return;
 }
 delete st.drafts[st.active];
 coords(x).forEach((k,i)=>{st.values[k]=x.a[i];cells.get(k).el.classList.remove("err")});
 if(!st.solved.includes(st.active))st.solved.push(st.active);
 say(q("feedback"),"Rätt! "+x.a.toLocaleLowerCase("sv")+" passar.",true);refresh(true);q("explain").scrollIntoView({block:"nearest"});
});
q("checkall").onclick=()=>{q("overview").close();showBoard(true);
 for(const [i,x] of clues.entries())if(spelling(x)===x.a&&(x.num===null||Number(st.math[i])===x.num))if(!st.solved.includes(i))st.solved.push(i);
 for(const [k,v] of cells)v.el.classList.toggle("err",!!st.values[k]&&st.values[k]!==v.want);
 refresh(true);say(q("gridnote"),q("progress").value+" lösta frågor. Felaktiga bokstäver är markerade. Räknefrågor behöver också ett kontrollerat tal.");
};
q("scene").onchange=()=>{st.filter=q("scene").value;refresh()};
for(const [id,d] of [["next",1],["prev",-1]])q(id).onclick=()=>{const v=clues.map((x,i)=>[x,i]).filter(([x])=>!st.filter||x.scene===st.filter),i=v.findIndex(([,i])=>i===st.active);open(v[(i+d+v.length)%v.length][1],true);};
function showBoard(on){
 document.body.classList.toggle("boardMode",on);
 redrawSize();if(on)revealWord();
}
q("jump").onclick=()=>showBoard(false);
q("backgrid").onclick=()=>showBoard(true);
q("fit").onclick=()=>{st.fit=!st.fit;q("fit").setAttribute("aria-pressed",String(st.fit));q("fit").textContent=st.fit?"Förstora":"Visa hela";redrawSize();revealWord()};
function redrawSize(){
 const box=board.parentElement;
 if(!box.clientWidth)return;
 const w=(box.clientWidth-16)/width-1,h=(box.clientHeight-16)/height-1;
 const size=st.fit?Math.min(w,h):Math.min(42,w);
 board.style.setProperty("--tile",Math.max(11,Math.floor(size))+"px");
 board.classList.toggle("tiny",size<24);
}
window.addEventListener("resize",()=>{redrawSize();revealWord()});
q("motion").onclick=()=>{const m=q("motion").parentElement;m.classList.remove("playing");void m.offsetWidth;m.classList.add("playing")};
q("reset").onclick=()=>{if(!confirm("Vill du radera svaren för det här krysset på den här enheten?"))return;st.values={};st.drafts={};st.numbers={};st.solved=[];st.math={};st.filter="";q("scene").value="";for(const v of cells.values())v.el.classList.remove("err");say(q("gridnote"),"");open(0,true);};
const mediaDialog=q("media-dialog");
function showMedia(i){q("sceneimg").src=photo(i);q("sceneimg").alt=descriptions[i];if(i!==st.active)open(i,false);if(!mediaDialog.open)mediaDialog.showModal();}
q("media-open").addEventListener("click",()=>showMedia(st.active));
q("extra").onclick=()=>{const j=st.active===6?4:2;q("sceneimg").src=photo(j);q("sceneimg").alt=descriptions[j];mediaDialog.showModal()};
let closingTrack;mediaDialog.addEventListener("beforetoggle",e=>{if(e.newState==="closed")closingTrack=narration.getAttribute("src")});
q("media-close").addEventListener("click",()=>mediaDialog.close());
mediaDialog.addEventListener("close",()=>{
 if(mediaDialog.open||(closingTrack&&closingTrack!==narration.getAttribute("src")))return;
 if(!narration.paused)narration.pause();
 audioState(narration.currentTime>0&&!narration.ended?"Fortsätt":"Lyssna","");
 q("sceneimg").parentElement.classList.remove("playing");
});

const prompts={
 back:"Om bäcken fryser helt i natt, var skulle du leta efter fågeln i morgon? Motivera ditt val.",
 sno:"Hur skulle du fotografera ett nytt spår så att en kompis kan uppskatta djurets storlek?",
 forrad:"Ett gömt frö blir aldrig hämtat. Vilka två olika saker kan hända med det?",
 kotte:"Varför kan en näbb som fungerar bra på en kotte vara sämre på att fånga en mygga?",
 ved:"Vilka skulle förlora sin livsmiljö om vi tog bort alla döda stammar?",
 bock:"Hur skulle du känna igen samma träd i februari och i juni?"
};
const stops=new Map();
for(const id of ["back","forrad","sno","kotte","ved","bock"]){
 const b=document.createElement("button");
 b.innerHTML='<img alt="" src="'+photo({back:0,forrad:1,sno:2,kotte:5,ved:7,bock:24}[id])+'"><span>'+scenes[id][0]+'</span><small></small>';
 b.onclick=()=>{st.filter=id;q("scene").value=id;const first=clues.findIndex(x=>x.scene===id&&!solved(x));open(first<0?clues.findIndex(x=>x.scene===id):first,true)};
 stops.set(id,b);q("trail").append(b);
}
function updateTrail(cur){
 for(const [id,b] of stops){
  const words=clues.filter(x=>x.scene===id), n=words.filter(solved).length,done=n===words.length;
  b.setAttribute("aria-current",String(id===cur.scene));b.classList.toggle("earned",done);
  b.lastChild.textContent=done?"✓ Fältmärke":n+" / "+words.length;
  if(id===cur.scene)q("mission").textContent=done?"✓ Fältmärke! Fundera vidare. "+prompts[id]:"";
 }
 q("finish").hidden=!clues.every(solved);
 q("random").disabled=clues.every(solved);
 seq.forEach((b,i)=>b.classList.toggle("ready",solved(clues[i])));
}
q("random").onclick=()=>{
 let pool=clues.filter(x=>!solved(x)&&x!==clues[st.active]);
 if(pool.length)open(clues.indexOf(pool[Math.floor(Math.random()*pool.length)]),true);
 else open(clues.findIndex(x=>!solved(x)),true);
};
q("play").onclick=()=>{q("restart").hidden=q("speed").hidden=false;buttonListen.click()};
q("restart").onclick=()=>{narration.currentTime=0;if(narration.paused)buttonListen.click()};
q("speed").onclick=()=>{const rate=narration.playbackRate===1?0.8:narration.playbackRate<1?1.15:1;narration.defaultPlaybackRate=narration.playbackRate=rate;q("speed").textContent=String(rate).replace(".",",")+"×"};
narration.addEventListener("timeupdate",()=>{if(Number.isFinite(narration.duration))q("time").textContent=Math.floor(narration.currentTime)+" / "+Math.ceil(narration.duration)+" s"});
q("menu").onclick=()=>q("overview").showModal();
q("closemenu").onclick=()=>{q("overview").close();if(st.filter&&clues[st.active].scene!==st.filter)open(clues.findIndex(x=>x.scene===st.filter),true)};
q("overview").onclose=()=>{if(st.filter&&clues[st.active].scene!==st.filter){st.filter="";q("scene").value="";refresh()}};
q("help").onclick=()=>{q("hint").hidden=!q("hint").hidden;q("help").setAttribute("aria-expanded",String(!q("hint").hidden))};
q("cross").onclick=()=>{
 const order=clues.map((_,i)=>(i+st.active+1)%clues.length).filter(i=>!solved(clues[i]));
 const local=order.filter(i=>!st.filter||clues[i].scene===st.filter);
 const pool=local.length?local:order;
 const here=coords(clues[st.active]);const next=pool.find(i=>coords(clues[i]).some(k=>here.includes(k)))??pool[0];
 if(next!=null)open(next,true)
};
q("full").hidden=!document.fullscreenEnabled;
q("full").onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{q("full").hidden=true}};
document.addEventListener("fullscreenchange",()=>{q("full").title=document.fullscreenElement?"Lämna helskärm":"Helskärm";q("full").setAttribute("aria-label",q("full").title)});
redrawSize();open(st.active);
