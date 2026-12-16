"use strict";
const Burrows=(()=>{
 // Odd coordinates between junctions are plugs of soil. The original passages always stay open.
 const levels=[
 ["Första spåren","Samla maskarna, undvik den röda rivalen och ta dig hem.",[
 "....#......",
 ".##.#.###.#",
 ".w..+...w..",
 "##.##.###.#",
 "...w..+....",
 ".####.###.w",
 "B.....#...."]],
 ["Under rötterna","Hinner du öppna båda sidogångarna? Vägen genom mitten är alltid öppen.",[
 ".w....#....w.",
 ".####.#.####.",
 "....#...#....",
 "###+##.##+###",
 "..w.....#..w.",
 ".####.#.####.",
 "......#.....B"]],
 ["Två revir","Den orange rivalen försöker genskjuta dig. Byt håll vid nästa korsning.",[
 "...w....#.w..",
 ".##.###.#.##.",
 ".#..#...+..w.",
 ".#.##.#+##.#.",
 "..w.#..B...#.",
 "###.#.####.#.",
 "....#....#...",
 ".####.##.###.",
 ".w....#..+..w"]],
 ["Köldknäppen","Kylan går djupare. Välj vilka genvägar du vill hinna öppna först.",[
 ".w..+.....#..w.",
 ".##.#.###.###.#",
 "...w..#...#....",
 "+#.##.#.###.##.",
 "...#..+..w..#..",
 ".###.#####.##.#",
 "....w..#...#..w",
 ".##.##.#.####..",
 "B..#...w......#"]],
 ["Djupfryst","Tre rivaler rör sig i gångarna. Den lila vaktar maskarna. Hitta en väg runt den.",[
 "...w..#...+..w.",
 ".##.#.#.#.###..",
 ".#..#...#...#..",
 ".#.####.###.#.#",
 "w..#..#B..#..w.",
 "##.##.#+#.###..",
 "...#.w.w..+....",
 ".###.#.##.####.",
 ".w...#....#..w."]]
 ];
 const dirs={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
 const keys=Object.keys(dirs);
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 function make(level){
  const [name,help,rows]=levels[level],w=rows[0].length,h=rows.length,map=rows.join("").split("");
  const home=map.indexOf("B"),worms=new Set(),soil=new Set();
  map.forEach((v,i)=>{if(v==="w")worms.add(i);if(v==="+")soil.add(i)});
  const actor=i=>({x:i%w,y:Math.floor(i/w),i,to:i,dir:null});
  const s={level,name,help,w,h,map,home,worms,soil,total:worms.size,hero:actor(home),rivals:[],t:0,lives:3,shield:0,active:false,done:false,route:[],queued:null,auto:null,dug:0};
  const pool=map.map((v,i)=>i).filter(i=>map[i]===".");
  for(let n=0;n<[1,1,2,2,3][level];n++){
   const score=i=>Math.min(...[s.hero,...s.rivals].map(a=>dist(a,actor(i))));
   const i=pool.sort((a,b)=>score(b)-score(a))[0];
   s.rivals.push({...actor(i),role:n,spawn:i});
  }
  return s
 }
 // Seconds are compressed. A thawed shortcut can be opened until the frost reaches its centre.
 const frost=s=>Math.min(s.h,Math.max(0,s.t-[3,2,2,4,2.5][s.level])*[.33,.43,.50,.55,.60][s.level]);
 const cold=(s,i)=>Math.floor(i/s.w)+.5<frost(s);
 function neighbor(s,i,d){
  const [dx,dy]=dirs[d],x=i%s.w+dx,y=Math.floor(i/s.w)+dy;
  return x<0||x>=s.w||y<0||y>=s.h?-1:y*s.w+x
 }
 const clear=(s,i)=>i>=0&&s.map[i]!=="#"&&!s.soil.has(i);
 function path(s,from,end,dig=false){
  if(from===end)return [];
  const prev=new Map([[from,null]]),list=[from];
  for(const a of list)for(const d of keys){
   const b=neighbor(s,a,d);
   if(prev.has(b)||!(clear(s,b)||(dig&&b===end&&s.soil.has(b)&&!cold(s,b))))continue;
   prev.set(b,a);list.push(b);
   if(b===end){const result=[];for(let i=b;i!==from;i=prev.get(i))result.unshift(i);return result}
  }
  return []
 }
 function alertPlayer(s,message,delay=2.4){
  s.notice=message;s.messageUntil=s.t+delay
 }
 // Plan from the next junction, on existing paths only. Recheck the soil on arrival.
 function nearest(s){
  let best=null;
  for(const i of s.soil){
   if(cold(s,i))continue;
   const r=path(s,s.hero.to,i,true);
   if(r.length&&(!best||r.length<best.length))best=r
  }
  return best?.at(-1)??-1
 }
 function dig(s){
  if(s.done)return;
  const i=nearest(s);
  if(i<0){alertPlayer(s,s.soil.size?"Marken har frusit. Följ de öppna gångarna.":"Alla genvägar är öppna.");return}
  aim(s,i)
 }
 function aim(s,i){
  if(s.done)return;
  if(s.soil.has(i)&&cold(s,i)){alertPlayer(s,"Här har vattnet i jorden frusit. Välj en öppen gång.");return}
  const route=path(s,s.hero.to,i,true);
  if(!route.length&&i!==s.hero.to)return;
  s.queued=s.auto=null;s.route=route;s.notice="";
  if(route.length)s.active=true;
  if(s.soil.has(i))alertPlayer(s,"På väg till den gula jorden. Hinner du fram innan vattnet fryser?",route.length*.28+.4)
 }
 function turn(s,d){
  if(!dirs[d]||s.done)return;
  s.route=[];s.queued=d;s.notice="";
  const a=s.hero;
  if(a.to!==a.i&&neighbor(s,a.to,d)===a.i){[a.i,a.to]=[a.to,a.i];a.dir=s.auto=d;s.queued=null}
  if(clear(s,neighbor(s,a.to,d)))s.active=true;
  else if(a.i===a.to&&s.soil.has(neighbor(s,a.to,d)))aim(s,neighbor(s,a.to,d))
 }
 function stepHero(s){
  const a=s.hero;
  if(a.i!==a.to)return;
  let next=-1;
  if(s.route.length)next=s.route.shift();
  else{
   if(s.queued){
    const i=neighbor(s,a.i,s.queued);
    if(clear(s,i)||s.soil.has(i)){s.auto=s.queued;s.queued=null;next=i}
   }
   if(next<0&&s.auto){const i=neighbor(s,a.i,s.auto);if(clear(s,i))next=i;else s.auto=null}
  }
  if(s.soil.has(next)){
   if(cold(s,next)){alertPlayer(s,"För sent! Vattnet har frusit här. Ta en omväg.");s.auto=null;s.route=[];return}
   s.soil.delete(next);s.dug++;alertPlayer(s,"Ny genväg! Gången förblir öppen när jorden fryser.")
  }
  if(clear(s,next)){a.dir=keys.find(d=>neighbor(s,a.i,d)===next);a.to=next}
 }
 function move(s,a,speed,dt){
  const x=a.to%s.w,y=Math.floor(a.to/s.w),r=Math.hypot(x-a.x,y-a.y);
  if(r<=speed*dt){a.i=a.to;a.x=x;a.y=y;return}
  a.x+=(x-a.x)*speed*dt/r;a.y+=(y-a.y)*speed*dt/r
 }
 function rival(s,a){
  if(a.i!==a.to)return;
  let dest=s.hero.to;
  if(a.role===1&&s.hero.dir){
   for(let j=0;j<3;j++){const v=neighbor(s,dest,s.hero.dir);if(!clear(s,v))break;dest=v}
  }
  if(a.role===2&&s.worms.size&&dist(a,s.hero)>2){
   const sites=[...s.worms];dest=sites[Math.floor(s.t/4)%sites.length]
  }
  const route=path(s,a.i,dest);
  a.to=route[0]??a.i;
  if(a.to!==a.i)a.dir=keys.find(d=>neighbor(s,a.i,d)===a.to)
 }
 function tick(s,dt){
  if(!s.active||s.done)return;
  const before=frost(s);
  s.t+=dt;
  for(const i of s.soil)if(Math.floor(i/s.w)+.5>=before&&cold(s,i)){
   if(!s.notice)alertPlayer(s,"Jorden vid snöflingan har frusit. Välj en annan väg.",2);
   break
  }
  s.shield=Math.max(0,s.shield-dt);
  if(s.messageUntil&&s.t>s.messageUntil){s.notice="";s.messageUntil=0}
  stepHero(s);const a=s.hero;
  move(s,a,3.85,dt);
  if(a.i===a.to){
   s.worms.delete(a.i);
   if(!s.worms.size&&a.i===s.home){s.done="won";return}
  }
  for(const b of s.rivals){
   rival(s,b);move(s,b,1.35+.215*s.level-.12*b.role,dt);
   if(!s.shield&&dist(a,b)<.61){
    if(!--s.lives){s.done="lost";return}
    s.shield=2.65;s.notice="En rival hann ikapp. Du är skyddad en kort stund.";s.messageUntil=s.t+2.6;
    Object.assign(b,{i:b.spawn,to:b.spawn,x:b.spawn%s.w,y:Math.floor(b.spawn/s.w)})
   }
  }
 }
 return {levels,make,dirs,clear,neighbor,path,turn,aim,dig,nearest,tick,frost,cold}
})();
if(typeof document==="undefined")module.exports=Burrows;
if(typeof document!=="undefined")globalThis.MoleGame=(()=>{
 const B=Burrows,dialog=document.createElement("dialog");
 dialog.id="burrow";dialog.setAttribute("aria-labelledby","burName");
 dialog.innerHTML=`<style>
 #burrow{width:min(980px,99vw);max-width:99vw;padding:clamp(7px,1vw,14px);max-height:99dvh;border:0;border-radius:20px;background:#102e33;color:#fff4d8;overscroll-behavior:contain}
 #burrow [hidden]{display:none!important}
 #burrow .burRow{display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap}
 #burrow #burName{font:700 clamp(15px,2.1vw,22px) Georgia,serif;margin-right:auto}
 #burrow button{background:#28505a;color:#fff9e9;min-width:44px;min-height:44px;border:0;border-radius:12px;padding:7px 12px;touch-action:manipulation;user-select:none;font:bold 16px system-ui}
 #burrow #burGo,#burrow button:active{background:#ffd085;color:#15323a}
 #burrow canvas{background:#13272b;border-radius:12px;cursor:pointer;display:block;margin:7px auto;width:100%;height:auto;max-height:58dvh;object-fit:contain;touch-action:none;outline-offset:2px}
 #burrow #burText{text-align:center;margin:8px auto;font:500 clamp(14px,1.65vw,17px)/1.32 system-ui;color:#fff9e9;max-width:79ch}
 #burrow #burStats{font:bold clamp(13px,1.5vw,16px) system-ui;color:#a6e2d2}
 #burrow #burKeys button{font-size:23px}
 #burrow #burKeys #burDig{font-size:16px;min-width:80px;background:#ffce73;color:#172e34;box-shadow:inset 0 -3px #ce8932}
 #burrow #burKeys #burDig:disabled{color:#e3f4f6;background:#355865;box-shadow:none}
 #burrow #burKeys #burDig:active{transform:translateY(1px)}
 #burrow button:focus-visible{outline:3px solid #fff;outline-offset:2px}
 #burrow #burText{white-space:pre-line}
 #burrow[data-phase="intro"] canvas{max-height:40dvh}
 #burrow[data-phase="intro"] #burText{text-align:left;margin:10px auto 14px;max-width:68ch}
 #burrow[data-phase="intro"] #burGo{padding:10px 32px}
 #burrow[data-phase="play"] #burText{min-height:2.65em;margin:5px auto}
 @media(max-height:520px){#burrow[data-phase="intro"] canvas{display:none}}
 #burrow #burKeys{gap:5px}
 @media(max-width:390px){#burrow #burKeys button{padding:4px 8px;min-width:42px}}
 @media(max-height:540px){#burrow canvas{max-height:calc(100dvh - 185px)}}
 @media(max-width:600px){#burrow #burStats{order:4;width:100%;text-align:center}}
 @media(max-height:500px){#burrow canvas{max-height:min(52dvh,calc(100dvh - 168px));margin:3px auto}#burrow #burText{font-size:13px;margin:3px auto}#burrow button{min-height:34px;padding:3px 8px}#burrow #burKeys button{font-size:19px}}
 </style><div class="burRow"><strong id="burName">Mullvadens rike</strong><span id="burStats"></span><button id="burPause">Paus</button><button id="burClose" aria-label="Stäng spelet">✕</button></div>
 <canvas tabindex="-1" aria-label="Gångar i marken. Tryck på ett mål eller använd pilarna. Gräv med G eller tryck på gul jord."></canvas>
 <p id="burText" role="status"></p><div class="burRow" id="burKeys"></div>
 <div class="burRow"><button id="burGo"></button></div>`;
 document.body.append(dialog);
 const el=id=>dialog.querySelector("#bur"+id),cv=dialog.querySelector("canvas"),c=cv.getContext("2d"),T=56,top=58;
 let s,phase,callback,remember,back,frame=0,last=0,clock=0,layer,signature;
 const pos=i=>[(i%s.w+.5)*T,top+(Math.floor(i/s.w)+.5)*T];
 function oval(g,x,y,w,h,col){g.fillStyle=col;g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.fill()}
 function shape(g,d,col){g.fillStyle=col;g.fill(new Path2D(d))}
 function stroke(g,d,col,w){g.lineCap="round";g.lineJoin="round";g.strokeStyle=col;g.lineWidth=w;g.stroke(new Path2D(d))}
 function background(){
  layer=document.createElement("canvas");layer.width=cv.width;layer.height=cv.height;
  const g=layer.getContext("2d"),w=s.w*T,h=top+s.h*T;g.scale(2,2);
  const brown=g.createLinearGradient(0,top,0,h);brown.addColorStop(0,"#a66442");brown.addColorStop(.55,"#75402f");brown.addColorStop(1,"#452935");
  g.fillStyle=brown;g.fillRect(0,0,w,h);
  for(let i=0;i<380;i++)oval(g,i*173%w,top+i*73%(h-top),1+i%6,1+i%3,i%2?"#ffd07038":"#270f233b");
  g.fillStyle="#91bfc9";g.fillRect(0,0,w,52);
  oval(g,w*.77,21,15,15,"#ffedbc");
  for(let i=0;i<32;i++){
   g.save();g.translate(i*137%w,46);g.scale(.48+i%5*.19,.48+i%5*.16);
   shape(g,"M0 -43L-11 -22 -6 -24 -20 -2 20 -2 6 -24 11 -22Z",i%2?"#3e6770":"#54828a");
   shape(g,"M0 -43L-11 -22 -4 -28 7 -26Z","#f2f4e3");g.restore()
  }
  g.fillStyle="#edf6ee";g.fillRect(0,43,w,12);
  for(let i=0;i<w;i+=29)oval(g,i,45,27,6+3*Math.sin(i),"#edf6ee");
  for(let i=0;i<w;i+=98)stroke(g,"M"+i+" 54 l18 26 -6 21 21 25 m-15 -46 13 3","#4c2b26",4);
  for(const [color,width] of [["#d79358",46],["#4a2929",42],["#211e2b",36]]){
   for(let i=0;i<s.map.length;i++)if(B.clear(s,i)){
    const [x,y]=pos(i);
    oval(g,x,y,width/2,width/2,color);
    for(const d of ["ArrowRight","ArrowDown"]){
     const j=B.neighbor(s,i,d);if(!B.clear(s,j))continue;
     const [a,b]=pos(j);stroke(g,"M"+x+" "+y+" L"+a+" "+b,color,width)
    }
   }
  }
  for(const i of s.soil){
   const [x,y]=pos(i);g.save();g.translate(x,y);
   shape(g,"M-21 -10L-7 -20 16 -16 21 1 11 19 -18 15Z","#f1b650");
   stroke(g,"M-10 -5L-4 3 2 -6 9 -3 M-7 10L0 6 6 9","#89422c",3);g.restore()
  }
  signature=s.dug
 }
 function mole(g,x,y,d,role,walk){
  const colors=["#9de9d6","#f75f57","#ffab37","#c38aff"],accent=colors[role+1];
  g.save();g.translate(x,y);const [dx,dy]=B.dirs[d||"ArrowRight"];
  if(dx<0)g.scale(-1,1);else if(dy)g.rotate(dy*Math.PI/2);
  const f=walk?Math.sin(clock*20)*3:0;
  stroke(g,"M-15 2 Q-25 -5 -25 6","#e8998b",3);
  for(let j of [-1,1]){
   g.save();g.scale(1,j);g.translate(5+j*f,13);
   oval(g,0,0,8,5,"#f8ac8c");
   for(let k=0;k<3;k++)stroke(g,"M"+(k*3-3)+" 2l3 4","#fff0cb",1.6);g.restore()
  }
  oval(g,-2,0,20,14,accent);oval(g,-3,0,17,11,role<0?"#455264":"#492e46");
  shape(g,"M0 -10Q11 -15 22 0 Q11 15 0 10Z",role<0?"#697787":accent);
  oval(g,21,0,4,3,"#ff9b94");oval(g,10,-5,2.6,2.6,"#161827");oval(g,10,-6,1,1,"white");
  if(role<0)stroke(g,"M-2 -11Q2 0 -2 11","#99ffe0",4);
  else for(let j=0;j<=role;j++)oval(g,-11+5*j,0,1.8,2,"#fff4c9");
  g.restore()
 }
 function paint(){
  if(!layer||signature!==s.dug)background();
  const w=s.w*T,h=top+s.h*T;c.drawImage(layer,0,0,w,h);
  const edge=top+B.frost(s)*T;
  if(edge>top){
   c.fillStyle="#6cd1ff55";c.fillRect(0,top,w,edge-top);
   stroke(c,"M0 "+edge+"H"+w,"#a6eeff",2);
   for(const i of s.soil)if(B.cold(s,i)){
    const [x,y]=pos(i);oval(c,x,y,22,22,"#558aa3");
    c.save();c.translate(x,y);for(let n=0;n<6;n++){c.rotate(Math.PI/3);stroke(c,"M0 0 L0 16 M-4 9L0 12 4 9","#ecffff",2.5)}c.restore()
   }
  }
  const key=s.hero.to+":"+s.dug+":"+Math.ceil(B.frost(s)-.5);
  if(key!==s.planKey){s.planKey=key;s.target=B.nearest(s)}
  const target=s.target,digButton=el("Dig");
  if(digButton){
   const label=target>=0?"Gräv":s.soil.size?"Fruset":"Klart";
   if(digButton.textContent!==label)digButton.textContent=label;
   if(digButton.disabled!==(target<0))digButton.disabled=target<0;
  }
  if(target>=0&&phase==="play"&&!s.soil.has(s.route.at(-1))){
   const [x,y]=pos(target);c.save();c.beginPath();c.arc(x,y,24,0,Math.PI*2);
   c.setLineDash([7,5]);c.strokeStyle="#fff2af";c.lineWidth=3;c.stroke();c.restore()
  }
  const [hx,hy]=pos(s.home);
  oval(c,hx,hy,23,22,s.worms.size?"#a37047":"#39b793");
  stroke(c,"M"+(hx-15)+" "+hy+"l15 -13 15 13m-25 -4v15h20v-15","#fff2b7",4);
  for(const i of s.worms){
   const [x,y]=pos(i);c.save();c.translate(x,y);c.rotate(.32*Math.sin(i+clock*3));
   stroke(c,"M-12 5Q-10 -14 0 0T12 -6","#ff977c",7);oval(c,10,-4,3,3,"#ffdcac");c.restore()
  }
  if(s.route.length){
   const [x,y]=pos(s.route.at(-1));c.beginPath();c.arc(x,y,21,0,7);c.lineWidth=3;c.strokeStyle="#fff7b2";c.stroke()
  }
  for(const a of [...s.rivals,s.hero]){
   const x=(a.x+.5)*T,y=top+(a.y+.5)*T;
   if(a===s.hero){c.beginPath();c.arc(x,y,23,0,7);c.strokeStyle=s.shield?"#fff":"#98f8da";c.lineWidth=s.shield?5:2;c.stroke()}
   mole(c,x,y,a.dir,a.role??-1,a.i!==a.to)
  }
  const stats="Bana "+(s.level+1)+"/5  ·  Maskar "+(s.total-s.worms.size)+"/"+s.total+"  ·  Liv "+s.lives+"  ·  Genvägar "+s.dug+"/"+(s.soil.size+s.dug);
  if(el("Stats").textContent!==stats)el("Stats").textContent=stats
 }
 function init(n){
  s=B.make(n);layer=null;clock=0;
  cv.width=s.w*T*2;cv.height=(top+s.h*T)*2;c.setTransform(2,0,0,2,0,0);
  el("Name").textContent=s.name;paint()
 }
 function say(str){if(el("Text").textContent!==str)el("Text").textContent=str}
 function panel(k,msg,label){
  phase=k;const live=k==="play";dialog.dataset.phase=k;
  el("Pause").hidden=el("Keys").hidden=!live;el("Go").hidden=live;
  dialog.scrollTop=0;
  say(msg);el("Go").textContent=label||"";(live?cv:el("Go")).focus({preventScroll:true})
 }
 function hint(){return !s.worms.size?"Alla maskar hittade! Följ gångarna hem till huset.":s.notice||(!s.soil.size?"Alla genvägar är öppna. Hitta maskarna och ta dig hem.":el("Dig").disabled?"Marken är för hård att gräva i. Alla öppna gångar går att använda.":"Tryck på Gräv för att öppna gången vid den streckade ringen, eller välj gul jord själv.")}
 function loop(now){
  if(!dialog.open)return;
  if(phase==="play"){
   let dt=Math.min(.1,Math.max(0,(now-last)/1000));clock+=dt;
   while(dt>0){const d=Math.min(.02,dt);B.tick(s,d);dt-=d}
   paint();say(hint());
   if(s.done==="lost")panel("lost","Rivalerna hann ikapp. Prova en annan väg på samma bana.","Försök igen");
   if(s.done==="won"){
    if(s.level===4){callback();panel("won","Du har klarat alla fem banorna! Frusen mark kallas TJÄLE. Skriv ordet i krysset.","Till krysset")}
    else{remember(s.level+1);panel("next","Hemma med alla maskar! "+B.levels[s.level+1][1],"Till bana "+(s.level+2))}
   }
  }
  last=now;frame=requestAnimationFrame(loop)
 }
 function pause(){if(dialog.open&&phase==="play")panel("paused","Spelet är pausat. "+s.help,"Fortsätt")}
 el("Go").onclick=()=>{
  if(phase==="won"){dialog.close();return}
  if(phase==="next")init(s.level+1);
  if(phase==="lost")init(s.level);
  last=performance.now();panel("play",hint())
 };
 el("Close").onclick=()=>dialog.close();el("Pause").onclick=pause;
 dialog.onclose=()=>{if(!dialog.open){cancelAnimationFrame(frame);back?.()}};
 window.addEventListener("blur",pause);document.addEventListener("visibilitychange",()=>{if(document.hidden)pause()});
 cv.onclick=e=>{
  if(phase!=="play")return;
  const p=Snow.point(cv,e);if(!p||p.y<top)return;
  const x=Math.floor(p.x/T),y=Math.floor((p.y-top)/T);
  if(x>=s.w||y>=s.h)return;
  B.aim(s,y*s.w+x);cv.focus({preventScroll:true})
 };
 for(const [d,arrow,name] of [["ArrowLeft","←","Vänster"],["ArrowUp","↑","Upp"],["ArrowDown","↓","Ner"],["ArrowRight","→","Höger"]]){
  const b=document.createElement("button");b.textContent=arrow;b.setAttribute("aria-label",name);
  b.onclick=()=>{if(phase==="play"){B.turn(s,d);cv.focus({preventScroll:true})}};el("Keys").append(b)
 }
 const button=document.createElement("button");button.id="burDig";button.type="button";button.textContent="Gräv";
 button.title="Gräv en genväg vid den streckade ringen (G)";button.setAttribute("aria-keyshortcuts","G");
 button.onclick=()=>{if(phase==="play"){B.dig(s);cv.focus({preventScroll:true})}};el("Keys").append(button);
 dialog.onkeydown=e=>{
  if(phase==="play"&&e.key.toLowerCase()==="g"&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();if(!e.repeat)B.dig(s)}
  if(e.key.toLowerCase()==="p"&&!e.repeat){if(phase==="paused")el("Go").click();else pause()}
  if(phase==="play"&&B.dirs[e.key]){e.preventDefault();if(!e.repeat)B.turn(s,e.key)}
 };
 const storyText="En daggmask rör sig på andra sidan en tunn vägg av jord. Mullvaden kan följa den gamla gången runt väggen eller gräva rakt igenom med sina breda framtassar.\n\nKylan tränger ner från markytan. När vattnet i jorden fryser blir marken hård. Där marken har frusit kan du i spelet bara använda gångar som redan är öppna. Var vill du gräva först?";
 init(0);
 const pic=document.createElement("canvas");pic.width=960;pic.height=600;
 const g=pic.getContext("2d");g.drawImage(layer,0,0,960,600);g.fillStyle="#10273399";g.fillRect(0,0,960,600);g.translate(426,320);g.scale(10,10);mole(g,0,0,null,-1,false);stroke(g,"M29 4q4 -15 9 -3t10 -7","#ff997e",5);
 DATA.clues.push({a:"TJÄLE",i:64,r:23,c:31,d:0,snow:true,scene:"sno",kind:"Spel",title:"Mullvadens rike",storyText,reading:storyText,why:"När vatten i marken fryser bildas tjäle. Snö isolerar och kan bromsa nedkylningen. I spelet går det extra snabbt och rivalerna gör jakten svårare.",follow:"Var tror du att marken fryser djupast om det är lika kallt på två platser men bara den ena har ett tjockt snötäcke?",img:pic.toDataURL("image/webp"),alt:"En mullvad med breda framtassar på väg mot en daggmask i en jordgång."});
 DATA.crossings++;
 return {open(k,n,save,win,returnTo){
  remember=save;callback=win;back=returnTo;window.dispatchEvent(new Event("winter-arcade-open"));
  init(Math.min(4,n||0));dialog.showModal();
  panel("intro",storyText+"\n\n"+(s.level?"Samla maskarna och ta dig hem. ":"")+s.help+" Du har en grön ring. Styr med pilarna eller tryck i gångarna. Gräv (G) öppnar närmaste genväg. Du kan också trycka på gul jord. En snöflinga betyder frusen mark.","Starta bana "+(s.level+1));
  cancelAnimationFrame(frame);frame=requestAnimationFrame(loop)
 },close(){if(dialog.open){back=null;dialog.close()}}}
})();
