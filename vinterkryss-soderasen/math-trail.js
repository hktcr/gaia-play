"use strict";
// Each exercise derives its picture, spoken text, answer and explanation from the same values.
const WinterMath=(()=>{
 const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
 const group=(x,y,s)=>'<g transform="translate('+x+' '+y+')">'+s+'</g>';
 const rect=(x,y,w,h,color,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+color+'"/>';
 const oval=(x,y,rx,ry,color)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+color+'"/>';
 const line=(d,c="#684729",w=4)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
 const label=(x,y,s,size=25,color="#173c40")=>'<text x="'+x+'" y="'+y+'" font-family="system-ui,sans-serif" font-weight="650" font-size="'+size+'" fill="'+color+'" text-anchor="middle">'+s+'</text>';
 const tree=rect(-7,-4,14,55,"#745236")+[0,1,2].map(i=>'<path fill="'+["#174f49","#357568","#579087"][i]+'" d="M-'+(41-i*7)+' '+(25-i*28)+'h'+(82-i*14)+'l-'+(41-i*7)+' -64Z"/>').join("");
 const seed='<g transform="rotate(32)">'+oval(0,0,8,14,"#86502a")+oval(-2,1,4,10,"#d59545")+line("M0 -11L1 -19","#ac853a",2)+'</g>';
 const wood=rect(-42,-24,84,48,"#d59b5b",2)+'<path fill="#f8ce85" d="M-42 -24l10 -7h84l-10 7Z"/><path fill="#855332" d="M42 -24l10 -7v48l-10 7Z"/>'+line("M-35 -9q15 4 36 0t33 0M-35 12q17 -4 38 0t30 -1","#b47540",2);
 const cone=oval(0,0,24,36,"#694332")+seq(5,j=>seq(2,i=>oval((i-.5)*18+(j%2?3:-3),j*13-26,10,8,j%2?"#b57f43":"#986235")))+line("M0 -35l4 -9");
 const terrain='<path d="M0 175Q160 112 313 164T660 135V380H0Z" fill="#e1eeeb"/>';
 const svg=content=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 380">'+rect(0,0,660,380,"#f6f0de",21)+content+'</svg>');
 const grid=(n,cols,left,top,w,h,item)=>seq(n,i=>group(left+(i%cols+.5)*w/cols,top+(Math.floor(i/cols)+.5)*h/Math.ceil(n/cols),item));
 const fraction={2:"hälften",3:"en tredjedel",4:"en fjärdedel",5:"en femtedel"};
 function make(id,v){
  const a=v%6,b=Math.floor(v/6)%4,c=Math.floor(v/24)%4;
  let reading,q,n,unit,hint,why,pic,follow;
  switch(id){
   case 57:{
    const d=[4,3,5,2][b],total=(a+3)*d;n=total/d;unit="vedbitar";
    reading="En flis lossnar när ni öppnar en gång i veden. Ni undersöker "+total+" vedbitar. På "+fraction[d]+" av dem hittar ni gångar efter småkryp.";
    q="Hur många vedbitar har sådana gångar?";
    hint="Dela alla vedbitar i "+d+" lika stora grupper. Hur många finns i en grupp?";
    why=total+" ÷ "+d+" = "+n+" vedbitar.";follow="Hur många bitar saknade gångar?";
    const cols=Math.ceil(Math.sqrt(total*1.42)),scale=Math.min(1.12,553/cols/105,293/Math.ceil(total/cols)/65);
    pic=grid(total,cols,16,15,586,321,'<g transform="scale('+scale+')">'+wood+'</g>');break}
   case 1:{
    const d=[2,3,4,5][b];n=5+a;const total=d*n;unit="frön";
    reading="När maten blir svår att hitta kan en fågel ha nytta av frön som den gömt tidigare. Ni spelar upp ett besök vid en sådan gömma. Där ligger "+total+" frön. Din kompis är fågeln och hämtar "+[0,0,"hälften","två tredjedelar","tre fjärdedelar","fyra femtedelar"][d]+" av dem.";
    q="Hur många frön ligger kvar?";hint="Ta reda på hur stor del som är kvar när din kompis är färdig.";why="En av "+d+" lika stora delar finns kvar. "+total+" ÷ "+d+" = "+n+" frön.";follow="Hur många frön hämtade din kompis?";
    pic=label(330,53,"Före besöket")+grid(total,Math.min(10,Math.ceil(Math.sqrt(total*2))),28,72,604,280,seed);break}
   case 16:{
    const total=[20,40,60,80][b];n=[10,15,20,25,30,35,40,45,55,60,65,70,75,80,85,90][v%16];const left=total*n/100;unit="%";
    reading="Efter några kalla dagar undrar ni hur länge maten vid fågelbordet räcker. Du jämför två skisser av samma fröskål. Först låg där "+total+" frön. På den andra bilden är det "+left+" kvar.";
    q="Hur många procent av det ursprungliga antalet finns kvar?";hint="Dela antalet som är kvar med antalet från början. Multiplicera sedan med 100.";why=left+" ÷ "+total+" × 100 = "+n+" procent.";follow="Hur många procent av fröna har försvunnit?";
    pic=[total,left].map((num,i)=>group(16+i*322,21,rect(0,0,306,338,"#fffaf0",14)+label(153,42,(i?"Sedan · ":"Först · ")+num)+grid(num,10,8,65,290,260,'<g transform="scale(.73)">'+seed+'</g>'))).join("");break}
   case 14:case 54:{
    const bird=id===14;n=bird?6+a:2+a;unit=bird?"frön/min":"hål/dunge";
    const p=Math.min(n-1,1+b),r=1+c%Math.min(n-1,3),counts=[n-p,n+p-r,n+r];
    if(b%2)counts.reverse();
    const [f,g,h]=counts;
    reading=(bird?"Ni följer en korsnäbb i tre minuter och räknar fröna som den får loss. ":"Löven har fallit. Högt uppe i träden syns öppningar som kan vara bohål. Ni räknar dem i tre bokdungar. ")+counts.map((val,j)=>(bird?"Under den ":"I den ")+["första","andra","tredje"][j]+(bird?" minuten räknar ni ":" dungen räknar ni ")+(val===1?"ett":val)+(bird?(val===1?" frö.":" frön."):" hål.")).join(" ");
    q=bird?"Hur många frön per minut får korsnäbben loss i genomsnitt?":"Hur många möjliga bohål blir det i genomsnitt per dunge?";
    hint="Lägg ihop de tre antalen. Fördela sedan summan lika på tre.";why="("+counts.join(" + ")+") ÷ 3 = "+n+(bird?" frön per minut.":" möjliga bohål per dunge.");follow="Kan medelvärdet vara ett tal som inte finns med bland observationerna?";
    pic=counts.map((num,i)=>group(114+216*i,0,label(0,48,(bird?"Minut ":"Dunge ")+(i+1))+(bird?rect(-90,72,180,245,"#fffaf0",16)+grid(num,3,-84,79,168,227,seed):seq(3,j=>group((j-1)*55,0,rect(-24,74,48,239,"#af8357",12)+line("M-15 96v190M16 93v204","#794f32",3)))+grid(num,3,-82.5,80,165,221,oval(0,0,12,15,"#42291c")))+label(0,355,num,32))).join("");break}
   case 29:{
    n=3+a;unit="m/s";const sec=2+b,m=n*sec;
    reading="Ett rävspår går rakt från den ena granen till den andra. Ni mäter sträckan i snön till "+m+" meter. På filmen från en viltkamera ser ni att räven springer sträckan på "+sec+" sekunder.";
    q="Vilken är medelfarten i meter per sekund?";hint="Hur lång sträcka motsvarar en sekund om farten är jämn?";why=m+" meter ÷ "+sec+" sekunder = "+n+" meter per sekund.";follow="Vilken blir medelfarten om tiden fördubblas?";
    pic=terrain+group(80,137,tree)+group(580,137,tree)+line("M80 225H580M80 211v28M580 211v28","#27605c")+label(330,204,m+" m",34)+label(330,298,sec+" sekunder",31);break}
   case 55:{
    const k=3+b,f=3+a,lost=2+c;n=k*f-lost;unit="frön";
    reading="På en film ser ni en korsnäbb bända isär kottfjällen för att få tag i frön. Den öppnar "+k+" kottar. Ur varje kotte får den loss "+f+" frön. Sammanlagt tappar den "+lost+" frön i snön och äter resten.";
    q="Hur många frön äter korsnäbben?";hint="Räkna först alla frön från kottarna. Dra bort de tappade fröna en enda gång.";why=k+" × "+f+" − "+lost+" = "+n+" frön.";follow="Hur många frön hade fågeln ätit om den i stället tappat ett frö från varje kotte?";
    pic=label(330,47,f+" frön per kotte")+grid(k,k,16,61,628,125,cone)+rect(57,199,546,150,"#dbe9ec",19)+label(330,245,"Tappade i snön")+grid(lost,lost,151,259,358,70,seed);break}
   case 56:{
    const steps=2+a,len=2+b;n=steps*len;unit="dm";
    reading="Ni bygger en modell av skuttspår i snön. Sätt en pinne vid starten och en ny efter varje skutt. Spåret går rakt fram i "+steps+" lika långa skutt. Varje skutt är "+len+" decimeter.";
    q="Hur många decimeter är det mellan första och sista pinnen?";hint="Räkna mellanrummen mellan pinnarna. Varje mellanrum är ett skutt.";why=steps+" × "+len+" = "+n+" decimeter.";follow="Varför finns det en pinne mer än antalet skutt?";
    let w=542/steps;pic=terrain+seq(steps+1,i=>group(59+w*i,219,line("M0 -53v74","#70422e",9)+(i===steps?"":line("M0 -38q"+w/2+" -136 "+w+" 0","#2c7065",5)+label(w/2,77,len+" dm",21))));break}
   case 58:{
    const mins=3+a,dive=2+b;n=mins*dive;unit="dyk";
    reading="I ett påhittat protokoll följer ni en utter i "+mins+" minuter. Den dyker "+dive+" gånger varje minut. Ett streck i fältboken står för ett dyk.";
    q="Hur många dyk blir det sammanlagt?";hint="Räkna antalet minuter och multiplicera med antalet dyk per minut.";why=mins+" × "+dive+" = "+n+" dyk.";follow="Vad hade hänt med antalet om ni observerat dubbelt så länge med samma antal dyk per minut?";
    pic=seq(mins,i=>group(34,180-(mins-1)*21+42*i,label(112,10,"Minut "+(i+1),23)+seq(dive,j=>line("M"+(252+j*58)+" 13l6 -26","#246a69",7))));break}
   case 59:{
    const forth=6+a,back=3+b+c;n=forth+back;unit="m";
    reading="Du följer en rävs spår i snön. Från platsen där du börjar mäta går spåren "+forth+" meter fram till ett träd. Där har räven vänt och gått "+back+" meter åt motsatt håll längs samma stig."+(back>forth?" Räven går förbi platsen där du började mäta.":"");
    q="Hur många meter har räven gått sammanlagt?";hint="Räkna båda delarna av vägen, även där räven går i sina gamla spår.";why=forth+" + "+back+" = "+n+" meter.";follow="Hur långt från startpunkten stannar räven?";
    const w=470/Math.max(forth,back),start=554-w*forth,end=554-w*back;
    pic=terrain+group(572,125,tree)+label(start,106,"Start")+line("M"+start+" 167H541m-18 -12l18 12l-18 12","#295c57",6)+label((start+541)/2,148,forth+" m",30)+line("M541 252H"+end+"m18 -12l-18 12l18 12","#9a4f30",6)+label((end+541)/2,298,back+" m",30);break}
   default:throw Error("Okänd räkneuppgift");
  }
  return {v,n,reading,q,unit,hint,why,follow,img:svg(pic),alt:reading};
 }
 function next(i,previous){
  const seed=Math.floor(Math.random()*96);
  for(let j=0;j<96;j++){
   const ex=make(i,(seed+j)%96);
   if(!previous||(i!==57||ex.reading.match(/\d+/)[0]!==previous.reading.match(/\d+/)[0])&&ex.n!==previous.n&&ex.reading!==previous.reading&&ex.img!==previous.img)return ex;
  }
  throw Error("Saknar nästa variant");
 }
 return {make,next};
})();
