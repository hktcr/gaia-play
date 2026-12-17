"use strict";
const descriptions=["Mörk fågel med vit bröstlapp vadar i en vinterbäck.","En fågel gömmer ett frö i en stam.","Ett enda tvådelat spår i snö utan måttskala.","Ett frö i en spricka på trädets yta.","En röd fågel arbetar med näbben mot en kotte.","En grankvist med smala gröna blad och en brun kotte.","En liten brun kärna med en tunn vinge under kotten.","Svampar på en sönderfallande stam.","En isbit vid vattenytan, sedd från sidan.","Ett litet djur tittar ut ur ett rör av sandkorn.","Gröna kuddar med skaft och sporkapslar.","Djurets tvådelade fötter sjunker ner i snön.","Årsringar i en stam framför ett grönt lövverk.","Två likadana kärl med olika mycket snö på locken.","Ett stoppur och en fågel vid en kotte.","Långa, spetsiga knoppar på en kal kvist.","Två frösamlingar. Använd talen i frågan.","En bäck mellan branta skogsklädda sidor.","Genomskärning av snö över gröna växter.","Blågrå fågel med svart ögonstreck på väg nedför en stam.","Ljuset faller på gröna bokblad i maj.","En våt stock vid bäcken och en torr under ett klippöverhäng.","En spetsig brun knopp med överlappande skydd.","En fallen stam med rotvälta.","Lövträd med kala grenar i en snöig sluttning."];
const photo=i=>DATA.clues[i].img??("assets/nordiskt/"+String(i+1).padStart(2,"0")+".webp");
const altFor=i=>safeText(DATA.clues[i].alt??descriptions[i]);
const scenes={
  bock:["Bland träden","Vinterljus mellan grå stammar och torra bruna blad i en bokskog."],
  back:["Vid bäcken","En mörk fågel med vit bröstlapp på en sten intill strömmande vatten med is vid kanterna."],
  forrad:["Vid stammen","En blågrå fågel med mörkt ögonstreck på en grov stam, med huvudet nedåt."],
  kotte:["Granens kottar","En rödtonad fink vid en gran med långa bruna kottar."],
  sno:["Spår i snön","En rad parade, spetsiga avtryck i ett tunt snötäcke."],
  ved:["Den fallna stammen","En liggande stock med mjuk ved, gröna kuddar och svampar intill löv på marken."]
};
const sources={...Frost.refs,
 "rakne": [
  "Räkneexempel",
  "#"
 ],
 "r29_0": [
  "Naturskyddsföreningen · Så simmar strömstaren",
  "https://kak.naturskyddsforeningen.se/artiklar/stromstaren/#:~:text=med%20vingarnas%20hj%C3%A4lp"
 ],
 "r29_2": [
  "Wiktionary · Vad ordet osäkerhet betyder",
  "https://sv.wiktionary.org/wiki/os%C3%A4kerhet#:~:text=s%C3%A4rskilt%20ett%20fakta"
 ],
 "r29_3": [
  "Skogsencyklopedin · Barkens skydd mot skador",
  "https://www.skogen.se/glossary/bark/#:~:text=Bark%20%C3%A4r%20tr%C3%A4dens%20hud"
 ],
 "r29_4": [
  "Fågeln.se · Så har korsnäbben fått sitt namn",
  "https://fageln.se/mindre-korsnabb/#:~:text=spetsar%20korsade"
 ],
 "r29_5": [
  "Skogsencyklopedin · Barr som blad",
  "https://www.skogen.se/glossary/barr/#:~:text=n%C3%A5lformat"
 ],
 "r29_6": [
  "SkogsSverige · Jämför granfröets och tallfröets vingar",
  "https://www.skogen.se/frageladan/hur-ser-jag-skillnad-pa-granfro-och-tallfro/#:~:text=Granfr%C3%B6%20har"
 ],
 "r29_7": [
  "Wikipedia · Nedbrytare och deras roll i naturen",
  "https://sv.wikipedia.org/wiki/Nedbrytare#:~:text=En%20nedbrytare%20bryter"
 ],
 "r29_8": [
  "Ugglans Fysik · Massa, volym och densitet",
  "https://fysik.ugglansno.se/densitet/#:~:text=samma%20volym"
 ],
 "r29_9": [
  "Göteborgs universitet, VIRTUE · Nattsländans larv och dess hus",
  "https://virtue.gmbl.se/sv/artgrupper/fresh-water/nattslandor-trichoptera#:~:text=skyddande%20hus"
 ],
 "r29_10": [
  "Wikipedia · Bladmossor och sporkapslar",
  "https://sv.wikipedia.org/wiki/Bladmossor#:~:text=sporkapsel%20i%20toppen"
 ],
 "r29_11": [
  "Wikipedia · Klövar på djurens fötter",
  "https://sv.wikipedia.org/wiki/Kl%C3%B6v#:~:text=h%C3%A5rd"
 ],
 "r29_12": [
  "Naturskyddsföreningen · Gasen som växter tar upp",
  "https://www.naturskyddsforeningen.se/faktablad/vattnets-kretslopp-och-fotosyntesen/#:~:text=koldioxid"
 ],
 "r29_13": [
  "Matteboken · Vad det betyder att en variabel kan ändras",
  "https://www.matteboken.se/lektioner/hogstadiet/skolar-9/uttryck-ekvationer-och-funktioner/uttryck-med-variabler#:~:text=anta%20olika%20v%C3%A4rden"
 ],
 "r29_15": [
  "Skogskunskap · Bokens bark och knoppar",
  "https://www.skogskunskap.se/aga-skog/fakta-om-skogen/tradslag-i-vara-skogar/bok-fagus-sylvatica/#:~:text=Knopparna%20%C3%A4r%20l%C3%A5nga"
 ],
 "r29_17": [
  "Länsstyrelsen Skåne · Skäralidsravinen och hur dalen bildades",
  "https://www.lansstyrelsen.se/skane/besoksmal/kulturmiljoprogram/kulturmiljoprogram-omraden/kulturmiljoprogram-skaralid-soderasen.html#:~:text=Sk%C3%A4ralidsravinen%20best%C3%A5r"
 ],
 "r29_18": [
  "SMHI · Så isolerar lös snö",
  "https://www.smhi.se/kunskapsbanken/hydrologi/is-pa-sjoar-och-vattendrag/is-pa-sjoar#:~:text=Torr%20l%C3%B6s%20sn%C3%B6"
 ],
 "r29_19": [
  "Sveriges Småfåglar · Nötväckans föda och beteende",
  "https://xn--smfglar-fxab.se/faglar/notvacka"
 ],
 "r29_20": [
  "Naturskyddsföreningen · Så går fotosyntesen till",
  "https://www.naturskyddsforeningen.se/faktablad/vattnets-kretslopp-och-fotosyntesen/#:~:text=druvsocker"
 ],
 "r29_21": [
  "Wiktionary · Fukt som svag väta",
  "https://sv.wiktionary.org/wiki/fukt#:~:text=svag"
 ],
 "r29_22": [
  "Naturskolan i Lund · Så skyddar knoppfjällen",
  "https://intranatet.lund.se/oppet-innehall/forskola-och-skola/naturskolan/pedagogiska-aktiviteter/vaxter/boken#:~:text=Knoppfj%C3%A4llen%20%C3%A4r%20ett%20skydd"
 ],
 "r29_23": [
  "Skogsencyklopedin · Vad är en låga?",
  "https://www.skogen.se/glossary/laga/#:~:text=d%C3%B6d%20tr%C3%A4dstam"
 ],
 "r29_24": [
  "Skogsencyklopedin · När räknas ett bestånd som lövskog?",
  "https://www.skogen.se/glossary/lovskog/#:~:text=sammanlagda%20andelen"
 ],
 "r29_25": [
  "SMHI · Blidväder efter en kall period",
  "https://www.smhi.se/kunskapsbanken/meteorologi/sno--och-isfenomen/dagsmeja-tovader-och-blidvader#:~:text=efter%20en%20period"
 ],
 "r29_26": [
  "Wiktionary · Stammen som bär upp grenarna",
  "https://sv.wiktionary.org/wiki/stam#:~:text=den%20vertikala%20delen"
 ],
 "r29_27": [
  "SMHI · Frysning från vätska till fast form",
  "https://www.smhi.se/kunskapsbanken/meteorologi/luftfuktighet/vattnets-overgangar-till-olika-faser#:~:text=Frysning%20fr%C3%A5n%20flytande"
 ],
 "r29_28": [
  "Naturskyddsföreningen · Så tar sig fågeln fram under vattnet",
  "https://kak.naturskyddsforeningen.se/artiklar/stromstaren/#:~:text=med%20vingarnas%20hj%C3%A4lp"
 ],
 "r29_30": [
  "Naturhistoriska riksmuseet · Ekorren",
  "https://www.nrm.se/fakta-om-naturen/djur/daggdjur/gnagare/ekorre"
 ],
 "r29_31": [
  "Wikipedia · Habitat som en arts livsmiljö",
  "https://sv.wikipedia.org/wiki/Habitat#:~:text=livsmilj%C3%B6"
 ],
 "r29_32": [
  "Din jägarexamen · Rådjurets korta svans och ljusa spegel",
  "https://dinjagarexamen.se/daggdjur/klovvilt/radjur#:~:text=svans%20som%20knappt%20syns"
 ],
 "r29_33": [
  "SMHI · Smältning från fast form till vätska",
  "https://www.smhi.se/kunskapsbanken/meteorologi/luftfuktighet/vattnets-overgangar-till-olika-faser#:~:text=Sm%C3%A4ltning%20fr%C3%A5n%20fast"
 ],
 "r29_34": [
  "Wiktionary · En lund och dess lövträd",
  "https://sv.wiktionary.org/wiki/lund#:~:text=l%C3%B6vskogs"
 ],
 "r29_35": [
  "Sveriges Småfåglar · Ögonstrecket som kännetecken",
  "https://xn--smfglar-fxab.se/faglar/notvacka#:~:text=Brett%20svart%20%C3%B6gonstreck"
 ],
 "r29_36": [
  "SMHI · Vattenånga som gas",
  "https://www.smhi.se/kunskapsbanken/meteorologi/luftfuktighet/vattnets-overgangar-till-olika-faser#:~:text=vatten%C3%A5nga%20%28gas%29"
 ],
 "r29_37": [
  "Naturhistoriska riksmuseet · Skalbaggar hör till insekterna",
  "https://www.nrm.se/fakta-om-naturen/djur/insekter-och-spindeldjur/skalbaggar#:~:text=ordningen%20inom%20insekterna"
 ],
 "r29_38": [
  "Naturhistoriska riksmuseet · Tickor och deras liv på träd",
  "https://www.nrm.se/fakta-om-naturen/vaxter/svampar/tickor#:~:text=d%C3%B6d%20ved"
 ],
 "r29_39": [
  "Fågeln.se · Hur näbben hjälper fågeln att få ut fröna",
  "https://fageln.se/mindre-korsnabb/#:~:text=ovanligt%20formade%20n%C3%A4bben"
 ],
 "r29_40": [
  "SLU · Rådjur som selektivbetare",
  "https://www.slu.se/om-slu/organisation/institutioner/vilt-fisk-miljo/vara-forskningsomraden/manadens-hjortmat/manadens-hjortmat--hela-aret/#:~:text=typiska%20selektivbetare"
 ],
 "r29_41": [
  "Wikipedia · Alens kottelika fruktställningar",
  "https://sv.wikipedia.org/wiki/Alar#:~:text=fruktst%C3%A4llning"
 ],
 "r29_42": [
  "Lunds universitet · Så ser harens spår ut i snön",
  "https://fragaenbiolog.blogg.lu.se/vem-har-trampat-runt-i-den-olandska-natten/#:~:text=l%C3%A5nga%20bakf%C3%B6tterna"
 ],
 "r29_43": [
  "SMHI · Varför isen ligger ovanpå vattnet",
  "https://www.smhi.se/kunskapsbanken/hydrologi/is-pa-sjoar-och-vattendrag#:~:text=l%C3%A4gre%20densitet"
 ],
 "r29_44": [
  "Växtvärlden · Cellandningen under dygnet",
  "https://www.vaxtvarlden.se/kunskap/hur-vaxter-vaxer#:~:text=Dygnet%20runt%20br%C3%A4nner%20v%C3%A4xten"
 ],
 "r29_45": [
  "Naturskyddsföreningen · Två namn på sockret i fotosyntesen",
  "https://www.naturskyddsforeningen.se/faktablad/vattnets-kretslopp-och-fotosyntesen/#:~:text=druvsocker%20%28glukos%29"
 ],
 "r29_46": [
  "NIST · Joule som härledd SI-enhet (tabell 3)",
  "https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-4-two-classes-si-units-and-si-prefixes"
 ],
 "r29_47": [
  "OpenStax, engelska · Värmeledning genom direktkontakt",
  "https://openstax.org/books/university-physics-volume-2/pages/1-6-mechanisms-of-heat-transfer#:~:text=Conduction%20is%20heat%20transfer"
 ],
 "r29_48": [
  "Sveriges vattenmiljö · Syrets betydelse för djur på botten",
  "https://sverigesvattenmiljo.se/undersoka-vattenmiljo/minsta-syrehalt#:~:text=Djuren%20anv%C3%A4nder%20syre%20l%C3%B6st%20i%20vattnet"
 ],
 "r29_49": [
  "Naturskyddsföreningen · Färgämnet som fångar upp ljus",
  "https://www.naturskyddsforeningen.se/faktablad/vattnets-kretslopp-och-fotosyntesen/#:~:text=klorofyll"
 ],
 "r29_50": [
  "Natur & Kultur, PDF s. 2 · Kolets tecken i periodiska systemet",
  "https://www.nok.se/contentassets/651e2513e4194c3d948aafa9a8930b1e/ord_periodiska_systemet.pdf#page=2"
 ],
 "r29_51": [
  "Wikipedia · Friktion på is och strävare ytor",
  "https://sv.wikipedia.org/wiki/Friktion#:~:text=is%20ger%20mindre%20friktion"
 ],
 "r29_52": [
  "Ugglans Biologi · Pilarna i en näringskedja och en näringsväv",
  "https://biologi.ugglansno.se/naringskedja-och-naringsvav/#:~:text=pilarna%20alltid"
 ],
 "r29_53": [
  "Skogsencyklopedin · Hålträd som boplatser för fåglar",
  "https://www.skogen.se/glossary/haltrad/#:~:text=h%C3%A5lbyggande%20f%C3%A5gelart"
 ],
 "r29_60": [
  "Rikstermbanken · Kondensation och kondensering",
  "https://www.rikstermbanken.se/termposter/1698/kondensation#:~:text=kondensering"
 ],
 "r29_61": [
  "SMHI · Avdunstning från vätska till gas",
  "https://www.smhi.se/kunskapsbanken/meteorologi/luftfuktighet/vattnets-overgangar-till-olika-faser#:~:text=Avdunstning%20fr%C3%A5n%20flytande"
 ],
 "r29_62": [
  "Ugglans Kemi · Hur ett ämne löser sig i vätska",
  "https://kemi.ugglansno.se/blandningar/#:~:text=i%20en%20l%C3%B6sning"
 ],
 "r29_63": [
  "Ugglans Kemi · Blandningar och deras olika former",
  "https://kemi.ugglansno.se/blandningar/#:~:text=olika%20typer%20av%20blandningar"
 ],
 "r29_64": [
  "Ugglans Kemi · Så fungerar filterpapper",
  "https://kemi.ugglansno.se/separera-blandningar/#:~:text=filterpapper"
 ]
};
const q=id=>document.getElementById(id);
const narration=q("narration"), buttonListen=q("listen");
function audioState(label,status,pressed=false){q("listenlabel").textContent=label;q("play").textContent=label;q("arcade-listen").textContent=label;q("arcade-listen").setAttribute("aria-pressed",String(pressed));q("p-audio").textContent=label;q("p-audio").setAttribute("aria-pressed",String(pressed));q("play").setAttribute("aria-pressed",String(pressed));q("play").title=status;if(!pressed)q("time").textContent=status.startsWith("Ljudet")?status:"";q("listenstatus").textContent=status;buttonListen.setAttribute("aria-pressed",String(pressed))}

const deviceVoice=x=>(x.frost||x.snow)&&!x.storyClip&&!x.narrationClip;
let frostVoice=null;
function stopFrostVoice(){
 if(!frostVoice)return;
 frostVoice=null;speechSynthesis.cancel();window.winterAudio.cancel();audioState("Lyssna","");
}
function readFrost(only=false){
 if(frostVoice){stopFrostVoice();if(!only)return}
 const x=clues[st.active];
 const script=only?[x.q]:[x.storyText||x.reading,x.q||gameLead[x.a]];
 const queue=script.filter(Boolean).flatMap(p=>p.split(/(?<=[.!?])\s+/u)).filter(Boolean);
 const player=new EventTarget();
 let current=null;
 frostVoice=player;
 player.getAttribute=()=>x;
 player.pause=stopFrostVoice;
 function finish(failed){
   if(frostVoice!==player)return;
   frostVoice=null;
   player.dispatchEvent(new Event("ended"));
   audioState("Lyssna igen",failed?"Ljudet kräver en svensk röst på enheten.":"");
 }
 function speak(){
   if(frostVoice!==player)return;
   if(!queue.length){finish(false);return}
   try{
    const u=current=new SpeechSynthesisUtterance(queue.shift());
    u.lang="sv-SE";u.rate=.93;
    const voice=speechSynthesis.getVoices().find(v=>/^sv/i.test(v.lang));
    if(voice)u.voice=voice;
    u.onend=()=>{if(current===u&&frostVoice===player){current=null;setTimeout(speak,queue.length?260:0)}};
    u.onerror=()=>{if(current===u)finish(true)};
    speechSynthesis.speak(u)
   }catch{finish(true)}
 }
 player.play=speak;
 audioState("Stoppa","Läser upp",true);
 window.winterAudio.playVoice(player,x).catch(()=>finish(true));
}
buttonListen.addEventListener("click",async()=>{
 if(deviceVoice(clues[st.active]))return readFrost();
 if(!narration.paused){ narration.pause();audioState("Fortsätt","Pausad");return }
 const requested=narration.getAttribute("src");if(!requested)return;
 try {if(!await window.winterAudio.playVoice(narration,requested))return; if(narration.getAttribute("src")===requested&&!narration.paused)audioState("Pausa",gates.has(clues[st.active])?"Spelar upp berättelsen":"Spelar upp berättelsen och frågan",true)}
 catch(e){if(narration.getAttribute("src")===requested&&e?.name!=="AbortError")audioState("Lyssna","Ljudet kunde inte spelas. Frågan går fortfarande att läsa.")}
});
narration.addEventListener("ended",()=>audioState("Lyssna igen","Uppläsningen är slut"));
narration.addEventListener("error",()=>audioState("Lyssna","Ljudet kunde inte hämtas."));

const tryout=new URLSearchParams(location.search).get("runda")==="prov";
const {clues,width,height}=DATA, key="vinterspor:soderasen:v5", beforeLayoutKey="vinterspor:soderasen:v4", r10Key="vinterspor:soderasen:v3", prevKey="vinterspor:soderasen:v2", legacyKey="vinterspor:soderasen:v1";
const cells=new Map, seq=[], coords=x=>Array.from(x.a,(_,i)=>[x.r+x.d*i,x.c+(1-x.d)*i].join(":"));
q("more").append(q("reference"));q("follow").hidden=true;
const st={birdStages:{},birdRevision:33,values:{},solved:[],math:{},active:0,filter:"",fit:false,drafts:{},numbers:{},hints:{},games:{}};
const {routes,plates}=FIELD;
if(tryout){routes.prov={name:"Provrunda",steps:new URLSearchParams(location.search).get("tema")==="faltbok"?[36,24,23,41,48]:[71,58,43,35,66],notes:[]};const brand=document.querySelector(".winter-brand h1");brand.textContent="Provrunda";q("reset").hidden=true;}
const answers=x=>[x.a,...(x.also||[])], valid=(x,w)=>answers(x).includes(w);
function verdict(x,cs,i){
  const best=answers(x).map(a=>[a,cs.filter((c,j)=>c&&c!==a[j]).length]).sort((a,b)=>a[1]-b[1]);
  const tied=best.filter(y=>y[1]===best[0][1]);
  if(tied.every(([a])=>a[i]===cs[i]))return true;
  return tied.some(([a])=>a[i]===cs[i])?null:false;
}
function result(s,ok=null){if(Object.values(alternatives[clues[st.active]?.a]||{}).some(m=>s.endsWith(m)))ok=null;say(q("gridnote"),s,ok);say(q("feedback"),s,ok)}
const number=x=>x.i+(x.d?" lodrätt":" vågrätt");
let shared=[], earned=[], returnIndex=-1;
let clueOpened=false, lastClueControl=null;
const letter=s=>s.normalize("NFC").toLocaleUpperCase("sv").replace(/[^A-ZÅÄÖÉÜ]/g,"");
try {
 const read=k=>{if(tryout)return null;try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
 const newest=read(key), beforeLayout=!newest&&read(beforeLayoutKey), imported=!newest&&!beforeLayout&&read(r10Key), old=newest??(beforeLayout||imported);
 const oldCoords=(i)=>{if(!DATA.r13_positions[i]||[0,19,30].includes(i))return [];const [r,c,d]=DATA.r13_positions[i];return coords({...clues[i],r,c,d});};
 if(old && typeof old==="object") {
   st.route="";st.filter="";st.rewardRevision=old.rewardRevision;
   st.revised45=old.revised45;st.math=old.math&&typeof old.math==="object"?old.math:{};st.arcadeVersion=old.arcadeVersion;st.best=old.best??{};st.games=old.games??{};st.values=old.values??{}; st.drafts=old.drafts??{};st.hints=old.hints??{};st.firstName=typeof old.firstName==="string"?old.firstName.slice(0,24):"";
   st.solved=Array.isArray(old.solved)?old.solved:[];
   st.mazeStage=[1,2,3].includes(old.mazeStage)?old.mazeStage:0;
   if([1,2,3,4].includes(old.birdStages?.[67]))st.birdStages[67]=old.birdStages[67];
   for(const i of [65,66,68,69,74])if([1,2,3].includes(old.birdStages?.[i]))st.birdStages[i]=old.birdStages[i];
   if(old.birdRevision===33){
     for(const i of [0,19])if((i===0?[1,2,3,4]:[1,2]).includes(old.birdStages?.[i]))st.birdStages[i]=old.birdStages[i];
   }else if(newest){
     // Move 32 across, retaining the shared O in 20 down and any checked T in 11 down.
     for(let j=0;j<3;j++){
       const ch=st.values["9:"+(29+j)],dest="9:"+(38+j);
       if(ch&&(!st.values[dest]||st.solved.includes(14)))st.values[dest]=ch;
     }
     delete st.values["9:30"];
     for(const r of [3,6,7,8,9,10,11])delete st.values[r+":29"];
     for(const col of [32,34,35,36,37])delete st.values["10:"+col];
     st.solved=st.solved.filter(i=>i!==0&&i!==19);
     for(const i of [0,19]){delete st.drafts[i];delete st.hints[i]}
     for(const a of ["STRÖMSTARE","NÖTVÄCKA"]){delete st.games[a];delete st.best[a]}
   }
   if(old.mazeRevision!==32){
     if(newest){
       // Relocate the old leaf word. Keep letters shared with KLOROFYLL and CELLANDNING.
       const leaf=Array.from({length:7},(_,j)=>st.values["4:"+(8+j)]);
       for(let j=0;j<7;j++)delete st.values["4:"+(8+j)];
       for(const r of [3,5,7])delete st.values[r+":12"];
       leaf.forEach((ch,j)=>{if(ch)st.values["4:"+j]=ch});
     }
     st.solved=st.solved.filter(i=>i!==30);
     delete st.drafts[30];delete st.hints[30];delete st.games.EKORRE;delete st.best.EKORRE;
   }
   // R27: LIND became LUND. Only the second, non-crossing cell changed.
   if(old.memoryReward!=="LUND"){
     const pos=(!newest?oldCoords(34):coords(clues[34]));
     if(st.games.LIND===true)st.games.LUND=true;
     if(pos.map(k=>st.values[k]).join("")==="LIND"&&(st.solved.includes(34)||st.games.LUND))st.values[pos[1]]="U";
     else if(st.values[pos[1]]==="I")delete st.values[pos[1]];
     delete st.drafts[34];
   }
   if(imported){
     for(const k of DATA.removed_r10_cells??[])delete st.values[k];
     for(const i of [28,40]){delete st.drafts[i];delete st.hints[i];}
     st.solved=st.solved.filter(i=>i!==28&&i!==40);
   }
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
       const verified=Array.isArray(prior.solved)&&prior.solved.includes(i)&&valid(x,chars.join(""));
       if(verified)st.solved.push(i);
       if(prior.drafts?.[i])st.drafts[i]=prior.drafts[i];
       oldCoords(i).forEach((k,j)=>{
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
 if(!newest){
   const guesses=new Map(), force=new Map();
   const checked=new Set(st.solved);
   st.solved=[];
   for(const [i,x] of clues.entries()){
     const chars=oldCoords(i).map(k=>letter(String(st.values[k]??"")).slice(-1));
     const verified=checked.has(i)&&valid(x,chars.join(""));
     if(verified)st.solved.push(i);
     coords(x).forEach((k,j)=>{
       const c=chars[j];if(!c)return;
       if(verified)force.set(k,c);
       if(!guesses.has(k))guesses.set(k,new Set());
       guesses.get(k).add(c);
     });
   }
   st.values=Object.fromEntries([...guesses].filter(([,v])=>v.size===1).map(([k,v])=>[k,v.values().next().value]));
   for(const [k,v] of force)st.values[k]=v;
 }
}catch{}
// The old answer grid used number words. Read it in those original coordinates
// before moving letters to the new grid. Shared letters belong to both clues.
const rewardWords={"1":["KORN","Ett sädeskorn innehåller ett frö."],"14":["TID","För att få antalet frön per minut behöver du veta hur lång tid du räknade."],"16":["TALGOXEN","Talgoxen kan äta solrosfrön vid en fågelmatning."],"29":["TASS","Varje avtryck i snön visar var räven satte ner en tass."],"54":["IDE","Ett bohål är ett skydd i ett träd. Björnens plats för vintervilan kallas ide."],"55":["GRANEN","I granens kottar finns frön som korsnäbben kan få loss."],"56":["NÅL","På en karta kan du markera starten med en knappnål i stället för en pinne."],"57":["FLIS","En liten bit som lossnar från veden kallas en flis."],"58":["UTTER","En utter kan också dyka efter mat i bäcken."],"59":["FÖTTER","Rävens fötter kallas tassar. De kan lämna spår på både ditvägen och hemvägen."]};
clues[58].kind="Spel";
const oldLayout=clues.map(x=>({a:x.a,r:x.r,c:x.c,d:x.d}));
for(const [i,[a,note]] of Object.entries(rewardWords)){
 const x=clues[i];x.a=a;x.rewardNote=note;
}
clues[29].c=1;
clues[50].c=9;
clues[55].r=7;
clues[55].title="Kottarna i snön";
if(st.rewardRevision!==42){
 const previous=st.values, kept={}, solvedBefore=new Set(st.solved);
 const changed=new Set([...Object.keys(rewardWords).map(Number),50]);
 for(let [i,x] of clues.entries()){
   const old=oldLayout[i],keys=coords(old),newKeys=coords(x);
   const checked=solvedBefore.has(i)&&keys.every((k,j)=>previous[k]===old.a[j]);
   if(changed.has(i)){
     delete st.drafts[i];
     if(!checked)st.solved=st.solved.filter(n=>n!==i);
     if(i!==50)continue;
   }
   keys.forEach((k,j)=>{if(previous[k])kept[newKeys[j]]=previous[k]});
 }
 for(const i of changed)if(st.solved.includes(i))coords(clues[i]).forEach((k,j)=>kept[k]=clues[i].a[j]);
 st.values=kept;
}
st.rewardRevision=42;
st.memoryReward="LUND";st.mazeRevision=32;
let winterPilotSnapshot=null;
const save=()=>{if(tryout||winterPilotSnapshot)return;try{localStorage.setItem(key,JSON.stringify(st))}catch{}};
const spelling=x=>coords(x).map(k=>st.values[k]??"").join("");
const solved=x=>st.solved.includes(clues.indexOf(x))&&valid(x,spelling(x));
for(const [i,x] of clues.entries()) for(const [j,k] of coords(x).entries()){
  if(!cells.has(k))cells.set(k,{members:[],starts:[],want:x.a[j]});
  const c=cells.get(k);c.members.push(i);if(j===0)c.starts.push(i);
}
// A game word may be entered after its finish event OR all its actual neighbours.
if(!st.revised45){
  const prev=coords(clues[2]);if(st.solved.includes(2))prev.forEach((k,j)=>st.values[k]=clues[2].a[j]);
  else prev.forEach(k=>{if(cells.get(k).members.length===1)delete st.values[k]});
  delete st.drafts[2];delete st.math[58];delete st.games["OSÄKERHET"];
  for(const i of [0,2,6,18,30,39,51,58,68,74])if(!solved(clues[i]))delete st.games[clues[i].a];
  st.revised45=true;
}
const puzzles=globalThis.WinterPuzzles;
const gates=new Map();
for(const [i,x] of clues.entries())if(window.winterGames.has(x.a)){
 const cross=new Set(coords(x).flatMap(k=>cells.get(k).members));cross.delete(i);
 gates.set(x,[...cross]);
}
if(st.arcadeVersion!==24){
 for(const [x] of gates){
  if(puzzles.has(x.a)||(st.arcadeVersion!==23))delete st.games[x.a];
  if(!solved(x)&&!st.games[x.a]){
   delete st.drafts[clues.indexOf(x)];
   for(const k of coords(x))if(cells.get(k).members.length===1)delete st.values[k];
  }
 }
 st.arcadeVersion=24;
}
const won=x=>st.games[x.a]===true;
const known=x=>won(x)||solved(x);
const threeStages=x=>["NÖTFÖRRÅD","STRÖMMANDE","NÖTKÄRNA"].includes(x.a);
const isMath=x=>x.kind==="Matte";
const mathIndex=x=>clues.indexOf(x);
const earnedMath=x=>solved(x)||st.math[mathIndex(x)]?.streak===2;
function prepareMath(i){
 const x=clues[i];
 if(!isMath(x))return;
 let m=st.math[i];
 if(!m||!Number.isInteger(m.v)||m.v<0||m.v>=96||![0,1,2].includes(m.streak)||![0,1].includes(m.misses)){
   m=st.math[i]={v:WinterMath.next(i).v,streak:solved(x)?2:0,misses:0};
 }
 const ex=WinterMath.make(i,m.v);
 Object.assign(x,{q:ex.q,img:ex.img,alt:ex.alt,why:ex.why+" "+x.rewardNote,follow:ex.follow,lead:"",hints:ex.hints});
}
function mathView(x){
 const is=isMath(x),i=mathIndex(x),m=st.math[i];
 q("arithmetic").hidden=!is||solved(x);
 if(!is||solved(x))return;
 const ex=WinterMath.make(i,m.v);
 const done=earnedMath(x);
 q("arithForm").hidden=done;
 q("arithClaim").hidden=!done;
 q("arithScore").textContent=done?"Två rätt i följd!":m.streak+" av 2 rätt i följd";
 q("arithAttempt").textContent=done?"":"Försök "+(m.misses+1)+" av 2";
 q("arithUnit").textContent=ex.unit;
 q("arithNote").textContent=done?"Rätt räknat! "+ex.why+" "+x.rewardNote:m.misses?"Inte riktigt. "+ex.hint:m.streak?"Rätt! Räkna nu på de nya talen.":m.changed?"Nytt exempel. Bilden och talen har ändrats.":"Svara med siffror. Två rätt i följd ger dig ett ord till krysset.";
 q("arithClaim").textContent=done?"Fyll i "+x.a+" i krysset":"";
 q("writegrid").textContent=done?"Visa kryssordet":"Till räkneuppgiften";
}
q("arithForm").onsubmit=e=>{
 e.preventDefault();
 const i=st.active,x=clues[i],m=st.math[i],field=q("arithNumber");
 if(!clueOpened||!isMath(x)||earnedMath(x))return;
 const s=field.value.trim();
 if(!/^[0-9]{1,4}$/.test(s)){q("arithNote").textContent="Skriv ett heltal med siffror, utan enhet.";field.focus();return}
 const ex=WinterMath.make(i,m.v),right=Number(s)===ex.n;
 field.value="";
 stopFrostVoice();
 m.streak=right?m.streak+1:0;
 m.misses=right?0:m.misses+1;
 if(m.streak<2&&(right||m.misses===2)){
  m.v=WinterMath.next(i,ex).v;m.misses=0;m.changed=true;
  q("sceneimg").parentElement.dataset.index="";
  open(i,false);
 }else refresh();
 if(m.streak===2)q("arithClaim").focus();
 else field.focus({preventScroll:true});
};
q("arithClaim").onclick=()=>{
 const x=clues[st.active];
 if(!isMath(x)||!earnedMath(x)||solved(x))return;
 coords(x).forEach((key,j)=>{if(!locked(cells.get(key)))st.values[key]=x.a[j]});
 result(acceptWord(x),true);q("why").focus();
};

const blocked=x=>isMath(x)?!earnedMath(x):threeStages(x)||x.snow?!won(x):gates.has(x)&&!known(x)&&!(gates.get(x).length&&gates.get(x).every(i=>solved(clues[i])));
const gateMessage=x=>isMath(x)?'Klara två räkneexempel i följd för att få ordet.':x.a==="FRIKTION"?"Klara alla fem banor för att kunna skriva svaret.":x.snow?gameLead[x.a]:threeStages(x)?"Klara alla banorna för att få ordet.":puzzles.has(x.a)?"Klara klurigheten för att få ordet.":"Klara banan för att få ordet.";
const signalFoxLock=(x,grid)=>{
 if(!x||x.a!=="FRIKTION"||!blocked(x))return;
 const id=grid?"gridnote":"game-note";
 say(q(id),gateMessage(x));
};
const foxTyping=e=>!e.ctrlKey&&!e.metaKey&&!e.altKey&&(e.key.length===1||e.key==="Backspace"||e.key==="Delete");
const gameLead={...Frost.lead,
 TJÄLE:"Samla daggmaskarna och hitta tillbaka till boet på alla fem banor.",
 BYTESDJUR:"Samla frön och återvänd till boet på alla fyra banorna.",
 HÖRSEL:"Lyssna, sikta och fånga tre sorkar.",
 ISOLERING:"Vinden har blottat en sorkgång. Lägg tillbaka snötäcket över den.",
 STRÖMMANDE:"Hjälp strömstaren att dyka efter larver och hämta luft vid ytan. Klara tre banor för att få ordet.",
 NÖTFÖRRÅD:"Hjälp ekorren att hitta nötterna och nå tallen med gul vimpel. Du får ordet efter tre banor.",
 NÖTKÄRNA:"Hjälp nötväckan att samla hasselnötter och ta sig förbi grenarna. Klara tre banor för att få ordet.",
 FRIKTION:"Två gula vimplar markerar var räven ska stanna.",
 LUND:"Para ihop blad och frukter. Ordet du söker är ett namn på den lilla lövskogen.",
 NÄRINGSKEDJA:"Bilderna har hamnat i oordning. I äppelhagen väntar fler spår."
};
WinterRevision.apply(clues,plates,gameLead);
R45.apply(clues,plates,gameLead,sources);
const gameByName=new Map([...gates.keys()].map(x=>[x.a,x]));
function safeText(value){
 const mask=(s,re,f)=>s.replace(re,w=>{const r=f(w.toLowerCase());return w[0]===w[0].toUpperCase()?r[0].toUpperCase()+r.slice(1):r;});
 let s=value||"";
 if(!known(gameByName.get("FRIKTION")))s=mask(s,/friktionen|friktion/gi,w=>w.endsWith("en")?"kraften":"kraft");
 if(!known(gameByName.get("ISOLERING")))s=mask(s,/isolering(en)?/gi,()=>"skydd");
 if(!known(gameByName.get("NÄRINGSKEDJA")))s=mask(s,/näringskedja(n)?/gi,()=>"följd");
 return s;
}
const safeSource=src=>src&&src[1]!=="#"&&safeText(src[0])===src[0]&&(!/friction/i.test(src.join(" "))||known(gameByName.get("FRIKTION")));
let sourceState="";
function sourcesView(){
 const state=[...gates.keys()].map(known).join("/");
 if(state===sourceState)return;
 sourceState=state;q("refs").replaceChildren();
 for(const [name,url] of new Map(clues.map(x=>sources[x.ref]).filter(safeSource))){
  const li=document.createElement("li"),a=document.createElement("a");a.textContent=name;a.href=url;a.target="_blank";a.rel="noopener noreferrer";li.append(a);q("refs").append(li);
 }
}
function paintGate(x){
 const closed=blocked(x);
 q("answer").querySelector('[type=submit]').disabled=closed;
 q("backgrid").disabled=closed;q("checkwordgrid").disabled=closed;
 q("answer").hidden=closed||isMath(x)&&!solved(x);
 if(gates.has(x)){
  q("length").textContent=x.a.length+" bokstäver";
  if(closed&&gates.get(x).some(i=>solved(clues[i])))q("answer").hidden=false;
 }
 q("answer").querySelector(".answer-actions").hidden=closed;
 q("backgrid").hidden=closed;
 q("writegrid").textContent=closed?(puzzles.has(x.a)?"Till klurigheten":"Till spelet"):solved(x)?"Se svar":"Skriv svar";
 if(!gates.has(x))return;
 q("game-intro").textContent=gameLead[x.a];
}
for(const [x] of gates){
 const b=document.createElement("button");b.type="button";b.textContent=x.i+(x.d?" ↓ ":" → ")+window.winterGames.name(x.a);
 b.onclick=()=>{open(clues.indexOf(x),true);q("game-start").focus()};q(puzzles.has(x.a)?"puzzle-list":"games-list").append(b);
}
q("progress").max=clues.length;
for(const [k,[name]] of Object.entries(scenes)) q("scene").add(new Option(name,k));
const board=q("board");board.style.setProperty("--w",width);const feedbackKeys=new Set();
// Let the canopy show in the gaps. Dim it immediately around real letter cells only.
const shadeNS="http://www.w3.org/2000/svg";
const canopyShade=document.createElementNS(shadeNS,"svg");
canopyShade.setAttribute("class","canopy-shade");
canopyShade.setAttribute("viewBox",`0 0 ${width} ${height}`);
canopyShade.setAttribute("preserveAspectRatio","none");
canopyShade.setAttribute("aria-hidden","true");
const shadePath=document.createElementNS(shadeNS,"path");
shadePath.setAttribute("d",[...cells.keys()].map(k=>{
 const [r,c]=k.split(":").map(Number);return `M${c},${r}h1v1h-1Z`;
}).join(""));
for(const [klass,stroke] of [["canopy-soft","1.45"],["canopy-near",".44"]]){
 const layer=shadePath.cloneNode();
 layer.setAttribute("class",klass);
 layer.setAttribute("stroke-width",stroke);
 canopyShade.append(layer);
}
board.append(canopyShade);

for(let r=0;r<height;r++)for(let c=0;c<width;c++){
  const k=[r,c].join(":"), v=cells.get(k), el=document.createElement("div");
  if(!v){el.className="void";board.append(el);continue;}
  const t=document.createElement("input");t.setAttribute("autocorrect","off");t.inputMode="text";t.autocomplete="off";t.autocapitalize="characters";t.spellcheck=false;t.dataset.key=k;
  t.setAttribute("aria-label",v.members.map(i=>clues[i].i+" "+(clues[i].d?"lodrätt":"vågrätt")).join(" / ")+" · rad "+(r+1)+", kolumn "+(c+1));
  v.baseLabel=t.getAttribute("aria-label");t.tabIndex=-1; t.value=st.values[k]??"";el.className="tile";el.append(t);v.el=el;v.input=t;
  if(v.starts.length){
    const starts=document.createElement("div");starts.className="word-starts";
    {
      const idx=v.starts[0],x=clues[idx], b=document.createElement("button");
      b.type="button";b.dataset.clue=idx;b.className="word-start";
      b.textContent=x.i+(v.starts.length>1?"":x.d?"↓":"→");
      b.title=v.starts.map(j=>number(clues[j])+" · "+clues[j].title).join(" / ");
      b.setAttribute("aria-label",b.title);
      b.addEventListener("click",()=>{lastClueControl=b;pick(v.starts);});
      starts.append(b);
    }el.append(starts);
  }
  t.addEventListener("paste",e=>{
    if(!clueOpened||!v.members.includes(st.active))return;
    pasteWord(e,coords(clues[st.active]).indexOf(k),true);
  });
  let repeat=false;
  t.addEventListener("pointerdown",()=>{repeat=v.members.includes(st.active)&&document.activeElement===t});

  t.addEventListener("click",()=>{lastClueControl=t;if(!clueOpened){pick(v.starts.length?v.starts:v.members);return}choose(v.members,repeat);t.select();if(v.members.includes(st.active))signalFoxLock(clues[st.active],true)});
  t.addEventListener("focus",()=>{if(clueOpened&&!v.members.includes(st.active))choose(v.starts.length?v.starts:v.members,false)});
  t.addEventListener("input",()=>{if(!clueOpened){lastClueControl=t;open((v.starts.length?v.starts:v.members)[0],false)}if(!v.members.includes(st.active)||blocked(clues[st.active])){if(v.members.includes(st.active))signalFoxLock(clues[st.active],true);t.value=st.values[k]??"";return}clearGridFeedback();if(locked(v)){t.value=st.values[k];step(k,1);return}delete st.drafts[st.active];t.value=letter(t.value).slice(-1);v.el.classList.remove("err");say(q("feedback"),"");say(q("gridnote"),"");st.values[k]=t.value;refresh(true);if(t.value)step(k,1)});
  t.addEventListener("keydown",ev=>{
   if(clueOpened&&v.members.includes(st.active)&&foxTyping(ev))signalFoxLock(clues[st.active],true);
   if(!clueOpened&&(ev.key==="Enter"||ev.key===" ")){ev.preventDefault();lastClueControl=t;pick(v.starts.length?v.starts:v.members);return;}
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
function pick(options){
 if(options.length===1){open(options[0],true);return;}
 const box=q("dirs");box.replaceChildren();
 for(const idx of [...options].sort((a,b)=>clues[a].d-clues[b].d)){
  const x=clues[idx],b=document.createElement("button");
  b.textContent=(x.d?"↓ ":"→ ")+number(x)+" · "+x.title+(solved(x)?" ✓":"");
  b.onclick=()=>{q("direction").close();open(idx,true)};box.append(b);
 }
 q("direction").showModal();box.firstChild.focus();
}
q("dirClose").onclick=()=>q("direction").close();
function pasteWord(e,at,grid){
 e.preventDefault();
 const x=clues[st.active],ids=coords(x),word=letter(e.clipboardData?.getData("text")??"");
 const status=q(grid?"gridnote":"feedback"),whole=word.length===ids.length, writes=[];
 if(blocked(x)){result(gateMessage(x));return;}
 if(!word)return;
 const reply=alternative(x,word);if(reply){clearGridFeedback();result(reply);return;}
 if(whole)at=0;
 for(const c of word){
  if(!whole)while(ids[at]&&locked(cells.get(ids[at])))at++;
  const k=ids[at++];
  if(!k){say(status,"Texten är för lång. Klistra in hela ordet eller en kortare del.",false);return;}
  if(locked(cells.get(k))){
   if(st.values[k]!==c){say(status,"Ruta "+at+" är låst med "+st.values[k]+". Kontrollera ordet. Inget har ändrats.",false);return;}
  }else writes.push([k,c]);
 }
 if(!writes.length)return;
 for(const [k,c] of writes)st.values[k]=c;
 delete st.drafts[st.active];clearGridFeedback();result("");refresh(true);
 const last=writes.at(-1)[0],next=ids.slice(at).find(k=>!locked(cells.get(k)))||last;
 const el=grid?cells.get(next).input:pattern.children[ids.indexOf(next)];el.focus();el.select();
}
function choose(av,repeat){let now=av.indexOf(st.active);const i=now<0?av[0]:repeat&&av.length>1?av[(now+1)%av.length]:st.active;if(!clueOpened){open(i,true);if(matchMedia("(max-width:700px)").matches)q("question-title").focus({preventScroll:true});}else if(i!==st.active)open(i,false);}
function cellFeedback(v, type=""){
 v.el.classList.toggle("partial",type==="position");
 v.el.classList.toggle("err",type==="wrong");
 const suffix=type==="position"?" · Bokstav på rätt plats":type==="wrong"?" · Fel bokstav":"";
 v.input.setAttribute("aria-label",v.baseLabel+suffix);
}
function clearGridFeedback(){for(const k of feedbackKeys){const v=cells.get(k);if(v)cellFeedback(v);}feedbackKeys.clear();}
function focusCurrent(){showBoard(true);if(currentTile()<30){zoomCentered(38);revealWord()}const ks=coords(clues[st.active]), k=ks.find(z=>!locked(cells.get(z))&&!st.values[z])??ks[0];cells.get(k)?.input.focus();cells.get(k)?.input.select();}
const alternatives={
 ÖGONSTRECK:{ÖGONRING:"En ring går runt ögat som hos koltrasten. Följ bandet från näbben hos nötväckan.",ÖGONBRYNSSTRECK:"Det ordet passar din kompis teckning. Vilken fågel har bandet i höjd med ögat?"},
 LÅGA:{TORRAKA:"En torraka står kvar. Vilket ord använder man när stammen ligger ner?"},
 KNOPPFJÄLL:{KOTTEFJÄLL:"Du har hittat rätt sorts skydd. Vad skyddas här på bokkvisten?"},

 RAVIN:{SPRICKDAL:"Ja, det är en sprickdal. Vilket kortare ord ingår i platsens namn?"},
 FUKT:{VÄTA:"Väta beskriver också ytan. Här behöver vi substantivet som hör ihop med fuktig."},
 MILDVÄDER:{TÖVÄDER:"Töväder är en bra tanke. Här söker vi ett ord på nio bokstäver som slutar på väder."},
 FRYSNING:{STELNING:"Stelning är rätt slags övergång. För vatten söker vi här ordet som hör ihop med frysa."},
 LIVSMILJÖ:{HABITAT:"Ja, habitat passar i sak. Vilket ord börjar med liv och betyder samma sak?"},
 BETARE:{VÄXTÄTARE:"Ja, det är en växtätare. Sök det kortare ordet som hör ihop med att beta.",KONSUMENT:"Konsument stämmer, men beskriver också rovdjur. Vilket ord hör ihop med att beta?"},
 KONDENSATION:{KONDENSERING:"Du har rätt om processen! Kondensering är också korrekt. I krysset behövs ordet som slutar på tion."},
 LÖSNING:{BLANDNING:"Ja, det är en blandning. Vad heter den sort där saltet är jämnt fördelat?"},
 LARVER:{LARV:"Du har hittat rätt stadium. Skriv ordet i plural."},
 KLÖVAR:{KLÖV:"Det stämmer för en tå. Skriv ordet i plural."}
};
function alternative(x,word,typed=false){
 for(const [alt,message] of Object.entries(alternatives[x.a]||{})){
  if(alt===word)return message;
  if(typed && word.length===x.a.length && alt.length>=word.length && [...word].every((v,j)=>v===alt[j] || (v===x.a[j]&&locked(cells.get(coords(x)[j])))) && word!==x.a)
    return alt.length>word.length?"Tänkte du på "+alt.toLowerCase()+"? "+message:message;
 }
 return "";
}
function describeWrong(x, chars){
 if(blocked(x))return gateMessage(x);
 clearGridFeedback();
 const guidance=alternative(x,chars.join(""),true);
 if(guidance)return guidance;
 let right=0, wrong=0, missing=0;
 coords(x).forEach((k,i)=>{const v=cells.get(k), ch=chars[i];if(!ch){missing++;return;}const ok=verdict(x,chars,i);if(ok===null)return;if(ok)right++;else wrong++;if(!locked(v)){cellFeedback(v,ok?"position":"wrong");feedbackKeys.add(k);}});
 return [right+" på rätt plats",wrong+" fel",missing+" tomma rutor"].join(" · ")+(x.also?" Två ord är möjliga. Vid lika träff lämnas osäkra bokstäver omarkerade.":"");
}
function acceptWord(x){
 if(blocked(x)||!valid(x,spelling(x)))return;
 clearGridFeedback();delete st.drafts[st.active];
 if(!st.solved.includes(st.active)){
  st.solved.push(st.active);
  earned=coords(x).filter(k=>cells.get(k).members.some(j=>j!==st.active&&!solved(clues[j])));
  if(!matchMedia("(prefers-reduced-motion: reduce)").matches)coords(x).forEach((k,i)=>{
   const el=document.body.classList.contains("boardMode")?cells.get(k).el:pattern.children[i];
   if(!earned.includes(k))el?.animate([{transform:"scale(1)"},{transform:"translateY(-3px)",filter:"brightness(1.12)"},{transform:"none"}],{delay:36*i,duration:350});
  });
 }
 hintView(x);refresh(true);
 return "Rätt! "+(earned.length?earned.length===1?"En bokstav hjälper dig vidare i ett korsande ord.":earned.length+" bokstäver hjälper dig i andra ord.":"Hela ordet stämmer.");
}
function checkGridWord(){
 const x=clues[st.active], chars=coords(x).map(k=>st.values[k]??"");
 if(!clueOpened)return;
 if(blocked(x)){result(gateMessage(x));return;}
 if(valid(x,chars.join(""))){result(acceptWord(x),true);}
 else{result(describeWrong(x,chars),false);wordView(x)}
}
q("checkwordgrid").onclick=checkGridWord;
function step(k,move){const a=coords(clues[st.active]);let pos=a.indexOf(k)+move;while(a[pos]&&locked(cells.get(a[pos])))pos+=move;const next=cells.get(a[pos]);if(next){next.input.focus();next.input.select();}}
function say(el,s,ok=null){el.textContent=s;el.classList.toggle("good",ok===true);el.classList.toggle("bad",ok===false)}
function locked(v){return v.members.some(i=>solved(clues[i]))}
const pattern=q("pattern");
let wordBuilt=-1;
function wordView(x){
 const ids=coords(x);
 if(wordBuilt!==st.active){
  wordBuilt=st.active;pattern.replaceChildren();
  ids.forEach((k,i)=>{
   const el=document.createElement("input");el.type="text";el.setAttribute("autocorrect","off");el.inputMode="text";el.autocomplete="off";el.autocapitalize="characters";el.spellcheck=false;el.dataset.key=k;
   const move=delta=>{let at=i+delta;while(ids[at]&&locked(cells.get(ids[at])))at+=delta;const next=pattern.children[at];next?.focus();next?.select();};
   el.addEventListener("focus",()=>el.select());
   el.addEventListener("click",()=>signalFoxLock(x,false));
   el.addEventListener("input",()=>{
    if(blocked(x)||locked(cells.get(k))){signalFoxLock(x,false);el.value=st.values[k]??"";return;}
    const c=letter(el.value).slice(-1);st.values[k]=c;el.value=c;
    clearGridFeedback();result("");refresh(true);if(c)move(1);
   });
   el.addEventListener("paste",e=>pasteWord(e,i,false));
   el.addEventListener("keydown",e=>{
    if(foxTyping(e))signalFoxLock(x,false);
    if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key)){e.preventDefault();move(["ArrowLeft","ArrowUp"].includes(e.key)?-1:1)}
    if(e.key==="Backspace"&&!el.value){e.preventDefault();move(-1);}
   });
   pattern.append(el);
  });
 }
 ids.forEach((k,i)=>{
  const el=pattern.children[i], v=cells.get(k), fixed=locked(v);
  if(el.value!==(st.values[k]??""))el.value=st.values[k]??"";
  el.classList.toggle("shared",shared.includes(k)&&fixed);
  el.classList.toggle("earned",earned.includes(k)&&solved(x));el.readOnly=fixed||blocked(x);el.classList.toggle("fixed",fixed);el.classList.toggle("err",v.el.classList.contains("err"));el.classList.toggle("partial",v.el.classList.contains("partial"));
  el.setAttribute("aria-label","Ruta "+(i+1)+" av "+ids.length+(fixed?", kontrollerad":el.classList.contains("err")?", fel bokstav":el.classList.contains("partial")?", rätt plats":""));
 });
}
function formatHintTotal(){const n=Object.values(st.hints).reduce((a,b)=>a+Number(b||0),0);return n+(n===1?" ledtråd":" ledtrådar");}
function hintView(x){
 const hints=x.hints??[x.hint], n=Math.min(hints.length,Number(st.hints[st.active]??0)), stack=q("hintstack");
 stack.hidden=!n; stack.replaceChildren();
 for(const [i,t] of hints.slice(0,n).entries()){
   const li=document.createElement("li"),label=document.createElement("strong"), body=document.createElement("p");
   label.textContent=["På rätt spår","Läs och tänk","Ett sista steg"][i];body.textContent=safeText(t);li.append(label,body);stack.append(li);
 }
 q("help").hidden=solved(x)||n>=hints.length;
 q("help").textContent="Visa ledtråd "+(n+1);
 q("hinttotal").textContent=formatHintTotal();
}
function revealWord(){
 const box=board.parentElement, a=box.getBoundingClientRect(), x=clues[st.active];
 const b=cells.get(coords(x)[0]).el.getBoundingClientRect();
 const c=cells.get(coords(x).at(-1)).el.getBoundingClientRect();
 if(b.top<a.top+24||c.bottom>a.bottom)box.scrollTop+=b.top-a.top-40;
 if(b.left<a.left+22||c.right>a.right)box.scrollLeft+=b.left-a.left-38;
}
function reportProgress(){if(tryout)return;window.vinterProgressChanged?.(clues.filter(x=>coords(x).every(k=>Boolean(st.values[k]))).length,clues.filter(solved).length);}
window.addEventListener("vinter-progress-ready",reportProgress);
function resetPilotPresentation(){
 puzzles.clear();
 field.value=st.firstName??"";greeting();q("scene").value=st.filter??"";
 syncBoardControls();
 q("overview").close();clearGridFeedback();say(q("gridnote"),"");closeClue();
}
window.addEventListener("vinter-progress-session-start",()=>{
 if(!winterPilotSnapshot)winterPilotSnapshot=structuredClone(st);
 Object.assign(st,{values:{},solved:[],math:{},active:0,mazeStage:0,birdStages:{},filter:"",route:"",fit:true,drafts:{},numbers:{},hints:{},games:{},best:{},firstName:""});
 resetPilotPresentation();
});
window.addEventListener("vinter-progress-session-end",()=>{
 if(!winterPilotSnapshot)return;
 const prior=winterPilotSnapshot;winterPilotSnapshot=null;
 for(const k of Object.keys(st))delete st[k];
 Object.assign(st,prior);resetPilotPresentation();
});
function refresh(fromGrid=false){
  const cur=clues[st.active], keys=new Set(coords(cur));
  const entry=coords(cur).find(k=>!locked(cells.get(k)))??coords(cur)[0];for(const [k,v] of cells){v.input.tabIndex=k===entry?0:-1;v.el.classList.toggle("member",clueOpened&&keys.has(k));v.el.classList.toggle("outside",!!(st.filter||st.route)&&!v.members.some(i=>inRoute(i))&&!(clueOpened&&keys.has(k)));v.el.classList.toggle("shine",earned.includes(k));v.el.classList.toggle("current",clueOpened&&k===cur.r+":"+cur.c);v.el.classList.toggle("done",locked(v));v.el.classList.toggle("inked",!!st.values[k]);v.input.readOnly=!clueOpened||locked(v)||(v.members.includes(st.active)?blocked(cur):v.members.every(i=>blocked(clues[i])));if(v.input.value!==(st.values[k]??""))v.input.value=st.values[k]??""}
  q("progress").value=clues.filter(solved).length;
  q("tally").textContent=q("progress").value+" av "+clues.length+" lösta";
  for(const [i,b] of seq.entries()){b.hidden=!!st.filter&&clues[i].scene!==st.filter;b.setAttribute("aria-current",String(i===st.active))}

  updateTrail(cur);q("explain").hidden=!solved(cur);

 q("answer").classList.toggle("solved",solved(cur));
 q("writegrid").textContent=solved(cur)?"Se svar":"Skriv svar";
 navState(cur);

 q("activeword").textContent=clueOpened?cur.i+(cur.d?" ↓ ":" → ")+cur.title:"Välj en ruta i krysset.";
 sourcesView();
 if(clueOpened){
  wordView(cur);paintGate(cur);mathView(cur);
  if(solved(cur)){
   q("why").textContent=safeText(cur.why);q("follow").textContent=safeText(cur.follow);
   const src=R45.source(st.active),r=q("reference");r.hidden=!safeSource(src);
   if(!r.hidden){r.href=src[1];r.textContent=src[0]+" ↗";}
  }
 }
 q("hinttotal").textContent=formatHintTotal();save();reportProgress();
}
function open(i,scroll=false){
 const x=clues[i];if(!x)return;const hadOpen=clueOpened;prepareMath(i);q("arithNumber").value="";
 if(q("overview").open)q("overview").close();
 if(scroll)showBoard(false);
  const changed=!clueOpened||st.active!==i||!q("question-title").textContent;
  clueOpened=true;q("panel").hidden=false;syncClueOverlay();document.body.classList.remove("awaiting-clue");q("after-board").disabled=false;q("jump").disabled=false;q("checkwordgrid").disabled=false;
  if(changed){
    const from=clues[st.active];
    shared=hadOpen&&from!==x&&solved(from)?coords(from).filter(k=>coords(x).includes(k)):[];
    q("more").open=false;q("more").hidden=!R45.source(i);document.querySelector(".image-description").open=false;
    window.winterAudio.cancel();clearGridFeedback();say(q("gridnote"),"");}
  st.active=i;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(changed&&!reduced&&scroll)q("panel").animate([{opacity:.58,transform:"translateY(5px)"},{opacity:1,transform:"translateY(0)"}],{duration:190,easing:"ease-out"});
  showDetail(i);R45.decorate(i);
  stopFrostVoice();const track=x.storyClip||x.narrationClip||null;
  if(narration.getAttribute("src")!==track){
    window.winterAudio.cancelIf(narration);q("time").textContent="";
    q("restart").hidden=q("speed").hidden=true;narration.pause();
    if(track)narration.setAttribute("src",track);else{narration.removeAttribute("src");narration.load();}
    audioState("Lyssna","");
  }
  q("play").hidden=buttonListen.hidden=!track&&!(deviceVoice(x)&&window.speechSynthesis);
  q("noaudio").hidden=q("noaudio-dialog").hidden=!!track||!!(deviceVoice(x)&&window.speechSynthesis);
 const media=q("sceneimg").parentElement;
 if(media.dataset.index!==String(i)){q("sceneimg").src=photo(i);media.dataset.index=String(i);media.dataset.scene=x.scene;media.classList.remove("playing")}
 q("preview").src=photo(i);q("preview").style.objectPosition=i===30?"75% 22%":"50% 50%";q("preview").alt=altFor(i);q("sceneimg").alt=altFor(i);q("panel").dataset.scene=x.scene;q("motion").hidden=false;
 q("panel").scrollTop=0;q("question-meta").textContent=x.i+(x.d?" LODRÄTT":" VÅGRÄTT");
 q("media-title").textContent=x.i+(x.d?" lodrätt":" vågrätt")+" · "+x.title;
 q("question-title").textContent=x.title;q("organism-lead").textContent=x.lead??"";q("organism-lead").hidden=!x.lead;q("question").textContent="";q("illustration-description").textContent=altFor(i);q("art-note").hidden=true;q("art-note").textContent="Illustration. Använd uppgiftens angivna tal.";

  q("panel").classList.toggle("field-illustration",i>=DATA.legacy_count);
 wordView(x);q("caption").textContent=altFor(i);
 q("length").textContent=x.a.length+" bokstäver";
 
 q("why").textContent=solved(x)?safeText(x.why):"";
 renderText(x);q("follow").textContent=solved(x)?safeText(x.follow):"";
 const source=R45.source(i),ref=q("reference");ref.removeAttribute("href");ref.textContent="";ref.hidden=!safeSource(source);
 if(!ref.hidden){ref.href=source[1];ref.textContent=source[0]+" ↗";}
 q("linked").hidden=true;
 if(x.linkTo){q("linked").textContent="Gå till "+number(clues[x.linkTo-1]);q("linked").onclick=()=>open(x.linkTo-1,true);}
 hintView(x);
 window.winterGames.show(x.a,Boolean(st.games[x.a]),(word,best)=>{if(word!==x.a||!clueOpened||st.active!==i)return;st.games[word]=true;if(best)(st.best??={})[word]=best;result("");refresh();},st.best?.[x.a],i===30?st.mazeStage:st.birdStages[i],stage=>{if((threeStages(x)||x.snow)&&!won(x)){if(i===30)st.mazeStage=stage;else st.birdStages[i]=stage;save()}});
 say(q("feedback"),"");refresh();
 if(scroll){q("question-title").focus({preventScroll:true});q("panel").scrollTop=0;}
 if(document.body.classList.contains("boardMode")&&!cells.has(document.activeElement.dataset.key))revealWord();
}
q("answer").addEventListener("submit",e=>{
 e.preventDefault();const x=clues[st.active], chars=coords(x).map(k=>st.values[k]??"");
 if(blocked(x)){result(gateMessage(x));return;}
 if(!valid(x,chars.join(""))){result(describeWrong(x,chars),false);wordView(x);q("feedback").scrollIntoView({block:"nearest"});return;}
 result(acceptWord(x),true);
 q("pattern").scrollIntoView({block:"nearest"});q("cross").scrollIntoView({block:"nearest"});
 (q("cross").hidden?q("why"):q("cross")).focus({preventScroll:true});
});
q("checkall").onclick=()=>{q("overview").close();showBoard(true);
 for(const game of [false,true])for(const [i,x] of clues.entries()){
  if(gates.has(x)===game&&!blocked(x)&&valid(x,spelling(x))&&!st.solved.includes(i))st.solved.push(i);
 }
 clearGridFeedback();for(const [k,v] of cells)if(st.values[k]&&!v.members.every(i=>{const x=clues[i];return blocked(x)||verdict(x,coords(x).map(z=>st.values[z]),coords(x).indexOf(k))!==false})){cellFeedback(v,"wrong");feedbackKeys.add(k);}
 hintView(clues[st.active]);refresh(true);say(q("gridnote"),q("progress").value+" lösta frågor. "+(feedbackKeys.size?"Felaktiga bokstäver är markerade.":"Inga entydiga fel att markera."));
};
q("scene").value=st.filter;
q("scene").onchange=()=>{st.route="";st.filter=q("scene").value;returnIndex=-1;refresh()};
for(const [id,d] of [["next",1],["prev",-1]])q(id).onclick=()=>{
 const order=st.route==="prov"?routeWords():numberOrder.map(([i])=>i).filter(i=>!st.filter||clues[i].scene===st.filter);
 const n=order.indexOf(st.active);open(order[n<0?(d>0?0:order.length-1):(n+d+order.length)%order.length],true);
};
function closeClue(focus=false){stopFrostVoice();
  window.winterGames.hide();clueOpened=false;document.body.classList.add("awaiting-clue");q("panel").hidden=true;document.body.classList.add("boardMode");
  q("after-board").disabled=true;q("jump").disabled=true;q("checkwordgrid").disabled=true;window.winterAudio.cancel();narration.pause();q("preview").removeAttribute("src");q("sceneimg").removeAttribute("src");q("sceneimg").parentElement.dataset.index="";
  syncClueOverlay();refresh();redrawSize();if(focus){const dest=lastClueControl?.isConnected&&lastClueControl.getClientRects().length&&!lastClueControl.disabled?lastClueControl:cells.get(coords(clues[st.active])[0]).input;dest.focus({preventScroll:true});}
}
q("closeclue").onclick=()=>closeClue(true);
q("clue-scrim").onclick=()=>closeClue(true);
function syncClueOverlay(){
 const shown=clueOpened&&!document.body.classList.contains("boardMode");
 q("clue-scrim").hidden=!shown;
 document.querySelector("body > header").inert=shown;
 document.querySelector("main > .map").inert=shown;
 document.body.classList.toggle("clueOverlay",shown);
}
function showBoard(on){
 document.body.classList.toggle("boardMode",on);
 syncClueOverlay();redrawSize();if(on)revealWord();
}
q("jump").onclick=()=>{if(!clueOpened)return;showBoard(false);q("question-title").focus({preventScroll:true});};
q("backgrid").onclick=focusCurrent;
q("writegrid").onclick=()=>{if(isMath(clues[st.active])&&!solved(clues[st.active])){showBoard(false);q(earnedMath(clues[st.active])?"arithClaim":"arithNumber").focus();return;}if(blocked(clues[st.active])){signalFoxLock(clues[st.active],false);q("game-start").focus();q("winter-game").scrollIntoView({block:"center"});return;}const el=pattern.querySelector("input:not([readonly])")??pattern.firstElementChild;el?.scrollIntoView({block:"center"});el?.focus({preventScroll:true});};
const boardView=board.parentElement, zoomRange=q("grid-size"), zoomMax=76;
const fitTile=()=>Math.max(1,Math.floor(Math.min((boardView.clientWidth-16-(width-1))/width,(boardView.clientHeight-16-(height-1))/height)*10)/10);
const currentTile=()=>parseFloat(board.style.getPropertyValue("--tile"))||fitTile();
function syncBoardControls(){
 const tile=currentTile(), fit=fitTile();
 q("fit").setAttribute("aria-pressed",String(st.fit));
 q("zoom-out").disabled=st.fit||tile<=fit+.15;
 q("zoom-in").disabled=tile>=zoomMax-.1;
 q("zoom-status").textContent=st.fit?"Helvy":Math.round(tile/fit*100)+" procent av helvy";
}
function redrawSize(){
 if(!boardView.clientWidth||!boardView.clientHeight)return;
 const fit=fitTile();
 const size=st.fit?fit:Math.max(fit,Math.min(zoomMax,Number(zoomRange.value)));
 board.style.setProperty("--tile",size+"px");
 boardView.parentElement.style.setProperty("--grid-room",Math.max(0,(boardView.clientWidth-(size*width+width-1))/2)+"px");
 board.classList.toggle("tiny",size<24);board.classList.toggle("mini",size<16);
 boardView.parentElement.classList.toggle("small-map",size<16);
 q("worksize").hidden=size>=30;syncBoardControls();
 if(st.fit){boardView.scrollLeft=0;boardView.scrollTop=0;}
}
function zoomAt(fromX,fromY,newTile,toX=fromX,toY=fromY){
 const before=board.getBoundingClientRect();
 const origX=(fromX-before.left)/Math.max(1,before.width), origY=(fromY-before.top)/Math.max(1,before.height);
 const val=Math.min(zoomMax,Math.max(fitTile(),newTile));
 st.fit=val<=fitTile()+.12;zoomRange.value=String(val);redrawSize();
 if(!st.fit){
  const after=board.getBoundingClientRect();
  boardView.scrollLeft+=after.left+after.width*origX-toX;
  boardView.scrollTop+=after.top+after.height*origY-toY;
 }
}
function zoomCentered(size){
 const b=boardView.getBoundingClientRect();zoomAt(b.left+b.width/2,b.top+b.height/2,size);
}
q("worksize").onclick=()=>{zoomCentered(40);if(clueOpened)revealWord();};
boardView.addEventListener("click",e=>{
 if(e.detail&&currentTile()<16&&!suppressTouchClick&&!boardView.classList.contains("panning")){
  e.preventDefault();e.stopImmediatePropagation();
  const r=boardView.getBoundingClientRect();zoomAt(e.clientX,e.clientY,40,r.left+r.width/2,r.top+r.height/2);
 }
},{capture:true});
q("zoom-out").onclick=()=>zoomCentered(currentTile()/1.32);
q("zoom-in").onclick=()=>zoomCentered(Math.max(currentTile()*1.32,currentTile()+4));
q("fit").onclick=()=>{
 st.fit=true;setPan(false);suppressTouchClick=false;touch=null;
 redrawSize();boardView.scrollLeft=0;boardView.scrollTop=0;
};
zoomRange.addEventListener("input",()=>zoomCentered(Number(zoomRange.value)));
window.addEventListener("resize",redrawSize);
new ResizeObserver(redrawSize).observe(boardView);

q("boardtools").append(q("zoom-in"),q("zoom-out"),q("pan-toggle"));
const panControl=q("pan-toggle");
function setPan(on){
 boardView.classList.toggle("panning",on);panControl.setAttribute("aria-pressed",String(on));
 if(!on){boardView.classList.remove("pressed");mouseDrag=null;}
}
panControl.onclick=()=>{
 const on=!boardView.classList.contains("panning");setPan(on);
 if(on&&boardView.scrollWidth<=boardView.clientWidth+1&&boardView.scrollHeight<=boardView.clientHeight+1){
  zoomCentered(Math.min(zoomMax,Math.max(25,currentTile()*1.4)));
 }
};
let mouseDrag=null;
boardView.addEventListener("pointerdown",e=>{
 if(e.pointerType==="mouse")suppressTouchClick=false;
 if(e.pointerType!=="mouse"||e.button!==0||!boardView.classList.contains("panning"))return;
 boardView.setPointerCapture(e.pointerId);mouseDrag=[e.pointerId,e.clientX,e.clientY,boardView.scrollLeft,boardView.scrollTop];boardView.classList.add("pressed");e.preventDefault();
});
boardView.addEventListener("pointermove",e=>{
 if(mouseDrag?.[0]!==e.pointerId)return;
 boardView.scrollLeft=mouseDrag[3]+mouseDrag[1]-e.clientX;boardView.scrollTop=mouseDrag[4]+mouseDrag[2]-e.clientY;
});
for(const event of ["pointerup","pointercancel","lostpointercapture"])boardView.addEventListener(event,()=>{mouseDrag=null;boardView.classList.remove("pressed")});
boardView.addEventListener("keydown",e=>{
 if(e.target!==boardView)return;
 const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!dir)return;
 e.preventDefault();boardView.scrollBy(dir[0]*52,dir[1]*52);
});

// Safari: route gestures inside the board, not the whole document.
let touch=null,suppressTouchClick=false;
const mid=(a,b)=>({x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2,gap:Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY))});
function touchReset(e,keep=false){
 const t=e.touches;
 if(t.length>=2){touch={...mid(t[0],t[1]),pinch:true,didMove:true};suppressTouchClick=true;if(e.cancelable)e.preventDefault();}
 else if(t.length===1){touch={x:t[0].clientX,y:t[0].clientY,pinch:false,didMove:keep,l:boardView.scrollLeft,t:boardView.scrollTop};if(!keep)suppressTouchClick=false;}
 else touch=null;
}
boardView.addEventListener("touchstart",e=>touchReset(e),{passive:false});
boardView.addEventListener("touchmove",e=>{
 if(!touch)return;
 if(e.touches.length>=2){
  if(e.cancelable)e.preventDefault();
  const next=mid(e.touches[0],e.touches[1]);
  if(touch.pinch)zoomAt(touch.x,touch.y,currentTile()*next.gap/touch.gap,next.x,next.y);
  touch={...next,pinch:true,didMove:true};suppressTouchClick=true;return;
 }
 if(e.touches.length===1&&!touch.pinch){
  const t=e.touches[0],dx=touch.x-t.clientX,dy=touch.y-t.clientY;
  if(!touch.didMove&&Math.hypot(dx,dy)<6)return;
  touch.didMove=true;suppressTouchClick=true;if(e.cancelable)e.preventDefault();
  boardView.scrollLeft=touch.l+dx;boardView.scrollTop=touch.t+dy;
 }
},{passive:false});
for(const event of ["touchend","touchcancel"])boardView.addEventListener(event,e=>{
 if(touch?.didMove){if(e.cancelable)e.preventDefault();touchReset(e,true);}
 else if(!e.touches.length)touch=null;
},{passive:false});
boardView.addEventListener("click",e=>{if((suppressTouchClick||boardView.classList.contains("panning"))&&e.detail!==0){e.preventDefault();e.stopImmediatePropagation();suppressTouchClick=false;}},{capture:true});
function enlarge(on){
 const m=q("sceneimg").parentElement;m.classList.toggle("zoomed",on);
 q("motion").textContent=on?"Visa hela bilden":"Förstora 2×";q("motion").setAttribute("aria-pressed",String(on));
 m.scrollTo((m.scrollWidth-m.clientWidth)/2,(m.scrollHeight-m.clientHeight)/2);
}
q("motion").onclick=()=>enlarge(!q("sceneimg").parentElement.classList.contains("zoomed"));
q("sceneimg").onclick=()=>q("motion").click();
q("reset").onclick=()=>{if(!confirm("Vill du radera svaren för det här krysset på den här enheten?"))return;puzzles.clear();st.route="";earned=[];shared=[];returnIndex=-1;st.values={};st.drafts={};st.numbers={};st.hints={};st.best={};st.games={};st.mazeStage=0;st.birdStages={};st.firstName="";field.value="";greeting();st.solved=[];st.math={};st.filter="";q("scene").value="";clearGridFeedback();say(q("gridnote"),"");closeClue();};
const mediaDialog=q("media-dialog");
function showMedia(i){q("sceneimg").src=photo(i);q("sceneimg").alt=altFor(i);if(!clueOpened){open(i,true);if(matchMedia("(max-width:700px)").matches)q("question-title").focus({preventScroll:true});}else if(i!==st.active)open(i,false);q("caption").textContent=altFor(i);if(!mediaDialog.open)mediaDialog.showModal();enlarge(false);}
q("media-open").addEventListener("click",()=>showMedia(st.active));
function showDetail(i){
 q("panel").classList.toggle("compare-beak",i===4);
 const p=plates[i+1];
 q("extra").hidden=!p||!!p.after&&!solved(clues[i]);if(!p)return;
 q("detail").src=p.url;q("detail-label").textContent=p.label+" ↗";
 q("extra").setAttribute("aria-label","Förstora · "+p.label);
 q("extra").onclick=()=>{q("sceneimg").src=p.url;q("sceneimg").alt=p.alt;q("caption").textContent=p.alt;mediaDialog.showModal();enlarge(false)};
}
document.addEventListener("keydown",ev=>{
 if(!clueOpened||ev.defaultPrevented||document.querySelector("dialog[open]")||mediaDialog.open||q("arcade").open||q("overview").open)return;
 if(ev.key==="Escape"){ev.preventDefault();closeClue(true);return;}
 if(ev.key!=="Tab"||!document.body.classList.contains("clueOverlay"))return;
 const panel=q("panel"), tabs=[...panel.querySelectorAll("button,input,select,summary,a[href],[tabindex]")].filter(el=>el.tabIndex>=0&&!el.disabled&&el.getClientRects().length);
 if(!tabs.length)return;
 if(!panel.contains(document.activeElement)||(ev.shiftKey&&document.activeElement===tabs[0])||(!ev.shiftKey&&document.activeElement===tabs.at(-1))){
  ev.preventDefault();(ev.shiftKey?tabs.at(-1):tabs[0]).focus();
 }
});
let closingTrack;mediaDialog.addEventListener("beforetoggle",e=>{if(e.newState==="closed")closingTrack=narration.getAttribute("src")});
q("media-close").addEventListener("click",()=>mediaDialog.close());
mediaDialog.addEventListener("close",()=>{
 if(mediaDialog.open||(closingTrack&&closingTrack!==narration.getAttribute("src")))return;
 stopFrostVoice();window.winterAudio.cancelIf(narration);
 if(!narration.paused)narration.pause();
 audioState(narration.currentTime>0&&!narration.ended?"Fortsätt":"Lyssna","");
 q("sceneimg").parentElement.classList.remove("playing");
});

q("vinterliv").onclick=()=>{st.route="vinterliv";st.filter="";q("scene").value="";returnIndex=-1;const list=routeWords();open(list.find(i=>!solved(clues[i]))??list[0],true)};
const stops=new Map();
for(const id of ["back","forrad","sno","kotte","ved","bock"]){
 const b=document.createElement("button");
 b.innerHTML='<img alt="" src="'+photo({back:0,forrad:1,sno:2,kotte:5,ved:7,bock:24}[id])+'"><span>'+scenes[id][0]+'</span><small></small>';
 b.onclick=()=>{st.route="";st.filter=id;returnIndex=-1;q("scene").value=id;const group=routeWords();open(group.find(i=>!solved(clues[i]))??group[0],true)};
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
 const pool=routeWords().filter(i=>!solved(clues[i]));
 if(pool.length)open(pool[Math.floor(Math.random()*pool.length)],true);
};
window.addEventListener("winter-arcade-open",()=>{stopFrostVoice();window.winterAudio.cancelIf(narration);narration.pause();audioState("Lyssna","");});
function renderText(x){
 const task=gates.has(x);
 q("readingtext").textContent=task?x.storyText:x.reading;
 q("reading").hidden=!q("readingtext").textContent;
 q("reading").classList.toggle("story",task);
 q("closeclue").setAttribute("aria-label",task?"Stäng berättelsen och gå tillbaka till korsordet":"Stäng frågan och gå tillbaka till korsordet");
 q("question-box").hidden=task;
 q("question").textContent=task?"":x.q;
 const note=x.a==="RAVIN"?"Skäralids_____en":x.a==="KOL"?"CO₂":"";
 q("field-note").hidden=!note;q("field-note").textContent=note;
 q("media-reading").textContent=[q("readingtext").textContent,note].filter(Boolean).join(" ");
 q("media-question").textContent=q("question").textContent;
 q("onlyq").hidden=task||isMath(x)||q("play").hidden;
 q("play").title=task||isMath(x)?"Lyssna på berättelsen":"Lyssna på berättelsen och frågan";
 q("constraint").hidden=!x.constraint||!["MILDVÄDER","KONDENSATION"].includes(x.a);
 q("constraint").textContent=x.constraint||"";
}
q("onlyq").onclick=()=>{if(deviceVoice(clues[st.active]))return readFrost(true);
 if(gates.has(clues[st.active]))return;
 q("restart").hidden=q("speed").hidden=false;
 const x=clues[st.active];narration.currentTime=x.questionAt;
 if(narration.paused)buttonListen.click();
};
q("play").onclick=()=>{if(deviceVoice(clues[st.active]))return readFrost();if(!narration.getAttribute("src"))return;q("restart").hidden=q("speed").hidden=false;buttonListen.click()};
q("arcade").addEventListener("close",()=>{if(!q("arcade").open)narration.pause()});
q("arcade-listen").onclick=q("p-audio").onclick=()=>q("play").click();
q("puzzle").addEventListener("close",()=>{if(!q("puzzle").open&&!narration.paused){narration.pause();audioState("Fortsätt","Pausad");}});
q("restart").onclick=()=>{narration.currentTime=0;if(narration.paused)buttonListen.click()};
q("speed").onclick=()=>{const rate=narration.playbackRate===1?0.8:narration.playbackRate<1?1.15:1;narration.defaultPlaybackRate=narration.playbackRate=rate;q("speed").textContent=String(rate).replace(".",",")+"×"};
narration.addEventListener("timeupdate",()=>{if(Number.isFinite(narration.duration))q("time").textContent=Math.floor(narration.currentTime)+" / "+Math.ceil(narration.duration)+" s"});
q("menu").onclick=()=>q("overview").showModal();
q("closemenu").onclick=()=>q("overview").close();
q("help").onclick=()=>{const x=clues[st.active], limit=(x.hints??[x.hint]).length, n=Number(st.hints[st.active]??0);if(n>=limit)return;st.hints[st.active]=n+1;hintView(x);save();const p=q("hintstack").lastElementChild;p?.setAttribute("tabindex","-1");p?.focus({preventScroll:true});p?.scrollIntoView({block:"nearest"});};
const greeting=()=>q("field-greeting").textContent=(st.firstName?st.firstName+", välj":"Välj")+" en ruta för att börja.";
const field=q("field-first");
field.value=st.firstName??"";
q("name-toggle").onclick=()=>{const group=q("field-name");group.hidden=!group.hidden;q("name-toggle").setAttribute("aria-expanded",String(!group.hidden));if(!group.hidden)field.focus();};
q("field-done").onclick=()=>{
 st.firstName=field.value.trim().slice(0,24);greeting();save();
 q("field-name").hidden=true;q("name-toggle").setAttribute("aria-expanded","false");q("name-toggle").focus();
};
field.addEventListener("keydown",ev=>{if(ev.key==="Enter"){ev.preventDefault();q("field-done").click();}});
greeting();
function inRoute(i){
 return st.route?routes[st.route].steps.includes(i+1):!st.filter||clues[i].scene===st.filter;
}
function routeWords(){return st.route?routes[st.route].steps.map(n=>n-1):numberOrder.map(([i])=>i).filter(inRoute)}
function plan(){
 const cur=clues[st.active],dir=routeWords(),route=routes[st.route],all=numberOrder.map(([i])=>i);
 const pool=dir.filter(i=>!solved(clues[i])&&i!==st.active);
 const keys=coords(cur),touch=i=>coords(clues[i]).some(k=>keys.includes(k));
 const others=all.filter(i=>i!==st.active&&!solved(clues[i])&&!inRoute(i));
 const local=pool.find(touch);
 const next=route?(pool.find(i=>dir.indexOf(i)>dir.indexOf(st.active))??pool[0]):local??pool[0], side=others.find(touch);
 const home=route?.name??scenes[st.filter]?.[0],back=!inRoute(st.active);
 const resume=returnIndex>=0&&inRoute(returnIndex)&&!solved(clues[returnIndex])?returnIndex:next;
 const target=back?resume:next;
 const label=back&&target!=null?"Tillbaka · "+home:route&&target!=null?(solved(cur)?"Fortsätt i rundan":"Nästa i rundan"):local!=null?"Nästa korsande ord":"Nästa olösta";
 const begin=dir.find(i=>!solved(clues[i]));
 return {target,side,label,home,dir,route,back,begin,complete:begin==null};
}
function navState(cur){
 const {target,side,label,home,dir,route,back,begin,complete}=plan(),n=dir.filter(i=>solved(clues[i])).length;
 const detail=home?home+" · "+n+" av "+dir.length:"";
 q("stageLabel").hidden=!home;q("stageLabel").textContent=back?"Utflykt från "+home:detail;
 q("question-meta").title=st.route==="prov"?"Pilarna följer provrundan.":route?"Pilarna följer nummerordningen.":"";
 q("question-meta").classList.toggle("route-numbers",!!route&&st.route!=="prov");
 
 q("nextopen").disabled=complete&&!home;
 document.body.classList.toggle("on-trail",!!home);
 document.body.classList.toggle("begin",!q("progress").value&&!home&&!clueOpened);
 q("nextopen").textContent=home&&complete?"Avsluta rundan":route?"Nästa i rundan":"Nästa olösta";
 q("cross").hidden=false;
 q("cross").classList.toggle("secondary",!solved(cur));
 q("cross").textContent="Tillbaka till krysset";

 q("detour").hidden=solved(cur)||side==null||back||!!route||gates.has(cur);
 if((st.route==="vinterliv"||st.route==="prov")&&!back){q("detour").hidden=false;q("detour").textContent=complete?"Rundan klar · avsluta":"Nästa i rundan"}else if(!q("detour").hidden)q("detour").textContent="Korsande ord · "+scenes[clues[side].scene][0]+" ↗";
 q("leave").hidden=solved(cur)||!home;
 if(tryout){q("leave").hidden=false;q("leave").textContent="Öppna vanliga krysset";q("stageLabel").hidden=false;q("stageLabel").textContent=(st.route==="prov"?detail:"Provrunda")+" · Svaren sparas inte";if(st.route==="prov"&&!back){q("detour").hidden=complete||target==null;q("detour").textContent=solved(cur)?"Nästa i rundan":"Hoppa över så länge";if(complete)q("stageLabel").textContent="Provrundan är klar! Vilken uppgift var svårast att förstå?"}}
 q("bridge").textContent=route&&!back&&!complete&&dir[dir.indexOf(st.active)+1]===target?route.notes[dir.indexOf(st.active)]||"":"";
 q("random").disabled=complete;
 if(home)q("field-greeting").textContent=detail;else greeting();
 
 if(solved(cur)){
  q("after-art").textContent=isMath(cur)?"":FIELD.reveal[st.active+1]||"";
  if(!isMath(cur)&&plates[st.active+1]?.after)q("extra").hidden=false;
 }else if(plates[st.active+1]?.after)q("extra").hidden=true;
}
function leave(){
 st.filter="";st.route="";returnIndex=-1;q("scene").value="";refresh();
}

q("leave").onclick=()=>{if(tryout){location.assign(location.pathname);return}leave();closeClue(true)};
q("detour").onclick=()=>{if((st.route==="vinterliv"||st.route==="prov")&&!plan().back){if(plan().complete){leave();closeClue(true)}else q("nextopen").click();return}const {side}=plan();if(side!=null){returnIndex=st.active;open(side,true)}};
q("cross").onclick=()=>{returnIndex=-1;closeClue(true)};
q("nextopen").onclick=()=>{
 const {begin,target,home,complete}=plan();if(home&&complete){if(tryout){location.assign(location.pathname);return}leave();return}
 lastClueControl=q("nextopen");

 const i=clueOpened?target??begin:home?begin:!q("progress").value?begin:target??begin;
 if(i!=null)open(i,true);
};
const fullscreen=q("full");
const nativeFullscreen=()=>Boolean(document.fullscreenEnabled&&document.documentElement.requestFullscreen);
function expanded(){return !!document.fullscreenElement||document.body.classList.contains("expandview")}
function syncFullscreen(){
 const on=expanded(), label=on?"Lämna helskärm":nativeFullscreen()?"Helskärm":"Fyll vyn";
 fullscreen.querySelector("span").textContent=on?"Lämna helskärm":"Helskärm";fullscreen.title=label;fullscreen.setAttribute("aria-label",label);fullscreen.setAttribute("aria-pressed",String(on));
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
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!e.defaultPrevented&&document.body.classList.contains("expandview")&&!mediaDialog.open&&!q("arcade").open&&!q("overview").open){document.body.classList.remove("expandview");syncFullscreen();fullscreen.focus();}});
syncFullscreen();
st.fit=true;syncBoardControls();closeClue();

// Optional direct links open the briefing. There is no timer until the player starts.
{
 const params=new URLSearchParams(location.search),gameParam=params.get("spel"),itinerary=params.get("runda");
 if(tryout||itinerary==="vinterliv"||itinerary==="klurigheter"||itinerary==="arkad"){
  st.route=itinerary;st.filter="";q("scene").value="";
  if(!gameParam){
   const list=routeWords();lastClueControl=q("menu");
   open(list.find(n=>!solved(clues[n]))??list[0],true);
  }
 }
 const question=params.get("uppgift");
 const requested=clues.findIndex(x=>question===x.i+(x.d?"l":"v"));
 if(!gameParam&&!itinerary&&requested>=0){lastClueControl=q("menu");open(requested,true)}
 const i=clues.findIndex(x=>gameParam===x.i+(x.d?"l":"v")&&window.winterGames.has(x.a));
 if(i>=0){lastClueControl=q("menu");open(i,true);q("game-start").click();}
}
