"use strict";
(()=>{
 const P={
  forest:{length:4010,speed:122,target:5,ground:367,
   items:[[410,340],[690,280],[925,340],[1210,295],[1470,340],[1790,340],[2020,280],[2240,340],[2530,290],[2850,340],[3160,290],[3460,340],[3740,340]],
   obstacles:[[565,47,45],[1040,54,51],[1585,62,47],[1895,64,53],[2300,50,45],[2670,66,54],[2950,54,48],[3330,64,55],[3575,68,42]],
   hawks:[[850,205],[1400,225],[2420,215],[3120,202],[3700,230]]},
  water:{length:3600,speed:109,target:5,surface:153,
   items:[[425,263],[675,324],[970,271],[1275,303],[1535,351],[1830,251],[2060,300],[2315,268],[2595,353],[2910,277],[3130,249],[3380,325]],
   obstacles:[[570,393,47],[840,250,42],[1200,395,56],[1450,230,46],[1710,374,52],[1940,228,37],[2185,393,55],[2460,245,40],[2825,376,54],[3025,226,40],[3280,395,48]],
   currents:[[740,100],[1620,112],[2540,98],[3400,92]]}
 };
 const waterY=p=>p.surface+3; // Sprite anchor: head above water, body in the stream.
 const clamp=(n,l,h)=>Math.max(l,Math.min(h,n));
 const near=(a,b,c,d,dist)=>Math.hypot(a-c,b-d)<dist;
 const hawk=(o,t)=>[o[0]-79*Math.sin(t*.92+o[0]*.004),o[1]+35*Math.sin(t*1.65+o[0]*.003)];
 function make(mode){const p=P[mode];return{mode,p,t:0,cam:0,x:160,y:mode==="forest"?p.ground-18:waterY(p),vx:0,vy:0,grounded:true,air:100,life:3,collected:new Set(),inv:0,finished:false,won:false,reason:"",cue:"",jumpHeld:false};}
 function hit(s,why){
  if(s.inv>0)return;
  s.life--;s.inv=2;s.cue=why;
  if(s.life===0){s.reason=why;s.finished=true;}
  else if(s.mode==="water"){s.y=waterY(s.p);s.vy=0;s.air=Math.max(s.air,46);}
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
   for(const h of p.hawks){const [hx,hy]=hawk(h,s.t);if(near(x,s.y,hx,hy,28))hit(s,"Sparvhöken strök förbi. Håll dig lågt när den är nära.");}
  }else{
   const surface=waterY(p),bed=440;
   if(a.down)s.vy+=510*dt;else if(a.up)s.vy-=580*dt;else s.vy-=29*dt;
   s.vy*=Math.pow(.08,dt);
   const next=s.y+s.vy*dt;
   s.y=clamp(next,surface,bed);
   // Consume vertical momentum at each boundary, so the next dive responds immediately.
   if((next<=surface&&s.vy<0)||(next>=bed&&s.vy>0))s.vy=0;
   for(const [cx,w] of p.currents)if(x>cx&&x<cx+w&&s.y>p.surface+25)s.y=clamp(s.y+50*dt,surface,bed);
   if(s.y>p.surface+9){s.air=Math.max(0,s.air-12*dt);if(s.air<=0)hit(s,"Luften tog slut. Gå upp till ytan mellan dyken.");}else{s.air=Math.min(100,s.air+38*dt);}
   for(const [ox,oy,r] of p.obstacles)if(near(x,s.y,ox,oy,r+12))hit(s,"Du kom för nära en sten. Dyk runt den eller simma ovanför.");
  }
  for(const [i,[ox,oy]] of p.items.entries())if(!s.collected.has(i)&&near(x,s.y,ox,oy,s.mode==="water"?30:31))s.collected.add(i);
  if(!s.finished&&x>=p.length){
   s.finished=true;s.won=s.collected.size>=p.target;
   s.reason=s.won?"":("Du nådde slutet men fick inte med "+p.target+(s.mode==="forest"?" frön.":" larver."));
  }
  return s;
 }
 globalThis.WinterArcadeEngine=Object.freeze({make,step,hawk});
})();
