"use strict";
// A comparison is a lookup, never a submission. No coupling to saved progress or hint counts.
const Faltbok=(()=>{
 const guides=new Map();
 function guide(word,prompt,...entries){guides.set(word,{prompt,examples:entries})}
 guide("ÖGONSTRECK","Vilken fågel liknar din teckning? Välj en bild för att se vad mönstret heter.",
  ["Koltrast","Ögonring","Den gula ringen följer ögats kant hela varvet runt. Var skulle strecket i din teckning fortsätta?","Svart huvud med en smal gul ring runt ögat."],
  ["Nötväcka","Ögonstreck","Det svarta bandet börjar vid näbben, går genom ögat och fortsätter mot nacken. Jämför med det ljusa bandet hos rödvingetrasten.","Blågrå hjässa. Ett svart band går från näbben genom ögat och bakåt."],
  ["Rödvingetrast","Ögonbrynsstreck","Det ljusa bandet går ovanför ögat, på samma ställe som i din kompis teckning. Var går det mörka bandet hos fågeln i mitten?","Brunt huvud med ett brett ljust band ovanför ögat."]);
 guide("BOK","Vilka två kännetecken ser du på samma träd?",
  ["Grov bark och knoppar i grupp","Ek","På äldre ekar är barken ofta grov. Flera knoppar sitter tätt tillsammans längst ut på kvisten."],
  ["Slät bark och smala spetsar","Bok","En grå, slät stam och långa, spetsiga knoppar är typiska för det här trädet."]);
 guide("KNOPPFJÄLL","Vilken del av knoppen ligger som takpannor?",
  ["Det bruna skyddet","Knoppfjäll","De här delarna ligger omlott kring knoppen. Följ en ljus kant tills den försvinner under nästa del."],
  ["De små bladen inuti","Bladanlag","De kan växa ut till blad på våren. Vilka delar måste öppna sig först?"]);
 guide("LÅGA","Vilken stam skulle du markera på kartan där mossan växer?",
  ["Den stående","Torraka","Så kallas ett träd som har dött och torkat stående. Tänk dig att stammen faller. Vad kallas den då?"],
  ["Den liggande","Låga","Så kallas en död stam som ligger på marken. Den kan vara nyfallen eller så gammal att den täcks av mossa."]);
 guide("AL","Jämför det som hänger kvar på grenarna.",
  ["Runda nötter vid ett ljust stödblad","Lind","Ett långt, tunt blad hjälper frukterna att spridas med vinden."],
  ["Små bruna kottliknande samlingar","Al","Både klibbal och gråal har sådana fruktställningar. Leta efter det som är gemensamt i slutet av namnen."]);
 guide("RÅDJUR","Jämför svansarna. Vilken ser du på det mindre djuret?",
  ["Knappt synlig","Rådjur","Svansen är så kort att den nästan försvinner mot den ljusa fläcken baktill."],
  ["Lång med mörk rand","Dovhjort","En mörk rand löper längs svansen. Titta efter samma rand på grannen."]);
 guide("HARE","Vilken anteckning passar bäst med skalan och platsen?",
  ["Korta bakspår vid en stam","Ekorre","En ekorre kan också lämna fyrgrupper, men bakfötterna brukar ge kortare avtryck. Jämför med måttstrecket."],
  ["Långa bakspår på öppen mark","Hare","De långa avtrycken framför de små passar bra med hur en hare skuttar. En enda grupp räcker inte för att bestämma arten säkert."]);
 guide("KORSNÄBB","Följ överdelen och underdelen på sidobilden. Hur slutar de?",
  ["Spetsarna möts","Bofink","Hos en bofink möts spetsarna på den korta, koniska näbben. Följ i stället spetsarna förbi varandra."],
  ["Spetsarna korsas","Korsnäbb","Namnet beskriver formen. Flera arter av finkar har det här redskapet för att öppna kottar."]);
 guide("KLÖVAR","Hur många tydliga märken lämnade en fot?",
  ["Två bredvid varandra","Klövar","Två tåspetsar med hårda skydd bär det mesta av vikten. Ett sådant skydd heter klöv."],
  ["Ett stort märke","Hov","En häst bär vikten på en tå på varje fot. Jämför med hjortdjurets delade avtryck."]);
 guide("MOSSA","Vilka detaljer hittar du i den gröna kudden?",
  ["Små skott med kapslar","Mossa","Hos många mossor sitter sporkapslarna på tunna skaft ovanför de gröna skotten."],
  ["Nålformade blad och kottar","Gran","En gran bildar frön i kottar. Vad sitter längst upp på de tunna skaften här?"]);
 guide("LARVER","Var i utvecklingen är de små djuren som bygger rör?",
  ["Efter ägget, före puppan","Larver","En larv äter och växer innan den blir en puppa. Du ser flera sådana djur."],
  ["Efter puppan","Vuxna nattsländor","Då har de vingar och kan flyga. Röret i bäcken hör till ett tidigare stadium."]);
 guide("INSEKTER","Hur många ben räknar du utan antennerna?",
  ["Åtta ben","Spindeldjur","En spindel har fyra benpar och saknar antenner. Börja räkna precis bakom huvudet."],
  ["Sex ben","Insekter","Vuxna skalbaggar har tre benpar och ett par antenner, precis som till exempel myror."]);
 guide("SVAMPAR","Vilket spår hittar du om du tittar in i veden?",
  ["Ett nät av tunna trådar","Svampar","Många i gruppen växer som ett nät av trådar. Hyllan som sticker ut är en fruktkropp."],
  ["Små gångar med gnagmjöl","Insekter","Larver av många skalbaggar gnager gångar. Ett nät av trådar bildas på ett annat sätt."]);
 const roles=[
  ["Levande växtdelar","Betare","En hare som knipsar av ett skott betar. Den får näring från en levande växt."],
  ["Död ved","Nedbrytare","Vedlevande svampar som bryter ner död ved får näring ur den. Även många bakterier har den rollen."],
  ["Andra djur som fångas","Rovdjur","En räv som fångar en sork är ett exempel. Vilken föda handlar din uppgift om?"]];
 guide("BETARE","Varifrån får rådjuret sin näring här?",...roles);
 guide("NEDBRYTARE","Vad får svamparna och bakterierna näring från här?",...roles);
 guide("OSÄKERHET","Vad kan du skriva i protokollet efter ett enda avtryck?",
  ["Arten är säker","Säker bestämning","Då måste du kunna utesluta de andra arterna. Har du till exempel ett mått att jämföra med?"],
  ["Flera arter passar","Osäkerhet","Du ser spåret tydligt men vet ännu inte vilken art som lämnade det. Fler avtryck kan hjälpa."]);
 guide("RAVIN","Vilket landskap stämmer med den saknade delen av namnet?",
  ["En smal dal med branta sidor","Ravin","Pröva ordet mellan Skäralids och en. Skärån följer en sprickdal. Här letar du efter ordet i platsnamnet."],
  ["En höjd med lång rygg","Ås","Söderåsen är en höjd. Leta efter ordet för den djupa dalen som skär genom landskapet."]);
 guide("VARIABEL","Vad ändrar ni med flit mellan de två kärlen?",
  ["Mängden vatten","Hålls lika","Vattenmängden kan variera i andra försök. Här använder ni lika mycket i båda kärlen."],
  ["Snöns tjocklek","Variabel","Tjockleken är den variabel ni ändrar. Vattnets temperatur efter tio minuter är en annan, den som ni mäter."]);
 guide("DENSITET","Vilket mått behöver du räkna ut med hjälp av vågen?",
  ["Hur mycket som får plats","Volym","Båda måtten rymmer en deciliter. Vad berättar vågen som måttstrecken inte visar?"],
  ["Massan per deciliter","Densitet","Massan delad med volymen ger densiteten. Jämför ett lika stort stycke ren is med samma volym vatten."]);
 guide("GLUKOS","Vilket vardagsnamn på socker använder berättelsen?",
  ["Fruktsocker","Fruktos","Det är en annan sockerart. Två sockerarter kan ha samma molekylformel men olika struktur."],
  ["Druvsocker","Glukos","Det här är två namn på samma sockerart. Använd det kortare namnet i krysset."],
  ["Mjölksocker","Laktos","Den här sockerarten finns bland annat i mjölk. Jämför med namnet i berättelsen."]);
 const leaves=[
  ["Bygga socker med ljus","Fotosyntes","I gröna växtdelar används ljusenergi för att bygga upp socker av koldioxid och vatten."],
  ["Frigöra energi ur socker","Cellandning","Levande celler kan använda syre för att frigöra energi ur socker. Det kan ske både i ljus och i mörker."]];
 guide("FOTOSYNTES","Vilken uppgift löser bladen med hjälp av solljuset?",...leaves);
 guide("CELLANDNING","Vad kan granens celler göra även på natten?",...leaves);
 guide("KLOROFYLL","Vilken färg har ämnet som du letar efter?",
  ["Grön","Klorofyll","De gröna färgämnena i barren tar upp mycket av det röda och blå ljuset."],
  ["Gul eller orange","Karotenoider","De här färgämnena finns också i gröna blad. På hösten syns de tydligt i många löv när det gröna försvinner."]);
 const gases=[
  ["O₂","Syre","Två syreatomer sitter ihop. Många djur i bäcken tar upp gasen som finns löst i vattnet."],
  ["CO₂","Koldioxid","En kolatom sitter ihop med två syreatomer. Växter använder den här gasen när de bygger socker med hjälp av ljus."]];
 guide("KOLDIOXID","Vilken molekyl innehåller kolatomen som du följer?",...gases);
 guide("SYRE","Vilken gas behövs när larven frigör energi ur födan?",...gases);
 guide("KOL","Vilket tecken hör till den första atomen i formeln CO₂?",
  ["C","Kol","C står för en kolatom i den här molekylen. Atomen kan ha suttit i ett träd."],
  ["O","Syre","O är tecknet för syre. Den lilla tvåan visar att det finns två syreatomer."]);
 guide("ENERGI","Vilken enhet nämns i frågan?",
  ["Watt","Effekt","Effekten beskriver hur snabbt energi överförs. En watt är en joule per sekund."],
  ["Joule","Energi","Joule används för att ange hur mycket energi som till exempel finns lagrad i födan."],
  ["Gram","Massa","En våg visar hur många gram födan väger. Samma massa kan ge olika mycket energi."]);
 guide("VÄRMELEDNING","Vilket exempel liknar bäst det som händer där foten möter stenen?",
  ["Solen värmer kinden","Strålning","Energi från solen når huden utan att solen och huden behöver röra vid varandra."],
  ["Värmen sprids längs en sked","Värmeledning","Följ värmen längs metallen till skaftet. Precis som vid kontakten mellan fot och sten går den från varmare till kallare delar."],
  ["Varm luft stiger","Strömning","Luft som rör sig transporterar energi. I uppgiften ska du undersöka själva kontaktytan."]);
 const ice=[
  ["Is blir vatten","Smältning","När isen i snökornen smälter bildas flytande vatten."],
  ["Vatten blir is","Frysning","Vattnet stelnar. Så kan ett tunt islock bildas fast vattnet under fortfarande är flytande."]];
 guide("FRYSNING","Vad hände överst i kärlet under natten?",...ice);
 guide("SMÄLTNING","Vilken förändring gav droppen på stenen?",...ice);
 const vapour=[
  ["Gas blir droppar","Kondensation","När vattenångan kyls vid en kall ruta kan det bildas små droppar av flytande vatten."],
  ["Vätska blir gas vid ytan","Avdunstning","Vatten lämnar en våt yta som osynlig gas. Det kan ske vid rumstemperatur."]];
 guide("KONDENSATION","Vad hände precis intill det kalla glaset?",...vapour);
 guide("AVDUNSTNING","Åt vilket håll går förändringen i vanten?",...vapour);
 guide("VATTENÅNGA","I vilken form finns vattnet som lämnat vanten?",
  ["Osynlig gas","Vattenånga","Vattenmolekylerna rör sig fritt bland luftens andra molekyler."],
  ["Synliga små droppar","Dimma","Dimma består av små vattendroppar i luften. De är redan flytande."]);
 guide("LÖSNING","Om du låter glaset stå, vad händer med saltet som lösts upp?",
  ["Sjunker som sand","Slamning","I en slamning kan små fasta partiklar sjunka till botten. Ser du några saltkorn där?"],
  ["Förblir jämnt fördelat","Lösning","Saltet finns kvar i vattnet som joner. När vattnet avdunstar kan jonerna bilda kristaller igen."]);
 guide("BLANDNING","Vad har de två burkarna gemensamt?",
  ["Bara ett ämne i varje","Rent ämne","Rent vatten innehåller bara vatten. Räkna också med saltet som inte syns."],
  ["Flera ämnen i varje","Blandning","Vatten med sand och vatten med löst salt hör båda hit. Det spelar ingen roll om du kan se ämnena var för sig."]);
 guide("FILTRERING","Vilken metod liknar försöket med bäckvattnet?",
  ["Hälla kaffe genom papper","Filtrering","Vätska passerar genom små hål. Partiklar som är för stora blir kvar på papperet."],
  ["Låta sand sjunka","Sedimentering","Partiklar samlas på botten när vattnet får stå stilla. Var hamnar sanden i ditt försök?"]);
 guide("MILDVÄDER","Vilket väder passar med de mjuka spårkanterna?",
  ["Kyla efter tö","Återfrysning","Då fryser det tinade vattnet igen och ytan kan bli hård."],
  ["Plusgrader efter kyla","Blidväder eller mildväder","Snön kan börja töa. Båda orden passar i rutorna."]);
 guide("LIVSMILJÖ","I fältboken står habitat. Letar du efter platsen eller en enda sak där?",
  ["Platsen med mat och skydd","Livsmiljö","Det svenska sammansatta ordet beskriver hela den omgivning där arten kan leva."],
  ["Bara det djuret äter","Föda","Maten är en del av det som finns på platsen. Vilket ord täcker också skyddet?"]);
 const node=(tag,cls,txt)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt)el.textContent=txt;return el};
 const panel=document.getElementById("panel"),art=panel.querySelector(".art");
 const area=node("section","field-guide"), question=document.getElementById("question-box");
 area.setAttribute("aria-labelledby","guide-prompt");
 const media=document.getElementById("media-open");
 function show(x){
  const info=guides.get(x.a), birds=x.a==="ÖGONSTRECK";
  area.remove();area.replaceChildren();panel.classList.toggle("field-birds",birds);
  if(!info)return;
  const head=node("p","guide-prompt",info.prompt);head.id="guide-prompt";
  const row=node("div","guide-choices"),out=node("div","guide-result");
  out.setAttribute("role","status");out.setAttribute("aria-atomic","true");
  row.setAttribute("role","group");row.setAttribute("aria-labelledby",head.id);
  area.append(node("p","guide-label",birds?"Fågelboken":"Slå upp i fältboken"),head,row,out);
  for(const [j,[label,term,body,desc]] of info.examples.entries()){
   const btn=node("button","guide-choice");btn.type="button";
   btn.setAttribute("aria-pressed","false");btn.setAttribute("aria-controls","guide-result");
   if(birds){
    const crop=node("span","portrait"),pic=node("img");pic.src=x.img;pic.alt=desc;
    pic.style.left=(-j*100)+"%";crop.append(pic);btn.append(crop);
   }
   btn.append(node("span","guide-name",label));
   btn.onclick=()=>{
    for(const other of row.children)other.setAttribute("aria-pressed",String(other===btn));
    out.replaceChildren(node("strong","guide-term",term),node("span","",body));
   };
   row.append(btn);
  }
  out.id="guide-result";
  if(birds)art.insertBefore(area,media);else question.after(area);
 }
 return {show};
})();
