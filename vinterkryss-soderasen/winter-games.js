"use strict";
(()=>{
 const q=id=>document.getElementById(id);
 const dialog=q("arcade"),dock=q("winter-game"),launch=q("game-start"),canvas=q("arcade-canvas"),ctx=canvas.getContext("2d"),
   menu=q("arcade-intro"),go=q("arcade-go"),retry=q("arcade-retry"),pause=q("arcade-pause"),close=q("arcade-close"),
   buttons=[...q("arcade-controls").querySelectorAll("button")], engine=globalThis.WinterArcadeEngine, reduce=matchMedia("(prefers-reduced-motion: reduce)");
 const games={
  "NÖTVÄCKA":{mode:"forest",name:"Göm vinterförrådet",scene:"Vinterarkad · Bokskogen",intro:"Hoppa över grenar, väj för sparvhöken och fånga minst fem frön innan du når förrådet. Hoppen är spelmekanik: nötväckor klättrar på stammar och kan gömma frön i barksprickor.",how:"Styr med ← och →. Hoppa med ↑ eller mellanslag. På pekskärm använder du knapparna under spelet.",unit:"Frön",action:"Hoppa"},
  "STRÖMSTARE":{mode:"water",name:"Under isranden",scene:"Vinterarkad · Vinterbäcken",intro:"Dyk efter minst fem larver, väj för stenarna och ta dig till målet. Simma upp till ytan för att fylla på luft.",how:"Styr med ← och →. Simma upp med ↑ och dyk med ↓. På pekskärm använder du knapparna under spelet.",unit:"Larver",action:"Ytan"}
 };
 const directions={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down"," ":"up",a:"left",d:"right",w:"up",s:"down"};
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
 function bird(mode,x,y,t){
  ctx.save();ctx.translate(x,y);
  const a=reduce.matches?0:Math.sin(t*15)*6;
  if(mode==="forest"){
   poly([[-31,5],[-50,14],[-27,17],[-12,8]],"#344e50");
   ellipse(-3,4,30,18,"#aa7551");poly([[-27,-2],[16,-6],[18,10],[-21,12]],"#d29a6f");
   ellipse(15,-9,18,14,"#7da2aa");poly([[-2,-4],[15,-14],[33,-10],[29,-2],[2,1]],"#f0ead4");
   line([[2,-8],[13,-9],[29,-8]],"#203c43",3);ellipse(20,-10,2.1,2.1,"#112525");
   poly([[30,-11],[51,-7],[30,-3]],"#b6a98a");poly([[-29,3],[-13,-11+a],[4,2],[-16,11]],"#587f88");
   line([[-4,16],[-6,21],[-14,22]],"#3d3327",2.5);
  }else{
   poly([[-26,4],[-44,12],[-26,16],[-12,10]],"#30282b");
   ellipse(0,4,29,18,"#4f3d37");poly([[-24,-1],[-1,-5],[18,-15],[30,-5],[22,9],[4,14],[-9,9]],"#fbf2de");
   ellipse(17,-12,16,12,"#4c3730");poly([[29,-13],[45,-8],[28,-6]],"#36373a");ellipse(23,-14,2.2,2.2,"#f0ca7a");
   poly([[-27,4],[-13,-7+a],[2,2],[-15,12]],"#3d3332");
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
   line([[x+w*.48,y-h*.47],[x+w*.58,y-h*.72]],"#9f8765",3);
  }
  for(const item of s.p.hawks){const [hx,hy]=engine.hawk(item,s.t),x=hx-s.cam;if(x<-70||x>W+70)continue;const f=reduce.matches?0:10*Math.sin(s.t*10);
   poly([[x-56,hy-8+f],[x-16,hy-12],[x,hy-5],[x+23,hy-14],[x+54,hy-9+f],[x+25,hy+11],[x+1,hy+12],[x-25,hy+9]],"#253239");
   poly([[x-17,hy+1],[x+7,hy-7],[x+19,hy],[x+13,hy+11],[x-6,hy+9]],"#a47857");ellipse(x+12,hy,2,2,"#f8cb71");
  }
 }
 function river(s){
  const g=ctx.createLinearGradient(0,0,0,480);g.addColorStop(0,"#6e9593");g.addColorStop(.31,"#acc6bd");g.addColorStop(.32,"#35767e");g.addColorStop(1,"#153743");rect(0,0,W,480,g);
  const off=(s.cam*.25)%250;
  for(let i=-1;i<Math.ceil(W/250)+1;i++){const x=i*250-off;poly([[x,147],[x+44,46],[x+103,77],[x+175,31],[x+250,133],[x+251,149]],"#50766d");tree(x+86,151,115,"#335b55",true);tree(x+177,155,72,"#396863");}
  for(let i=0;i<4;i++){const y=197+i*55,shift=(s.cam*(.42+.1*i))%154;for(let j=-1;j<Math.ceil(W/154)+1;j++){const x=j*154-shift;line([[x,y],[x+48,y+4],[x+94,y+1]],"#bde5dd46",2);}}
  const shift=s.cam%180;
  for(let i=-1;i<Math.ceil(W/180)+1;i++){const x=i*180-shift;poly([[x,143],[x+73,144],[x+114,154],[x+174,145],[x+165,159],[x+112,162],[x+86,153],[x+12,156]],"#d8efe0");poly([[x,479],[x+34,434],[x+100,453],[x+193,433],[x+190,480]],"#294d50");}
  for(const [ox,oy,r] of s.p.obstacles){const x=ox-s.cam;if(x+r<0||x-r>W)continue;
   poly([[x-r,oy+14],[x-r*.7,oy-r*.65],[x+r*.15,oy-r],[x+r*.77,oy-r*.42],[x+r,oy+15],[x+r*.45,oy+r*.7],[x-r*.55,oy+r*.68]],"#536c6d");
   poly([[x-r,oy+14],[x-r*.7,oy-r*.65],[x+r*.15,oy-r],[x+r*.06,oy-r*.39]],"#90aaa0");
  }
  for(const [cx,w] of s.p.currents){const x=cx-s.cam;if(x+w<0||x>W)continue;
   rect(x,180,w,273,"#71bdca16");
   for(const y of [228,292,359,418])line([[x+12,y],[x+31,y+10],[x+41,y+1]],"#97d8d69c",2.2);
  }
 }
 function collectible(x,y,mode,i,s){
  const dy=reduce.matches?0:Math.sin(i+s.t*3)*3;
  const c=mode==="forest"?"#f9d174":"#f5c99b";
  ellipse(x,y+dy,17,17,mode==="forest"?"#f0bd4b36":"#f5c99b38");
  if(mode==="forest"){poly([[x,y-10+dy],[x+10,y-2+dy],[x+7,y+9+dy],[x-7,y+9+dy],[x-10,y-2+dy]],c);line([[x-3,y+6+dy],[x+3,y-5+dy]],"#a76935",1.3);}
  else{line([[x-8,y+5+dy],[x-5,y-3+dy],[x+1,y-6+dy],[x+8,y-2+dy]],c,5);ellipse(x+8,y-2+dy,2,2,"#875942");}
 }
 function draw(){
  if(!state)return;
  ctx.clearRect(0,0,W,480);const track=Math.max(0,state.x-W*.29);
  const s={...state,cam:state.cam+track,x:state.x-track};s.mode==="forest"?forest(s):river(s);
  for(const [i,[ox,y]] of s.p.items.entries()){const x=ox-s.cam;if(x>=-25&&x<=W+25&&!s.collected.has(i))collectible(x,y,s.mode,i,s);}
  const fx=s.p.length-s.cam;
  if(fx>-70&&fx<W+70){const y=s.mode==="forest"?s.p.ground:s.p.surface;
   line([[fx,y+13],[fx,y-89]],"#f4e1b0",4);poly([[fx,y-88],[fx+69,y-75],[fx,y-60]],"#d48a56");text("MÅL",fx+7,y-71,"#15271d",13);}
  if(s.inv<=0||reduce.matches||Math.floor(s.t*8)%2===0)bird(s.mode,s.x,s.y,s.t);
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
   q("arcade-score").textContent=g.unit+": "+st.collected.size+" av "+st.p.target;
   q("arcade-life").textContent="Liv: "+st.life+(st.mode==="water"?" · Luft: "+air+" %":"");
   q("arcade-distance").textContent="Bana: "+Math.max(0,d)+" %";hud=mark;
  }
  if(st.cue&&st.cue!==lastCue){q("arcade-live").textContent=st.cue;lastCue=st.cue;}
 }
 function cancel(){cancelAnimationFrame(frame);frame=0;stamp=0;keys.clear();fingers.clear();}
 function panel(p,title,description,button){
  cancel();phase=p;menu.hidden=p==="running";q("arcade-phase").textContent=title;q("arcade-help").textContent=description;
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
    const solved=key.toLocaleLowerCase("sv");confirmed=true;onWin?.(key);
    note("Spelet är klarat. Skriv ordet: "+solved+".");
    panel("won","Ordet är "+solved,"Du klarade banan. Skriv in ordet själv när du kommer tillbaka.","Tillbaka till frågan");
   }else panel("lost","Försök igen",state.reason,"Starta om");
  }else frame=requestAnimationFrame(tick);
 }
 function note(s){q("game-note").textContent=s;}
 function fresh(){state=engine.make(games[key].mode);hud="";lastCue="";q("arcade-live").textContent="";draw();updateHud();panel("running","","","");}
 function togglePause(){if(phase==="running")panel("paused","Paus","Banan står still. Fortsätt när du är redo.","Fortsätt");else if(phase==="paused")panel("running","","","");}
 go.onclick=()=>{if(phase==="won"){dialog.close();return;}if(phase==="paused"){togglePause();return;}fresh();};
 retry.onclick=fresh;pause.onclick=togglePause;close.onclick=()=>dialog.close();
 dialog.addEventListener("close",()=>{cancel();if(!dock.hidden&&key)launch.focus({preventScroll:true});});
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
  state=engine.make(g.mode);hud="";q("arcade-title").textContent=g.name;q("arcade-scene").textContent=g.scene;
  q("arcade-up").textContent=g.action;buttons.find(b=>b.dataset.arcade==="down").hidden=g.mode!=="water";
  if(typeof dialog.showModal==="function")dialog.showModal();else dialog.setAttribute("open","");
  resize();updateHud();panel("intro","Redo?",g.intro+" "+g.how,"Starta");
 };
 window.winterGames={show(k,already,fn){
   if(k===key&&!dock.hidden)return;
   if(dialog.open)dialog.close();key=games[k]?k:null;onWin=fn;confirmed=already;dock.hidden=!key;if(!key)return;
   const g=games[key];q("game-heading").textContent=g.name;q("game-intro").textContent=g.intro;
   note(confirmed?"Spelet är klarat. Skriv ordet: "+key.toLocaleLowerCase("sv")+".":"");launch.textContent=confirmed?"Spela igen":"Öppna spelet";
  },hide(){if(dialog.open)dialog.close();key=null;dock.hidden=true;},has:k=>Boolean(games[k])};
})();
