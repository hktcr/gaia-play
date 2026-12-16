"use strict";
(()=>{
 // All coordinates are independent of canvas size. The maze is transposed for portrait play.
 const rows=[
  "...#....H",
  ".#.#.#...",
  ".#...#..#",
  "...#..#..",
  "#...#..#.",
  "..#...#..",
  "S...#...."
 ];
 const moves={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
 const open=(x,y,level=1)=>{const cell=levels[level].map[y]?.[x];return !!cell&&cell!=="#"};
 const stops=[
  {label:"Grus",decel:370,goal:634,half:64,v:194},
  {label:"Blankis",decel:80,goal:634,half:64,v:194},
  {label:"Blankis · högre fart",decel:80,goal:693,half:62,v:243},
  {label:"Packad snö · löpning",decel:176,goal:616,half:57,v:266},
  {label:"Is · full fart",decel:86,goal:702,half:53,v:269}
 ];
 // The two animals travel along real paths. No spawning on top of a player, nest or cache.
 const patrols=[
  [[0,2],[0,3],[1,3],[1,4],[2,4],[3,4],[3,5],[4,5],[5,5],[5,4],[5,3],[4,3]],
  [[2,1],[2,2],[3,2],[4,2],[4,1],[4,0],[5,0],[6,0],[7,0],[7,1],[6,1],[6,2]]
 ];
 const levels=[
  {name:"Brynet",time:52,items:[[0,2],[5,4]],
   map:["...#....H",".#...#.#.","...#.....",".#...#.#.","...#.....",".#...#.#.","S...#...."],
   routes:[[[1,2],[2,2],[2,3],[2,4],[2,5],[2,6],[3,6]]],
   help:"Hitta två nötter. En mård patrullerar stigen. Du kan vänta vid en gömma tills den har passerat."},
  {name:"Tallskogen",time:48,items:[[0,0],[7,2],[5,6]],map:rows,routes:patrols,
   help:"Hitta tre nötter. Nu finns två mårdar. Följ deras röda pilar och välj vilken gömma du tar först."},
  {name:"Skymningsskogen",time:46,items:[[3,6],[0,2],[6,0],[8,6]],
   map:["...#....H",".#.#.###.",".#...#...","##.#.#.#.","...#...#.",".#####.#.","S...#...."],
   routes:[
    [[0,4],[1,4],[2,4],[2,3],[2,2],[2,1],[2,0],[1,0]],
    [[4,0],[4,1],[4,2],[4,3],[4,4],[5,4],[6,4],[6,5],[6,6],[5,6]],
    [[7,6],[6,6],[6,5],[6,4],[6,3],[6,2],[7,2],[8,2],[8,3],[8,4]]
   ],help:"Hitta fyra nötter och undvik tre mårdar. Två stigar slutar vid en gömma. Planera också hur du ska ta dig tillbaka."}
 ];
 levels.push({name:"Vägen genom ravinen",time:40,items:[[0,0],[3,6],[5,1],[7,4],[8,6]],
  map:["...#....H",".#.#..##.",".#...#...","...#..#.#","#.#.#....","..#...##.","S...#...."],
  routes:[[[0,2],[0,3],[1,3],[1,4],[1,5],[1,6],[2,6]],[[2,2],[3,2],[4,2],[4,1],[4,0],[5,0],[6,0]],[[5,3],[5,4],[6,4],[7,4],[8,4],[8,5]]],
  help:"Fem gömmor, tre mårdar. Studera hur de vänder innan du lämnar stigen."});
 function patrol(id,t,level=1){
  const route=levels[level].routes[id],end=route.length-1;
  const clock=(t*(level===0?1.05:[1.28,1.48,1.6][id])+[4.7,7.25,3][id])%(end*2);
  const a=clock<=end?clock:2*end-clock;
  const i=Math.min(end-1,Math.floor(a)),f=a-i,dir=clock<end?1:-1;
  const [x,y]=route[i],[tx,ty]=route[i+1];
  return {x:x+(tx-x)*f,y:y+(ty-y)*f,dx:(tx-x)*dir,dy:(ty-y)*dir};
 }
 const isTrail=m=>m==="maze"||m==="ice";
 function make(mode,level=0){
  const m=mode==="maze",course=levels[level];
  return {mode,t:0,finished:false,won:false,collected:new Set(),life:3,reason:"",cue:"",
   p:{target:m?course.items.length:stops.length,items:m?course.items:[[0],[1],[2]]},
   elapsed:0,shield:0,home:[0,6],martens:m?course.routes.map((_,i)=>patrol(i,0,level)):[],x:m?0:145,y:m?6:0,dx:0,dy:0,tx:0,ty:6,face:1,walk:0,trail:[],time:m?course.time:48,started:false,
   level,run:"ready",v:0,held:false,delay:0,previous:null,brake:null};
 }
 function press(s,dir){
  if(s.finished)return;
  if(s.mode==="maze"){s.queue=dir;return;}
  if(dir!=="up")return;
  if(s.run==="ready"){
   s.run="dash";s.v=stops[s.level].v;s.cue="Bromsa så att alla tassar stannar mellan flaggorna.";
  }else if(s.run==="dash"){
   s.run="brake";s.brake=s.x;
  }
 }
 function advanceMaze(s,input,dt){
  if(s.started){
   s.time=Math.max(0,s.time-dt);s.elapsed+=dt;s.shield=Math.max(0,s.shield-dt);
   s.martens=levels[s.level].routes.map((_,i)=>patrol(i,s.elapsed,s.level));
  }
  if(!s.time){s.finished=true;s.reason="Snön har täckt spåren. Planera vägen till alla gömmor och sedan hem till tallen innan du tar första steget.";return;}
  if(!s.walk){
   let dir=s.queue||Object.keys(moves).find(k=>input[k]);s.queue=null;
   if(!dir)return encounter(s);
   let [u,v]=moves[dir];if(s.portrait)[u,v]=[-v,-u];
   if(!open(s.x+u,s.y+v,s.level))return encounter(s);
   s.started=true;s.dx=u;s.dy=v;s.tx=s.x+u;s.ty=s.y+v;
   s.walk=1;s.trail.push([s.x,s.y,u,v]);if(s.trail.length>17)s.trail.shift();
  }
  s.walk=Math.max(0,s.walk-dt/.235);
  s.x=s.tx-s.dx*s.walk;s.y=s.ty-s.dy*s.walk;
  if(encounter(s))return;
  if(!s.walk){
   const n=s.p.items.findIndex(([x,y])=>s.x===x&&s.y===y);
   if(n>=0&&!s.collected.has(n)){
    s.home=[s.x,s.y];s.collected.add(n);s.cue=s.collected.size===s.p.target?"Alla nötter hittade! Till tallen med den gula vimpeln.":"Du hittade en nöt. "+s.collected.size+" av "+s.p.target+".";
   }
   if(s.x===8&&s.y===0){
    if(s.collected.size===s.p.target){s.finished=true;s.won=s.level===levels.length-1;s.nextLevel=s.won?null:s.level+1;s.cue="Tillbaka vid tallen!";}
    else s.cue="Tallen är här. Kvar att hitta: "+(s.p.target-s.collected.size)+".";
   }
  }
 }
 function encounter(s){
  if(!s.started||s.shield>0||!s.martens.some(m=>Math.hypot(m.x-s.x,m.y-s.y)<.49))return false;
  s.life--;
  if(!s.life){
   s.reason="En mård hann ikapp. Vänta i en sidogång tills den sprungit förbi. Titta på de röda pilarna innan du väljer väg.";
   s.finished=true;return true;
  }
  s.shield=2.2;s.walk=0;s.queue=null;s.dy=s.dx=0;s.trail=[];
  s.x=s.tx=s.home[0];s.y=s.ty=s.home[1];
  s.cue=(s.collected.size?"Tillbaka vid senaste gömman. ":"Tillbaka vid starten. ")+(s.life===1?"Ett liv kvar.":"Två liv kvar.");
  return true;
 }
 function advanceIce(s,a,dt){
  const g=stops[s.level];
  if(a.up&&!s.held)press(s,"up");s.held=!!a.up;
  if(s.run==="ready")return;
  if(s.run==="result"){
   s.delay-=dt;if(s.delay>0)return;
   if(s.success&&s.level===stops.length-1){s.finished=s.won=true;return;}
   if(s.success){s.level++;s.previous=null;}
   s.x=145;s.v=0;s.brake=null;s.run="ready";s.cue=s.success?"Nästa sträcka på "+stops[s.level].label.toLowerCase()+". Starta när du är redo.":s.cue;
   return;
  }
  // Constant effective deceleration during a skid. Integrate exactly, including the final fraction of a step.
  const b=s.run==="brake"?g.decel:0,h=b?Math.min(dt,s.v/b):dt;
  s.x+=s.v*h-.5*b*h*h;s.v=Math.max(0,s.v-b*h);
  if(s.v>.0001&&s.x<=824)return;
  s.v=0;s.success=Math.abs(s.x-g.goal)+26<g.half;
  if(s.success){
   s.collected.add(s.level);s.cue="Mitt i spåret! "+s.collected.size+" av fem stopp.";
   if(s.level===stops.length-1){s.run="result";s.delay=2.4;return;}
  }else{
   s.life--;s.previous=s.brake;
   s.cue=s.brake===null?"Du sprang förbi. Tryck en gång till för att bromsa.":s.x<g.goal?"För kort. Bromsa lite senare.":"För långt. Bromsa lite tidigare.";
   if(!s.life){s.finished=true;s.reason=s.cue+" På is behöver räven längre bromssträcka än på grus vid samma fart.";return;}
  }
  s.run="result";s.delay=1.5;
 }
 function step(s,a,dt){
  if(s.finished)return;
  s.t+=dt;
  if(s.mode==="maze")advanceMaze(s,a,dt);
  else advanceIce(s,a,dt);
 }
 globalThis.WinterTrails=Object.freeze({levels,rows,open,stops,patrol,isTrail,make,press,step});
})();
