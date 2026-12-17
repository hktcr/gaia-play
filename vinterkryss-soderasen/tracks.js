"use strict";
(()=>{
const source="https://www.nrm.se/fakta-om-naturen/djur/daggdjur/spar-efter-daggdjur/djurspar-i-sno";
const sheets="https://www.nrm.se/download/18.18606fa18b69f48d7318f/1698310523419/Artbingo%20Sp%C3%A5r%20i%20sn%C3%B6%20-%20sp%C3%A5rbilder%20f%C3%B6r%20utskrift.pdf";
const key="FOTSPÅREN", def=DATA.clues.find(x=>x.i===41&&x.d===1&&x.a==="OSÄKERHET");
if(!def||!globalThis.WinterPuzzles)return;
def.a=key;
const story="På stigen vid Skärån har det snöat under natten. Några spår kommer från skogen, andra från bäckkanten. På ett foto ser två spår nästan likadana ut, tills du lägger märke till hur stora de är och hur avtrycken ligger. Du breder ut bilderna på rastbordet och undersöker dem.";
Object.assign(def,{title:"Vem gick här?",reading:story,storyText:story,q:"Para ihop djuren med deras spår i snön.",ask:"Para ihop djuren med deras spår i snön.",short:"Para ihop djuren med deras spår i snön.",why:"I spelet kände du till vilka djur som kunde ha gått här. Ute behöver du ofta flera avtryck, en skala och mer än ett kännetecken för att veta säkert.",hint:"Börja med att jämföra hela spårföljden, inte bara ett avtryck.",hints:["Börja med att jämföra hela spårföljden, inte bara ett avtryck.","Öppna spårnyckeln och jämför form, storlek och avtryckens placering."],follow:"Vilka fler detaljer skulle du vilja se för att avgöra vem som lämnat ett spår i verklig snö?",kind:"Spel"});
for(const k of ["narrationClip","storyClip","supportClip","clip"]) delete def[k];
const back="#e8f0ee",light="#f7faf6",pine="#34594d",ink="#233f3a",ground="#cfdfda",rust="#b6583d",tan="#905b48",brown="#765648",gray="#726e64",accent="#dfe4cf";
const E=(x,y,rx,ry,c=ink)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'"/>';
const P=(d,c=ink)=>'<path d="'+d+'" fill="'+c+'"/>';
const L=(d,c=ink,w=3)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const eye=(x,y)=>E(x,y,2,2,ink);
const snow=P("M0 64Q42 55 95 64T180 63V100H0Z",light)+L("M9 85H66M106 87H172",ground,1);
const critter={
 hare:E(87,63,38,19,tan)+E(57,66,8,7,"#fbf2e3")+E(116,56,17,14,brown)+P("M112 47Q99 18 105 13Q112 10 119 43L122 46Q117 19 124 17Q131 18 132 48",tan)+P("M104 15L107 25L111 21L109 13ZM122 18L125 27L130 25L128 18Z",ink)+E(91,77,24,6,brown)+E(126,76,15,4,tan)+eye(123,54),
 squirrel:P("M75 68Q30 77 30 43Q29 19 52 15Q78 12 74 31Q73 43 57 42Q37 42 46 58Q53 68 75 58Z",rust)+E(87,63,27,17,rust)+E(109,52,15,13,rust)+P("M100 48L103 27L110 42L115 30L118 49Z",brown)+E(101,65,12,10,"#f1ddc2")+E(79,78,15,5,brown)+E(110,75,13,3,tan)+eye(115,50),
 fox:P("M69 62Q43 48 10 70Q39 81 72 71",rust)+P("M10 70L32 62L34 77Z",light)+E(92,59,35,14,rust)+P("M117 54L120 33L130 47L140 36L141 52L162 60L145 66L128 63Z",rust)+P("M129 59L157 60L145 66L134 64Z",light)+L("M80 66L75 81H68M107 67L109 81H119",ink,5)+eye(142,54),
 roe:E(91,56,38,15,tan)+E(57,58,9,10,"#f8e9d8")+P("M110 57L115 42L121 27L132 30L143 36L140 42L126 39L123 61Z",tan)+P("M125 31Q111 19 112 18Q118 15 128 29M132 31Q139 19 145 22Q146 26 137 34",brown)+L("M70 63L66 82M83 64L83 82M109 65L113 82M117 63L120 79",brown,3)+eye(135,34),
 boar:P("M49 61Q47 37 78 35Q115 34 134 50L152 57L150 66L127 69Q110 77 74 74Q55 71 49 61Z",ink)+P("M107 49L111 35L122 49Z",brown)+L("M57 54Q40 48 46 42M69 69V83M93 70V83M119 68V83M130 66L135 80",ink,4)+E(143,60,8,4,gray)+eye(128,54),
 moose:E(82,51,40,16,brown)+P("M96 53L107 35L116 25L128 28L143 37L145 46L134 50L118 46L113 63Z",brown)+P("M112 47L124 48L119 62Z",ink)+L("M67 59L61 83M76 60L77 83M103 60L106 83M112 59L121 82",brown,4)+L("M120 32L110 18L92 14M111 20L114 10M105 17L103 7M99 16L90 9M128 30L138 18L153 13M139 19L137 10M146 15L148 6M151 14L160 9",tan,3.8)+eye(130,34),
 badger:E(84,65,39,16,gray)+P("M111 52Q120 44 131 53L153 64L144 72L114 72Z",light)+P("M118 51L147 63L151 67L144 70L116 58Z",ink)+E(120,51,6,6,gray)+E(119,51,3,3,light)+E(150,66,4,3,ink)+L("M68 74L63 83M101 74L98 83M114 73L114 82",ink,5)+E(48,67,11,6,gray)+eye(135,62),
 mallard:E(87,69,39,15,"#97968b")+P("M65 70L42 61L51 75L72 78Z",gray)+P("M104 70L110 51L119 48L126 56L119 75Z",tan)+E(120,46,15,14,"#306254")+L("M107 56L120 59",light,3)+P("M132 44L148 49L148 54L131 52Z","#e1a648")+P("M69 63L101 68L84 77L63 73Z","#526288")+L("M91 82L95 87L106 87", "#b57742",3)+eye(128,43)
};
function animal(k){return '<svg viewBox="0 0 180 96" aria-hidden="true"><rect width="180" height="96" fill="'+back+'"/><path d="M0 57L20 34L43 57L55 41L76 59L102 41L124 55L148 31L180 55V82H0Z" fill="'+ground+'"/>'+snow+critter[k]+'</svg>'}
const tracks={
 crow:["Kråka","Tre långa tår pekar framåt och en bakåt. Mellan tårna syns snö.","Leta efter en lång baktå och tre smala framtår utan simhud. Flera kråkfåglar kan lämna liknande spår."],
 otter:["Utter","Fem tår i en båge med korta klomärken och svaga avtryck efter simhud.","Titta efter en bred tass med fem tår i båge. Ibland syns också simhuden i snön. Jämför med grävlingens långa klor."],
 hare:["Fälthare","Fyra i varje hopp. Två långa bakfotsavtryck ligger bredvid varandra framför de mindre, som ofta hamnar snett bakom varandra. Pilen visar djurets riktning.","Bakfötter ungefär 8 cm i exemplet. Jämför deras storlek och de mindre framtassarnas läge med ekorren."],
 squirrel:["Ekorre","Fyra tydliga avtryck per hopp. De två större bakfötterna har långa tår. De små framtassarna hamnar bakom och ganska nära varandra.","Bakfötterna är ungefär 5 cm i exemplet. Tydliga tår kan synas. Såväl hare som ekorre kan lämna fyrgrupper."],
 fox:["Rödräv","Ett avlångt tassavtryck med fyra tår, en trampdyna och små klomärken. I trav kan avtrycken bilda en smal rad.","Avtrycket är ungefär 5 till 7 cm här. Ett enstaka avtryck kan likna en hunds. Spårlöpan ger mer att jämföra."],
 badger:["Grävling","En bred framtass med fem tår i en rad och klomärken en bit framför tårna.","De långa märkena framför fem tår är viktiga. Grävlingen kan gå ut under milda perioder på vintern."],
 roe:["Rådjur","Ett litet, smalt, spetsigt klövavtryck. Två huvudhalvor syns. Inga tydliga märken från lättklövarna i detta exempel.","Avtrycket är ungefär 4 till 5 cm här. I djup snö kan även lättklövarna lämna märken. Rådjur och små hjortar kan vara svåra att skilja åt."],
 boar:["Vildsvin","Två ganska breda klövhalvor och två mindre avtryck bakom. De mindre sitter brett isär, utanför huvudavtryckets sidor.","Titta särskilt på hur de bakre lättklövarna sitter. De syns bättre i mjukt underlag. Ett ofullständigt spår kan vara svårt att bestämma."],
 moose:["Älg","Två stora klövhalvor. I exemplet är avtrycket ungefär 14 cm långt och 12 cm brett.","Jämför med rådjur med linjalen, inte bara formen. En vuxen älg lämnar i regel mycket större avtryck än ett rådjur."],
 mallard:["Gräsand","Tre långa tår pekar framåt och simhuden syns som en sammanhängande yta mellan dem.","Simhuden skiljer det här från tass- och klövspår. Liknande spår förekommer hos andra änder."]
};
const hoof=(spread=0,dew=false)=>P("M-2 -18Q-13 -13 -14 5Q-13 15 -6 15Q-2 14 -2 6Z")+P("M2 -18Q13 -13 14 5Q13 15 6 15Q2 14 2 6Z")+(dew?E(-16-spread,18,3.8,4.6)+E(16+spread,18,3.8,4.6):"");
const at=(x,y,r,p,s=1)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+s+')">'+p+'</g>';
const pair=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const toes=(n,spread,curve,claw)=>pair(n,i=>{
 const j=i-(n-1)/2;
 return at(j*spread,Math.abs(j)**2*curve,j*10,E(0,0,spread*.41,spread*.62)+P('M-.85 -3Q-.6 -'+(4+claw)+' .5 -'+(4.5+claw)+'L.9 -3Z'))
});
const hop=hare=>[[74,24,1],[106,24,1],[82,51,0],[97,hare?63:51,0]].map(([x,y,r])=>
 at(x,y,(x<90?-1:1)*(r?9:5),hare?
 P('M-4 -9Q-3 -14 2 -12Q6 -8 5 1L4 10Q3 16 -1 16Q-5 15 -5 5Z')+at(0,-12,0,toes(4,2.7,.8,0)):
 E(0,4,4,r?7:4)+at(0,-5,0,toes(r?5:4,3.55,.65,.5)),r?1:hare?.57:.77)
).join('')+L('M136 53V21M132 26L136 21L140 26',pine,1.5);
const foxPrint=P('M-8 9Q-8 5 -4 3Q0 -2 4 3Q10 6 8 10Q5 12 0 10Q-5 12 -8 9Z')+at(0,-7,0,toes(4,5.6,2.6,.6));
const style={
 hare:hop(true),squirrel:hop(false),
 fox:at(86,19,4,foxPrint)+at(94,53,-3,foxPrint),
 badger:at(90,35,-6,P('M-14 3Q-7 -1 5 0Q15 0 14 6Q10 11 1 11Q-12 11 -14 3Z')+E(-6,13,3,2)+at(0,-6,0,toes(5,6.1,.48,6))),
 roe:at(90,34,4,hoof(),.55),boar:at(90,30,-5,hoof(1,true),.78),
 moose:at(90,35,3,hoof(),1.7),
 mallard:at(90,36,-9,P('M-2 12L-17 -12Q-6 -4 0 -19Q5 -6 15 -13L2 12Z','#739599')+L('M1 12L0 -19M1 10L-17 -13M1 10L16 -14M1 10L-2 15',ink,2.1)),
 crow:at(90,37,8,L('M-1 1L-14 -10M0 1L0 -16M1 0L12 -11M0 1L-3 11',ink,2.15)+E(0,1,2.6,2.8)+L('M-14 -10l-2 -2M0 -16v-2M12 -11l2 -2M-3 11l-1 2',ink,1)),
 otter:at(90,34,-8,P('M-13 0Q-8 -2 -6 -9Q0 -7 5 -10L14 -2L9 6L-7 7Z','#71979c')+at(0,-9,0,toes(5,6.4,1.9,.4))+P('M-11 5Q-5 0 2 0Q13 1 11 8Q6 13 -4 11Q-12 10 -11 5Z')+E(-6,13,3,2))
};
function print(k){
 const stamp=style[k].replaceAll(ink,'#294559');
 return '<svg viewBox="0 0 180 90" role="img" aria-label="'+tracks[k][1]+'"><rect width="180" height="90" rx="8" fill="#e1eff4"/><path d="M0 13Q60 30 180 4V0H0M0 70Q100 56 180 71V90H0" fill="#f3f9f9"/>'+
 pair(60,i=>E((i*73)%180,(i*31)%89,.4+i%3*.38,.7,i%3?'#fff':'#c6dde6'))+
 '<g transform="translate(.5 1.4)">'+stamp.replaceAll('#294559','#fff')+'</g><g transform="translate(-.6 -.8)">'+stamp.replaceAll('#294559','#809faf')+'</g>'+stamp+
 '<path d="M12 78H52M12 74V82M32 75V81M52 74V82" stroke="'+pine+'" stroke-width="1.5"/><text x="58" y="81" font-size="9" font-family="system-ui" fill="'+pine+'">10 cm</text></svg>';
}
def.img="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(print("hare").replace("<svg ","<svg xmlns=\"http://www.w3.org/2000/svg\" "));
def.alt="En schematisk bild av en grupp med fyra avtryck efter ett djur som skuttat i snön. Längst fram ligger två långa avtryck bredvid varandra. En pil visar riktningen och en skalstreckslinje visar tio centimeter.";
const application=DATA.clues.find(x=>x.i===56&&x.d===1&&x.a==="HARE");
if(application)application.follow="Jämför fyrgrupperna i Vem gick här? (41 lodrätt). Vilken detalj i dina avtryck talar mest för hare, och varför är spåret inte ett säkert artbevis?";
const deer=DATA.clues.find(x=>x.i===16&&x.d===0&&x.a==="RÅDJUR");
if(deer)deer.follow="I 41 lodrätt fick du jämföra klövspår med hjälp av en skala. Här ser du båda djuren. Vilket kännetecken på bakdelen hjälper dig att skilja dem åt, men syns inte i ett klövspår?";
const groups=[["hare","squirrel","fox","mallard"],["roe","boar","moose","badger"],["otter","mallard","crow","badger"]];
const random=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const node=(tag,id)=>{const n=document.createElement(tag);if(id)n.id=id;return n};
const css=node("style");css.textContent=`
#tracks-game{box-sizing:border-box;color:#203d37;background:#f8f6ed;width:calc(100% - clamp(.65rem,2vw,2rem));max-width:1480px;height:calc(100dvh - clamp(.65rem,2vw,2rem));max-height:none;margin:auto;padding:clamp(.7rem,2vw,1.5rem);border:1px solid #9db8a9;border-radius:18px;overscroll-behavior:contain;overflow:auto}
#tracks-game.tg-wide{max-width:none;width:calc(100% - 4px);height:calc(100dvh - 4px);border-radius:10px}
#tracks-game::backdrop{background:#0b211cb0;backdrop-filter:blur(5px)}
#tracks-game .tg-head{display:flex;justify-content:space-between;align-items:center;gap:.55rem;flex-wrap:wrap;position:static;background:none;color:#154a42;padding:0 0 .6rem;border-bottom:1px solid #a9beae;box-shadow:none}
#tracks-game .tg-head h2{color:inherit;font-family:Georgia,serif;font-weight:600;font-size:clamp(1.65rem,3.5vw,2.65rem);margin:.1rem 0}#tracks-game h3{margin:.2rem 0 .45rem;font-size:1rem}
#tracks-game .tg-head-actions{display:flex;gap:.45rem;flex-wrap:wrap}
#tracks-game .tg-note{margin:.4rem 0;font-size:.95rem;line-height:1.39}
#tracks-game .tg-controls{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap;margin:.55rem 0}
#tracks-game button{border:1px solid #9db8a9;border-radius:11px;background:#fffdf6;color:#173b34;padding:.45rem .7rem;font:inherit;cursor:pointer;min-height:44px}
#tracks-game button:focus-visible,#tracks-game summary:focus-visible{outline:3px solid #8a4c24;outline-offset:2px}
#tracks-game .tg-primary{background:#12574c;color:#fff}
#tracks-game .tg-board{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(.3rem,2vw,1.1rem)}
#tracks-game .tg-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(.2rem,1.5vw,.7rem)}
#tracks-game .tg-card{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:1fr auto;align-items:center;gap:.32rem;min-width:0;width:100%;padding:.28rem;text-align:center;font-size:clamp(.8rem,1.75vw,1.02rem);font-weight:650;line-height:1.2}
#tracks-game .tg-visual{display:block;position:relative;min-width:0;aspect-ratio:1.65;overflow:hidden;border-radius:8px;background:#eaf0e8}
#tracks-game .tg-card svg,#tracks-game .tg-card img.tg-wild{display:block;position:absolute;inset:0;width:100%;height:100%;max-height:none;margin:0;object-fit:contain}
#tracks-game .tg-card svg{overflow:hidden}
#tracks-game .tg-caption{display:block;padding:.15rem .1rem;overflow-wrap:anywhere}
#tracks-game .tg-card[aria-pressed=true]{background:#e2eddf;outline:2px solid #246c58;outline-offset:0}
#tracks-game .tg-card:disabled{opacity:.68;cursor:default}
#tracks-game .tg-status{min-height:2.6em;margin:.55rem 0;padding:.48rem .7rem;background:#e4ede3;border-radius:10px;font-size:.9rem;line-height:1.36}
#tracks-game .tg-key{padding:.55rem .65rem;background:#edf0e7;border-radius:9px;margin:.45rem 0}#tracks-game .tg-key summary{cursor:pointer;font-weight:650}#tracks-game .tg-key ul{padding-left:1.15rem}#tracks-game .tg-key li{padding:.2rem 0}
#tracks-game .tg-word{font-family:Georgia,serif;font-size:clamp(1.6rem,6vw,2.6rem);color:#144d43}
#tracks-game .tg-source{font-size:.77rem;line-height:1.3}
@media(max-width:620px){#tracks-game .tg-board{grid-template-columns:1fr}#tracks-game .tg-card{min-height:0}#tracks-game .tg-visual{aspect-ratio:1.9}}
`;
document.head.append(css);
const dialog=node("dialog","tracks-game");dialog.setAttribute("aria-labelledby","tg-title");
dialog.innerHTML='<header class="tg-head"><div><small>Spårsnö vid Skärån</small><h2 id="tg-title" tabindex="-1">Vem gick här?</h2></div><div class="tg-head-actions"><button type="button" data-wide aria-pressed="false">Större vy</button><button type="button" data-close>Stäng</button></div></header><div id="tg-body"></div><p class="tg-source">Spårbilderna är schematiska exempel. Underlag: <a target="_blank" rel="noopener" href="'+source+'">Naturhistoriska riksmuseet</a> · <a target="_blank" rel="noopener" href="'+sheets+'">museets spårbilder med skala</a>.</p>';
document.body.append(dialog);
const body=dialog.querySelector("#tg-body");
let phase=0,picked=null,matched=new Map(),sample=[],attempt=0,award=null,done=false,keyOpen=false,previous=null;
dialog.querySelector("[data-close]").onclick=()=>dialog.close();
const wide=dialog.querySelector("[data-wide]");
wide.onclick=()=>{const on=dialog.classList.toggle("tg-wide");wide.setAttribute("aria-pressed",String(on));wide.textContent=on?"Normal vy":"Större vy"};
dialog.addEventListener("close",()=>{const p=previous;previous=null;if(p?.isConnected&&!p.hidden)p.focus({preventScroll:true});});
function begin(n){phase=n;picked=null;matched=new Map();sample=random(groups[n]);keyOpen=false;render();body.querySelector("button")?.focus({preventScroll:true});}
function render(message="",focus=""){
 if(done){
  body.innerHTML='<p class="tg-note">Du parade ihop alla tio djur med deras spår. I spelet visste du vilka djur som kunde ha gått här. I verklig snö kan flera arter passa, särskilt om du bara har ett avtryck utan skala. Därför är det bra att följa fotspåren en bit.</p><p>Ditt korsordsord: <strong class="tg-word">'+key+'</strong></p><div class="tg-controls"><button type="button" class="tg-primary" data-back>Tillbaka till korsordet</button><button type="button" data-again>Spela igen</button></div>';
  body.querySelector("[data-back]").onclick=()=>dialog.close();body.querySelector("[data-again]").onclick=()=>{done=false;attempt=0;begin(0)};body.querySelector("[data-back]").focus({preventScroll:true});return;
 }
 const complete=matched.size===4;
 const animalButtons=groups[phase].map(k=>'<button type="button" class="tg-card" data-animal="'+k+'" '+(matched.has(k)?"disabled ":"")+'aria-pressed="'+(picked===k)+'">'+'<span class="tg-visual"><img class="tg-wild" alt="" src="'+(['crow','otter'].includes(k)?'assets/r46/'+k:'assets/r45/g'+['hare','squirrel','fox','badger','roe','boar','moose','mallard'].indexOf(k))+'.jpg"></span><span class="tg-caption">'+tracks[k][0]+(matched.has(k)?" ✓":"")+'</span></button>').join("");
 const trackButtons=sample.map((k,i)=>'<button type="button" class="tg-card" data-track="'+k+'" '+(matched.has(k)?"disabled ":"")+' aria-label="Spår '+(i+1)+'. '+tracks[k][1]+'"><span class="tg-visual">'+print(k)+'</span><span class="tg-caption">Spår '+(i+1)+(matched.has(k)?" ✓":"")+'</span></button>').join("");
 body.innerHTML='<p class="tg-note" id="tg-help">Tryck på ett djur och sedan på dess spår. Ta hjälp av spårnyckeln om du vill. Alla spårbilder har samma skala. Små detaljer syns bäst om du förstorar sidan.</p><p class="tg-note"><strong>Omgång '+(phase+1)+' av 3 · '+['Tassar och simhud','Klövar och långa klor','Vid bäcken'][phase]+'</strong> · '+(phase*4+matched.size)+' av '+groups.flat().length+' par</p><div class="tg-board"><section aria-label="Djur"><h3>Djur</h3><div class="tg-cards">'+animalButtons+'</div></section><section aria-label="Spår i snö"><h3>Spår i snö</h3><div class="tg-cards">'+trackButtons+'</div></section></div><p class="tg-status" role="status">'+(message||"Börja med ett djur. Titta sedan efter ett kännetecken som passar.")+'</p>'+(complete?'<button type="button" class="tg-primary" data-next>'+(phase===2?"Ett sista spår":"Nästa fyra spår")+'</button>':'')+'<details class="tg-key" '+(keyOpen?'open':'')+'><summary>Spårnyckel: vad ska jag titta efter?</summary><ul>'+groups[phase].map(k=>'<li><strong>'+tracks[k][0]+':</strong> '+tracks[k][2]+'</li>').join("")+'</ul></details>';
 body.querySelector("details").ontoggle=e=>{keyOpen=e.currentTarget.open};
 if(complete)body.querySelector("[data-next]").focus({preventScroll:true});
 else if(focus)body.querySelector(focus)?.focus({preventScroll:true});
}
body.onclick=e=>{if(e.target.closest("[data-right],[data-guess]"))return;
 const b=e.target.closest("button");if(!b||b.disabled)return;
 if(b.hasAttribute("data-next")){
   if(phase<2)begin(phase+1);else{
 body.innerHTML='<h3>Fotot utan linjal</h3><svg style="display:block;width:min(95%,380px);margin:auto" viewBox="0 0 180 90" role="img" aria-label="Två spetsiga klövhalvor utan skala"><g transform="translate(90 45) scale(2)">'+hoof()+'</g></svg><p>Du ser ett enda avtryck utan skala. Vad kan du säga säkert?</p><div class="tg-controls"><button data-guess>Det måste vara ett rådjur.</button><button data-right>Det är ett klövspår. Flera arter är möjliga.</button><button data-guess>Det måste vara en älg.</button></div><p class="tg-status" role="status">Tänk på vad som saknas i fotot.</p>';
 body.querySelector("button").focus();
 body.querySelectorAll("[data-guess]").forEach(b=>b.onclick=()=>body.querySelector(".tg-status").textContent="Utan en skala vet du inte hur långt avtrycket är. Hur mycket kan formen ensam avslöja?");
 body.querySelector("[data-right]").onclick=()=>{done=true;award?.(key);render()};
 }return;
 }
 const a=b.dataset.animal,k=b.dataset.track;
 if(a){picked=a;render(tracks[a][0]+" valt. Välj ett spår.",'[data-animal="'+a+'"]');return;}
 if(!k)return;
 if(!picked){body.querySelector(".tg-status").textContent="Välj ett djur först.";return;}
 attempt++;
 if(k===picked){matched.set(k,true);picked=null;render("Rätt par: "+tracks[k][0]+". "+tracks[k][2],".tg-card:not(:disabled)");}
 else {render("Inte riktigt. "+tracks[picked][2]+" Jämför med spåren igen.",'[data-track="'+k+'"]');}
};
const original=globalThis.WinterPuzzles;
globalThis.WinterPuzzles=Object.freeze({
 has(k){return k===key||original.has(k)},
 name(k){return k===key?"Vem gick här?":original.name(k)},
 open(k,fn){
   if(k!==key)return original.open(k,fn);
   if(dialog.open)return;
   previous=document.activeElement;award=fn;done=false;attempt=0;phase=0;picked=null;matched=new Map();sample=random(groups[0]);keyOpen=false;
   window.dispatchEvent(new Event("winter-arcade-open"));dialog.showModal();render();dialog.querySelector("h2").focus({preventScroll:true});
 },
 hide(){if(dialog.open)dialog.close();award=null;original.hide()},
 clear(){this.hide();original.clear()}
});
})();
