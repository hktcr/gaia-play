"use strict";
(()=>{
 const q=id=>document.getElementById(id);
 const dialog=q("arcade"),dock=q("winter-game"),launch=q("game-start"),canvas=q("arcade-canvas"),ctx=canvas.getContext("2d"),
   menu=q("arcade-intro"),go=q("arcade-go"),retry=q("arcade-retry"),pause=q("arcade-pause"),close=q("arcade-close"),
   buttons=[...q("arcade-controls").querySelectorAll("button")], engine=globalThis.WinterArcadeEngine, reduce=matchMedia("(prefers-reduced-motion: reduce)");
 const games={
  "NÖTVÄCKA":{mode:"forest",name:"Göm vinterförrådet",scene:"Vinterarkad · Bokskogen",intro:"Hoppa över grenar, väj för sparvhöken och fånga minst fem frön innan du når förrådet. I naturen kan fågeln klättra på stammar och gömma frön i barksprickor.",how:"Styr med ← och →. Hoppa med ↑ eller mellanslag. På pekskärm använder du knapparna under spelet.",unit:"Frön",action:"Hoppa"},
  "STRÖMSTARE":{mode:"water",name:"Under isranden",scene:"Vinterarkad · Vinterbäcken",intro:"Dyk efter minst fem larver, väj för stenarna och ta dig till målet. Gå upp till ytan för att andas. Sedan kan du dyka igen.",how:"Styr med ← och →. Simma upp med ↑ och dyk med ↓. På pekskärm använder du knapparna under spelet.",unit:"Larver",action:"Ytan"}
 };
 const directions={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down"," ":"up",a:"left",d:"right",w:"up",s:"down"};
 let best=0;
 let key=null,onWin=null,confirmed=false,state=null,phase="intro",frame=0,stamp=0,keys=new Set(),fingers=new Map(),W=960,hud="",lastCue="";
 const xy=(x,y)=>[x,y];
 function poly(points,color){ctx.fillStyle=color;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();}
 function ellipse(x,y,rx,ry,c){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill();}
 function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h);}
 function line(pts,c,w=2){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap="round";ctx.lineJoin="round";ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();}
 function text(s,x,y,c="#fff2ca",size=17){ctx.fillStyle=c;ctx.font="700 "+size+"px system-ui";ctx.fillText(s,x,y);}
 function tree(x,y,h,tone,snow=false){
  poly([xy(x-5,y),xy(x+6,y),xy(x+5,y-h*.78),xy(x-3,y-h*.78)],"#544a36");
  for(let i=0;i<3;i++){const t=y-h+i*h*.19,w=h*(.16+i*.045);poly([xy(x,t),xy(x-w,t+h*.45),xy(x+w,t+h*.42)],tone);
   if(snow)poly([xy(x,t),xy(x-w*.56,t+h*.26),xy(x-5,t+h*.22),xy(x+w*.58,t+h*.31)],"#a2c5bd");}
 }
 function bird(mode,x,y,t,surface=0){
  ctx.save();ctx.translate(x,y);
  const a=reduce.matches?0:Math.sin(t*15)*4;
  if(mode==="forest"){
   poly([[-31,4],[-49,9],[-46,16],[-26,15],[-14,8]],"#344e50");
   line([[-45,11],[-29,11]],"#7d9ca4",2.4);
   poly([[-36,3],[-24,-8],[-1,-13],[24,-9],[34,0],[25,15],[3,21],[-17,17],[-31,11]],"#985c3d");
   poly([[-28,8],[-10,9],[18,1],[27,3],[24,12],[3,19],[-14,16]],"#ce9266");
   poly([[-30,1],[-20,-9],[-1,-15],[15,-14],[17,-3],[-8,10],[-24,9]],"#587482");
   poly([[-29,1],[-18,-9],[-2,-13],[11,-10],[-8,2],[-25,7]],"#87a6aa");
   line([[-23,4],[-11,1],[1,-5]],"#bfd1cd",1.9);
   poly([[-24,7],[-13,-3+a],[5,-2],[0,6],[-15,12]],"#405e70");
   ellipse(17,-9,17,14,"#7da2aa");
   poly([[3,-8],[13,-11],[32,-9],[30,2],[17,8],[6,4]],"#f4ead2");
   poly([[0,-8],[11,-13],[23,-13],[34,-10],[34,-7],[12,-8],[2,-3]],"#263338");
   poly([[32,-12],[53,-8],[34,-5]],"#263b3b");
   line([[35,-8],[48,-8]],"#95a59c",1.4);
   ellipse(22,-11,2.7,2.6,"#142527");ellipse(23,-12,.85,.85,"#fff5cd");
   line([[-8,15],[-8,22],[-17,23]],"#43382d",2.4);
   line([[2,16],[4,21],[-2,24],[-9,24]],"#534435",2.5);
  }else{
   poly([[-23,3],[-37,-2],[-42,-13],[-32,-11],[-14,-3]],"#342827");
   poly([[-31,-8],[-23,-5],[-13,0],[-23,2]],"#614b43");
   poly([[-30,1],[-12,-11],[12,-12],[28,-7],[35,2],[27,16],[12,21],[-12,19],[-27,12]],"#493831");
   poly([[-28,3],[-12,-7],[12,-8],[13,3],[-3,9],[-20,12]],"#665045");
   poly([[6,7],[14,-9],[31,-11],[36,-4],[31,8],[24,13],[15,12]],"#fbf2de");
   poly([[10,9],[22,13],[28,10],[25,15],[17,17]],"#c9c5ab");
   poly([[-26,3],[-12,-4+a],[4,-1],[0,8],[-12,12],[-24,10]],"#302c29");
   line([[-21,7],[-9,6],[1,1]],"#9b8270",1.5);
   ellipse(19,-13,15,12,"#4c3730");
   poly([[9,-17],[16,-24],[28,-21],[34,-14],[23,-16]],"#695041");
   poly([[31,-15],[47,-10],[31,-8]],"#252d30");
   ellipse(25,-15,2.65,2.65,"#141d20");ellipse(26,-16,.9,.9,"#fff1c9");
   if(y>surface+14){line([[-13,14],[-22,19],[-30,18]],"#29292b",2.4);line([[-6,16],[-16,22],[-23,23]],"#2f2c2b",2.6);}
  }
  ctx.restore();
 }
 function forest(s){
  const g=ctx.createLinearGradient(0,0,0,480);g.addColorStop(0,"#15363f");g.addColorStop(.79,"#90aaa1");g.addColorStop(1,"#e3ddd0");rect(0,0,W,480,g);
  ellipse(W*.81,72,48,48,"#e9caa777");
  const off=(s.cam*.16)%320;
  for(let i=-1;i<Math.ceil(W/320)+1;i++){const x=i*320-off;poly([[x,292],[x+77,182],[x+173,228],[x+235,173],[x+326,270],[x+330,345],[x,351]],"#52766f");}
  const landoff=(s.cam*.37)%146;
  for(let i=-1;i<Math.ceil(W/146)+1;i++){const x=i*146-landoff;tree(x+28,334,146+((i+15)%3)*24,"#284f48",true);tree(x+95,343,94+((i+15)%2)*29,"#376158",true);}
  const fg=(s.cam*.67)%350;
  for(let i=-1;i<Math.ceil(W/350)+1;i++){const x=i*350-fg;
   poly([[x+2,366],[x+16,68],[x+33,58],[x+23,367]],"#4c5143");
   line([[x+21,165],[x+48,117],[x+59,71]],"#4c5143",6);
   line([[x+15,218],[x-8,157],[x-25,139]],"#4c5143",6);
  }
  rect(0,s.p.ground,W,113,"#9eb9ab");
  const gr=s.cam%210;
  for(let i=-1;i<Math.ceil(W/210)+1;i++){const x=i*210-gr;poly([[x,367],[x+75,359],[x+143,366],[x+210,367],[x+166,389],[x+65,391],[x,386]],"#e1e9d8");poly([[x,431],[x+106,409],[x+210,432],[x+180,445],[x+70,438]],"#7b9f91");}
  for(const [ox,w,h] of s.p.obstacles){const x=ox-s.cam;if(x+w<0||x>W)continue;const y=s.p.ground;
   poly([[x,y],[x+10,y-h*.72],[x+w-15,y-h],[x+w,y-h*.42],[x+w-5,y]],"#554838");
   line([[x+8,y-h*.72],[x+w-15,y-h],[x+w-7,y-h*.74]],"#e3e5d1",5);
   poly([[x+2,y-2],[x+w*.20,y-h*.62],[x+w*.39,y-h*.44],[x+w*.28,y]],"#745941");
   poly([[x+w*.42,y-h*.45],[x+w*.49,y-h*.67],[x+w*.36,y-h*.84],[x+w*.43,y-h*.88],[x+w*.57,y-h*.65],[x+w*.52,y-h*.44]],"#806b50");
   line([[x+w*.49,y-h*.31],[x+w*.54,y-h*.50],[x+w*.67,y-h*.66]],"#b18b67",2.3);
   line([[x+w*.17,y-5],[x+w*.33,y-h*.47],[x+w*.32,y-h*.64]],"#392c24",2.1);
   ellipse(x+w*.73,y-h*.42,w*.17,h*.21,"#a57d54");
   ellipse(x+w*.74,y-h*.42,w*.109,h*.14,"#d7b888");
   line([[x+w*.71,y-h*.40],[x+w*.77,y-h*.50]],"#846345",1.6);
  }
  for(const item of s.p.hawks){const [hx,hy]=engine.hawk(item,s.t),x=hx-s.cam;if(x<-70||x>W+70)continue;const f=reduce.matches?0:10*Math.sin(s.t*10);
   poly([[x-56,hy-8+f],[x-16,hy-12],[x,hy-5],[x+23,hy-14],[x+54,hy-9+f],[x+25,hy+11],[x+1,hy+12],[x-25,hy+9]],"#253239");
   poly([[x-41,hy-7+f*.7],[x-24,hy-10],[x-10,hy-5],[x-23,hy+4]],"#718589");
   poly([[x+21,hy-5],[x+33,hy-11+f*.45],[x+47,hy-8+f*.75],[x+26,hy+4]],"#5b7378");
   for(const k of [-33,-25,30,38])line([[x+k,hy-5+f*.6],[x+k+4,hy+3]],"#313e41",2);
   poly([[x-25,hy+6],[x-42,hy+13],[x-36,hy+20],[x-13,hy+10]],"#3e4c4a");
   line([[x-38,hy+15],[x-20,hy+9]],"#9b9f82",2);
   poly([[x-17,hy+1],[x+7,hy-7],[x+19,hy],[x+13,hy+11],[x-6,hy+9]],"#c0a485");
   for(const k of [-7,0,7])line([[x+k,hy+2],[x+k+5,hy+5]],"#8e593e",2.2);
   poly([[x+7,hy-8],[x+19,hy-6],[x+25,hy-2],[x+21,hy+4],[x+9,hy+2]],"#515858");
   poly([[x+21,hy-4],[x+29,hy-1],[x+24,hy+5],[x+23,hy+1]],"#cbb179");
   ellipse(x+19,hy-3,2.3,2.3,"#f8cb71");ellipse(x+19.6,hy-3,.9,.9,"#1d2828");
  }
 }
 function river(s){
  const g=ctx.createLinearGradient(0,0,0,480);g.addColorStop(0,"#6e9593");g.addColorStop((s.p.surface-1)/480,"#acc6bd");g.addColorStop(s.p.surface/480,"#35767e");g.addColorStop(1,"#153743");rect(0,0,W,480,g);
  const off=(s.cam*.25)%250;
  for(let i=-1;i<Math.ceil(W/250)+1;i++){const x=i*250-off;poly([[x,147],[x+44,46],[x+103,77],[x+175,31],[x+250,133],[x+251,149]],"#50766d");tree(x+86,151,115,"#335b55",true);tree(x+177,155,72,"#396863");}
  for(let i=0;i<4;i++){const y=197+i*55,shift=(s.cam*(.42+.1*i))%154;for(let j=-1;j<Math.ceil(W/154)+1;j++){const x=j*154-shift;line([[x,y],[x+48,y+4],[x+94,y+1]],"#bde5dd46",2);}}
  const shift=s.cam%180;
  for(let i=-1;i<Math.ceil(W/180)+1;i++){const x=i*180-shift;poly([[x,146],[x+20,144],[x+46,146],[x+49,151],[x+28,153],[x+2,151]],"#d8efe0");line([[x+75,153],[x+103,154],[x+134,153]],"#ccede3a3",1.3);poly([[x,479],[x+34,434],[x+100,453],[x+193,433],[x+190,480]],"#294d50");}
  for(const [ox,oy,r] of s.p.obstacles){const x=ox-s.cam;if(x+r<0||x-r>W)continue;
   poly([[x-r,oy+14],[x-r*.7,oy-r*.65],[x+r*.15,oy-r],[x+r*.77,oy-r*.42],[x+r,oy+15],[x+r*.45,oy+r*.7],[x-r*.55,oy+r*.68]],"#536c6d");
   poly([[x-r,oy+14],[x-r*.7,oy-r*.65],[x+r*.15,oy-r],[x+r*.06,oy-r*.39]],"#90aaa0");
   poly([[x+r*.06,oy-r*.39],[x+r*.15,oy-r],[x+r*.77,oy-r*.42],[x+r*.48,oy+r*.08]],"#6d8b8b");
   poly([[x-r*.65,oy+r*.14],[x+r*.2,oy+r*.07],[x+r*.46,oy+r*.69],[x-r*.55,oy+r*.68]],"#415b5e");
   line([[x-r*.70,oy-r*.63],[x-r*.26,oy-r*.72],[x+r*.15,oy-r]],"#c0cfc0",2.4);
   line([[x-r*.12,oy-r*.33],[x+r*.01,oy-r*.02],[x-r*.2,oy+r*.16]],"#506b6e",2.5);
  }
  for(const [cx,w] of s.p.currents){const x=cx-s.cam;if(x+w<0||x>W)continue;
   rect(x,180,w,273,"#71bdca16");
   for(const y of [228,292,359,418])line([[x+12,y],[x+31,y+10],[x+41,y+1]],"#97d8d69c",2.2);
  }
 }
 function collectible(x,y,mode,i,s){
  y+=reduce.matches?0:Math.sin(i+s.t*3)*3;
  const seed=mode==="forest";
  ellipse(x,y,19,19,seed?"#edb44548":"#f5c99b38");
  if(seed){
   poly([[x-11,y+9],[x-10,y+2],[x-5,y-7],[x+9,y-12],[x+12,y-7],[x+8,y+5],[x+1,y+11]],"#5d3c28");
   poly([[x-8,y+7],[x-7,y+1],[x-2,y-6],[x+9,y-10],[x+9,y-4],[x+5,y+5],[x+1,y+8]],"#f0be65");
   poly([[x-8,y+7],[x-2,y+5],[x+6,y-2],[x+9,y-10],[x+9,y-4],[x+5,y+5],[x+1,y+8]],"#b97938");
   line([[x-5,y+4],[x-2,y-2],[x+5,y-6]],"#fce5b1",1.7);
  }else{
   const pts=[[x-13,y+6],[x-7,y+1],[x-2,y-4],[x+4,y-5],[x+10,y-3]];
   line(pts,"#4b3830",9.6);line(pts,"#e8bb88",6.4);
   for(const [fx,fy] of [[-8,1],[-4,-3],[0,-5],[4,-5]])line([[x+fx,y+fy-1],[x+fx+1,y+fy+2]],"#9f6a4e",1.35);
   for(const [fx,fy] of [[-1,-1],[3,-2],[6,-1]])line([[x+fx,y+fy],[x+fx-1,y+fy+4]],"#f2d2a4",1.45);
   ellipse(x+11,y-3,3.8,3.5,"#694838");
   ellipse(x+12,y-4,1,1,"#fff0c1");
   line([[x+13,y-4],[x+17,y-7]],"#f5d6a5",1.5);
   line([[x+13,y-1],[x+17,y+1]],"#f5d6a5",1.5);
  }
 }
 function draw(){
  if(!state)return;
  ctx.clearRect(0,0,W,480);const track=Math.max(0,state.x-W*.29);
  const s={...state,cam:state.cam+track,x:state.x-track};s.mode==="forest"?forest(s):river(s);
  for(const [i,[ox,y]] of s.p.items.entries()){const x=ox-s.cam;if(x>=-25&&x<=W+25&&!s.collected.has(i))collectible(x,y,s.mode,i,s);}
  const fx=s.p.length-s.cam;
  if(fx>-70&&fx<W+70){const y=s.mode==="forest"?s.p.ground:s.p.surface;
   line([[fx,y+13],[fx,y-89]],"#f4e1b0",4);poly([[fx,y-88],[fx+69,y-75],[fx,y-60]],"#d48a56");text("MÅL",fx+7,y-71,"#15271d",13);}
  if(s.mode==="water"&&s.y<=s.p.surface+8){
   const y=s.p.surface;
   line([[s.x-61,y+3],[s.x-40,y+2],[s.x-22,y+3]],"#ddf0e2b8",2);
   line([[s.x-51,y+8],[s.x-35,y+7],[s.x-21,y+7]],"#ddf0e26a",1.3);
   line([[s.x+14,y+3],[s.x+27,y+2],[s.x+40,y+3]],"#ddf0e293",1.5);
  }
  if(s.mode==="water"&&!reduce.matches&&s.y>s.p.surface+35){
   const f=(s.t*29)%18;
   for(let i=0;i<3;i++){const bx=s.x+32-i*4,by=s.y-11-f-i*7;if(by>s.p.surface+3)ellipse(bx,by,1.3+i*.55,1.3+i*.55,"#d4f1e978");}
  }
  if(s.inv<=0||reduce.matches||Math.floor(s.t*8)%2===0)bird(s.mode,s.x,s.y,s.t,s.p.surface);
 }
 function resize(){
  const v=canvas.parentElement.getBoundingClientRect();
  if(v.width<=1)return;
  W=Math.min(960,Math.max(255,Math.round(v.width/Math.max(1,v.height)*480)));
  canvas.width=W;canvas.height=480;draw();
 }
 new ResizeObserver(resize).observe(canvas.parentElement);
 function updateHud(){
  const st=state,g=games[key],d=Math.min(100,Math.floor((st.cam+st.x-160)/(st.p.length-160)*100)), air=Math.round(st.air/5)*5;
  const mark=[st.collected.size,st.life,d,air].join("/");
  if(mark!==hud){
   q("arcade-score").textContent=g.unit+" "+st.collected.size+" av "+st.p.items.length+" · Mål "+st.p.target+(st.collected.size>=st.p.target?" ✓":"");
   q("arcade-life").textContent="Liv: "+st.life+(st.mode==="water"?" · Luft: "+air+" %":"");
   q("arcade-distance").textContent="Bana: "+Math.max(0,d)+" %";hud=mark;
  }
  if(st.cue&&st.cue!==lastCue){q("arcade-live").textContent=st.cue;lastCue=st.cue;}
 }
 function cancel(){cancelAnimationFrame(frame);frame=0;stamp=0;keys.clear();fingers.clear();}
 function panel(p,title,description,button){
  cancel();bonus.hidden=p!=="intro";phase=p;menu.hidden=p==="running";q("arcade-phase").textContent=title;q("arcade-help").textContent=description;
  pause.hidden=p!=="running"&&p!=="paused";pause.textContent=p==="paused"?"Fortsätt":"Paus";
  retry.hidden=p!=="won";go.textContent=button;for(const b of buttons)b.disabled=p!=="running";
  if(p==="running"){canvas.focus({preventScroll:true});frame=requestAnimationFrame(tick);}else{go.focus({preventScroll:true});}
 }
 function tick(t){
  if(phase!=="running")return;
  if(stamp){
   const dt=Math.min(.04,(t-stamp)/1000), a={};
   for(const k of [...keys,...fingers.values()])a[k]=true;
   engine.step(state,a,dt);
  }
  stamp=t;draw();updateHud();
  if(state.finished){
   if(state.won){
    const solved=key.toLocaleLowerCase("sv");confirmed=true;
    const before=best;best=Math.max(best,state.collected.size);onWin?.(key,best);
    const score=state.collected.size+" av "+state.p.items.length+" "+games[key].unit.toLocaleLowerCase("sv")+". "+(best>before?"Nytt personbästa! ":"Personbästa "+best+". ");
    note(score+"Skriv ordet "+solved+".");
    panel("won","Ordet är "+solved,score+"Skriv in ordet själv när du kommer tillbaka.","Tillbaka till frågan");
   }else panel("lost","Försök igen",state.reason,"Starta om");
  }else frame=requestAnimationFrame(tick);
 }
 function backToWord(control){
  const first=q("pattern").querySelector("input:not([readonly])");
  if(confirmed&&first){first.focus({preventScroll:true});first.scrollIntoView({block:"center"})}
  else control.focus({preventScroll:true});
 }
 function note(s){q("game-note").textContent=s;}
 function fresh(){state=engine.make(games[key].mode);if(extraLife)state.life=4;hud="";lastCue="";q("arcade-live").textContent="";draw();updateHud();panel("running","","","");}
 function togglePause(){if(phase==="running")panel("paused","Paus","Banan står still. Fortsätt när du är redo.","Fortsätt");else if(phase==="paused")panel("running","","","");}
 go.onclick=()=>{if(phase==="won"){dialog.close();return;}if(phase==="paused"){togglePause();return;}fresh();};
 retry.onclick=fresh;pause.onclick=togglePause;close.onclick=()=>dialog.close();
 dialog.addEventListener("close",()=>{cancel();if(!dock.hidden&&key)backToWord(launch);});
 dialog.addEventListener("keydown",ev=>{
  if(ev.key==="Escape"){ev.preventDefault();ev.stopPropagation();dialog.close();return;}
  if(ev.key.toLowerCase()==="p"&&(phase==="running"||phase==="paused")){ev.preventDefault();togglePause();return;}
  if(phase!=="running"||(ev.key===" "&&ev.target instanceof HTMLButtonElement))return;
  const k=directions[ev.key];if(!k)return;
  ev.preventDefault();keys.add(k);
 });
 dialog.addEventListener("keyup",ev=>{const k=directions[ev.key];if(k&&keys.has(k)){ev.preventDefault();keys.delete(k);}});
 window.addEventListener("blur",()=>{if(dialog.open&&phase==="running")togglePause();});
 document.addEventListener("visibilitychange",()=>{if(document.hidden&&dialog.open&&phase==="running")togglePause();});
 for(const b of buttons){
  b.addEventListener("pointerdown",e=>{if(phase!=="running")return;e.preventDefault();b.setPointerCapture?.(e.pointerId);fingers.set(e.pointerId,b.dataset.arcade);});
  for(const ev of ["pointerup","pointercancel","lostpointercapture"])b.addEventListener(ev,e=>fingers.delete(e.pointerId));
  b.addEventListener("click",e=>{if(e.detail!==0||phase!=="running")return;const id="button-"+b.dataset.arcade;fingers.set(id,b.dataset.arcade);setTimeout(()=>fingers.delete(id),125);});
 }
 launch.onclick=()=>{
  const g=games[key];if(!g||dialog.open)return;
  window.dispatchEvent(new Event("winter-arcade-open"));
  extraLife=false;state=engine.make(g.mode);hud="";q("arcade-title").textContent=g.name;q("arcade-scene").textContent=g.scene;
  q("arcade-up").textContent=g.action;buttons.find(b=>b.dataset.arcade==="down").hidden=g.mode!=="water";
  if(typeof dialog.showModal==="function")dialog.showModal();else dialog.setAttribute("open","");
  resize();updateHud();panel("intro","Redo?",g.intro+" "+g.how+(best?" Ditt rekord är "+best+".":""),"Starta");
 };
 // A turn is a field decision. All choices work with a keyboard and without a timer.
 const challenges={
  forest:[
   ["Du har ett frö. Var på stammen kan du kila fast det så att det blir kvar?",["På en slät lodrät yta","I en smal spricka i barken","På den lösa snön"],1,"Kanten på barksprickan kan hålla fröet på plats.","Tänk på vad som kan hindra ett runt frö från att falla."],
   ["Ett nytt frö sitter strax nedanför dig. Hur kan den här fågeln nå det längs stammen?",["Klättra nedåt med huvudet först","Vänta på att fröet ska falla uppåt","Släppa taget och glida på barken"],0,"Med klorna får fågeln fäste också på vägen ned.","Klorna kan få grepp i ojämnheter i barken. Vilket val låter fötterna behålla sitt grepp?"],
   ["Du har tre frön. En annan fågel kan hitta en av gömmorna. Vilket val gör att du ändå har frön kvar?",["Alla i samma djupa spricka","Alla under samma barkbit","Ett i varje spricka på tre platser"],2,"Om en gömma töms finns det fortfarande frön på två platser.","Pröva att tänka bort en av gömmorna. Var finns det då frön kvar?"]
  ],
  water:[
   ["Det är vinter vid bäcken. Var kan du dyka och komma upp för att andas igen?",["I en öppen fåra mellan iskanterna","Genom ett tjockt lager is","Under en lång sammanhängande isyta"],0,"Fågeln andas med lungor och behöver en fri väg till ytan.","Till skillnad från många smådjur i bäcken behöver fågeln komma åt luften ovanför vattnet."],
   ["Du lämnar botten för att simma mot en sten. Vilka kroppsdelar hjälper dig att ta dig fram genom vattnet?",["Stjärtfjädrarna som griper om stenen","Näbben som drar i vattnet","Vingarna som arbetar under ytan"],2,"Fågeln kan använda vingarna under vatten och gå med fötterna på bottnen.","Tänk på hur fågeln tar sig fram i luften. Den kan göra liknande rörelser under vatten."],
   ["Du ser en larv längre nedströms. Luften räcker i två steg till. Vägen till larven tar två steg och vägen upp ett. Vad gör du?",["Tar larven först","Går upp och andas före nästa dyk","Väntar på botten"],1,"Två steg till larven och ett tillbaka kräver tre steg. Ta luft först.","Räkna med vägen tillbaka till ytan. Stegen är ett sätt att räkna i spelet."]
  ]
 };
 const slow=q("fieldgame"),bonus=q("arcade-bonus");
 let turn=0,extraLife=false;
 function stage(){
  const mode=games[key].mode,steps=challenges[mode],done=turn===steps.length;
  const task=steps[turn],buttons=q("fg-options"),p=q("fg-prompt");
  buttons.replaceChildren();q("fg-result").textContent="";
  q("fg-counter").textContent=done?"Alla tre uppdragen klara":"Val "+(turn+1)+" av "+steps.length+" · I egen takt";
  const add=(t,f)=>{const a=document.createElement("button");a.textContent=t;a.onclick=f;buttons.append(a);return a};
  if(done){
   confirmed=true;onWin?.(key);p.textContent="Ordet är "+key.toLocaleLowerCase("sv")+". Skriv in det när du kommer tillbaka.";
   note(p.textContent);add("Tillbaka till frågan",()=>slow.close()).className="primary";
  }else{
   p.textContent=task[0];task[1].forEach((choice,i)=>add(choice,()=>{
    if(i===task[2]){
     buttons.replaceChildren();q("fg-result").textContent="Rätt! "+task[3];
     const next=add(turn===2?"Visa ordet":"Nästa val →",()=>{turn++;stage()});next.className="correct";next.focus();
    }else q("fg-result").textContent=task[4]+" Prova igen.";
   }));
  }
  p.focus();
 }
 q("slow").onclick=()=>{
  if(!key||slow.open)return;
  window.dispatchEvent(new Event("winter-arcade-open"));turn=0;
  q("fg-title").textContent=games[key].name;
  const art=document.createElement("img");art.alt="";art.src=q("preview").src;
  q("fg-art").replaceChildren(art);slow.showModal();stage();
 };
 q("fg-close").onclick=()=>slow.close();
 slow.addEventListener("close",()=>{if(!dock.hidden)backToWord(q("slow"))});
 bonus.onclick=()=>{
  const question=challenges[games[key].mode][0];
  q("arcade-phase").textContent="Ett extra liv";
  const help=q("arcade-help");help.textContent=question[0];bonus.hidden=true;
  const group=document.createElement("span");group.className="bonusQuestions";help.append(group);
  question[1].forEach((s,i)=>{
   const b=document.createElement("button");b.type="button";b.textContent=s;
   b.onclick=()=>{extraLife=i===question[2];q("arcade-phase").textContent=extraLife?"Du börjar med fyra liv!":"Du börjar med tre liv";
    help.textContent=question[3]+" "+games[key].how;go.textContent="Starta";go.focus();};
   group.append(b);
  });
  go.textContent="Hoppa över och spela";group.firstChild.focus();
 };

 window.winterGames={show(k,already,fn,record=0){
   if(k===key&&!dock.hidden)return;
   if(dialog.open)dialog.close();key=games[k]?k:null;onWin=fn;best=record;confirmed=already;dock.hidden=!key;if(!key)return;
   const g=games[key];q("game-heading").textContent=g.name;q("game-intro").textContent="Du kan svara direkt eller vinna ordet. Välj en bana med rörelse eller tre beslut utan tidspress.";
   note(confirmed?(best?"Personbästa "+best+" av "+engine.make(g.mode).p.items.length+". ":"")+"Skriv ordet "+key.toLocaleLowerCase("sv")+".":"");launch.textContent=confirmed?"Spela banan igen":"Spela banan";
  },hide(){if(dialog.open)dialog.close();if(slow.open)slow.close();key=null;dock.hidden=true;},has:k=>Boolean(games[k])};
})();
