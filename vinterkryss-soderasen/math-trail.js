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
 const cone='<g data-cone="1" transform="rotate(8)">'+line('M0 -43Q3 -52 10 -55','#77503a',5)+'<path fill="#5a3826" d="M0 -45C-30 -45 -22 44 0 49C22 44 30 -45 0 -45"/>'+seq(10,r=>{
   const w=Math.sqrt(1-((r-4.8)/5.5)**2),n=r%2?3:4;
   return '<g transform="translate(0 '+(37-r*8.6)+') scale('+w+' 1)">'+seq(n,j=>'<g transform="translate('+((j-(n-1)/2)*11)+' 0) rotate('+((j-(n-1)/2)*-11)+')"><path d="M-7 -6Q-10 3 -5 7L0 10L6 7Q9 0 7 -6Z" fill="'+['#90603a','#b97944','#aa6e42','#754734'][j]+'" stroke="#543829" stroke-width="1"/>'+line('M-6 2Q-4 7 0 8L4 6','#e8b675',1.45)+line('M-2 -3L0 4','#633e27',.8)+'</g>')+'</g>'})+'</g>';
 const wingSeed='<g data-wing="1" transform="rotate(34)"><path d="M-3 19C-14 3 -15 -19 -4 -28Q3 -33 9 -20Q16 -3 2 19Z" fill="#ead1a0" stroke="#925a2e" stroke-width="1.7"/>'+line('M0 16Q-8 -7 -3 -23M1 14Q5 -8 1 -21M3 9Q13 -7 5 -19','#b58851',1.1)+'<path fill="#4a3226" d="M0 6C-7 12 -10 25 -2 28C9 29 10 14 0 6"/>'+line('M-3 15L-4 21','#b48251',2)+'</g>';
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
    reading="Ni undersöker "+total+" vedbitar. På "+fraction[d]+" av dem hittar ni gångar efter småkryp.";
    q="Ni undersöker "+total+" vedbitar. På "+fraction[d]+" hittar ni gångar. Hur många "+(c%2?"saknar":"har")+" gångar?";
    hint="Dela alla vedbitar i "+d+" lika stora grupper. Hur många finns i en grupp?";
    why=total+" ÷ "+d+" = "+n+" vedbitar.";follow="Hur kan du kontrollera svaret med hjälp av den andra gruppen?";
    const cols=Math.ceil(Math.sqrt(total*1.42)),scale=Math.min(1.12,553/cols/105,293/Math.ceil(total/cols)/65);
    if(c%2){n=total-n;why=total+" − "+total/d+" = "+n+" bitar utan gångar."}pic=grid(total,cols,16,15,586,321,'<g transform="scale('+scale+')">'+wood+'</g>');break}
   case 1:{
    const d=[2,3,4,5][b];n=5+a;const total=d*n;unit="frön";
    reading="När maten blir svår att hitta kan en fågel ha nytta av frön som den gömt tidigare. Ni spelar upp ett besök vid en sådan gömma. Där ligger "+total+" frön. Din kompis är fågeln och hämtar "+[0,0,"hälften","två tredjedelar","tre fjärdedelar","fyra femtedelar"][d]+" av dem.";
    q="Av "+total+" frön hämtar nötväckan "+["","","hälften","två tredjedelar","tre fjärdedelar","fyra femtedelar"][d]+". Hur många "+(c%2?"hämtar den?":"ligger kvar?");hint="Nämnaren anger hur många lika stora delar du ska göra.";why="En av "+d+" lika stora delar finns kvar. "+total+" ÷ "+d+" = "+n+" frön.";follow="Hur kan du räkna tillbaka till det ursprungliga antalet?";
    reading=total+" frön i gömman.";if(c%2){n=total-n;why=total+" − "+total/d+" = "+n+" hämtade frön."}pic=label(330,53,"Före besöket")+grid(total,Math.min(10,Math.ceil(Math.sqrt(total*2))),28,72,604,280,seed);break}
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
    q="Fågeln får loss "+f+" frön per kotte. Den äter alla som den inte tappar. Hur många äter den sammanlagt?";hint="Räkna kottarna och multiplicera med antalet frön per kotte. Dra sedan bort alla frön som ligger i snön en enda gång.";why=k+" × "+f+" − "+lost+" = "+n+" frön.";follow="Hur många frön hade fågeln ätit om den i stället tappat ett frö från varje kotte?";
    pic=label(330,47,f+" frön per kotte")+grid(k,k,16,61,628,125,cone)+rect(57,199,546,150,"#dbe9ec",19)+label(330,245,"Tappade i snön")+grid(lost,lost,151,259,358,70,wingSeed);break}
   case 56:{
    const k=3+a,l=4+b,u=2+c,w=7+b,total=k*l+u*w,ask=v%3;
    const paw=oval(7,-10,11,5,"#365f70")+oval(7,10,11,5,"#365f70")+oval(-9,-3,5,4,"#64879a")+oval(-17,4,5,4,"#64879a");
    const run=(y,count,dm,name)=>group(0,y,label(330,0,name+"  ·  "+dm+" dm per skutt",26)+seq(count+1,j=>group(55+550*j/count,74,paw+(j===count?"":line("M20 -17q"+(550/count-39)/2+" -41 "+(550/count-39)+" 0","#cf793e",3)))));
    pic=run(48,k,l,"Fram till bäcken")+run(222,u,w,"Efter bäcken");
    reading=k+" skutt à "+l+" dm och "+u+" skutt à "+w+" dm.";
    n=[total,total*10,u*w-k*l][ask];unit=ask===1?"cm":"dm";
    q=ask===2?"Hur många decimeter skiljer det mellan de två delsträckorna?":"Hur lång är hela sträckan i "+(ask?"centimeter":"decimeter")+"?";
    if(ask===2)n=Math.abs(n);
    hint="Räkna bågarna, inte grupperna av avtryck. Varje båge motsvarar ett skutt.";
    why=k+" × "+l+" = "+k*l+" dm. "+u+" × "+w+" = "+u*w+" dm. "+(ask===2?"Skillnaden är ":"Totalt ")+n+" "+unit+".";
    follow="Vilket avsnitt har längst skutt?";
    break}
   case 59:{
    const forth=10+a,back=3+b+c,extra=2+b,dist=forth-back,ask=v%3;
    const w=465/forth,end=555-w*back;
    pic=terrain+group(564,121,rect(-8,-28,16,74,"#706457")+line("M0 0L-30 -32M0 -2L31 -29M0 -18L5 -53","#706457",7))+label(84,79,"Start")+line("M84 157H540m-18 -12l18 12l-18 12","#295c57",6)+label(307,132,forth+" m",30)+line("M540 233H"+end+"m18 -12l-18 12l18 12","#9a4f30",6)+label((end+540)/2,275,back+" m",27)+label(330,338,"Slut vid den bruna pilspetsen",21);
    reading=forth+" meter fram, "+back+" meter tillbaka.";
    n=[dist*10,forth+back+dist,dist+extra][ask];unit=ask?"m":"dm";
    q=["Hur många decimeter från starten slutar spåret?","Om räven fortsätter tillbaka till starten, hur många meter har den då gått totalt sedan den började?","Vid slutet av spåret vänder räven igen och går "+extra+" meter mot trädet. Hur många meter från starten är den då?"][ask];
    hint="Läs pilarnas riktning. Skilj mellan hela vägen räven gått och avståndet till startpunkten.";
    why=[forth+" − "+back+" = "+dist+" m = "+n+" dm.",forth+" m dit och lika långt tillbaka blir "+n+" m.",forth+" − "+back+" + "+extra+" = "+n+" m."][ask];
    follow="Hur långt gick räven innan den vände första gången?";break}
   default:throw Error("Okänd räkneuppgift");
  }
  const hints={
 1:["Söker du fröna fågeln hämtar eller dem som ligger kvar?","Dela "+(5+a)*[2,3,4,5][b]+" frön i "+[2,3,4,5][b]+" lika stora grupper. En grupp ligger kvar. Resten hämtar fågeln."],
 57:["Söker du bitarna med eller utan gångar?",hint+(c%2?" Dra bort den gruppen från alla bitar.":" Det är den gruppen som har gångar.")],
 16:["Hela mängden från början motsvarar 100 procent. Hur stor del av den finns kvar?",hint],
 29:[hint,"Dividera antalet meter med antalet sekunder."],
 14:["Tänk dig att du flyttar frön tills det är lika många i varje grupp.",hint],
 54:["Tänk dig att alla tre dungarna har lika många öppningar men att summan är densamma.",hint],
 55:["Skilj på antalet per kotte och det sammanlagda antalet tappade frön.",hint],
 56:[hint,"Multiplicera antalet skutt i varje del med längden på ett skutt i den delen. "+["Lägg ihop de båda sträckorna.","Addera sträckorna. Varje decimeter är tio centimeter.","Ta den längre sträckan minus den kortare. Är de lika långa är skillnaden noll."][v%3]],
 59:[hint,["Ta den första sträckan minus den andra och multiplicera med tio.","Hela återvägen är lika lång som vägen till trädet. Lägg ihop de två.","Dra av återvägen från den första sträckan. Lägg sedan till de nya metrarna."][v%3]]
 }[id];
 return {v,n,reading,q,unit,hint:hints[0],hints,why,follow,img:svg(pic),alt:reading};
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
