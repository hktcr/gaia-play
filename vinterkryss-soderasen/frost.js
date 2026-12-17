"use strict";
const Frost=(()=>{
const rows=[
 {
  "a": "ENERGIBUDGET",
  "r": 27,
  "c": 11,
  "d": 0,
  "crosses": 1,
  "i": 65,
  "title": "Löven räcker inte till",
  "reading": "Vid komposten nosar en igelkott fram en daggmask. Bakom vedboden ligger torra löv. Snart fryser marken. Varje kväll som går åt till att bära löv är en kväll mindre att leta mat.",
  "q": "Välj mellan mat och löv. Få igelkotten genom tre vintrar.",
  "why": "I dvala sjunker kroppstemperaturen och energiförbrukningen. I spelet jämförde du tillgången på energi med vad som gick åt. En sådan beräkning kallas en energibudget.",
  "follow": "Hur påverkas ett djur i dvala om det ofta måste värma upp kroppen?",
  "scene": "bock",
  "alt": "En igelkott vid höstens sista löv.",
  "ref": "flora0",
  "source": [
   "Granngården",
   "https://www.granngarden.se/kunskap/tradgard-odla/biologisk-mangfald/hjalp-igelkotten-i-vinter"
  ],
  "hints": []
 },
 {
  "a": "HOPPGAFFEL",
  "r": 19,
  "c": 11,
  "d": 1,
  "crosses": 1,
  "i": 66,
  "title": "Peppar på snön",
  "reading": "Vid skidspåret ser det ut som om någon har spillt svartpeppar. Du böjer dig ner. Ett korn försvinner, sedan ett till. I luppen ser du sex ben och två antenner. Under magen på den lilla hoppstjärten ligger något hopvikt.",
  "q": "Ta dig över snökristallerna på tre banor. Räkna med vinden.",
  "why": "Hos den här hoppstjärten slår en tvågrenad hoppgaffel mot underlaget. Kraften från underlaget skjuter iväg djuret. I spelet får du styra sprången mycket mer exakt än djuret kan.",
  "follow": "Hur kan djuret lyfta utan vingar?",
  "scene": "sno",
  "alt": "En förstorad hoppstjärt med antenner och ett kluvet utskott under kroppen.",
  "ref": "flora1",
  "source": [
   "Sveriges entomologiska förening",
   "https://www.sef.nu/guide-till-insektsgrupperna/hoppstjartar-trevfotingar-och-larvborstsvansar/"
  ],
  "hints": []
 },
 {
  "a": "IMAGO",
  "r": 0,
  "c": 5,
  "d": 1,
  "crosses": 1,
  "i": 67,
  "title": "Första flygturen",
  "reading": "I september fotograferar Mira en citronfjäril på en tistel. En liten bit saknas i kanten på ena bakvingen. I mars får hon syn på en gul fjäril vid vedboden. På bilden hon tar syns ett nästan likadant hack.\n\nI fältboken följer hon fyra teckningar. Ur ett ägg kryper en larv som äter blad. Sedan blir den en puppa. Inuti den omvandlas kroppen. När den färdiga fjärilen kryper ut och vecklar ut vingarna har den nått det stadium som biologer kallar imago.\n\nMira trodde att alla fjärilar tillbringade vintern i det näst sista stadiet. Men under rubriken citronfjäril står det att den kan sitta gömd bland torra växter hela vintern med vingarna hopfällda. När solen värmer kan den flyga igen.",
  "q": "I vilket av de fyra stadierna tillbringar citronfjärilen vintern? Använd ordet från fältboken.",
  "why": "En citronfjäril övervintrar som imago. Vingarna är redan utvecklade när den söker skydd. Det kan vara samma individ på bilderna, men ett liknande hack räcker inte som bevis.",
  "follow": "Hur skulle Mira kunna få säkrare belägg för att hon sett samma individ två gånger?",
  "scene": "bock",
  "alt": "Citronfjäril med bladformade gula vingar och orange diskfläckar.",
  "ref": "flora2",
  "source": [
   "Naturhistoriska riksmuseet",
   "https://www.nrm.se/download/18.62804ac219e4ae5674a1ec95/1779697151683/Artbingo%20V%C3%A5rtecken%20S%C3%96DER%20-%20artfakta.pdf#page=1"
  ],
  "hints": [
   "Vad kan du se på Miras septemberbild?",
   "I vilket stadium har fjärilen redan krupit ut ur puppan?",
   "Läs slutet av andra stycket. Vilket namn får den färdiga fjärilen?"
  ]
 },
 {
  "a": "FETTRESERV",
  "r": 20,
  "c": 21,
  "d": 1,
  "crosses": 1,
  "i": 68,
  "title": "En dyr väckning",
  "reading": "I oktober ser Sam fladdermöss jaga runt gatlyktan. I januari är lyktan tänd, men där flyger varken nattfjärilar eller fladdermöss. I en jordkällare i närheten hänger en fladdermus i dvala.\n\nPå väggen i ett naturum finns två bilder. På den ena bär en ekorre nötter till ett matförråd. På den andra jagar en fladdermus kväll efter kväll. En del av energin från insekterna lagras i kroppen som en fettreserv.\n\nNär fladdermusen vaknar under vintern behöver den värma upp kroppen. Den har inte lämnat källaren för att jaga. Ändå kan den få upp temperaturen.",
  "q": "Vilket av förråden på bilderna har fladdermusen tagit av för att bli varm? Skriv det sammansatta ordet.",
  "why": "En fettreserv lagrar kemisk energi. När fladdermusen värms upp förbrukar den en del av förrådet.",
  "follow": "Varför är det viktigt att låta övervintrande fladdermöss vara i fred?",
  "scene": "forrad",
  "alt": "En fladdermus hänger upp och ned med vingarna svepta runt kroppen.",
  "ref": "flora3",
  "source": [
   "Naturvårdsverket",
   "https://www.naturvardsverket.se/globalassets/vagledning/miljoovervakning/handledning/undersokningstyper/overvintrande-fladdermoss-2011-10-20.pdf#page=6"
  ],
  "hints": [
   "Var finns energin när fladdermusen hänger i källaren?",
   "Vilken av de två bilderna visar ett förråd som djuret alltid bär med sig?",
   "Läs sista meningen i andra stycket."
  ]
 },
 {
  "a": "DIFFUSION",
  "r": 20,
  "c": 4,
  "d": 0,
  "crosses": 2,
  "i": 69,
  "title": "Ett andetag utan luft",
  "reading": "Vid kanten av en isfri bäckfåra ser du en vanlig groda på botten. Den rör sig knappt. Du väntar på att den ska gå upp och hämta luft, men den ligger kvar.\n\nTidigare på dagen släppte ni en droppe blå färg i ett glas vatten. När ni rörde med en sked förde strömmen med sig färgen. I ett annat glas stod vattnet stilla. Även där spreds färgen långsamt. Läraren kallade spridningen genom molekylernas slumpmässiga rörelser för diffusion.\n\nTillbaka vid bäcken tänker du på grodans tunna, fuktiga hud. Halten av löst syre är högre i vattnet utanför än i blodet som kommer till huden. Syremolekyler passerar åt båda hållen, men fler tar sig in än ut.",
  "q": "Vilken process från glasförsöket förklarar hur syret passerar genom huden, även där vattnet intill grodan är stilla?",
  "why": "Genom diffusion kan syre passera grodans fuktiga hud. I kallt vatten behöver grodan mindre syre än när den är varm och aktiv.",
  "follow": "Vad händer med nettotransporten om koncentrationen blir lika på båda sidor?",
  "scene": "back",
  "alt": "En groda vilar på bäckens botten. Små punkter i vattnet är en modell av löst syre.",
  "ref": "flora4",
  "source": [
   "Info om djur",
   "https://infoomdjur.se/Svar/Temp_kyla_varme.html"
  ],
  "hints": [
   "Vad rör sig när vattnet som helhet står stilla?",
   "Jämför med glaset där ingen använde skeden.",
   "Leta efter lärarens namn på spridningen i det andra glaset."
  ]
 },
 {
  "a": "VINTERVILA",
  "r": 29,
  "c": 15,
  "d": 0,
  "crosses": 1,
  "i": 70,
  "title": "Fem tår i nysnön",
  "reading": "Efter en mild natt har någon lämnat spår i snön utanför ett gryt. Fem tår och långa klor. På viltkameran syns en grävling som nosar runt och sedan går in igen.\n\nI en bok läser du om två sätt att spara energi. Vid djup dvala kan kroppstemperaturen sjunka nästan ända till omgivningens temperatur. Vid vintervila sjunker den bara lite, även när djuret ligger stilla länge. I båda fallen kan djuret vakna ibland.\n\nPå nästa sida finns en kurva för en grävling. Under flera kalla veckor ligger den kvar i grytet. Temperaturen där inne är låg, men grävlingens kroppstemperatur sjunker bara några grader.",
  "q": "Vilket av bokens två begrepp passar bäst till grävlingens temperaturkurva?",
  "why": "Grävlingens vintervila är grundare än igelkottens dvala. Även djur i djup dvala kan vakna ibland. Skillnaden märks bland annat på hur mycket kroppstemperaturen sjunker.",
  "follow": "Varför räcker det inte att se ett djur vakna för att avgöra hur djupt det har sovit?",
  "scene": "sno",
  "alt": "En grävling med svartvita ansiktsband vid grytets öppning.",
  "ref": "flora5",
  "source": [
   "Land",
   "https://www.land.se/djur-natur/a/sana-har-sma-ligger-och-sover-nu"
  ],
  "hints": [
   "Skulle det räcka att veta att djuret vaknade en natt?",
   "Jämför hur mycket kroppstemperaturen sjunker i de båda fallen.",
   "Välj begreppet som beskriver den mindre temperatursänkningen."
  ]
 },
 {
  "a": "VÄRMEFÖRLUST",
  "r": 25,
  "c": 17,
  "d": 0,
  "crosses": 1,
  "i": 71,
  "title": "Sista ljuset i granen",
  "reading": "En kungsfågel blinkar till mellan barren. Längst ut finns gott om småkryp, men vinden ruskar grenen. Intill stammen är det lugnare. Snart går solen ner.",
  "q": "Hitta mat och nå nattkvisten med krafter kvar. Planera vägen genom tre granar.",
  "why": "En liten fågel har stor kroppsyta i förhållande till sin massa. I vinden ökar ofta dess värmeförlust. För att hålla temperaturen måste fågeln då omsätta mer energi.",
  "follow": "Vad händer med luften mellan fjädrarna när fågeln burrar upp sig?",
  "scene": "kotte",
  "alt": "En liten olivgrön kungsfågel med gul hjässa mellan granbarr.",
  "ref": "flora6",
  "source": [
   "Forskning & Framsteg",
   "https://fof-se.eu-central-1.linodeobjects.com/app/uploads/imports/files/sa_haller_faglarna_varmen_nar_det_ar_kallt.pdf#page=1"
  ],
  "hints": []
 },
 {
  "a": "POLLINERING",
  "r": 23,
  "c": 1,
  "d": 0,
  "crosses": 1,
  "i": 72,
  "title": "En ensam vårgäst",
  "reading": "En jordhumledrottning kryper fram ur marken efter vintern. I en sälg sitter gula hängen tätt på grenarna. När humlan flyger vidare har hon fått ett gult puder i pälsen.\n\nI din anteckningsbok har du ritat två händelser. På den första bilden hamnar ett pollenkorn på en blommas märke. Under den står det pollinering. På nästa bild har en hanlig könscell nått fram till en äggcell och smält samman med den. Den bilden har du kallat befruktning.\n\nHumlan landar nu på en annan sälg, den här gången med honblommor. I luppen ser du hur några gula korn från pälsen fastnar på ett märke. Sedan flyger humlan bort.",
  "q": "Vilken av händelserna i anteckningsboken har du faktiskt sett genom luppen?",
  "why": "Pollinering innebär att pollen överförs till märket hos en blomväxt. Först senare kan en könscell från pollenkornet förenas med en äggcell.",
  "follow": "Varför behöver humlan besöka två olika sälgar i berättelsen?",
  "scene": "bock",
  "alt": "En mörk humla med gula band och vit bakkropp intill ett sälghänge.",
  "ref": "flora7",
  "source": [
   "Naturskyddsföreningen",
   "https://tidaholm.naturskyddsforeningen.se/wp-content/uploads/sites/39/2015/11/Fj%C3%A4rilar-och-Humlor-i-Tr%C3%A4dg%C3%A5rden_Tidaholm.pdf#page=5"
  ],
  "hints": [
   "Vad fastnade på blomman?",
   "Såg du några könsceller smälta samman?",
   "Jämför det som syns i luppen med den första teckningen."
  ]
 },
 {
  "a": "LJUSBRIST",
  "r": 18,
  "c": 8,
  "d": 1,
  "crosses": 1,
  "i": 73,
  "title": "Två fönster i isen",
  "reading": "I januari sänker en forskare ner två genomskinliga flaskor under sjöisen. Hon har delat samma vattenprov med små växtplankton mellan dem. Över den ena flaskan ligger ett tjockt lager snö. Över den andra har hon borstat isen ren.\n\nI somras växte algerna långsamt på en solig plats. Då hjälpte det att tillföra fosfor. I protokollet skrev hon näringsbrist. I ett annat försök hjälpte mer belysning, trots att hon inte tillsatte någon näring. Där skrev hon ljusbrist.\n\nNu är temperaturen densamma i båda flaskorna. Fotosyntesen går långsammare under snön. När hon borstar bort snön ökar fotosyntesen även där. Hon har inte ändrat något i flaskan.",
  "q": "Vilken av förklaringarna i sommarens protokoll får stöd av det som hände när snön försvann?",
  "why": "Snön reflekterar och sprider solens strålar. Ljusbrist kan därför begränsa fotosyntesen under isen även när det finns gott om näring.",
  "follow": "Hur skulle du pröva din förklaring utan att ändra temperaturen?",
  "scene": "back",
  "alt": "Två likadana flaskor med lock hänger på samma djup under isen. Bara flaskan till höger har snö ovanför sig. Färre ljusstrålar når den.",
  "ref": "flora8",
  "source": [
   "Uppsala universitet",
   "https://uu.diva-portal.org/smash/get/diva2%3A2013965/FULLTEXT01.pdf#page=39"
  ],
  "hints": [
   "Vad ändrade forskaren ovanför flaskan?",
   "Tillförde hon fosfor när hon tog bort snön?",
   "Vilket sommarförsök liknar det som hände i januari?"
  ]
 },
 {
  "a": "JORDSTAM",
  "r": 22,
  "c": 2,
  "d": 1,
  "crosses": 1,
  "i": 74,
  "title": "En skog av små skott",
  "reading": "En gran har blåst omkull. Där rotvältan lyft mossan ser du tre gröna skott av blåbärsris. På markytan ser de ut som tre små buskar. Under mossan sitter de ihop.\n\nI fälthandboken finns en teckning av en rot som tar upp vatten och mineralämnen. Bredvid syns en jordstam. Den växer också under marken, men på teckningen har den knoppar som kan bli nya skott. Från undersidan växer tunna rötter.\n\nDu följer den vågräta delen mellan blåbärsskotten med fingret. Precis mitt emellan två skott känner du en liten knopp. Undertill hänger en tofs av tunna trådar.",
  "q": "Vilket ord i fälthandboken passar bäst på den vågräta del som binder ihop skotten?",
  "why": "En jordstam är en stam som växer under marken. Flera skott som ser ut som egna plantor kan tillhöra samma individ.",
  "follow": "Hur skulle du undersöka om två skott i ett blåbärsbestånd hör ihop?",
  "scene": "ved",
  "alt": "Tre gröna skott sitter ihop under marken. Mellan det första och andra skottet finns en liten knopp på ovansidan av den vågräta delen. Tunna rötter går nedåt.",
  "ref": "flora9",
  "source": [
   "SLU",
   "https://pub.epsilon.slu.se/33359/1/brunet-j-20240415.pdf#page=53"
  ],
  "hints": [
   "Båda delarna kan ligga under mark. Vad mer behöver du veta?",
   "Vad kan det bli av den lilla knoppen?",
   "Vilken av teckningarna visar både knoppar och rötter på samma del?"
  ]
 }
];

const ink="#243846",cream="#fff5ce",gold="#ffcb57",brown="#99573b",leaf="#789653";
const path=(d,c=ink,w=0)=>'<path d="'+d+'" '+(w?'fill="none" stroke="'+c+'" stroke-linecap="round" stroke-width="'+w+'"':'fill="'+c+'"')+'/>';
const oval=(x,y,r,s,c=ink)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+s+'" fill="'+c+'"/>';
const stroke=(d,c=ink,w=4)=>path(d,c,w);
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
const eye=(x,y)=>oval(x,y,7,7,ink)+oval(x+2,y-2,2,2,"white");
const leafShape=path("M0 0Q-25-25 5-45Q27-13 0 0",brown)+stroke("M0 4L4-35",gold,2);
const sprig=stroke("M-200 40L210-10","#674332",9)+repeat(31,i=>stroke("M"+(i*13-195)+" "+(40-i*1.6)+"l25 -28m-25 28l36 17",i%2?"#306658":"#43816c",5));
const art=[
 path("M-153 57L-173 27L-152 26L-170-16L-146-12L-149-54L-122-46L-119-85L-90-71L-71-111L-44-90L-11-116L5-95L47-104L52-78L91-83L82-52Q115-24 113 53Z","#543630")+oval(-22,27,125,55,"#bc7249")+repeat(15,i=>stroke("M"+(-117+i%5*41+Math.floor(i/5)*7)+" "+(-34+Math.floor(i/5)*35)+"l-13 -21",cream,5))+path("M48 53Q47-89 119-27L180 39Q153 76 48 53",cream)+oval(174,38,13,11)+oval(69,-25,19,21,brown)+eye(115,9),
 stroke("M73-19L133-96L168-110M82-19L165-77M20 5L-9 49L20 72M43 5L41 58L70 70M68 4L96 44L134 49M-83 9L25 81L104 80M25 81L97 107",ink,8)+repeat(8,i=>oval(-134+i*29,-7,26,23+Math.sin(i*.45)*19,i%2?ink:"#435671"))+oval(94,-13,41,38)+oval(110,-23,6,6,cream),
 [-1,1].map(m=>'<g transform="scale('+m+' 1)">'+path("M0 22Q27-103 164-116Q136-96 143-24Q149 5 102 13Q144 64 68 109L61 94Q1 104 0 22","#b29526")+path("M4 20Q30-95 154-110Q131-82 139-22Q144 3 92 11Q135 62 69 102L61 89Q10 99 4 20","#f5eb62")+stroke("M4 22L148-102M4 22L93 11M4 22L65 92","#c8b635",2)+oval(70,-24,7,7,"#da7534")+oval(54,48,6,6,"#da7534")+'</g>').join("")+oval(0,16,6,61)+stroke("M0-29L23-65M0-29L-23-65"),
 stroke("M-195-102H195","#736355",18)+stroke("M-32-106L-4-48L25-106",ink,8)+path("M0-91Q128-37 38 94L16 68L0 99L-21 68L-38 94Q-123-46 0-91")+path("M0-91L74-26L20 44L-65-43","#485362")+oval(0,59,39,33,brown)+path("M-38 45L-40 114L-12 75M38 45L40 114L12 75",brown)+stroke("M-24 58l12 4M24 58l-12 4"),
 repeat(27,i=>oval(Math.sin(i*18)*205,Math.cos(i*13)*101,4,4,cream))+oval(-12,10,124,62,"#66774a")+oval(-81,23,74,57,"#839657")+stroke("M-128 25L-44 70H-165M52 24L94 78H147","#4c613f",14)+oval(89,-5,74,45,"#97a15e")+oval(88,-45,23,21,"#a4b559")+eye(94,-48)+stroke("M86-19L61 2L19-22","#513f30",14)+stroke("M86 14L160 6"),
 oval(-50,8,133,78,"#63717a")+path("M-20 38L7-64Q78-92 119-30L194 34L149 65L52 48Z",cream)+path("M18-60L77-44L175 46L139 41L42 2Z")+oval(23,-55,23,22)+oval(179,38,17,13)+oval(94,-3,6,6,cream)+stroke("M-120 44L-139 82M-31 45L-18 83",ink,25),
 path("M-44 26L-184 68L-166 34L-50-8")+oval(0,0,108,77,"#d4c994")+oval(72,-30,65,56,"#979d57")+path("M22-51Q70-133 121-60L103-66L48-51")+path("M38-67Q75-106 111-71L73-73",gold)+eye(99,-33)+path("M133-31L179-24L130-19M28-19Q-54-67-147 29Q-35 42 28-19","#485545")+stroke("M-48-28L-29 6M-77-19L-65 14",cream,8)+stroke("M17 68L24 92M-22 60L-15 93",ink,5),
 stroke("M131 120L145-84",brown,8)+repeat(15,i=>oval(141+Math.cos(i*8)*14,i*6-87,11,12,gold))+oval(-35,14,100,55)+oval(-111,15,32,41,cream)+stroke("M-69-27L-69 56M15-28L15 51",gold,23)+oval(60,12,39,36)+oval(74,0,5,5,cream)+stroke("M69-12L99-47M79 29L120 8M3 42L30 86M-33 42L-35 88",ink,5)+path("M14-12Q-157-56-98-99Q-53-129 14-12","#ebffff"),
 "", ""
];
// Cross sections have exact counts and positions. They are independent of the arcade sprites.
function section(content){
 return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">'+content+'</svg>');
}
function bilberry(){
 const ground=path("M0 0H640V400H0Z","#e2edf0")+path("M0 80L172 120L255 88L382 130L485 95L640 102V230H0Z","#c9dae4")+
 path("M0 181L151 186L245 176L441 183L594 176L640 185V400H0Z","#6e4835")+
 path("M0 240L140 259L230 238L455 268L640 224V400H0Z","#533629")+
 repeat(52,i=>oval(18+i*139%610,220+i*51%174,4+i%7,2+i%4,i%2?"#815c43":"#946449"))+
 path("M0 165Q40 150 62 171T140 166L241 157L337 167L391 151L430 170L548 155L640 169V189L506 182L350 197L216 183L50 199L0 191Z","#647844")+
 path("M0 153L51 157L109 171L145 150L232 147L291 155L326 168L381 138L452 163L510 159L570 144L640 153V168L555 161L503 172L436 176L383 154L339 176L231 160L129 179L73 169L0 168Z","#fffffa");
 const roots=repeat(5,j=>'<g transform="translate('+[99,214,321,418,535][j]+' '+[242,239,246,243,232][j]+')">'+
 stroke("M0 0L-10 37L-34 65L-40 110M-10 37L14 94L3 126M-33 65L-62 72L-75 91M1 0L35 55L31 83L52 102M35 55L64 74M-39 94L-53 108M8 80L-6 102","#d2a279",3)+
 stroke("M-40 104L-33 131M33 83L23 103M53 101L67 113M15 94L23 113M-56 73L-65 96","#e2b68a",1.8)+'</g>');
 const stems=repeat(3,j=>'<g transform="translate('+[99,321,535][j]+' '+[242,246,232][j]+')">'+
 stroke("M0 0L-4-40L4-86L-7-126L9-171L5-199M-7-126L-48-150L-61-182M4-86L37-113L52-158M9-170L30-187","#415c34",10)+
 stroke("M-2-56L6-85L-5-126L11-170L7-198M-3-126L-46-151L-59-181M5-85L39-112L54-158","#91a63f",4)+
 stroke("M0 0L-4-40L0-63","#bc854d",11)+
 path("M-61-178Q-75-185-66-197Q-51-192-61-178M52-155Q42-166 58-175Q64-163 52-155M5-196Q-5-208 4-217Q18-206 5-196M29-185Q29-197 43-199Q43-187 29-185","#91512f")+'</g>');
 const stem="M50 248L100 242Q169 231 214 239L321 246L416 243L535 232L584 236";
 return section(ground+roots+stems+stroke(stem,"#a96536",19)+stroke(stem,"#d89d56",12)+stroke("M58 243L103 237Q170 226 214 234L317 241L420 238L539 227","#efc078",3)+
 path("M201 236Q197 212 213 199Q233 218 220 236Z","#c97a3b")+path("M208 228L214 200L220 220Z","#f8d087")+path("M199 221L213 232L226 218L224 236L204 238Z","#905334")+
 stroke("M201 233L201 246M224 232L224 246M411 235L414 251M525 225L527 239","#865132",3));
}
function underIce(){
 const bottle='<path d="M-25-73L-25-50Q-55-43-55-20V68Q-55 80-44 80H44Q55 80 55 68V-20Q55-43 25-50V-73Z" fill="#deffff" fill-opacity=".24" stroke="#f7fffe" stroke-width="5"/>'+
 path("M-31-83H31V-66H-31Z","#2e4654")+stroke("M-26-79H26","#79909e",3)+
 repeat(14,j=>'<g transform="translate('+(Math.sin(j*14)*38)+' '+(19+Math.cos(j*7)*47)+') rotate('+(37*j)+')">'+oval(0,0,6,9,"#274f37")+oval(-1,-1,3,6,"#9ab560")+'</g>');
 return section(path("M0 0H640V400H0Z","#e1edf4")+path("M0 102H640V400H0Z","#43758a")+
 path("M0 100L300 100L505 400H0Z","#659eaa")+
 path("M0 66H640V108L328 112L170 105L0 109Z","#94bccf")+path("M0 67H640V76L155 74L0 79Z","#c6e7ec")+
 path("M307 67Q334 23 411 28Q524 1 640 18V67Z","#fffefa")+
 repeat(2,k=>'<g transform="translate('+(164+312*k)+' 0)">'+
 repeat(k?2:6,j=>stroke("M"+(j*38-(k?30:99))+" 117l32 236",k?"#6294a2":"#9ac8c5",4))+
 stroke("M0 108V186","#233c4b",3)+'<g transform="translate(0 257)">'+bottle+'</g></g>')+
 path("M0 375L77 361L201 378L309 364L445 380L555 359L640 371V400H0Z","#355468"));
}
function picture(i){
 if(i===9)return bilberry();
 if(i===8)return underIce();
 if(i===4)return section(path("M0 0H640V400H0Z","#a0c4cf")+path("M0 75L325 60L640 74V400H0Z","#477c89")+stroke("M0 76Q100 64 201 70T420 66T640 75","#effcfa",6)+path("M0 320L120 285L274 305L439 296L640 273V400H0Z","#6a6354")+repeat(26,j=>oval(j*137%682,315+j*47%90,24+j%31,19+j%11,["#8d846d","#afa68c","#564f4a"][j%3]))+'<g transform="translate(316 225)">'+art[4]+'</g>');
 return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#83adb9"/><stop offset="1" stop-color="#f6eee0"/></linearGradient></defs><rect width="640" height="400" fill="url(#sky)"/><circle cx="498" cy="84" r="52" fill="#fff3cd"/>'+repeat(20,j=>path("M"+(j*36-20)+" 300l10 -"+(165+58*Math.cos(j*31))+"l9 237","#94aca5"))+path("M0 248Q184 212 314 255T640 215V400H0Z","#eef7f9")+'<g transform="translate(320 200)">'+(i===6?'<g transform="translate(0 96)">'+sprig+'</g>':"")+(i===0?repeat(12,j=>'<g transform="translate('+(j*45-250)+' 101) rotate('+j*43+')">'+leafShape+'</g>'):"")+art[i]+'</g></svg>');
}
const games={},lead={},refs={};
for(const [j,x] of rows.entries()){
 const play=!x.hints.length;
 if(play){games[x.a]={name:x.title};lead[x.a]=x.q;x.storyText=x.reading;}
 refs[x.ref]=x.source;
 const id=68+j,starts={"68":0,"69":0,"70":55.78,"71":45.45,"72":51.97,"74":0};
 if(id in starts){x[play?"storyClip":"narrationClip"]="assets/r41/"+id+".mp3";x.questionAt=starts[id]}
 DATA.clues.push({...x,img:picture(j),frost:true,snow:play,kind:play?"Spel":"Biologi"});
 DATA.crossings+=x.crosses;
}
DATA.height=30;
FIELD.routes.vinterliv={name:"Vinterliv",steps:rows.map((x,j)=>69+j),notes:[]};
FIELD.routes.arkad.steps.push(69,70,75);
FIELD.routes.arkad.info="Tio spel";

const dialog=document.createElement("dialog");
dialog.id="frost";dialog.setAttribute("aria-labelledby","ftitle");
dialog.innerHTML='<header><b id="ftitle"></b><button aria-label="Stäng spelet" type="button">Stäng</button></header><main></main>';
document.body.append(dialog);
const css=document.createElement("style");
css.textContent='#frost{background:#123a42;color:#f5fbf4;border:none;border-radius:22px;width:min(610px,96vw);max-width:96vw;max-height:94dvh;padding:0;margin:auto;overflow:auto;box-shadow:0 12px 70px #001c2e55;font:16px/1.35 system-ui}#frost::backdrop{background:#072537bc}#frost header,#frost .fbar{display:flex;align-items:center;justify-content:space-between;gap:8px}#frost header{padding:10px 16px;background:#0c2d35}#frost main{padding:14px clamp(12px,4vw,25px) 20px;display:grid;gap:12px}#frost button{background:#ffe5a6;color:#173338;border:0;border-radius:13px;font:650 15px system-ui;min-height:44px;padding:8px 12px;cursor:pointer;touch-action:manipulation}#frost button:focus-visible,#frost button:hover{outline:3px solid white;outline-offset:1px}#frost header button,#frost .minor{background:#ffffff16;color:white}#frost p{font:inherit;margin:0;color:inherit}#frost .fbar{color:#ffdc91;font-weight:700;font-size:15px}#frost .factions{display:flex;gap:9px;flex-wrap:wrap}#frost .factions button{flex:1}#frost svg{width:100%;display:block;border-radius:15px}#frost .fmap{display:grid;gap:5px;width:min(100%,45vh);margin:auto}#frost .fmap>*{display:grid;place-items:center;aspect-ratio:1;border-radius:10px;background:#305962;font:bold clamp(14px,4vw,19px) system-ui;color:#fff4ce;min-height:0;padding:0}#frost .fmap button{background:#c9e8dc;color:#163940;box-shadow:inset 0 0 0 2px #fff8}#frost .fmap .wind{background:repeating-linear-gradient(145deg,#30576a 0 5px,#416c80 5px 8px);color:white}#frost .fmap button.wind{background:#ffdfab;color:#18323f}#frost .fmap .here{background:#f5ce70;color:#16383b}#frost strong{color:#ffe09f}#frost .fend{font:bold clamp(22px,6vw,34px) Georgia;overflow-wrap:anywhere}#frost .forecast{display:flex;gap:6px}#frost .forecast span{flex:1;text-align:center;padding:11px 1px;border-radius:9px;background:#2e565d}#frost .forecast .now{background:#ffdb91;color:#18323f}#frost .forecast .past{opacity:.55}#frost .fmap button:hover{outline-color:#fcdc90}#frost .fmap svg{border-radius:0}#frost header b{font:700 clamp(16px,4vw,20px) Georgia}#frost .fbar button{font-size:13px}#frost .fhero{max-height:25vh}';
document.head.append(css);
const main=dialog.querySelector("main");
let back,keys={};
dialog.querySelector("button").onclick=()=>dialog.close();
dialog.onclose=()=>{if(!dialog.open){const cb=back;back=null;keys={};cb?.()}};
dialog.onkeydown=e=>{if(keys[e.key]){e.preventDefault();if(!e.repeat)keys[e.key]()}};
const svg=(d,b="0 0 540 155")=>'<svg class="fhero" viewBox="'+b+'" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+d+'</svg>';
function openGame(key,level,save,win,returnTo){
 back=returnTo;window.dispatchEvent(new Event("winter-arcade-open"));
 const id=rows.findIndex(x=>x.a===key),x=rows[id];
 dialog.querySelector("b").textContent=x.title;
 dialog.showModal();
 let view,controls;
 function paint(html,actions=[],shortcuts={}){
  keys=shortcuts;
  main.innerHTML='<div class="fbar"><span>Bana '+(level+1)+' av 3</span><button class="minor">Börja om banan</button></div>'+html+'<div class="factions"></div>';
  main.querySelector("button").onclick=start;
  controls=main.lastElementChild;
  actions.forEach(([label,fn],j)=>{const b=document.createElement("button");b.textContent=label;b.onclick=fn;controls.append(b);keys[j+1]=fn});
  view=main.querySelector(".fbar span");view.tabIndex=-1;view.focus({preventScroll:true});dialog.scrollTop=0;
 }
 function end(ok,msg){
  const done=ok&&level===2;
  if(done)win();else if(ok)save(level+1);
  paint('<p role="status">'+msg+'</p>'+(done?'<strong class="fend">'+key+'</strong><p>'+x.why+'</p>':""),[[done?"Till ordet":ok?"Nästa bana":"Försök igen",()=>{if(done)dialog.close();else{if(ok)level++;start()}}]]);
  main.querySelector("button").hidden=true;controls.firstChild.focus({preventScroll:true});
 }
 function hedgehog(){
  const [food,cold,need]=[[[5,2,4],10,1],[[3,6,2,5],14,2],[[5,3,7,2,6],18,3]][level];
  let e=2,l=0,t=0;
  function turn(){
   const cost=cold-2*l;
   if(t===food.length)return end(l>=need&&e>cost,"Du samlade "+e+" energipoäng. Vintern kostade "+cost+". "+(l<need?"Boet saknade torra löv. Välj löv när det finns lite mat.":e<=cost?"Du behöver minst en poäng kvar till våren. Spara de bästa matkvällarna.":"Igelkotten klarade vintern med "+(e-cost)+" poäng kvar."));
   paint(svg('<rect width="540" height="155" fill="#bdd5ce"/>'+oval(270,166,390,60,"#efeee1")+'<g transform="translate(165 83) scale(.52)">'+art[0]+'</g>'+repeat(l*7,j=>'<g transform="translate('+(325+j%7*25)+' '+(132-26*Math.floor(j/7))+') rotate('+(j%3*40-30)+')">'+leafShape+'</g>'))+
   '<div class="fbar">Energi '+e+' · Löv '+l+' av minst '+need+'</div><p>Välj mat eller ett knippe löv varje kväll. Varje knippe sänker vinterns kostnad med 2. Du behöver minst en poäng kvar till våren.</p><p>Mat per kväll · i kväll är markerad</p><div class="forecast">'+food.map((v,j)=>'<span class="'+(j===t?"now":j<t?"past":"")+'">'+v+'</span>').join("")+'</div><p>Vintern kostar nu <strong>'+cost+'</strong> poäng i spelmodellen.</p>',[["Mat +"+food[t],()=>{e+=food[t++];turn()}],["Löv +1",()=>{l++;t++;turn()}]]);
  }turn()
 }
 function spring(){
  const [goal,wind,safe]=[[7,[0,0,0],[0,2,5,7]],[10,[1,-1,0,1],[0,3,4,5,7,10]],[13,[-1,1,-1,1,0],[0,1,2,4,6,7,8,10,13]]][level];
  let pos=0,t=0;
  const label=w=>w>0?"→ +1":w<0?"← −1":"0";
  const effect=w=>w>0?"Medvind → Du flyttas ett steg extra åt höger.":w<0?"Motvind ← Du flyttas ett steg tillbaka åt vänster.":"Vindstilla. Du landar precis där hoppet slutar.";
  function jump(n){
   pos+=n+wind[t++];
   if(!safe.includes(pos))return end(false,"Du hamnade på "+pos+". Sikta på en vit snöbrygga. "+effect(wind[t-1]));
   if(pos===goal||t===wind.length)return end(pos===goal,pos===goal?"Du nådde andra sidan på "+t+" språng.":"Sprången tog slut. Titta på vindarna för hela vägen.");
   draw();
  }
  function draw(){
   const dx=496/goal;
   paint('<p>Nå ruta '+goal+' på högst '+wind.length+' hopp. Landa på vita snöbryggor. Välj hopplängd och räkna med vinden.</p>'+
    svg('<defs><linearGradient id="frostshine" x2="0" y2="1"><stop stop-color="#18647c"/><stop offset="1" stop-color="#11324c"/></linearGradient></defs><rect width="540" height="155" rx="13" fill="url(#frostshine)"/><path d="M0 62L70 21 109 51 216 12 350 82 465 42 540 68V107H0Z" fill="#8dcfe0" opacity=".23"/>'+repeat(goal+1,j=>{let a=22+dx*j;return (safe.includes(j)?path("M"+(a-dx*.43)+" 84h"+dx*.86+"l-6 21h-"+dx*.57+"Z","#edffff"):"")+'<text x="'+a+'" y="139" fill="white" text-anchor="middle" font-size="21">'+j+'</text>'})+'<g transform="translate('+(22+dx*pos)+' 63) scale(.22)">'+art[1]+'</g>')+
    '<div class="jumpInfo" aria-live="polite"><div>Du står på <b>ruta '+pos+'</b>.</div><div><b>Vind just nu</b> · '+effect(wind[t])+'</div></div><div class="forecast jumpWind">'+wind.map((w,j)=>'<span class="'+(j===t?"now":j<t?"past":"")+'"><small>'+(j===t?'Nu':'Hopp '+(j+1))+'</small><b>'+label(w)+'</b></span>').join("")+'</div>',[1,2,3].map(n=>["Hoppa "+n,()=>jump(n)]));
  }draw()
 }
 function bird(){
  const [map,energy,need]=[[[".b.","w.w",".bN"],6,2],[[".wb.","b#w.",".wbw","..wN"],7,2],[[".b#b.","ww#w.",".b.wb","w.w..",".b..N"],9,4]][level];
  const n=map.length,board=map.join("").split("");
  let p=0,e=energy,count=0;
  function move(j){
   e-=board[j]==="w"?3:1;
   if(e<0)return end(false,"Krafterna tog slut. Försök först nå ett småkryp i lä.");
   if(board[j]==="b"){count++;e+=2;board[j]="."}
   p=j;
   if(board[j]==="N")return end(count>=need&&e>0,count<need?"Du behöver fånga fler småkryp före natten.":e===0?"Du behöver minst en poäng kvar.":"I lä på nattkvisten! Du har "+e+" energipoäng kvar.");
   if(!e)return end(false,"Krafterna tog slut. Ett steg i lä kostar en poäng, ett i vind kostar tre. Var kan du nå mat i lä?");
   draw()
  }
  function draw(){
   const dirs={ArrowLeft:-1,ArrowRight:1,ArrowUp:-n,ArrowDown:n};
   paint('<div class="fbar">Energi '+e+' · Småkryp '+count+' av '+need+'</div><p>Fånga minst '+need+' småkryp. Nå N med energi kvar. Tryck på en ljus grannruta eller använd piltangenterna.</p><div class="fmap" style="grid-template-columns:repeat('+n+',1fr)"></div><p>I lä −1 · Vind ≋ −3 · Småkryp ger +2 efter steget. Grenar spärrar vägen. Poängen är en spelmodell.</p>');
   const field=main.querySelector(".fmap");
   board.forEach((v,j)=>{
    const near=Math.abs(j%n-p%n)+Math.abs(Math.floor(j/n)-Math.floor(p/n))===1&&v!=="#";
    const cell=document.createElement(near?"button":"span");
    cell.className=j===p?"here":v==="w"?"wind":"";
    cell.innerHTML=j===p?svg(art[6],"-195 -150 390 300"):v==="b"?svg(oval(0,0,42,63)+stroke("M-61-50L60 50M-60 50L60-50M-74 0H74",ink,11)+oval(0,-60,26,26),"-120 -120 240 240"):({w:"≋",N:"N","#":"╳",".":"·"})[v];
    cell.setAttribute("aria-label",j===p?"Kungsfågel":({b:"Småkryp",w:"Vind",N:"Nattkvist","#":"Gren",".":"Lä"})[v]+" rad "+(1+Math.floor(j/n))+" kolumn "+(1+j%n));
    if(near){cell.onclick=()=>move(j);keys[Object.keys(dirs).find(k=>dirs[k]===j-p)]=cell.onclick}
    field.append(cell);
   });
  }draw()
 }
 function start(){(id===0?hedgehog:id===1?spring:bird)()}
 start()
}
return {games,lead,refs,open:openGame,close(){if(dialog.open){back=null;dialog.close()}}};
})();
