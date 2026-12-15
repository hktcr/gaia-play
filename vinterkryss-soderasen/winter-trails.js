"use strict";
(()=>{
 // All coordinates are independent of canvas size. The maze is transposed for portrait play.
 const rows=[
  "...#....H",
  ".#.#.##..",
  ".#...#..#",
  "..##..#..",
  "#...#..#.",
  "..#...#..",
  "S...#...."
 ];
 const moves={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
 const open=(x,y)=>!!rows[y]?.[x]&&rows[y][x]!=="#";
 const stops=[
  {label:"Grus",decel:370,goal:634,half:64,v:194},
  {label:"Blankis",decel:80,goal:634,half:64,v:194},
  {label:"Blankis · högre fart",decel:80,goal:693,half:62,v:243}
 ];
 const isTrail=m=>m==="maze"||m==="ice";
 function make(mode){
  const m=mode==="maze";
  return {mode,t:0,finished:false,won:false,collected:new Set(),life:3,reason:"",cue:"",
   p:{target:3,items:m?[[0,0],[7,2],[5,6]]:[[0],[1],[2]]},
   x:m?0:145,y:m?6:0,dx:0,dy:0,tx:0,ty:6,face:1,walk:0,trail:[],time:48,started:false,
   level:0,run:"ready",v:0,held:false,delay:0,previous:null,brake:null};
 }
 function press(s,dir){
  if(s.finished)return;
  if(s.mode==="maze"){s.queue=dir;return;}
  if(dir!=="up")return;
  if(s.run==="ready"){
   s.run="dash";s.v=stops[s.level].v;s.cue="Bromsa så att pilen stannar mellan flaggorna.";
  }else if(s.run==="dash"){
   s.run="brake";s.brake=s.x;
  }
 }
 function advanceMaze(s,input,dt){
  if(s.started)s.time=Math.max(0,s.time-dt);
  if(!s.time){s.finished=true;s.reason="Snön har täckt spåren. Planera vägen till alla tre nötter och sedan hem till tallen innan du tar första steget.";return;}
  if(!s.walk){
   let dir=s.queue||Object.keys(moves).find(k=>input[k]);s.queue=null;
   if(!dir)return;
   let [u,v]=moves[dir];if(s.portrait)[u,v]=[-v,-u];
   if(!open(s.x+u,s.y+v))return;
   s.started=true;s.dx=u;s.dy=v;s.tx=s.x+u;s.ty=s.y+v;
   s.walk=1;s.trail.push([s.x,s.y,u,v]);if(s.trail.length>17)s.trail.shift();
  }
  s.walk=Math.max(0,s.walk-dt/.235);
  s.x=s.tx-s.dx*s.walk;s.y=s.ty-s.dy*s.walk;
  if(!s.walk){
   const n=s.p.items.findIndex(([x,y])=>s.x===x&&s.y===y);
   if(n>=0&&!s.collected.has(n)){
    s.collected.add(n);s.cue=s.collected.size===3?"Alla nötter hittade! Till tallen med den gula vimpeln.":"Du hittade en nöt. "+s.collected.size+" av tre.";
   }
   if(s.x===8&&s.y===0){
    if(s.collected.size===3){s.finished=s.won=true;s.cue="Tillbaka vid tallen!";}
    else s.cue="Tallen är här. Du har "+(3-s.collected.size)+" nötter kvar att hitta.";
   }
  }
 }
 function advanceIce(s,a,dt){
  const g=stops[s.level];
  if(a.up&&!s.held)press(s,"up");s.held=!!a.up;
  if(s.run==="ready")return;
  if(s.run==="result"){
   s.delay-=dt;if(s.delay>0)return;
   if(s.success){s.level++;s.previous=null;}
   s.x=145;s.v=0;s.brake=null;s.run="ready";s.cue=s.success?"Nästa sträcka på "+stops[s.level].label.toLowerCase()+". Starta när du är redo.":s.cue;
   return;
  }
  // Constant effective deceleration during a skid. Integrate exactly, including the final fraction of a step.
  const b=s.run==="brake"?g.decel:0,h=b?Math.min(dt,s.v/b):dt;
  s.x+=s.v*h-.5*b*h*h;s.v=Math.max(0,s.v-b*h);
  if(s.v>.0001&&s.x<=824)return;
  s.v=0;s.success=Math.abs(s.x-g.goal)<=g.half;
  if(s.success){
   s.collected.add(s.level);s.cue="Mitt i spåret! "+s.collected.size+" av tre stopp.";
   if(s.level===2){s.finished=s.won=true;return;}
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
 globalThis.WinterTrails=Object.freeze({rows,open,stops,isTrail,make,press,step});
})();
