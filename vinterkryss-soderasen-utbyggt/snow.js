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
 </style><div class="snBar"><strong id="snTitle"></strong><button id="snSound">Ljud på</button><button id="snPause">Paus</button><button id="snClose" aria-label="Stäng spelet">✕</button></div>
 <canvas width="1600" height="840"></canvas><p id="snInfo" role="status"></p>
 <div class="snBar"><button id="snGo">Starta</button><div class="snBar" id="snPad">
 <button data-k="ArrowLeft" aria-label="Vänster">◀︎</button><button data-k="ArrowRight" aria-label="Höger">▶︎</button>
 <button data-k="ArrowUp" aria-label="Upp">▲</button><button data-k="ArrowDown" aria-label="Ner">▼</button><button id="snJump">Hoppa</button></div></div>`;
 document.body.append(dialog);
 const el=id=>dialog.querySelector("#sn"+id),cv=dialog.querySelector("canvas"),c=cv.getContext("2d"),abs=Math.abs,clamp=(n,a,b)=>Math.max(a,Math.min(n,b)),keys=new Set();
 c.scale(2,2);
 let hunt,level,phase,word,win,save,back,frame,last,t,x,y,dir,food,lives,threats,roots,prey,jump,range,timer,pings,spray,trace,noise,ac,sound=true,moving;
 let route=[],landing=null,walkTo=null,footsteps=0;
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
 function draw(){
  scenery();
  if(!hunt){
   box(0,194,800,226,"#57717a");
   for(let j of links)line(j,227,j,377,46,"#253d45");
   for(let r of rows)line(34,r,766,r,49,"#253d45");
   for(let [a,b] of roots){line(a-32,b-20,a+32,b-20,13,"#b68155");line(a-29,b-20,a-38,b+15,9,"#b68155");line(a+29,b-20,a+38,b+15,9,"#b68155")}
   oval(home,377,34,21,"#bd9062");oval(home,377,27,15,"#694535");label("BO",34,384,20);
   for(let [a,b] of food){oval(a,b,13,9,"#f4af34");oval(a-3,b-3,8,4,"#ffe998");line(a+8,b-4,a+13,b-10,3,"#e3bf75")}
   vole(x,y,dir);
   for(let z of threats){
    let u=clamp(1-z.wait/.54,0,1),a=z.start+(z.target-z.start)*u,b=z.owl?85:159;
    if(z.wait<1.15){box(z.target-34,165,68,247,"#ff795448");label("!",z.target-6,191,30,"#ad3021")}
    let h=b+(z.row-b)*u*u-(!z.owl?60*Math.sin(Math.PI*u):0);
    if(z.owl){oval(a,159,47,5,"#23354960");owl(a,h)}else fox(a,h,z.target>=z.start?1:-1,.63,u*1.1)
   }
  }else{
   let end=aim(),u=jump?clamp(jump.age/.72,0,1):0;
   if(jump)end=jump.to;
   if(!jump){for(let j=1;j<=12;j++){let v=j/12;oval(x+(end-x)*v,275-450*v*(1-v),3,3,"#fff8cd")}}
   oval(end,282,30,7,"#da632d");oval(end,281,21,4,"#fff");
   fox(x+(end-x)*u,275-450*u*(1-u)+u**6*32,dir,.85,jump?1.9*u-.64:0);
   if(timer>0){for(let a of trace)oval(a,347,3,3,"#36596e");vole(prey.x,347,prey.d);line(end,290,end,365,3,"#c95036")}
   if(level===2){for(let a of [145,655]){box(a-30,301,60,14,"#896148");line(a-26,305,a-40,340,9,"#896148")}}
   label("Språng",22,400,21,"#244259");box(122,386,162,12,"#91b7c8");box(122,386,range/2,12,"#256771");
  }
  if(hunt&&walkTo!==null)oval(walkTo,272,11,5,"#246778");
  if(hunt&&prey.alarm>0&&timer<=0){
   box(322,360,464,48,"#153949");label("Sorken flyr! Följ de nya ringarna.",335,392,25,"#ffe5a0")
  }
  if(route.length||landing!==null){
   const [a,b]=hunt?[landing,282]:route[route.length-1];
   c.beginPath();c.arc(a,b,15,0,Math.PI*2);c.strokeStyle=hunt?"#a83625":"#8df6eb";c.lineWidth=4;c.stroke()
  }
  for(let p of pings){c.strokeStyle="rgba(255,201,84,"+(1-p.age/.65)+")";c.lineWidth=4;c.beginPath();c.arc(p.x,p.y,10+p.age*52,0,7);c.stroke()}
  for(let p of spray)oval(p.x,p.y,4,4,"white");
  box(0,0,800,41,"#0b2f3dcc");label(hunt?"Fångst "+(level+1)+" av 3":"Bana "+(level+1)+" av 4",16,29,25);
  label(hunt?["Jämn fart","Stopp och starter","Skydd och riktningsbyten"][level]:"Frön kvar  "+food.length+"     Liv  "+lives, hunt?404:524,29,24,"#ffdf95");
 }
 function rustle(X,Y){
  pings.push({x:X,y:Y,age:0});
  if(!hunt||!sound||!ac)return;
  const buf=ac.createBuffer(1,Math.floor(ac.sampleRate*.13),ac.sampleRate),a=buf.getChannelData(0);
  for(let i=0;i<a.length;i++)a[i]=(Math.random()-.5)*.21*Math.min(1,i/(ac.sampleRate*.022))*(1-i/a.length)**2;
  const src=ac.createBufferSource(),pan=ac.createStereoPanner();pan.pan.value=X/400-1;src.buffer=buf;src.connect(pan).connect(ac.destination);src.start()
 }
 function burst(a,b){for(let i=0;i<30;i++)spray.push({x:a,y:b,vx:Math.random()*240-120,vy:-Math.random()*265,age:0})}
 function reset(){
  manual();footsteps=0;t=0;x=hunt?180:home;y=377;dir=1;lives=3;moving=false;noise=0;range=200;jump=null;timer=0;pings=[];spray=[];trace=[];
  prey={x:hunt?[250,590,570][level]:330,d:level===1?-1:1,cool:0,flight:0,alarm:0};roots=[[222,302],[578,227],[400,377]].slice(0,level===3?1:3);
  food=[[400,302],[748,227],[52,227],[748,377],[578,302]].slice(0,2+level);
  threats=Array.from({length:[1,1,2,3][level]},(_,i)=>({owl:level===1||i===1,start:170+i*210,target:400,row:302,wait:2.6+i*1.35}));
 }
 const aim=()=>clamp(x+dir*range,35,765);
 const sheltered=()=>roots.some(([a,b])=>abs(a-x)<32&&abs(b-y)<21);
 function sork(dt,dx,dy){
  let j=links.find(a=>abs(a-x)<25),r=rows.find(a=>abs(a-y)<22),ox=x,oy=y;
  if(route.length){
   const [a,b]=route[0],distance=Math.hypot(a-x,b-y),step=dt*(a===x?173:183);
   if(a!==x)dir=Math.sign(a-x);
   if(distance<=step){x=a;y=b;route.shift()}
   else{x+=(a-x)*step/distance;y+=(b-y)*step/distance}
  }else if(dy&&j!=null){x=j;y=clamp(y+dy*dt*173,227,377)}
  else if(dx&&r!=null){dir=dx;y=r;x=clamp(x+dx*dt*183,35,765)}
  moving=x!==ox||y!==oy;
  food=food.filter(([a,b])=>abs(a-x)>22||abs(b-y)>22);
  if(!food.length&&abs(x-home)<23&&y>357)return success();
  if(!food.length)info("Alla frön är samlade. Tillbaka till boet nere till vänster!");
  if(moving&&noise<=0){noise=.26;rustle(x,y)}
  for(let z of threats){
   z.wait-=dt;
   if(z.wait>1.15){z.start=400+294*Math.sin(t*(z.owl?1.35:.8)+threats.indexOf(z)*2);if(moving&&!sheltered()){z.target=x;z.row=y}}
   if(z.wait<=0){
    burst(z.target,163);
    if(abs(z.target-x)<34&&!sheltered()){
     if(--lives===0)return panel("lost","Du blev fångad. Lämna det röda fältet när du ser det.","Försök igen");
     route=[];x=home;y=377
    }
    z.wait=3.9-level*.2;z.target=400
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
  if(timer>0){timer-=dt;if(timer<=0){jump=null;trace=[];info(help())}return}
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
   if(jump.age>=.72){
    x=jump.to;burst(x,275);
    const covered=level===2&&[145,655].some(a=>abs(a-p.x)<32);
    if(!covered&&abs(x-p.x)<31)return success();
    if(level&&abs(x-p.x)<190)flee();
    timer=1.65;info(covered?"Sorken hann in under roten. Vänta tills den är ute igen.":"Sorken var "+(p.x>x?"till höger":"till vänster")+" om nedslaget. Prickarna visar vägen den tog.")
   }
  }
 }
 function info(s){if(el("Info").textContent!==s)el("Info").textContent=s}
 function help(){return hunt?"Tryck ovanför snön för att gå. Tryck i snön för att hoppa. Sikta framför sorken!"+(level?" Dina steg kan skrämma den. Stanna och följ ringarna.":" Använd också pilarna och Hoppa om du vill.") : "Tryck i en gång för att springa dit. Samla fröna och ta dig hem till boet. Undvik röda fält eller ta skydd under en rot. Du kan också använda pilarna."}
 function release(){keys.clear();for(const b of dialog.querySelectorAll(".on"))b.classList.remove("on")}
 function panel(mode,s,title){
  phase=mode;release();info(s);el("Go").hidden=mode==="run";el("Pad").hidden=mode!=="run";el("Pause").hidden=mode!=="run";
  el("Go").textContent=title||"";if(mode!=="run")el("Go").focus({preventScroll:true});else cv.focus({preventScroll:true})
 }
 function success(){
  if(level===(hunt?2:3)){win();panel("won",(hunt?"Tre fångster!":"Alla fyra banor klara!")+" Skriv "+word+" i krysset.","Till krysset")}
  else{save(level+1);panel("next",hunt?["Första fångsten! Nu stannar sorken ibland och kan vända om den hör dina steg.","Två fångster! Nu reagerar sorken på steg längre bort, flyr snabbare och kan ta skydd under rötterna."][level]:["Tillbaka i boet! Nu jagar en uggla.","Nu jagar både räven och ugglan.","Sista banan! Två rävar, en uggla och bara en skyddande rot."][level],"Fortsätt")}
 }
 function start(){
  if(phase==="won")return dialog.close();
  if(hunt&&sound&&window.AudioContext){ac??=new AudioContext();ac.resume()}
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
 function leap(){walkTo=null;if(hunt&&phase==="run"&&!jump&&timer<=0&&abs(aim()-x)>25)jump={to:aim(),age:0}}
 cv.style.cursor="pointer";
 cv.addEventListener("click",e=>{
  if(phase!=="run"||jump||timer>0)return;
  const pos=point(cv,e);if(!pos)return;
  cv.focus({preventScroll:true});
  const a=clamp(pos.x,35,765),b=nearest(rows,pos.y);
  if(hunt){
   manual();
   if(pos.y<218)walkTo=clamp(a,46,754);
   else landing=abs(a-x)>25?a:null;
   return
  }
  route=[];
  if(Math.hypot(x-a,y-pos.y)<18)return;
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
 dialog.onkeydown=e=>{
  if(e.key.startsWith("Arrow")){e.preventDefault();manual();keys.add(e.key)}
  if(e.key===" "&&phase==="run"&&e.target===cv){e.preventDefault();if(!e.repeat)leap()}
  if(e.key==="p"&&!e.repeat)phase==="pause"?start():pause()
 };
 dialog.onkeyup=e=>keys.delete(e.key);
 window.addEventListener("blur",()=>{if(dialog.open)pause()});
 document.addEventListener("visibilitychange",()=>{if(document.hidden&&dialog.open)pause()});
 el("Jump").onclick=()=>{manual();leap();cv.focus()};el("Pause").onclick=pause;el("Close").onclick=()=>dialog.close();el("Go").onclick=start;
 el("Sound").onclick=()=>{sound=!sound;el("Sound").textContent=sound?"Ljud på":"Ljud av";if(hunt&&sound&&window.AudioContext){ac??=new AudioContext();ac.resume()}if(phase==="run")cv.focus()};
 dialog.onclose=()=>{if(dialog.open)return;cancelAnimationFrame(frame);release();back?.()};
 cv.tabIndex=-1;
 function open(k,n,onSave,onWin,onBack){
  word=k;hunt=k==="HÖRSEL";level=clamp(n||0,0,hunt?2:3);save=onSave;win=onWin;back=onBack;
  window.dispatchEvent(new Event("winter-arcade-open"));reset();draw();
  el("Sound").hidden=!hunt;el("Title").textContent=games[k].name;el("Jump").hidden=!hunt;
  cv.setAttribute("aria-label",games[k].name+". "+help());
  dialog.showModal();panel("intro",help(),"Starta");cancelAnimationFrame(frame);frame=requestAnimationFrame(tick)
 }
 function clue(a,i,r,col,storyText,why,follow,alt,linkTo){
  hunt=i===63;level=0;reset();if(!hunt){x=264;y=302}else pings=[{x:430,y:297,age:.31}];draw();
  const pic=document.createElement("canvas");pic.width=1300;pic.height=712;pic.getContext("2d").drawImage(cv,150,88,1300,712,0,0,1300,712);
  DATA.clues.push({a,i,r,c:col,d:1,snow:true,scene:"sno",kind:"Spel",title:games[a].name,storyText,reading:storyText,why,follow,alt,linkTo,img:pic.toDataURL("image/webp")});
 }
 clue("BYTESDJUR",62,0,3,"Ett grässtrå darrar. Under snön kilar en sork mellan torra stjälkar. Ett frö till, sedan hem till boet. Då knarrar det ovanför. Två framtassar har stannat mitt över gången.","Sorken är ett bytesdjur för både räven och ugglan. Snön döljer sorken, men ljud kan avslöja den.","När lönar det sig att stanna upp även om du behöver hitta mat?","En sork i ett nät av gångar under snön. En räv står ovanför.",67);
 clue("HÖRSEL",63,1,10,"Räven lyfter ena framtassen och står alldeles stilla. Ett prassel. Så ett till, lite längre bort. När räven landar kommer sorken redan att ha hunnit en bit. Var ska räven sätta ner tassarna?","Räven använder sin hörsel för att lokalisera en sork under snön. Ringarna i spelet visar varifrån ljudet kom.","Hur ändras avståndet du behöver sikta framför sorken om den springer dubbelt så fort och hoppet tar lika lång tid?","En räv riktar sig mot ett prassel som visas med en ring i snön.",66);
 DATA.crossings+=2;
 return {games,open,point,close(){if(dialog.open){back=null;dialog.close()}}}
})();
