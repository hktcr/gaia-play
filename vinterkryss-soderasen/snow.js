"use strict";
const Snow=(()=>{
 // All six games share the same conversion from a displayed canvas to its drawing coordinates.
 function point(canvas,e){
  const b=canvas.getBoundingClientRect(),scale=Math.min(b.width/canvas.width,b.height/canvas.height);
  if(!scale)return null;
  const px=(e.clientX-b.left-b.width/2)/scale+canvas.width/2,py=(e.clientY-b.top-b.height/2)/scale+canvas.height/2;
  if(px<0||py<0||px>canvas.width||py>canvas.height)return null;
  return new DOMPoint(px,py).matrixTransform(canvas.getContext("2d").getTransform().inverse())
 }
 const games={BYTESDJUR:{name:"Under snön"},HÖRSEL:{name:"Ett ljud under snön"}};
 const dialog=document.createElement("dialog");
 dialog.id="snow";dialog.setAttribute("aria-labelledby","snTitle");
 dialog.innerHTML=`<style>
 #snow{width:min(980px,98vw);max-height:99dvh;padding:clamp(7px,1.3vw,16px);background:#102e38;color:#f6faf5;border-radius:18px;border:0}
 #snow .snBar{display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap}
 #snow button{touch-action:none;user-select:none;-webkit-user-select:none;background:#25515b;color:white;border:0;border-radius:12px;padding:8px 13px;min-height:44px;font:600 16px system-ui}
 #snow button:active,#snow button.on{background:#397777}
 #snow #snGo,#snow #snJump{background:#ffcf77;color:#1b3440}
 #snow canvas{display:block;width:100%;height:auto;max-height:55dvh;object-fit:contain;touch-action:none;margin:6px auto;border-radius:10px}
 #snow #snTitle{margin-right:auto;font:bold clamp(14px,2vw,20px) system-ui}
 #snInfo{font:500 clamp(14px,1.65vw,18px)/1.35 system-ui;color:#fff;text-align:center;margin:8px auto;max-width:76ch}
 #snow [hidden]{display:none!important}
 @media(max-height:500px){#snow canvas{max-height:49dvh}#snow button{min-height:36px;padding:5px 10px}#snow #snInfo{margin:3px}}
 
 #snow[open],#burrow[open]{display:flex;flex-direction:column;justify-content:center;align-items:stretch;box-sizing:border-box;width:100vw;max-width:100vw;height:100dvh;max-height:100dvh;margin:auto;border-radius:0;padding:max(5px,env(safe-area-inset-top)) max(7px,env(safe-area-inset-right)) max(6px,env(safe-area-inset-bottom)) max(7px,env(safe-area-inset-left))}
 #snow[open] canvas,#burrow[open] canvas{flex:1 1 0;min-height:110px;width:100%;height:0;max-height:none;margin:4px auto;object-fit:contain;background:transparent}
 #snow[open] .snBar,#burrow[open] .burRow{flex-shrink:0}
 #snow[open] #snInfo,#burrow[open] #burText{margin:3px auto 6px;line-height:1.25}
 #snow[open] [data-k]{min-width:clamp(48px,14vw,85px);font-size:20px}
 #snow[open] #snClose{min-width:44px}
 #snow[open].vole #snPad{width:100%}
 #snow[open].vole #snPad button{width:clamp(48px,16vw,100px);min-height:clamp(44px,7vh,68px)}
 #snow[open] #snStop{background:#ffd289;color:#183845;font-size:16px}
 @media(max-height:520px) and (min-width:540px){
 #snow[open].vole{display:grid;grid-template-columns:minmax(0,1fr) 105px;grid-template-rows:auto minmax(0,1fr) auto;gap:3px 7px}
 #snow[open].vole>.snBar:first-of-type{grid-column:1/3}
 #snow[open].vole canvas{grid-column:1;grid-row:2;min-height:0;height:100%;margin:0}
 #snow[open].vole #snInfo{grid-column:1;grid-row:3;font-size:13px}
 #snow[open].vole>.snBar:last-child{grid-column:2;grid-row:2/4}
 #snow[open].vole #snPad{display:grid;grid-template-columns:1fr 1fr;gap:5px}
 #snow[open].vole #snPad button{width:100%;min-width:0;min-height:38px;padding:4px}
 #snow[open].vole #snStop{grid-column:1/3;grid-row:3}
 #snow[open].vole [data-k="ArrowUp"]{grid-column:1/3;grid-row:1}
 #snow[open].vole [data-k="ArrowDown"]{grid-column:1/3;grid-row:4}
 }
 @media(max-width:520px){#snow[open] button{padding:6px 9px}#snow[open] #snPad{gap:4px}#snow[open] #snTitle{font-size:15px}}
 </style><div class="snBar"><strong id="snTitle"></strong><button id="snSound">Ljud på</button><button id="snPause">Paus</button><button id="snClose" aria-label="Stäng spelet">✕</button></div>
 <canvas width="1600" height="840"></canvas><p id="snInfo" role="status"></p>
 <div class="snBar"><button id="snGo">Starta</button><div class="snBar" id="snPad">
 <button data-k="ArrowLeft" aria-label="Vänster">◀︎</button><button data-k="ArrowRight" aria-label="Höger">▶︎</button>
 <button id="snStop">Stopp</button><button data-k="ArrowUp" aria-label="Upp">▲</button><button data-k="ArrowDown" aria-label="Ner">▼</button><button id="snJump">Hoppa</button></div></div>`;
 document.body.append(dialog);
 const el=id=>dialog.querySelector("#sn"+id),cv=dialog.querySelector("canvas"),c=cv.getContext("2d"),abs=Math.abs,clamp=(n,a,b)=>Math.max(a,Math.min(n,b)),keys=new Set();
 c.scale(2,2);
 let hunt,level,phase,word,win,save,back,frame,last,t,x,y,dir,food,lives,threats,roots,prey,jump,range,timer,pings,spray,trace,noise,ac,sound=true,moving;
 let rocks=[],blocked=0,tries=0;
 const barriers=[[],[[311,302]],[[311,377],[489,227]],[[137,227],[311,302],[489,377],[663,302]]];
 const margin=()=>[24,21,18][level];
 const flightTime=d=>.41+d*.0015;
 let caught=0;let route=[],landing=null,walkTo=null,footsteps=0;
 const nearest=(values,v)=>values.reduce((a,b)=>abs(a-v)<=abs(b-v)?a:b);
 const rows=[227,302,377],links=[52,222,400,578,748],home=52;
 const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 function oval(x,y,w,h,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill()}
 function path(d,col){c.fillStyle=col;c.fill(new Path2D(d))}
 function line(x,y,a,b,w,col){c.strokeStyle=col;c.lineWidth=w;c.lineCap="round";c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()}
 function label(s,x,y,size=22,col="#fff"){c.fillStyle=col;c.font="bold "+size+"px system-ui";c.fillText(s,x,y)}
 function animal(X,Y,D,k,angle=0){c.save();c.translate(X,Y);c.scale(k*D,k);c.rotate(angle)}
 function vole(X,Y,D,k=1){
  animal(X,Y,D,k);line(-16,3,-32,-1,3,"#dfb599");oval(-2,0,22,14,"#b17850");oval(4,5,16,8,"#f1cc98");oval(13,-3,12,10,"#bc8158");oval(7,-11,6,6,"#815443");oval(17,-6,3,3,"#152534");oval(25,-1,3,2,"#392532");
  for(let i of [-1,1])oval(i*(10+(moving?Math.sin(t*29)*4:0)),13,6,2,"#edb08b");c.restore()
 }
 function fox(X,Y,D,k,a=0){animal(X,Y,D,k,a);WinterAnimals.fox(c,0,0,1,t,moving);c.restore()}
 function owl(X,Y){
  animal(X,Y,1,.84);for(let d of [-1,1]){animal(0,0,d,1,Math.sin(t*5)*.24);path("M0 0 L54 -35 109 -26 81 -18 88 -13 56 -6 62 0 15 16Z","#584855");path("M12 2 L55 -27 94 -26 51 -13Z","#b59a83");c.restore()}
  oval(0,9,20,25,"#876a59");oval(0,-6,24,20,"#dbbb91");for(let i of [-9,9]){oval(i,-6,8,10,"#fff1c8");oval(i,-6,5,6,"#272338")}path("M-4 0H4L0 9Z","#a66a31");c.restore()
 }
 function scenery(){
  const g=c.createLinearGradient(0,0,0,280);g.addColorStop(0,"#507c99");g.addColorStop(.8,"#f9d4ad");box(0,0,800,420,g);
  oval(644,79,32,32,"#fff1ca");path("M0 105L130 63 370 135 563 88 800 131V300H0Z","#91adba");
  for(let i=0;i<36;i++){let a=i*83%840-20,b=hunt?275:159,h=45+i*31%93;animal(a,b,1,h/100);path("M0 -100L-23 -47 -12 -51 -35 -12 -5 -20 -6 8 6 8 5 -20 35 -12 12 -51 23 -47Z",i%2?"#48727c":"#315964");path("M0 -100L-23 -47 -2 -66 20 -52Z","#e2f1f3");c.restore()}
  for(let i=0;i<72;i++)oval((i*137+t*9)%800,(i*41+t*21)%260,1.6,1.6,"#fff9");
  let b=hunt?275:159;box(0,b,800,420-b,"#c5deea");box(0,b,800,15,"#f6fcff");
  for(let i=0;i<24;i++)oval(i*36,b+2,37,5+i%5,"#f6fcff");
 }
 // Visual coordinates adapt to the viewport. World units and travel times stay fixed.
 let depth=420,grace=0,history=[];
 const sky=()=>hunt?0:Math.round(.21*(depth-420));
 const topRow=()=>227+sky(),lowRow=()=>depth-Math.min(65,43+(depth-420)*.12);
 const tunnel=v=>topRow()+(v-227)*(lowRow()-topRow())/150;
 const world=v=>227+(v-topRow())*150/(lowRow()-topRow());
 function fitSnow(){
  if(!dialog.open)return;
  const h=hunt?420:clamp(Math.round(800*cv.clientHeight/Math.max(1,cv.clientWidth)),420,1180);
  if(h!==depth){depth=h;cv.height=2*h;c.setTransform(2,0,0,2,0,0);draw()}
 }
 new ResizeObserver(fitSnow).observe(cv);
 function draw(){
  const lift=sky();if(lift)box(0,0,800,lift,"#507c99");c.save();c.translate(0,lift);scenery();c.restore();
  if(!hunt){
   const big=clamp(depth/510,1,1.45),bottom=tunnel(377);box(0,194+lift,800,depth-194-lift,"#57717a");
   if(depth>540){
    for(let n=0;n<78;n++){
     const a=(n*273+59)%800,b=202+lift+(n*97)%(depth-220-lift);
     oval(a,b,4+n%12,3+n%5,n%3?"#5f7981":"#4f6974")
    }
   }
   // Cutaway of snow tunnels. The bright rim follows the walkable paths.
   for(let i=0;i<80;i++)oval((i*179)%800,209+lift+(i*29)%(depth-210-lift),2+i%8,1+i%3,"#a5bac17a");
   for(let j of links)line(j,topRow(),j,bottom,54*big,"#91aeb4");
   for(let r of rows)line(34,tunnel(r),766,tunnel(r),56*big,"#91aeb4");
   for(let j of links)line(j,topRow(),j,bottom,46*big,"#253d45");
   for(let r of rows)line(34,tunnel(r),766,tunnel(r),49*big,"#253d45");
   for(let r of rows)for(let i=0;i<34;i++){
    const a=36+i*22,b=tunnel(r)+big*(18+Math.sin(i*12.7+r)*2);
    if(links.every(j=>Math.abs(a-j)>27*big))line(a,b,a+10,b-1-i%5,2,"#577479")
   }
   for(let [a,b] of rocks){
    c.save();c.translate(a,tunnel(b));c.scale(1,big);
    path("M-26 20L-23 -9L-13 -23L6 -28L24 -12L27 12L15 25L-9 27Z","#647984");
    path("M-26 19L-23 -9L-13 -23L6 -28L24 -12L6 -16L-13 -5Z","#c0d0d5");
    path("M-26 20L-3 15L11 7L24 -12L27 12L15 25L-9 27Z","#485661");
    line(-8,-9,4,-14,2,"#a4b8bf");line(-15,8,2,2,2,"#869ba4");c.restore()
   }
   for(let [a,b] of roots){b=tunnel(b);c.save();c.translate(a,b);path("M-53 19Q-38 8 -34 -17Q-30 -30 -6 -32L-16 -60L7 -65L11 -38Q48 -35 43 2L57 24Q36 20 28 -4Q12 -36 -22 -14L-41 20Z","#a87649");path("M-38 7Q-21 -41 20 -25L5 -34L-5 -52Q-2 -32 -15 -30Q-33 -25 -38 7","#eaca94");c.restore()}
   oval(home,bottom,34,21,"#bd9062");oval(home,bottom,27,15,"#694535");label("BO",34,bottom+7,20);
   for(let [a,b] of food){b=tunnel(b);oval(a,b,13*big,9*big,"#f4af34");oval(a-3,b-3,8,4,"#ffe998");line(a+8,b-4,a+13,b-10,3,"#e3bf75")}
   if(grace>0){c.strokeStyle="#a2f6dc";c.lineWidth=4;c.beginPath();c.arc(x,tunnel(y),30*big,0,7);c.stroke()}
   vole(x,tunnel(y),dir,big);
   for(let z of threats){
    let u=clamp(1-z.wait/.54,0,1),a=z.start+(z.target-z.start)*u,b=lift+(z.owl?85:159);
    if(z.locked){
     const f=clamp(1-z.wait/z.warn,0,1);
     if(level<2)box(z.target-34,165+lift,68,depth-165-lift,"#ff573d44");
     else {c.save();c.setLineDash([6,13]);oval(z.target,169+lift,34,11,"#ef8763")}
     for(const side of [-34,34])line(z.target+side,166+lift,z.target+side,depth-2,level<2?3:2,"#ffad86");
     if(level>=2)c.restore();
     box(z.target-34,166+lift,68,9,"#76241c");box(z.target-34,166+lift,68*f,9,"#fff1ad");
     label("!",z.target-6,201+lift,30,"#8a1915");
    }
    let h=b+(tunnel(z.row)-b)*u*u-(!z.owl?60*Math.sin(Math.PI*u):0);
    if(z.owl){oval(a,159+lift,47,5,"#23354960");owl(a,h)}else fox(a,h,z.target>=z.start?1:-1,.63,u*1.1)
   }
  }else{
   path("M0 308Q127 326 236 314T482 315T800 307L800 420H0Z","#a7cadb");
   path("M0 330Q180 323 400 330T800 329V367Q550 362 349 367T0 364Z","#789eaf");
   path("M0 337Q160 330 420 336T800 335V361Q540 357 317 362T0 357Z","#bedde3");
   for(let j=0;j<68;j++){let a=j*47%800;oval(a,370+j%4,2+j%7,1+j%2,j%2?"#799ba2":"#63838c")}
   if(level===2)for(let a of [145,655]){
    c.save();c.translate(a,339);path("M-45 21Q-38 -34 -13 -30L-25 -50L-4 -46L6 -32Q35 -36 43 23L32 20Q27 -25 -5 -16Q-24 -12 -32 23Z","#714731");
    path("M-38 4Q-31 -26 -7 -25L-17 -41L-8 -39L4 -28Q23 -29 34 -4Q18 -25 0 -21Q-24 -23 -38 4Z","#c79661");c.restore()
   }
   let end=aim(),u=jump?clamp(jump.age/jump.duration,0,1):0;
   if(jump)end=jump.to;
   if(!jump){for(let j=1;j<=12;j++){let v=j/12;oval(x+(end-x)*v,275-450*v*(1-v),3,3,"#fff8cd")}}
   oval(end,282,margin(),6,"#b24f28");oval(end,281,margin()-5,3,"#fff");
   if(jump){
    // Centre of both front paws in the rotated drawing is (38,16.5).
    const rot=.81,px=.92*(38*Math.cos(rot)-16.5*Math.sin(rot)),py=.92*(38*Math.sin(rot)+16.5*Math.cos(rot));
    animal(jump.from+(end-jump.from)*u-dir*px*u**4,246-420*u*(1-u)+u**5*(347-py-246),dir,.92,1.56*u-.75);
    path("M-10 0 Q-64 22 -93 -21 Q-48 -14 -12 -19Z","#bf5428");path("M-93 -21L-75 -17L-69 -6Z","#fff6e8");
    oval(-13,-4,36,17,"#c75723");oval(5,2,19,11,"#fcddb0");
    path("M2 -14L-5 -39L13 -25L23 -38L28 -15L46 -3L23 5L6 -1Z","#d76928");path("M12 -3L43 -3L21 6Z","#fff1d5");oval(44,-3,4,3,"#232231");oval(23,-12,3,3,"#182234");
    for(let n of [0,7]){line(3,n,29,n+12,6,"#bc5227");line(29,n+12,38,n+13,5,"#332726");line(-33,n,-57,n-9,6,"#793527")}c.restore()
   }else fox(x,275,dir,.85);
   if(timer>0||caught){
    for(let a of trace)oval(a,347,2,2,"#36596e");
    const color=caught?"#1a8056":"#bb4929";
    oval(end,347,margin(),18,caught?"#94e4b7":"#ffcaad");
    line(end-margin(),330,end-margin(),363,2,color);line(end+margin(),330,end+margin(),363,2,color);
    vole(prey.x,347,prey.d);oval(end,347,4,4,color);
    label(caught?"Träff!":"Miss",end<400?end+44:end-111,351,22,"#15333e")
   }
   box(0,377,800,43,"#183c48");
   label("Tid i luften",18,405,20,"#dbf2ed");
   const d=jump?jump.duration:flightTime(abs(end-x));
   box(147,390,150,12,"#537985");box(147,390,150*d/.9,12,"#ffdb8d");
   label(d.toFixed(2).replace(".",",")+" s",315,405,21);
   label(level?"Språng kvar  "+tries:"Öva fritt",554,405,21,"#ffdf95");
  }
  if(hunt&&walkTo!==null)oval(walkTo,272,11,5,"#246778");
  if(hunt&&prey.alarm>0&&timer<=0&&!caught){
   box(322,65,464,48,"#153949");label("Sorken flyr! Följ de nya ringarna.",335,97,25,"#ffe5a0")
  }
  if(route.length||landing!==null){
   const [a,b]=hunt?[landing,282]:route[route.length-1];
   c.beginPath();c.arc(a,hunt?b:tunnel(b),15,0,Math.PI*2);c.strokeStyle=hunt?"#a83625":"#8df6eb";c.lineWidth=4;c.stroke()
  }
  for(let p of pings){c.strokeStyle="rgba(255,201,84,"+(1-p.age/.65)+")";c.lineWidth=hunt&&p===pings[pings.length-1]?7:3;c.beginPath();c.arc(p.x,hunt?p.y:tunnel(p.y),10+p.age*52,0,7);c.stroke()}
  for(let p of spray)oval(p.x,p.y+lift,4,4,"white");
  if(lift>50){
   for(let i=0;i<38;i++)oval((i*149+t*9)%800,(i*55+t*21)%(lift+29),2,2,"#ffffffa0");
  }
  box(0,0,800,41,"#0b2f3dcc");label(hunt?"Fångst "+(level+1)+" av 3":"Bana "+(level+1)+" av 4",16,29,25);
  label(hunt?["Jämn fart","Stopp och starter","Skydd och riktningsbyten"][level]:"Frön kvar  "+food.length+"     Liv  "+lives, hunt?404:524,29,24,"#ffdf95");
 }
 let sample,loading=false;
 function loadRustle(){
  if(!ac||sample||loading)return;loading=true;
  fetch("assets/r45/m3.mp3").then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b)).then(v=>sample=v).catch(()=>{loading=false})
 }
 function rustle(X,Y){
  pings.push({x:X,y:Y,age:0});
  if(!hunt||!sound||!ac)return;
  if(sample){
   const src=ac.createBufferSource(),pan=ac.createStereoPanner(),vol=ac.createGain(),t0=ac.currentTime;
   src.buffer=sample;pan.pan.value=X/400-1;vol.gain.setValueAtTime(0,t0);vol.gain.linearRampToValueAtTime(.55,t0+.03);vol.gain.linearRampToValueAtTime(0,t0+.24);
   src.connect(vol).connect(pan).connect(ac.destination);src.start(t0,.1+Math.random()*1.35,.25);return
  }
  const buf=ac.createBuffer(1,Math.floor(ac.sampleRate*.13),ac.sampleRate),a=buf.getChannelData(0);
  for(let i=0;i<a.length;i++)a[i]=(Math.random()-.5)*.21*Math.min(1,i/(ac.sampleRate*.022))*(1-i/a.length)**2;
  const src=ac.createBufferSource(),pan=ac.createStereoPanner();pan.pan.value=X/400-1;src.buffer=buf;src.connect(pan).connect(ac.destination);src.start()
 }
 function burst(a,b){for(let i=0;i<30;i++)spray.push({x:a,y:b,vx:Math.random()*240-120,vy:-Math.random()*265,age:0})}
 function reset(){
  rocks=barriers[level];blocked=0;tries=[Infinity,4,3][level];caught=0;grace=0;history=[];manual();footsteps=0;t=0;x=hunt?180:home;y=377;dir=1;lives=3;moving=false;noise=0;range=200;jump=null;timer=0;pings=[];spray=[];trace=[];
  prey={x:hunt?[250,590,570][level]:330,d:level===1?-1:1,cool:0,flight:0,alarm:0};roots=[[222,302],[578,227],[400,377]].slice(0,level===3?1:3);
  food=[[400,302],[748,227],[52,227],[748,377],[578,302]].slice(0,2+level);
  threats=Array.from({length:[1,1,2,3][level]},(_,i)=>({owl:level===1||i===1,start:170+i*210,target:400,row:302,wait:2.45+i*1.17,locked:false,warn:[1.18,1.02,.86,.78][level]}));
 }
 const aim=()=>clamp(x+dir*range,35,765);
 const sheltered=()=>roots.some(([a,b])=>abs(a-x)<32&&abs(b-y)<21);
 // Estimate only from footsteps already heard. No access to destination or queued inputs.
 function listen(dt){
  grace=Math.max(0,grace-dt);
  if(sheltered()||grace>0){history=[];return}
  if(moving)history.push({x,y,t});
  while(history.length&&t-history[0].t>.38)history.shift();
 }
 function lock(z){
  const a=history[0],b=history[history.length-1];
  if(!b||t-b.t>.24||grace>0)return false;
  const span=b.t-a.t;
  let vx=span>.11?clamp((b.x-a.x)/span,-183,183):0;
  if(abs(b.y-a.y)>15||t-b.t>.09)vx=0;
  const lead=z.owl ? .98:[.87,.91,.92,.95][level];
  z.target=clamp(b.x+vx*z.wait*lead,35,765);z.row=b.y;z.locked=true;return true
 }
 function sork(dt,dx,dy){
  let j=links.find(a=>abs(a-x)<25),r=rows.find(a=>abs(a-y)<22),ox=x,oy=y;
  if(route.length){
   const [a,b]=route[0],distance=Math.hypot(a-x,b-y),step=dt*(a===x?173:183);
   if(a!==x)dir=Math.sign(a-x);
   if(distance<=step){x=a;y=b;route.shift()}
   else{x+=(a-x)*step/distance;y+=(b-y)*step/distance}
  }else if(dy&&j!=null){x=j;y=clamp(y+dy*dt*173,227,377)}
  else if(dx&&r!=null){dir=dx;y=r;x=clamp(x+dx*dt*183,35,765)}
  else if(dx&&j!=null){const dest=nearest(rows,y);y+=clamp(dest-y,-173*dt,173*dt)}
  blocked=Math.max(0,blocked-dt);
  // Apply the same wall to held keys, single taps and queued pointer routes.
  for(const [a,b] of rocks){
   if(abs(y-b)<23&&((ox<=a-42&&x>a-42)||(ox>=a+42&&x<a+42))){
    x=a+42*Math.sign(ox-a);route=[];blocked=1.5;
   }
  }
  moving=x!==ox||y!==oy;
  listen(dt);
  food=food.filter(([a,b])=>abs(a-x)>22||abs(b-y)>22);
  if(!food.length&&abs(x-home)<23&&y>357)return success();
  if(grace===0&&food.length)info(blocked?"En sten spärrar vägen. Gå tillbaka till en korsning och byt gång.":level<2?"Stanna före det röda fältet, vänd eller sök skydd under en rot.":"Se upp mellan de streckade linjerna. Ta en sidogång förbi stenarna.");
  if(!food.length&&grace===0)info("Alla frön klara! Till boet nere till vänster.");
  if(moving&&noise<=0){noise=.26;rustle(x,y)}
  for(let z of threats){
   z.wait-=dt;
   if(!z.locked){
    z.start=400+294*Math.sin(t*(z.owl?1.35:.8)+threats.indexOf(z)*2);
    z.target=z.start;
    if(z.wait<=z.warn){
     if(threats.some(o=>o!==z&&o.locked&&z.warn-o.wait<.85)||!lock(z)){z.wait=z.warn+(history.length ? .22:.64);continue}
    }
   }
   if(z.locked&&z.wait<=0){
    burst(z.target,163);
    z.locked=false;z.wait=[3.85,3.55,3.25,2.98][level];
    if(abs(z.target-x)<34&&!sheltered()&&grace<=0){
     R45.loss(dialog);if(--lives===0)return panel("lost","När nedslaget markeras är siktet låst. Ta dig undan eller sök skydd under en rot.","Försök igen");
     manual();release();history=[];grace=1.6;x=home;y=377;moving=false;
     for(const other of threats){other.locked=false;other.wait=2.8+threats.indexOf(other)*1.17}
     info("Undvik hela den markerade zonen. Ringen skyddar dig en kort stund. Du behåller fröna du redan har samlat.");
     break
    }
   }
  }
 }
 function flee(){
  const p=prey;
  p.d=p.x>=x?1:-1;
  p.flight=level===1?.88:1.16;p.alarm=1.15;p.cool=2.1;
  noise=0
 }
 function huntStep(dt,dx,dy){
  if(caught){caught-=dt;if(caught<=0){caught=0;return success()}return}if(timer>0){timer-=dt;if(timer<=0){jump=null;trace=[];if(!tries)return panel("lost","Sprången tog slut. Följ två ringar och jämför med tiden i luften. Försök igen på samma bana.","Försök igen");info(help())}return}
  if(walkTo!==null&&!jump){
   const delta=walkTo-x;
   if(abs(delta)<7)walkTo=null;
   else dx=Math.sign(delta)
  }
  if(landing!==null&&!jump){
   const delta=landing-x;
   if(abs(delta)>324)dx=Math.sign(delta);
   else{dir=Math.sign(delta)||dir;range=abs(delta);landing=null;leap()}
  }
  const oldX=x;
  moving=!!dx&&!jump;
  if(!jump){if(dx){dir=dx;x=clamp(x+dx*dt*172,46,754)}range=clamp(range-dy*dt*150,75,324)}
  if(jump&&dt>jump.duration-jump.age){
   const excess=dt-(jump.duration-jump.age);dt-=excess;t-=excess;
  }
  const p=prey;p.cool-=dt;p.flight-=dt;p.alarm-=dt;
  // A brief, nearby run can startle the vole. Aiming alone is silent.
  const distance=abs(p.x-x);
  footsteps=Math.max(0,footsteps+abs(x-oldX)-(moving?0:dt*85));
  if(!level||distance>[0,198,278][level]||p.cool>0)footsteps=0;
  if(level&&!jump&&footsteps>=(level===1?28:13)){
   flee();footsteps=0;
  }
  let speed=level===0?94:level===1?(t%4<.8?0:90+42*Math.sin(t*2)):139;
  if(p.flight>0)speed=level===1?137:176;
  p.x+=dt*speed*p.d;
  if(p.x<55||p.x>745){p.d*=-1;p.x=clamp(p.x,55,745)}
  if(noise<=0&&speed){rustle(p.x,297);noise=.32}
  if(jump){
   jump.age+=dt;trace.push(p.x);
   if(jump.age+1e-8>=jump.duration){
    x=jump.to;burst(x,275);tries--;
    const covered=level===2&&[145,655].some(a=>abs(a-p.x)<32);
    if(!covered&&abs(x-p.x)<=margin()){caught=1.12;info("Träff! Framtassarna landade över sorken.");return}
    if(level&&abs(x-p.x)<190)flee();
    timer=1.65;info(covered?"Sorken hann in under roten. Vänta tills den är ute igen.":"Sorken var "+(p.x>x?"till höger":"till vänster")+" om nedslaget. Prickarna visar vägen den tog.")
   }
  }
 }
 function info(s){if(el("Info").textContent!==s)el("Info").textContent=s}
 function help(){return hunt?"Tryck ovanför snön för att gå. Tryck i snön för att hoppa. Följ prasslet eller ringarna. Den tjockaste är nyast. Sikta där sorken kommer att vara när du landar!"+(level?" Dina steg kan skrämma den. Du har "+(level===1?"fyra":"tre")+" språng."+(level===2?" Under en rot sitter sorken säkert.":"")+"":" Använd också pilarna och Hoppa om du vill.") : "Samla fröna och ta dig hem. Tryck i en gång eller använd pilarna. Byt gång vid en korsning för att komma runt stenar. När rovdjuret siktat klart markeras platsen för nedslaget. Stanna med Stopp eller mellanslag, vänd eller ta skydd under en rot."}
 function release(){keys.clear();for(const b of dialog.querySelectorAll(".on"))b.classList.remove("on")}
 function panel(mode,s,title){
  phase=mode;release();info(s);el("Go").hidden=mode==="run";el("Pad").hidden=mode!=="run";el("Pause").hidden=mode!=="run";
  el("Go").textContent=title||"";if(mode!=="run")el("Go").focus({preventScroll:true});else cv.focus({preventScroll:true})
 }
 function success(){
  if(level===(hunt?2:3)){win();panel("won",(hunt?"Tre fångster!":"Alla fyra banor klara!")+" Skriv "+word+" i krysset.","Till krysset")}
  else{save(level+1);panel("next",hunt?["Första fångsten! Nu stannar sorken ibland och kan vända om den hör dina steg.","Två fångster! Nu reagerar sorken på steg längre bort, flyr snabbare och kan ta skydd under rötterna."][level]:["Tillbaka i boet! Nu jagar en uggla. Byt gång vid en korsning för att komma runt stenen.","Nu jagar både räven och ugglan. Streckade linjer visar var de slår ner.","Sista banan! Två rävar, en uggla och bara en skyddande rot."][level],"Fortsätt")}
 }
 function start(){
  if(phase==="won")return dialog.close();
  if(hunt&&sound&&window.AudioContext){ac??=new AudioContext();ac.resume();loadRustle()}
  if(phase==="next")level++;
  if(phase!=="pause")reset();
  panel("run",help());last=performance.now()
 }
 function pause(){if(phase==="run"){manual();panel("pause","Spelet är pausat.","Fortsätt")}}
 function tick(now){
  if(!dialog.open)return;
  if(phase==="run"){
   let dt=clamp((now-last)/1000,0,.04);t+=dt;noise-=dt;
   pings=pings.filter(p=>(p.age+=dt)<.65);spray=spray.filter(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=dt*615;return (p.age+=dt)<.65});
   const ax=(a,b)=>Number(keys.has("Arrow"+a))-Number(keys.has("Arrow"+b));
   (hunt?huntStep:sork)(dt,ax("Right","Left"),ax("Down","Up"));draw()
  }
  last=now;frame=requestAnimationFrame(tick)
 }
 function leap(){walkTo=null;if(hunt&&phase==="run"&&!jump&&timer<=0&&abs(aim()-x)>25)jump={from:x,to:aim(),age:0,duration:flightTime(abs(aim()-x))}}
 cv.style.cursor="pointer";
 cv.addEventListener("click",e=>{
  if(phase!=="run"||jump||timer>0)return;
  const pos=point(cv,e);if(!pos)return;
  cv.focus({preventScroll:true});
  const a=clamp(pos.x,35,765),b=nearest(rows,hunt?pos.y:world(pos.y));
  if(hunt){
   manual();
   if(pos.y<218)walkTo=clamp(a,46,754);
   else landing=abs(a-x)>25?a:null;
   return
  }
  route=[];
  if(Math.hypot(x-a,tunnel(y)-pos.y)<25)return;
  // Finish the current vertical passage before changing passages.
  const row=nearest(rows,y),inPassage=abs(row-y)>0.01;
  if(inPassage||row!==b){
   const col=inPassage?x:nearest(links,a);
   if(col!==x)route.push([col,y]);
   route.push([col,b])
  }
  route.push([a,b])
 });
 function manual(){route=[];landing=null;walkTo=null}
 for(let b of dialog.querySelectorAll("[data-k]")){
  let since;
  function tap(){
   const k=b.dataset.k,sign=/Left|Down/.test(k)?-1:1,vertical=/Up|Down/.test(k);
   manual();
   if(hunt){
    if(jump||timer>0)return;
    if(vertical)range=clamp(range+sign*21,75,324);
    else{dir=sign;walkTo=clamp(x+sign*23,46,754)}
   }else{
    const vals=vertical?rows:links,v=vertical?y:x,d=vertical?-sign:sign;
    const next=vals.filter(n=>(n-v)*d>12);
    if(!next.length)return;
    const dest=nearest(next,v);
    if(vertical){const col=nearest(links,x);route=[[col,y],[col,dest]]}
    else{const row=nearest(rows,y);route=[[x,row],[dest,row]]}
   }
  }
  b.onpointerdown=e=>{if(phase!=="run")return;manual();since=t;e.preventDefault();b.setPointerCapture(e.pointerId);keys.add(b.dataset.k);b.classList.add("on")};
  b.addEventListener("pointerup",()=>{if(phase==="run"&&t-since<.14)tap()});
  b.onclick=e=>{if(!e.detail&&phase==="run")tap()};
  b.onlostpointercapture=b.onpointercancel=b.onpointerup=()=>{keys.delete(b.dataset.k);b.classList.remove("on")}
 }
 function halt(){manual();release();cv.focus({preventScroll:true})}
 el("Stop").onclick=halt;
 dialog.onkeydown=e=>{
  if(!hunt&&phase==="run"&&e.key===" "&&e.target===cv){e.preventDefault();halt();return}
  if(e.key.startsWith("Arrow")){e.preventDefault();if(phase!=="run"||(!hunt&&e.repeat))return;cv.focus({preventScroll:true});manual();keys.add(e.key)}
  if(e.key===" "&&phase==="run"&&e.target===cv){e.preventDefault();if(!e.repeat)leap()}
  if(e.key==="p"&&!e.repeat)phase==="pause"?start():pause()
 };
 dialog.onkeyup=e=>keys.delete(e.key);
 window.addEventListener("blur",()=>{if(dialog.open)pause()});
 document.addEventListener("visibilitychange",()=>{if(document.hidden&&dialog.open)pause()});
 el("Jump").onclick=()=>{manual();leap();cv.focus()};el("Pause").onclick=pause;el("Close").onclick=()=>dialog.close();el("Go").onclick=start;
 el("Sound").onclick=()=>{sound=!sound;el("Sound").textContent=sound?"Ljud på":"Ljud av";if(hunt&&sound&&window.AudioContext){ac??=new AudioContext();ac.resume();loadRustle()}if(phase==="run")cv.focus()};
 dialog.onclose=()=>{if(dialog.open)return;cancelAnimationFrame(frame);release();back?.()};
 cv.tabIndex=-1;
 function open(k,n,onSave,onWin,onBack){
  word=k;hunt=k==="HÖRSEL";level=clamp(n||0,0,hunt?2:3);save=onSave;win=onWin;back=onBack;
  dialog.classList.toggle("vole",!hunt);el("Stop").hidden=hunt;
  window.dispatchEvent(new Event("winter-arcade-open"));reset();draw();
  el("Sound").hidden=!hunt;el("Title").textContent=games[k].name;el("Jump").hidden=!hunt;
  cv.setAttribute("aria-label",games[k].name+". "+help());
  dialog.showModal();panel("intro",help(),"Starta");fitSnow();cancelAnimationFrame(frame);frame=requestAnimationFrame(tick)
 }
 function clue(a,i,r,col,storyText,why,follow,alt,linkTo){
  hunt=i===63;level=0;reset();if(!hunt){x=264;y=302}else pings=[{x:430,y:297,age:.31}];draw();
  const pic=document.createElement("canvas");pic.width=1300;pic.height=712;pic.getContext("2d").drawImage(cv,150,88,1300,712,0,0,1300,712);
  DATA.clues.push({a,i,r,c:col,d:1,snow:true,scene:"sno",kind:"Spel",title:games[a].name,storyText,reading:storyText,why,follow,alt,linkTo,img:pic.toDataURL("image/webp")});
 }
 clue("BYTESDJUR",62,0,3,"Ett grässtrå darrar. Under snön kilar en sork mellan torra stjälkar. Ett frö till, sedan hem till boet. Då knarrar det ovanför. Två framtassar har stannat mitt över gången.","Sorken är ett bytesdjur för både räven och ugglan. Snön döljer sorken, men ljud kan avslöja den. I spelet används de senaste stegen för att uppskatta vart sorken är på väg.","När lönar det sig att stanna upp även om du behöver hitta mat?","En sork i ett nät av gångar under snön. En räv står ovanför.",67);
 clue("HÖRSEL",63,1,10,"Räven lyfter ena framtassen och står alldeles stilla. Ett prassel. Så ett till, lite längre bort. När räven landar kommer sorken redan att ha hunnit en bit. Var ska räven sätta ner tassarna?","Räven använder sin hörsel för att lokalisera en sork under snön. Ringarna i spelet visar varifrån ljudet kom.","Hur ändras avståndet du behöver sikta framför sorken om den springer dubbelt så fort och hoppet tar lika lång tid?","En räv riktar sig mot ett prassel som visas med en ring i snön.",66);
 DATA.crossings+=2;
 return {games,open,point,close(){if(dialog.open){back=null;dialog.close()}}}
})();
