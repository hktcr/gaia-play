"use strict";
const descriptions=["Mörk fågel med vit bröstlapp vadar i en vinterbäck.","En fågel gömmer ett frö i en stam.","Ett enda tvådelat spår i snö utan måttskala.","Ett frö i en spricka på trädets yta.","En röd fågel arbetar med näbben mot en kotte.","En grankvist med smala gröna blad och en brun kotte.","En liten brun kärna med en tunn vinge under kotten.","Svampar på en sönderfallande stam.","En isbit vid vattenytan, sedd från sidan.","Ett litet djur tittar ut ur ett rör av sandkorn.","Gröna kuddar med skaft och sporkapslar.","Djurets tvådelade fötter sjunker ner i snön.","Årsringar i en stam framför ett grönt lövverk.","Två likadana kärl med olika mycket snö på locken.","Ett stoppur och en fågel vid en kotte.","Långa, spetsiga knoppar på en kal kvist.","Två frösamlingar. Använd talen i frågan.","En bäck mellan branta skogsklädda sidor.","Genomskärning av snö över gröna växter.","Blågrå fågel med svart ögonstreck på väg nedför en stam.","Ljuset faller på gröna bokblad i maj.","En våt stock vid bäcken och en torr under ett klippöverhäng.","En spetsig brun knopp med överlappande skydd.","En fallen stam med rotvälta.","Lövträd med kala grenar i en snöig sluttning."];
const photo=i=>DATA.clues[i].img??("assets/nordiskt/"+String(i+1).padStart(2,"0")+".webp");
const altFor=i=>DATA.clues[i].alt??descriptions[i];
const scenes={
  bock:["Bland träden","Vinterljus mellan grå stammar och torra bruna blad i en bokskog."],
  back:["Vid bäcken","En mörk fågel med vit bröstlapp på en sten intill strömmande vatten med is vid kanterna."],
  forrad:["Vid stammen","En blågrå fågel med mörkt ögonstreck på en grov stam, med huvudet nedåt."],
  kotte:["Granens kottar","En rödtonad fink vid en gran med långa bruna kottar."],
  sno:["Spår i snön","En rad parade, spetsiga avtryck i ett tunt snötäcke."],
  ved:["Den fallna stammen","En liggande stock med mjuk ved, gröna kuddar och svampar intill löv på marken."]
};
const sources={
  cellBio:["OpenStax · Energy and Metabolism","https://openstax.org/books/biology-2e/pages/6-1-energy-and-metabolism"],
  dissolved:["U.S. Geological Survey · Dissolved Oxygen and Water","https://www.usgs.gov/special-topics/water-science-school/science/dissolved-oxygen-and-water"],
  energyBio:["OpenStax · Kinetic Energy and the Work-Energy Theorem","https://openstax.org/books/college-physics-2e/pages/7-2-kinetic-energy-and-the-work-energy-theorem"],
  rakne:["Räkneexemplen: talen är påhittade och kontrollerade", "#"],
  thermal:["OpenStax · Mechanisms of Heat Transfer","https://openstax.org/books/university-physics-volume-2/pages/1-6-mechanisms-of-heat-transfer"],
  friction:["OpenStax · Friction","https://openstax.org/books/university-physics-volume-1/pages/6-2-friction"],
  photoBio:["OpenStax · Overview of Photosynthesis","https://openstax.org/books/biology-2e/pages/8-1-overview-of-photosynthesis"],
  foodchain:["OpenStax · Energy Flow through Ecosystems","https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems"],
  lind:["Skogskunskap · Lind","https://www.skogskunskap.se/aga-skog/fakta-om-skogen/tradslag-i-vara-skogar/lind/"],
  al:["Sveriges nationalparker · Djur- och växtliv","https://www.sverigesnationalparker.se/upptack-nationalparkerna/soderasens-nationalpark/fakta-om-parken/djur--och-vaxtliv"],
  skaral:["Sveriges nationalparker · Skäralidsdalen","https://www.sverigesnationalparker.se/upptack-nationalparkerna/soderasens-nationalpark/att-gora-i-parken/sevardheter/skaralidsdalen"],
  parkWood:["Söderåsens nationalpark · Död ved skapar liv","https://www.sverigesnationalparker.se/upptack-nationalparkerna/soderasens-nationalpark/fakta-om-parken/djur--och-vaxtliv#:~:text=D%C3%B6d%20ved%20skapar%20liv"],
  snowInsul:["SMHI · Torr lös snö","https://www.smhi.se/kunskapsbanken/hydrologi/is-pa-sjoar-och-vattendrag/is-pa-sjoar#:~:text=Torr%20l%C3%B6s%20sn%C3%B6"],
  sparCloven:["Naturhistoriska riksmuseet · Rådjur eller dovhjort?","https://www.nrm.se/fakta-om-naturen/djur/daggdjur/djurspar-i-sno#:~:text=Men%20att%20skilja%20p%C3%A5%20ett%20sp%C3%A5r"],
  stromfoto:["Naturmorgon · Strömstare","https://www.sverigesradio.se/artikel/stromstare-cinclus-cinclus"],
  vedfukt:["LIFE Bridging the Gap · Död ved","https://handbok.lifebridgingthegap.se/kapitel/dod-ved/"],
  harefoto:["Lunds universitet · Vem har trampat runt?","https://fragaenbiolog.blogg.lu.se/vem-har-trampat-runt-i-den-olandska-natten/"],
  fotosv:["Naturskyddsföreningen · Vattnets kretslopp och fotosyntesen","https://www.naturskyddsforeningen.se/faktablad/vattnets-kretslopp-och-fotosyntesen/"],
  laag:["Länsstyrelsen · Naturskog med döda träd","https://www.lansstyrelsen.se/norrbotten/besoksmal/naturreservat/iskusvaara.html"],
  gran:["Skogskunskap · Gran","https://www.skogskunskap.se/aga-skog/fakta-om-skogen/tradslag-i-vara-skogar/gran-picea-abies/"],
  larv:["Göteborgs universitet · Nattsländor","https://virtue.gmbl.se/sv/artgrupper/fresh-water/nattslandor-trichoptera"],
  knoppsv:["Lunds naturskola · Boken","https://intranatet.lund.se/oppet-innehall/forskola-och-skola/naturskolan/pedagogiska-aktiviteter/vaxter/boken"],
  spartips:["Naturhistoriska riksmuseet · Spår efter däggdjur","https://www.nrm.se/fakta-om-naturen/djur/daggdjur/spar-efter-daggdjur"],
  faser:["SMHI · Vattnets olika faser","https://www.smhi.se/kunskapsbanken/meteorologi/luftfuktighet/vattnets-overgangar-till-olika-faser"],
  smidens:["SMHI · Snöns densitet","https://www.smhi.se/kunskapsbanken/meteorologi/sno/snons-densitet-vatteninnehall-och-tyngd"],
  smiis:["SMHI · Is på sjöar och vattendrag","https://www.smhi.se/kunskapsbanken/hydrologi/is-pa-sjoar-och-vattendrag"],
  strom:["Naturskyddsföreningen · Strömstaren","https://kak.naturskyddsforeningen.se/artiklar/stromstaren/"],
  kortnot:["Fågeln.se · Nötväcka","https://fageln.se/notvacka/"],
  kortkors:["Naturmorgon · Mindre korsnäbb","https://www.sverigesradio.se/artikel/mindre-korsnabb-loxia-curvirostra"],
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

const {clues,width,height}=DATA, key="vinterspor:soderasen:v3", prevKey="vinterspor:soderasen:v2", legacyKey="vinterspor:soderasen:v1";
const cells=new Map, seq=[], coords=x=>Array.from(x.a,(_,i)=>[x.r+x.d*i,x.c+(1-x.d)*i].join(":"));
const st={values:{},solved:[],math:{},active:0,filter:"",fit:false,drafts:{},numbers:{}};
let clueOpened=false, lastClueControl=null;
const letter=s=>s.normalize("NFC").toLocaleUpperCase("sv").replace(/[^A-ZÅÄÖÉÜ]/g,"");
try {
 const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
 let old=read(key);
 if(old && typeof old==="object") {
   st.values=old.values??{}; st.drafts=old.drafts??{};
   st.solved=Array.isArray(old.solved)?old.solved:[];
   st.active=Number.isInteger(old.active)&&clues[old.active]?old.active:0;
 } else {
   const previous=read(prevKey), legacy=previous?null:read(legacyKey), prior=previous??legacy;
   if(prior && typeof prior==="object"){
     const [dr,dc]=legacy?DATA.migration:[0,0];
     const candidates=new Map(), force=new Map();
     DATA.r7_positions.forEach((prev,i)=>{
       if(!prev.same || (legacy&&i>=DATA.legacy_count))return;
       const x=clues[i], oldKeys=Array.from({length:prev.n},(_,j)=>[prev.r+prev.d*j-dr,prev.c+(1-prev.d)*j-dc].join(":"));
       const chars=oldKeys.map(k=>prior.values?.[k]??"");
       const verified=Array.isArray(prior.solved)&&prior.solved.includes(i)&&chars.join("")===x.a;
       if(verified)st.solved.push(i);
       if(prior.drafts?.[i])st.drafts[i]=prior.drafts[i];
       coords(x).forEach((k,j)=>{
         const c=chars[j]; if(!c) return;
         if(verified)force.set(k,c);
         if(!candidates.has(k))candidates.set(k,new Set());
         candidates.get(k).add(c);
       });
     });
     for(const [k,v] of candidates){if(v.size===1)st.values[k]=v.values().next().value}
     for(const [k,v] of force)st.values[k]=v;
     if(Number.isInteger(prior.active)&&DATA.r7_positions[prior.active]?.same)st.active=prior.active;
   }
 }
}catch{}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(st))}catch{}};
const spelling=x=>coords(x).map(k=>st.values[k]??"").join("");
const solved=x=>st.solved.includes(clues.indexOf(x))&&spelling(x)===x.a;
for(const [i,x] of clues.entries()) for(const [j,k] of coords(x).entries()){
  if(!cells.has(k))cells.set(k,{members:[],starts:[],want:x.a[j]});
  const c=cells.get(k);c.members.push(i);if(j===0)c.starts.push(i);
}
q("progress").max=clues.length;
for(const [k,[name]] of Object.entries(scenes)) q("scene").add(new Option(name,k));
const board=q("board");board.style.setProperty("--w",width);const feedbackKeys=new Set();
for(let r=0;r<height;r++)for(let c=0;c<width;c++){
  const k=[r,c].join(":"), v=cells.get(k), el=document.createElement("div");
  if(!v){el.className="void";board.append(el);continue;}
  const t=document.createElement("input");t.inputMode="text";t.autocomplete="off";t.autocapitalize="characters";t.spellcheck=false;t.dataset.key=k;
  t.setAttribute("aria-label",v.members.map(i=>clues[i].i+" "+(clues[i].d?"lodrätt":"vågrätt")).join(" / ")+" · rad "+(r+1)+", kolumn "+(c+1));
  v.baseLabel=t.getAttribute("aria-label");t.tabIndex=-1; t.value=st.values[k]??"";el.className="tile";el.append(t);v.el=el;v.input=t;
  if(v.starts.length){
    const starts=document.createElement("div");starts.className="word-starts";
    for(const idx of v.starts){
      const clue=clues[idx], b=document.createElement("button");b.type="button";
      b.dataset.clue=idx;b.className="word-start";b.textContent=clue.i+(clue.d?"↓":"→");
      b.title="Visa bilden och frågan: "+clue.title;b.setAttribute("aria-label",clue.i+(clue.d?" lodrätt: ":" vågrätt: ")+clue.title+". Visa bild och fråga");
      b.addEventListener("click",()=>{lastClueControl=b;open(idx,true);q("question-title").focus({preventScroll:true})});
      starts.append(b);
    }el.append(starts);
  }
  let repeat=false;
  t.addEventListener("pointerdown",()=>{repeat=v.members.includes(st.active)&&document.activeElement===t});

  t.addEventListener("click",()=>{lastClueControl=t;choose(v.starts.length&&!clueOpened?v.starts:v.members,repeat);t.select()});
  t.addEventListener("focus",()=>{if(clueOpened&&!v.members.includes(st.active))choose(v.starts.length?v.starts:v.members,false)});
  t.addEventListener("input",()=>{if(!clueOpened){lastClueControl=t;open((v.starts.length?v.starts:v.members)[0],false)}clearGridFeedback();if(locked(v)){t.value=v.want;step(k,1);return}delete st.drafts[st.active];t.value=letter(t.value).slice(-1);v.el.classList.remove("err");say(q("feedback"),"");say(q("gridnote"),"");st.values[k]=t.value;refresh(true);if(t.value)step(k,1)});
  t.addEventListener("keydown",ev=>{
   if(!clueOpened&&(ev.key==="Enter"||ev.key===" ")){ev.preventDefault();lastClueControl=t;open((v.starts.length?v.starts:v.members)[0],true);q("question-title").focus({preventScroll:true});return;}
   if((ev.key===" ")&&v.members.length>1&&!ev.ctrlKey&&!ev.metaKey){ev.preventDefault();choose(v.members,true);return}
   if(ev.key==="Enter"){ev.preventDefault();checkGridWord();return;}
   if(ev.key==="Escape"){ev.preventDefault();closeClue(true);return;}
    if(ev.key==="Backspace"&&!t.value){ev.preventDefault();step(k,-1)}
    const a={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[ev.key];
    if(a){ev.preventDefault();const direction=a[0]?1:0;const directional=v.members.find(i=>clues[i].d===direction);if(directional!==undefined&&directional!==st.active)open(directional,false); const next=cells.get([r+a[0],c+a[1]].join(":"));next?.input.focus();next?.input.select();}
  });
  board.append(el);
}
const numberOrder=clues.map((x,i)=>[i,x]).sort((a,b)=>a[1].i-b[1].i||a[1].d-b[1].d);
for(const [i,x] of numberOrder){const btn=document.createElement("button");btn.type="button";btn.textContent=x.i+(x.d?" ↓ ":" → ")+x.title;btn.onclick=()=>open(i,true);q("sequence").append(btn);seq[i]=btn}
for(const [name,url] of new Map(clues.map(x=>sources[x.ref]).filter(s=>s&&s[1]!=="#"))){const li=document.createElement("li"),a=document.createElement("a");a.textContent=name;a.href=url;a.target="_blank";a.rel="noopener noreferrer";li.append(a);q("refs").append(li)}
function choose(av,repeat){let now=av.indexOf(st.active);const i=now<0?av[0]:repeat&&av.length>1?av[(now+1)%av.length]:st.active;if(!clueOpened){open(i,true);if(matchMedia("(max-width:700px)").matches)q("question-title").focus({preventScroll:true});}else if(i!==st.active)open(i,false);}
function cellFeedback(v, type=""){
 v.el.classList.toggle("partial",type==="position");
 v.el.classList.toggle("err",type==="wrong");
 const suffix=type==="position"?" · Bokstav på rätt plats":type==="wrong"?" · Fel bokstav":"";
 v.input.setAttribute("aria-label",v.baseLabel+suffix);
}
function clearGridFeedback(){for(const k of feedbackKeys){const v=cells.get(k);if(v)cellFeedback(v);}feedbackKeys.clear();}
function focusCurrent(){showBoard(true);const ks=coords(clues[st.active]), k=ks.find(z=>!locked(cells.get(z))&&!st.values[z])??ks[0];cells.get(k)?.input.focus();cells.get(k)?.input.select();}
function describeWrong(x, chars){
 clearGridFeedback(); let right=0, wrong=0, missing=0;
 coords(x).forEach((k,i)=>{const v=cells.get(k), ch=chars[i];if(!ch){missing++;return;}const ok=ch===x.a[i];if(ok)right++;else wrong++;if(!locked(v)){cellFeedback(v,ok?"position":"wrong");feedbackKeys.add(k);}});
 return [right+" på rätt plats",wrong+" fel",missing+" tomma rutor"].join(" · ");
}
function acceptWord(x){clearGridFeedback();delete st.drafts[st.active];coords(x).forEach((k,i)=>st.values[k]=x.a[i]);if(!st.solved.includes(st.active))st.solved.push(st.active);refresh(true);}
function checkGridWord(){
 const x=clues[st.active], chars=coords(x).map(k=>st.values[k]??"");
 if(!clueOpened)return;
 if(chars.join("")===x.a){acceptWord(x);say(q("gridnote"),"Rätt! Hela ordet stämmer.",true);}
 else say(q("gridnote"),describeWrong(x,chars),false);
}
q("checkwordgrid").onclick=checkGridWord;
function step(k,move){const a=coords(clues[st.active]);let pos=a.indexOf(k)+move;while(a[pos]&&locked(cells.get(a[pos])))pos+=move;const next=cells.get(a[pos]);if(next){next.input.focus();next.input.select();}}
function say(el,s,ok=null){el.textContent=s;el.classList.toggle("good",ok===true);el.classList.toggle("bad",ok===false)}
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
  const entry=coords(cur).find(k=>!locked(cells.get(k)))??coords(cur)[0];for(const [k,v] of cells){v.input.tabIndex=k===entry?0:-1;v.el.classList.toggle("member",clueOpened&&keys.has(k));v.el.classList.toggle("outside",!!st.filter&&!v.members.some(i=>clues[i].scene===st.filter));v.el.classList.toggle("current",clueOpened&&k===cur.r+":"+cur.c);v.el.classList.toggle("done",locked(v));v.input.readOnly=locked(v);if(v.input.value!==(st.values[k]??""))v.input.value=st.values[k]??""}
  q("progress").value=clues.filter(solved).length;
  q("tally").textContent=q("progress").value+" av "+clues.length+" lösta";
  for(const [i,b] of seq.entries()){b.hidden=!!st.filter&&clues[i].scene!==st.filter;b.setAttribute("aria-current",String(i===st.active))}

  updateTrail(cur);q("explain").hidden=!solved(cur);
 q("word").readOnly=solved(cur);q("word").setAttribute("aria-description",coords(cur).map((k,i)=>locked(cells.get(k))?"Bokstav "+(i+1)+" är "+st.values[k]:"").filter(Boolean).join(". "));
 q("answer").classList.toggle("solved",solved(cur));
 q("cross").hidden=clues.every(solved);q("nextopen").disabled=q("nextpanel").disabled=clues.every(solved);

 q("activeword").textContent=clueOpened?cur.i+(cur.d?" ↓ ":" → ")+cur.title:"Klicka på ett ord för att få ledtråden.";
 if(fromGrid)wordView(cur);save();
}
function open(i,scroll=false){
 const x=clues[i];if(!x)return;
 if(q("overview").open)q("overview").close();
 if(scroll)showBoard(false);
  const changed=!clueOpened||st.active!==i||!q("question-title").textContent;
  clueOpened=true;q("panel").hidden=false;document.body.classList.remove("awaiting-clue");q("jump").disabled=false;q("checkwordgrid").disabled=false;
  if(changed){clearGridFeedback();say(q("gridnote"),"");}
  st.active=i;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(changed&&!reduced)q("panel").animate([{opacity:.58,transform:"translateY(5px)"},{opacity:1,transform:"translateY(0)"}],{duration:190,easing:"ease-out"});
  q("extra").hidden=![6,11].includes(i);
 if(!q("extra").hidden)q("detail").src=photo(i===6?4:2);
 
  const track=x.clip||null;
  if(narration.getAttribute("src")!==track){
    q("restart").hidden=q("speed").hidden=true;narration.pause();
    if(track)narration.setAttribute("src",track);else{narration.removeAttribute("src");narration.load();}
    audioState("Lyssna","");
  }
  q("play").hidden=buttonListen.hidden=!track;
  q("noaudio").hidden=q("noaudio-dialog").hidden=!!track;
 if(st.filter&&x.scene!==st.filter){st.filter="";q("scene").value=""}
 const media=q("sceneimg").parentElement;
 if(media.dataset.index!==String(i)){q("sceneimg").src=photo(i);media.dataset.index=String(i);media.dataset.scene=x.scene;media.classList.remove("playing")}
 q("preview").src=photo(i);q("preview").alt=altFor(i);q("sceneimg").alt=altFor(i);q("panel").dataset.scene=x.scene;q("motion").hidden=!["back","sno","bock"].includes(x.scene)||matchMedia("(prefers-reduced-motion: reduce)").matches;
 q("panel").scrollTop=0;q("question-meta").textContent=x.i+(x.d?" LODRÄTT":" VÅGRÄTT")+" · "+scenes[x.scene][0];
 q("media-title").textContent=x.i+(x.d?" lodrätt":" vågrätt")+" · "+x.title;
 q("question-title").textContent=x.title;q("organism-lead").textContent=x.lead??"";q("organism-lead").hidden=!x.lead;q("question").textContent=x.q;q("choose-word").value=String(i);q("illustration-description").textContent=altFor(i);

  q("scene-label").hidden=i<DATA.legacy_count;q("panel").classList.toggle("field-illustration",i>=DATA.legacy_count);
 wordView(x);q("caption").textContent=x.q;
 q("length").textContent=x.a.length+" bokstäver"+(x.kind==="Matte"?" · skriv talet med bokstäver":"");
 q("hint").textContent=x.hint;q("why").textContent=x.why;q("hint").hidden=true;q("help").setAttribute("aria-expanded","false");
 say(q("feedback"),"");refresh();
 if(!cells.has(document.activeElement.dataset.key))revealWord();
}
q("word").oninput=()=>{st.drafts[st.active]=q("word").value;save();patternFor(clues[st.active]);say(q("feedback"),"")};
q("answer").addEventListener("submit",e=>{
 e.preventDefault();const x=clues[st.active];
 const typed=letter(q("word").value);
 if(typed!==x.a){
 const clash=coords(x).findIndex((k,i)=>locked(cells.get(k))&&typed[i]!==st.values[k]);
 const msg=typed.length!==x.a.length?"Du har skrivit "+typed.length+" bokstäver. Ordet har "+x.a.length+".":clash>=0?"Titta på korsningen vid bokstav "+(clash+1)+".":"Försök igen.";
 say(q("feedback"),msg+" "+describeWrong(x,[...typed]),false);q("word").focus();return;
 }
 acceptWord(x);
 say(q("feedback"),"Rätt! "+x.a.toLocaleLowerCase("sv")+" passar.",true);refresh(true);q("explain").scrollIntoView({block:"nearest"});q("why").focus({preventScroll:true});
});
q("checkall").onclick=()=>{q("overview").close();showBoard(true);
 for(const [i,x] of clues.entries())if(spelling(x)===x.a)if(!st.solved.includes(i))st.solved.push(i);
 clearGridFeedback();for(const [k,v] of cells)if(st.values[k]&&st.values[k]!==v.want){cellFeedback(v,"wrong");feedbackKeys.add(k);}
 refresh(true);say(q("gridnote"),q("progress").value+" lösta frågor. Felaktiga bokstäver är markerade.");
};
q("scene").onchange=()=>{st.filter=q("scene").value;refresh()};
for(const [id,d] of [["next",1],["prev",-1]])q(id).onclick=()=>{const v=clues.map((x,i)=>[x,i]).filter(([x])=>!st.filter||x.scene===st.filter),i=v.findIndex(([,i])=>i===st.active);open(v[(i+d+v.length)%v.length][1],true);};
function closeClue(focus=false){
  clueOpened=false;document.body.classList.add("awaiting-clue");q("panel").hidden=true;document.body.classList.add("boardMode");
  q("jump").disabled=true;q("checkwordgrid").disabled=true;q("choose-word").value="";narration.pause();q("preview").removeAttribute("src");q("sceneimg").removeAttribute("src");q("sceneimg").parentElement.dataset.index="";
  refresh();redrawSize();if(focus&&lastClueControl)lastClueControl.focus({preventScroll:true});
}
q("closeclue").onclick=()=>closeClue(true);
function showBoard(on){
 document.body.classList.toggle("boardMode",on);
 redrawSize();if(on)revealWord();
}
q("jump").onclick=()=>{if(!clueOpened)return;showBoard(false);q("question-title").focus({preventScroll:true});};
q("backgrid").onclick=focusCurrent;
q("writegrid").onclick=focusCurrent;
for(const [i,x] of numberOrder) q("choose-word").add(new Option(x.i+(x.d?" lodrätt":" vågrätt")+" · "+x.title,String(i)));
q("choose-word").onchange=()=>{if(q("choose-word").value==="")return;lastClueControl=q("choose-word");open(Number(q("choose-word").value),false);if(matchMedia("(max-width:700px)").matches){showBoard(false);q("question-title").focus({preventScroll:true})}};
q("fit").onclick=()=>{st.fit=!st.fit;q("fit").setAttribute("aria-pressed",String(st.fit));q("fit").textContent=st.fit?"Förstora":"Visa hela";redrawSize();revealWord()};
function redrawSize(){
 const box=board.parentElement;
 if(!box.clientWidth)return;
 const w=(box.clientWidth-16)/width-1,h=(box.clientHeight-16)/height-1;
 const size=st.fit?Math.min(w,h):Number(q("grid-size").value);
 board.style.setProperty("--tile",Math.max(9,Math.floor(size))+"px");
 board.classList.toggle("tiny",size<24);
}
q("grid-size").addEventListener("input",()=>{st.fit=false;q("fit").setAttribute("aria-pressed","false");q("fit").textContent="Visa hela";redrawSize();revealWord()});
window.addEventListener("resize",()=>{redrawSize();revealWord()});
q("motion").onclick=()=>{const m=q("motion").parentElement;m.classList.remove("playing");void m.offsetWidth;m.classList.add("playing")};
q("reset").onclick=()=>{if(!confirm("Vill du radera svaren för det här krysset på den här enheten?"))return;st.values={};st.drafts={};st.numbers={};st.solved=[];st.math={};st.filter="";q("scene").value="";clearGridFeedback();say(q("gridnote"),"");closeClue();};
const mediaDialog=q("media-dialog");
function showMedia(i){q("sceneimg").src=photo(i);q("sceneimg").alt=altFor(i);if(!clueOpened){open(i,true);if(matchMedia("(max-width:700px)").matches)q("question-title").focus({preventScroll:true});}else if(i!==st.active)open(i,false);if(!mediaDialog.open)mediaDialog.showModal();}
q("media-open").addEventListener("click",()=>showMedia(st.active));
q("extra").onclick=()=>{const j=st.active===6?4:2;q("sceneimg").src=photo(j);q("sceneimg").alt=descriptions[j];mediaDialog.showModal()};
document.addEventListener("keydown",ev=>{if(ev.key==="Escape"&&clueOpened&&!ev.defaultPrevented&&!mediaDialog.open&&!q("overview").open){ev.preventDefault();closeClue(true);}});
let closingTrack;mediaDialog.addEventListener("beforetoggle",e=>{if(e.newState==="closed")closingTrack=narration.getAttribute("src")});
q("media-close").addEventListener("click",()=>mediaDialog.close());
mediaDialog.addEventListener("close",()=>{
 if(mediaDialog.open||(closingTrack&&closingTrack!==narration.getAttribute("src")))return;
 if(!narration.paused)narration.pause();
 audioState(narration.currentTime>0&&!narration.ended?"Fortsätt":"Lyssna","");
 q("sceneimg").parentElement.classList.remove("playing");
});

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
  if(id===cur.scene)q("mission").textContent=done?"✓ Fältmärke! Du har löst alla ord på platsen.":"";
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
q("play").onclick=()=>{if(!narration.getAttribute("src"))return;q("restart").hidden=q("speed").hidden=false;buttonListen.click()};
q("restart").onclick=()=>{narration.currentTime=0;if(narration.paused)buttonListen.click()};
q("speed").onclick=()=>{const rate=narration.playbackRate===1?0.8:narration.playbackRate<1?1.15:1;narration.defaultPlaybackRate=narration.playbackRate=rate;q("speed").textContent=String(rate).replace(".",",")+"×"};
narration.addEventListener("timeupdate",()=>{if(Number.isFinite(narration.duration))q("time").textContent=Math.floor(narration.currentTime)+" / "+Math.ceil(narration.duration)+" s"});
q("menu").onclick=()=>q("overview").showModal();
q("closemenu").onclick=()=>{q("overview").close();if(st.filter&&clues[st.active].scene!==st.filter)open(clues.findIndex(x=>x.scene===st.filter),true)};
q("overview").onclose=()=>{if(st.filter&&clues[st.active].scene!==st.filter){st.filter="";q("scene").value="";refresh()}};
q("help").onclick=()=>{q("hint").hidden=!q("hint").hidden;q("help").setAttribute("aria-expanded",String(!q("hint").hidden))};
q("nextpanel").onclick=q("nextopen").onclick=q("cross").onclick=()=>{
 const unsolved=clues.map((_,i)=>(i+st.active+1)%clues.length).filter(i=>!solved(clues[i]));
 const elsewhere=unsolved.filter(i=>i!==st.active);const order=elsewhere.length?elsewhere:unsolved;
 const local=order.filter(i=>!st.filter||clues[i].scene===st.filter);
 const pool=local.length?local:order;
 const here=coords(clues[st.active]);const next=pool.find(i=>coords(clues[i]).some(k=>here.includes(k)))??pool[0];
 if(next!=null){if(!clueOpened)lastClueControl=q("nextopen");open(next,true);q("question-title").focus({preventScroll:true});}
};
const fullscreen=q("full");
const nativeFullscreen=()=>Boolean(document.fullscreenEnabled&&document.documentElement.requestFullscreen);
function expanded(){return !!document.fullscreenElement||document.body.classList.contains("expandview")}
function syncFullscreen(){
 const on=expanded(), label=on?"Lämna helskärm":nativeFullscreen()?"Helskärm":"Fyll vyn";
 fullscreen.title=label;fullscreen.setAttribute("aria-label",label);fullscreen.setAttribute("aria-pressed",String(on));
 redrawSize();revealWord();
}
fullscreen.onclick=async()=>{
 if(document.body.classList.contains("expandview")){document.body.classList.remove("expandview");syncFullscreen();return;}
 try{
  if(document.fullscreenElement){await document.exitFullscreen();return;}
  if(nativeFullscreen()){await document.documentElement.requestFullscreen();return;}
 }catch{}
 document.body.classList.add("expandview");syncFullscreen();
};
document.addEventListener("fullscreenchange",syncFullscreen);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!e.defaultPrevented&&document.body.classList.contains("expandview")&&!mediaDialog.open&&!q("overview").open){document.body.classList.remove("expandview");syncFullscreen();fullscreen.focus();}});
syncFullscreen();
st.fit=true;q("fit").setAttribute("aria-pressed","true");q("fit").textContent="Förstora";closeClue();
