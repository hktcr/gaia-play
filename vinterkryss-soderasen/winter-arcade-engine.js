"use strict";
(()=>{
 const P={
  forest:{length:4010,speed:122,target:5,ground:367,
   items:[[410,340],[690,280],[925,340],[1210,295],[1470,340],[1790,340],[2020,280],[2240,340],[2530,290],[2850,340],[3160,290],[3460,340],[3740,340]],
   obstacles:[[565,47,45],[1040,54,51],[1585,62,47],[1895,64,53],[2300,50,45],[2670,66,54],[2950,54,48],[3330,64,55],[3575,68,42]],
   hawks:[[850,205],[1400,225],[2500,215],[3120,202],[3700,230]]},
  water:{length:3600,speed:109,target:5,surface:153,
   items:[[425,263],[675,324],[970,271],[1275,303],[1535,351],[1830,251],[2060,300],[2315,268],[2595,353],[2910,277],[3130,249],[3380,325]],
   obstacles:[[570,393,47],[840,250,42],[1200,395,56],[1450,230,46],[1710,374,52],[1940,228,37],[2185,393,55],[2460,245,40],[2825,376,54],[3025,226,40],[3280,395,48]],
   currents:[[740,100],[1620,112],[2540,98],[3400,92]]}
 };
 // The original courses form the middle section of each journey.
 const courses={
  forest:[
   {name:"Hassellunden",length:2240,speed:102,ground:367,target:3,
    items:[[370,340],[604,207],[850,340],[1115,340],[1330,205],[1600,340],[1850,210],[2080,340]],
    obstacles:[[580,50,42],[1300,56,48],[1820,53,45]],hawks:[],
    help:"Hoppa över grenarna. Du kan ta nötter både på marken och i luften."},
   {...P.forest,obstacles:P.forest.obstacles.filter((_,i)=>i!==3&&i!==6),hawks:P.forest.hawks.slice(0,4),name:"Hökens glänta",help:"Nu jagar sparvhöken. Håll dig lågt under höken och vänta med hoppet tills du närmar dig en gren."},
   {name:"Gren för gren",length:4360,speed:133,ground:367,target:7,special:2,
    items:[[365,340],[560,250],[795,340],[1050,240],[1250,196],[1510,340],[1730,252],[1910,205],[2220,340],[2410,245],[2610,201],[2920,340],[3110,248],[3370,195],[3600,245],[3900,340],[4130,195]],
    obstacles:[[540,67,48],[805,47,45],[1025,66,55],[1450,63,44],[1715,64,50],[2110,49,44],[2395,70,56],[2790,66,43],[3095,62,54],[3595,68,58],[3890,58,44]],
    hawks:[[685,204],[1245,185],[1910,216],[2630,197],[3350,198],[4090,188]],
    help:"Minst två av nötterna ska ha en stjärna. Hoppa efter dem mellan grenarna när höken är på avstånd."}
  ],
  water:[
   {name:"Grunt vatten",length:2080,speed:90,surface:153,target:3,
    items:[[385,240],[585,270],[810,235],[1040,268],[1320,245],[1560,255],[1840,260]],
    obstacles:[[510,399,39],[940,371,45],[1450,392,53],[1780,385,40]],currents:[],
    help:"Dyk efter larverna och gå upp till ytan för att fylla på luft. Här ligger stenarna nära botten."},
   {...P.water,name:"Stenpassagen",help:"Växla mellan grunda och djupa dyk. Pilarna visar var vattnet drar dig nedåt. Gå upp efter luft mellan dyken."},
   {name:"Forsnacken",length:4270,speed:118,surface:153,target:7,special:2,
    items:[[390,248],[630,363],[870,267],[1150,265],[1380,363],[1620,256],[1850,263],[2080,365],[2320,242],[2590,251],[2830,360],[3070,265],[3320,253],[3580,364],[3830,240],[4080,260]],
    obstacles:[[482,381,42],[800,296,29],[1000,360,51],[1235,389,28],[1505,398,41],[1750,236,36],[1920,392,41],[2240,305,30],[2450,377,46],[2685,376,30],[2950,395,47],[3190,228,40],[3450,387,43],[3735,311,30],[3980,366,54]],
    currents:[[518,110],[1264,117],[1930,130],[2700,125],[3460,120],[3850,92]],
    help:"Minst två av larverna ska ha en stjärna. De finns på djupet. Ta hjälp av strömmen och planera vägen upp efter luft."}
  ]
 };
 for(const hard of [false,true]){
  const items=[],obstacles=[],currents=[];
  for(let j=0;j<6;j++){
    const a=395+j*708;
    items.push([a,j%2?268:249],[a+210,j%2?365:351],[a+420,245]);
    obstacles.push([a+77,396,36],[a+325,hard?213:200,27],[a+518,366,43]);
    if(j%2)currents.push([a-45,98]);
  }
  courses.water.push({name:hard?"Vid kvarnfallet":"Djuprännan",help:"Dyk i omgångar. De djupa larverna ger stjärnor. Du behöver minst "+(hard?4:3)+" stjärnor. Fyll på luft mellan stenarna.",items,obstacles,currents,length:4590,speed:hard?141:126,surface:153,special:hard?4:3,target:hard?13:10});
 }
 const marked=(s,i)=>!!s.p.special&&(s.mode==="forest"?s.p.items[i][1]<220:s.p.items[i][1]>340);
 const waterY=p=>p.surface+3; // Sprite anchor: head above water, body in the stream.
 const clamp=(n,l,h)=>Math.max(l,Math.min(h,n));
 const near=(a,b,c,d,dist)=>Math.hypot(a-c,b-d)<dist;
 const hawk=(o,t)=>[o[0]-86*Math.sin(t*(.78+(o[0]%7)*.087)+o[0]*.004),o[1]+45*Math.sin(t*1.65+o[0]*.003)];
 function make(mode,level=0){const p=courses[mode][level];return{mode,p,level,stars:0,t:0,cam:0,x:160,y:mode==="forest"?p.ground-18:waterY(p),vx:0,vy:0,grounded:true,air:100,life:3,collected:new Set(),inv:0,finished:false,won:false,reason:"",cue:"",jumpHeld:false};}
 function hit(s,why){
  if(s.inv>0)return;
  s.life--;s.inv=2;s.cue=why;
  if(s.life===0){s.reason=why;s.finished=true;}
  else if(s.mode==="water"){s.y=waterY(s.p);s.vy=0;s.air=Math.max(s.air,46);}
 }
 // Test the opaque overlap of the two rendered birds in the current pose.
 let masks,lowMotion;
 function touchHawk(s,h,dx,dy){
  if(Math.abs(dx)>145||Math.abs(dy)>143)return false;
  const approx=()=>((dx/82)**2+(dy/58)**2<1);
  if(!globalThis.WinterArt||!globalThis.document)return approx();
  if(!masks){
   lowMotion=matchMedia('(prefers-reduced-motion: reduce)');
   masks=[0,1].map(()=>{let cv=document.createElement('canvas');cv.width=160;cv.height=160;return cv.getContext('2d',{willReadFrequently:true})});
  }
  const [a,b]=masks,still=lowMotion.matches;
  if(!a||!b)return approx();
  for(const g of masks){g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,160,160)}
  WinterArt.nuthatch(a,80,80,still?0:s.t,!s.grounded);
  b.translate(80+dx,80+dy);b.scale(.73,.73);
  WinterArt.hawk(b,0,0,s.t+h[0]*.002,still);
  a.save();a.globalCompositeOperation="destination-in";a.drawImage(b.canvas,0,0);a.restore();
  const data=a.getImageData(0,0,160,160)?.data;
  if(!data)return approx();
  for(let i=3;i<data.length;i+=4)if(data[i]>64)return true;
  return false
 }
 function step(s,a,dt){
  if(s.finished)return s;
  const p=s.p;
  s.t+=dt;s.inv=Math.max(0,s.inv-dt);
  const xdir=Number(Boolean(a.right))-Number(Boolean(a.left));
  s.cam+=p.speed*dt;s.x=clamp(s.x+xdir*221*dt,100,390);
  const x=s.cam+s.x;
  if(s.mode==="forest"){
   const jump=Boolean(a.up);
   if(jump&&!s.jumpHeld&&s.grounded){s.vy=-578;s.grounded=false;}
   s.jumpHeld=jump;s.vy+=990*dt;
   s.y+=s.vy*dt;
   if(s.y>=p.ground-18){s.y=p.ground-18;s.vy=0;s.grounded=true;}
   for(const [ox,w,h] of p.obstacles)if(x+13>ox+4&&x-11<ox+w-5&&s.y+12>p.ground-h+4&&s.y<p.ground)hit(s,s.vy>0?"Du landade på en gren. Vänta lite längre med hoppet.":"En gren tog emot. Hoppa lite tidigare nästa gång.");
   for(const h of p.hawks){const [hx,hy]=hawk(h,s.t);if(!s.inv&&touchHawk(s,h,hx-x,hy-s.y))hit(s,"Sparvhöken träffade dig. Håll dig lågt när den är nära.");}
  }else{
   const surface=waterY(p),bed=440;
   if(a.down)s.vy+=510*dt;else if(a.up)s.vy-=580*dt;else s.vy-=29*dt;
   s.vy*=Math.pow(.08,dt);
   const next=s.y+s.vy*dt;
   s.y=clamp(next,surface,bed);
   // Consume vertical momentum at each boundary, so the next dive responds immediately.
   if((next<=surface&&s.vy<0)||(next>=bed&&s.vy>0))s.vy=0;
   for(const [cx,w] of p.currents)if(x>cx&&x<cx+w&&s.y>p.surface+25)s.y=clamp(s.y+50*dt,surface,bed);
   if(s.y>p.surface+9){s.air=Math.max(0,s.air-(s.level>=3?14:12)*dt);if(s.air<=0)hit(s,"Luften tog slut. Gå upp till ytan mellan dyken.");}else{s.air=Math.min(100,s.air+38*dt);}
   for(const [ox,oy,r] of p.obstacles)if(near(x,s.y,ox,oy,r+12))hit(s,"Du kom för nära en sten. Dyk runt den eller simma ovanför.");
  }
  for(const [i,[ox,oy]] of p.items.entries())if(!s.collected.has(i)&&near(x,s.y,ox,oy,s.mode==="water"?30:31)){s.collected.add(i);if(marked(s,i))s.stars++;}
  if(!s.finished&&x>=p.length){
   s.finished=true;
   const enough=s.collected.size>=p.target,ok=enough&&s.stars>=(p.special||0);
   s.won=ok&&s.level===courses[s.mode].length-1;
   if(ok&&s.level<courses[s.mode].length-1)s.nextLevel=s.level+1;
   s.reason=ok?"":!enough?"Du kom i mål med "+s.collected.size+(s.mode==="forest"?" nötter":" larver")+". Du behöver minst "+p.target+".":"Du fick ihop tillräckligt många, men behöver två stjärnor. "+p.help;
  }
  return s;
 }
 globalThis.WinterArcadeEngine=Object.freeze({make,step,hawk,marked,courses,touchHawk});
})();
