"use strict";
(()=>{
 const q=id=>document.getElementById(id);
 const dialog=q("arcade"),dock=q("winter-game"),launch=q("game-start"),canvas=q("arcade-canvas"),
   menu=q("arcade-intro"),go=q("arcade-go"),retry=q("arcade-retry"),pause=q("arcade-pause"),close=q("arcade-close"),
   buttons=[...q("arcade-controls").querySelectorAll("button")], engine=globalThis.WinterArcadeEngine, reduce=matchMedia("(prefers-reduced-motion: reduce)");
 let ctx=canvas.getContext("2d",{alpha:false});
 const trails=globalThis.WinterTrails,places=globalThis.WinterPlaces,pulses=new Set();
 let stage=0,saveStage=null;
 const make=m=>trails.isTrail(m)?trails.make(m,m==="maze"?stage:0):engine.make(m,stage);
 let H=480;
 const puzzles=globalThis.WinterPuzzles;
 const games={...Frost.games,...Snow.games,TJÄLE:{name:"Mullvadens rike"},
  "NÖTFÖRRÅD":{mode:"maze",name:"Tillbaka till tallen",scene:"Vinterarkad · Tallskogen",intro:"På varje bana ska du samla alla nötter och nå tallen med gul vimpel. Om en mård tar dig förlorar du ett liv och börjar vid senaste gömman.",how:"Tryck på en stig för att springa dit. Du kan också använda pilarna. Tiden startar vid första steget.",action:"Upp",unit:"Nötter"},
  "FRIKTION":{mode:"ice",name:"Rävens fäste",title:"Hinner du stanna?",scene:"Vinterarkad · Skogsstigen",intro:"Rävspåren övergår i långa glidmärken. Stanna med alla fyra tassarna mellan vimplarna. Prova fem sträckor på grus, is och packad snö. Mätaren för fäste går från 1 (mycket halt) till 5 (mycket bra fäste). Den visar underlaget, inte när du ska bromsa.",how:"Tryck på spelplanen för att starta och en gång till för att bromsa. Du kan också använda knappen eller mellanslag.",action:"Kör",unit:"Stopp"},
  "NÖTKÄRNA":{mode:"forest",name:"Nötväckans vinterförråd",scene:"Vinterarkad · Bokskogen",intro:"Samla nötter och ta dig till målet.",how:"Tryck på spelplanen för att hoppa. Du kan också använda uppåtpilen eller mellanslag. Styr i sidled med pilarna.",unit:"Nötter",action:"Hoppa"},
  "STRÖMMANDE":{mode:"water",name:"Strömstaren i forsen",scene:"Vinterarkad · Vinterbäcken",intro:"Dyk efter larver och ta dig till målet.",how:"Tryck där du vill simma. Tryck vid ytan för att hämta luft. Du kan också styra med pilarna.",unit:"Larver",action:"Ytan"}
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
 const art=globalThis.WinterArt;
 function bird(s){
  const t=reduce.matches?0:s.t;
  if(s.mode==="forest"){
   const dist=s.p.ground-18-s.y;
   ellipse(s.x,s.p.ground+2,Math.max(11,35-dist*.14),4,"#26485855");
   art.nuthatch(ctx,s.x,s.y,t,!s.grounded);
  }else{
   const deep=s.y>s.p.surface+15;
   art.dipper(ctx,s.x,s.y,t,deep,Math.min(.48,Math.max(-.46,s.vy*.0023)));
   if(s.y<=s.p.surface+14){
    ctx.save();ctx.beginPath();ctx.rect(s.x-35,s.p.surface,70,37);ctx.clip();ellipse(s.x,s.y,32,20,"#60999c23");ctx.restore();
    line([[s.x-35,s.p.surface],[s.x-19,s.p.surface+2],[s.x-9,s.p.surface+1]],"#f4ffffcc",1.9);
    line([[s.x+14,s.p.surface+1],[s.x+26,s.p.surface],[s.x+46,s.p.surface+2]],"#f7fffdbc",1.7);
   }
  }
 }
 function strip(cam,rate,period,render){
  const offset=cam*rate,first=Math.floor(offset/period);
  for(let i=first-1;i<=first+Math.ceil(W/period)+1;i++)render(i*period-offset,i);
 }
 // Cache broad layers of trees and the banks. Only objects that move within a layer need repainting.
 const layers=new Map();
 function backdrop(cam,rate,period,render){
  const shift=cam*rate,offset=Math.floor(shift/480)*480;
  let layer=layers.get(rate);
  if(!layer||layer.offset!==offset){
   const el=layer?.el||document.createElement("canvas");
   const w=W+481,h=rate===.18||rate===.52?156:368;
   const scale=Math.min(1.45,canvas.width/W);
   el.width=Math.ceil(w*scale);el.height=Math.ceil(h*scale);
   const screen=ctx;ctx=el.getContext("2d");ctx.setTransform(el.width/w,0,0,el.height/h,0,0);
   try{
    const first=Math.floor(offset/period)-2,last=Math.ceil((offset+w)/period)+2;
    for(let i=first;i<=last;i++)render(i*period-offset,i);
   }finally{ctx=screen;}
   layer={el,offset,w,h};layers.set(rate,layer);
  }
  ctx.drawImage(layer.el,layer.offset-shift,0,layer.w,layer.h);
 }
 function gradient(y,end,stops){
  const g=ctx.createLinearGradient(0,y,0,end);
  for(const [p,c] of stops)g.addColorStop(p,c);return g;
 }
 function beech(x,y,h,scale,shade,light,near){
  ctx.save();ctx.translate(x,y);ctx.scale(scale,h/350);
  // Forked crowns, silvery smooth bark, scars and the last leaves.
  const paths=[
   [[-4,-105],[-42,-167],[-65,-245],[-106,-277]],[[8,-160],[41,-212],[55,-295],[92,-353]],
   [[3,-211],[-17,-296],[-52,-332],[-57,-377]],[[0,-276],[22,-318],[29,-395]],
   [[-43,-168],[-83,-199],[-119,-202]],[[43,-222],[83,-240],[108,-289]],
   [[-65,-245],[-66,-283],[-80,-299]],[[55,-294],[46,-330],[54,-355]]];
  for(let i=0;i<paths.length;i++){line(paths[i],shade,i<4?5:2);if(near)line(paths[i].slice(-2),light,1.3);}
  poly([[-21,4],[-11,-23],[-7,-155],[-11,-237],[0,-373],[8,-232],[5,-126],[13,-19],[26,1]],shade);
  poly([[0,-360],[8,-232],[5,-126],[13,-19],[22,-1],[7,1],[-1,-104],[2,-197]],light);
  if(near){
   for(const [dx,dy] of [[-6,-68],[-3,-78],[-6,-118],[-9,-175],[-7,-189],[0,-203],[-3,-253],[-10,-29]])line([[dx,dy],[dx+6,dy+1],[dx+9,dy-1]],"#d5dcd5a3",1.7);
   line([[-115,-202],[-87,-201],[-68,-192]],"#edf5f2",3);
   for(const [lx,ly] of [[-93,-201],[-112,-203],[-76,-197],[88,-251],[96,-265],[-96,-270]]){
    line([[lx,ly],[lx-3,ly+9]],shade,1);
    poly([[lx-3,ly+6],[lx+1,ly+11],[lx-2,ly+20],[lx-8,ly+13]],"#b37041");
    line([[lx-3,ly+8],[lx-2,ly+18]],"#e6b874",1);
   }
  }
  ctx.restore();
 }
 function winterLight(){
  const cx=W*.72,cy=87;
  const g=ctx.createRadialGradient(cx,cy,20,cx,cy,205);
  g.addColorStop(0,"#fff9d6c9");g.addColorStop(1,"#fff0c000");rect(cx-206,0,412,313,g);
  ellipse(cx,cy,34,34,"#fffadf");
 }
 function flurries(s){
  if(reduce.matches||document.body.classList.contains("snow-off"))return;
  for(let i=0;i<Math.floor(W/25);i++){
   const x=((i*233.7-s.cam*.43+Math.cos(i+s.t*.57)*9)%W+W)%W;
   const y=((i*81.3+s.t*(9+i%9))%392)-26;
   ellipse(x,y,1+i%3*.38,1+i%3*.38,"#ffffffb5");
  }
 }
 function forest(s){
  rect(0,0,W,480,gradient(0,364,[[0,["#88b7c8","#7194a1","#4a587b"][Math.min(2,s.level)]],[.32,["#f2dfbe","#efccaf","#dda28d"][Math.min(2,s.level)]],[.56,"#f6dfc7"],[1,"#aac5c5"]]));
  winterLight();
  strip(s.cam,.12,466,(x)=>{
   poly([[x,162],[x+69,123],[x+127,137],[x+185,112],[x+281,173],[x+390,128],[x+469,162],[x+469,328],[x,328]],"#9cabab");
   poly([[x,176],[x+115,188],[x+206,134],[x+242,174],[x+293,184],[x+383,158],[x+468,176],[x+469,330],[x,330]],"#849c9d");
  });
  backdrop(s.cam,.21,97,(x,i)=>{
   const h=161+Math.sin(i*37)*45;
   beech(x+14,316,h+37,.56,"#748c8c","#aab4aa",false);
   if(i%3)tree(x+51,302,h*.82,"#698787",true);
  });
  rect(0,125,W,205,gradient(125,330,[[0,"#f9ead100"],[1,"#d4e4de"]]));
  backdrop(s.cam,.37,185,(x,i)=>{
   beech(x,338,256+Math.cos(i*21)*59,.74,"#6e8586","#9fadaa",false);
   if(i%3===0)tree(x+69,316,158,"#446c6c",true);
   poly([[x,305],[x+74,295],[x+127,301],[x+176,305],[x+176,367],[x,367]],"#c6dcda");
   poly([[x,316],[x+109,304],[x+41,324],[x,323]],"#9cbcc0");
  });
  backdrop(s.cam,.59,338,(x,i)=>{
   const k=i%2?1:-1;
   beech(x+134,344,396+27*Math.sin(i),k*1.35,"#506268","#819094",true);
   poly([[x+116,339],[x+137,335],[x+170,343],[x+185,353],[x+76,354]],"#dae5dc");
   line([[x+120,343],[x+69,359],[x+54,363]],"#91b2b8",4);
  });
  rect(0,324,W,50,gradient(324,370,[[0,"#eef5ef00"],[1,"#f8f6e8"]]));
  rect(0,s.p.ground,W,114,gradient(367,480,[[0,"#f5f7ea"],[1,"#99bac5"]]));
  strip(s.cam,1,306,(x,i)=>{
   poly([[x,367],[x+40,362],[x+106,365],[x+180,360],[x+308,367],[x+306,374],[x,380]],"#f6f7ee");
   poly([[x+43,385],[x+188,378],[x+128,388],[x+8,394]],"#bfdbde");
   poly([[x+93,414],[x+207,393],[x+297,395],[x+235,403]],"#a0bdca");
   poly([[x+16,423],[x+73,416],[x+125,410],[x+98,419]],"#edf4ec");
   const u=x+(i%2?26:102);
   if(i%3!==1)for(const [ox,oy] of [[0,0],[11,-6],[29,-7],[39,-13]]){
    ellipse(u+ox,455+oy,4,2.1,"#6b909e");line([[u+ox-3,456+oy],[u+ox,457+oy],[u+ox+3,456+oy]],"#e0f3ef",1);
   }
  });
  flurries(s);
  for(const [ox,w,h] of s.p.obstacles){const x=ox-s.cam;if(x+w<0||x>W)continue;const y=s.p.ground;
   ellipse(x+w*.5,y+1,w*.82,5,"#34536054");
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
  for(const item of s.p.hawks){
   const [hx,hy]=engine.hawk(item,s.t),x=hx-s.cam;
   if(x<-95||x>W+95)continue;
   ctx.save();ctx.translate(x,hy);ctx.scale(.73,.73);art.hawk(ctx,0,0,s.t+item[0]*.002,reduce.matches);ctx.restore();
  }
 }
 function river(s){
  const level=s.p.surface,still=reduce.matches,t=still?0:s.t;
  rect(0,0,W,level,gradient(0,level,[[0,["#98c6d4","#7da5ac","#495f84"][Math.min(2,s.level)]],[.68,["#fff1c8","#f8d8ba","#d9a593"][Math.min(2,s.level)]],[1,"#e2e8de"]]));
  winterLight();
  backdrop(s.cam,.18,318,(x,i)=>{
   const peak=i%2?95:146,y=54+Math.sin(i*52)*17;
   poly([[x,103],[x+peak,y],[x+206,85],[x+270,69+Math.sin(i)*17],[x+321,103],[x+321,151],[x,151]],"#718e92");
   poly([[x,110],[x+peak-34,y+19],[x+peak,y+8],[x+202,88],[x+peak-6,y+22],[x+54,93]],"#b7cacc");
   if(i%3!==0)tree(x+81,123,100+15*Math.sin(i*31),"#386062",true);
   if(i%3!==2)tree(x+51,128,69+12*Math.cos(i*13),"#567677",true);
   if(i%3===0)beech(x+135,132,126,-.5,"#5b7276","#8b9b99",false);
   beech(x+222+34*Math.sin(i*11),135,151+20*Math.cos(i),i%2?.54:-.74,"#526569","#7b8b89",false);
   poly([[x,120],[x+62,113],[x+110,117],[x+188,108],[x+280,110],[x+320,120],[x+320,level],[x,level]],"#eff2e7");
   poly([[x,130],[x+76,121],[x+109,129],[x+243,115],[x+319,129],[x+320,152],[x,152]],"#acc6cc");
  });
  backdrop(s.cam,.52,164,(x)=>{
   poly([[x,146],[x+29,131],[x+56,129],[x+74,143],[x+128,138],[x+165,146],[x+165,154],[x,154]],"#465e65");
   poly([[x-1,144],[x+14,129],[x+39,125],[x+61,127],[x+67,136],[x+22,135]],"#f4f6ed");
   line([[x+75,143],[x+125,136],[x+150,139]],"#ebf6f1",5);
  });
  rect(0,level,W,480-level,gradient(level,480,[[0,"#65b4b1"],[.29,"#357f89"],[.7,"#1e5266"],[1,"#102d44"]]));
  strip(s.cam,.3,296,(x,i)=>{
   const a=Math.sin(i+t*.53)*9;
   poly([[x+143,153],[x+204,153],[x+66+a,444],[x-24+a,444]],"#c4fff215");
   poly([[x+225,153],[x+234,153],[x+149+a,332],[x+117+a,332]],"#cef8ef1b");
   poly([[x+86,153],[x+95,153],[x+12+a,303],[x-17+a,303]],"#b3f7de13");
   for(let j=0;j<7;j++){
    const u=x+((j*91+26)%276),v=201+(j*57)%221-Math.sin(j+t*.61)*7;
    ellipse(u,v,1.7,1.7,"#c1f5ee6b");ellipse(u+7,v+11,1,1,"#c1f5ee66");
   }
  });
  strip(s.cam,.8,185,(x,i)=>{
   const b=Math.sin(i+t*1.7)*6;
   line([[x,156],[x+45,157],[x+62,155],[x+116,158],[x+188,156]],"#ddf9ee",2);
   line([[x+b,161],[x+28+b,162],[x+51+b,161]],"#cde9d9a1",2);
   line([[x+72-b,169],[x+88-b,167],[x+131-b,168]],"#c1ece776",2);
   for(const j of [0,1,2]){
    const v=224+j*74+22*Math.sin(i+j);
    const u=x+68*Math.sin(j)+b;
    line([[u,v],[u+35,v-4],[u+62,v-3],[u+75,v]],"#bde5dd32",1.3);
   }
   for(let j=0;j<6;j++){
    const u=x+j*31,v=466+Math.cos(i+j*4)*9,r=22+8*Math.cos(i-j);
    poly([[u-r,v],[u-r*.7,v-13],[u,v-18],[u+r,v-10],[u+r*1.6,480],[u-r,480]],j%2?"#2d5360":"#3f636b");
    poly([[u-r,v],[u-r*.7,v-13],[u,v-18],[u+r,v-10],[u,v-12]],"#698988");
   }
   for(let j=0;j<4;j++){
    const u=x+41+j*5;
    line([[u,478],[u-3,462],[u+5,447+j*5],[u+11+b,426+j*6]],j%2?"#438578":"#224f4e",3);
   }
  });
  for(const [ox,oy,r] of s.p.obstacles){const x=ox-s.cam;if(x+r<0||x-r>W)continue;
   if(oy>340){
    ellipse(x+4,459,r*1.35,6,"#132c3f91");
    for(const [f,d,w,h] of [[-.28,449,.74,44],[.45,451,.67,35],[-.91,457,.49,23],[.21,461,.48,18],[1,456,.36,20]]){
     const u=x+r*f,m=r*w;
     poly([[u-m,d],[u-m*.77,d-h*.69],[u+m*.3,d-h],[u+m,d-h*.47],[u+m*.8,d+5],[u-m*.6,d+6]],"#283f50");
     poly([[u-m,d],[u-m*.77,d-h*.69],[u+m*.3,d-h],[u-m*.42,d-h*.44]],"#618083");
     poly([[u-m*.42,d-h*.44],[u+m*.3,d-h],[u+m,d-h*.47],[u+m*.44,d-h*.63]],"#405e67");
    }
   }
   line([[x-r+1,oy+14],[x-r*.7,oy-r*.65],[x+r*.15,oy-r],[x+r*.77,oy-r*.42],[x+r,oy+15],[x+r*.45,oy+r*.7],[x-r*.55,oy+r*.68],[x-r+1,oy+14]],"#132e3f",4);
   poly([[x-r,oy+14],[x-r*.7,oy-r*.65],[x+r*.15,oy-r],[x+r*.77,oy-r*.42],[x+r,oy+15],[x+r*.45,oy+r*.7],[x-r*.55,oy+r*.68]],"#536c6d");
   if(oy>340){
    poly([[x-r*.61,oy+r*.41],[x+r*.66,oy+r*.47],[x+r*1.03,468],[x-r*1.44,469]],"#233e4e");
    poly([[x-r*.61,oy+r*.41],[x-r*.27,oy+r*.64],[x-r*.83,460],[x-r*1.19,463]],"#496c71");
    ellipse(x+4,464,r*1.4,6,"#132c3f91");
   }
   line([[x-r+1,oy+14],[x-r*.7,oy-r*.65],[x+r*.15,oy-r],[x+r*.77,oy-r*.42],[x+r,oy+15],[x+r*.45,oy+r*.7],[x-r*.55,oy+r*.68],[x-r+1,oy+14]],"#132e3f",4);
   poly([[x-r,oy+14],[x-r*.7,oy-r*.65],[x+r*.15,oy-r],[x+r*.06,oy-r*.39]],"#90aaa0");
   poly([[x+r*.06,oy-r*.39],[x+r*.15,oy-r],[x+r*.77,oy-r*.42],[x+r*.48,oy+r*.08]],"#6d8b8b");
   poly([[x-r*.65,oy+r*.14],[x+r*.2,oy+r*.07],[x+r*.46,oy+r*.69],[x-r*.55,oy+r*.68]],"#415b5e");
   line([[x-r*.70,oy-r*.63],[x-r*.26,oy-r*.72],[x+r*.15,oy-r]],"#c0cfc0",2.4);
   line([[x-r*.12,oy-r*.33],[x+r*.01,oy-r*.02],[x-r*.2,oy+r*.16]],"#506b6e",2.5);
  }
  for(const [cx,w] of s.p.currents){const x=cx-s.cam;if(x+w<0||x>W)continue;
   rect(x,180,w,273,"#71bdca38");
   for(const y of [228,292,359,418])line([[x+12,y],[x+31,y+10],[x+41,y+1]],"#d4fff1cc",3);
  }
 }
 function collectible(x,y,mode,i,s){
  y+=reduce.matches?0:Math.sin(i+s.t*3)*3;
  const seed=mode==="forest";
  ellipse(x,y,20,20,seed?"#fcec9d70":"#eec18a2b");
  ctx.beginPath();ctx.arc(x,y,18,0,Math.PI*2);ctx.strokeStyle=seed?"#a25b21":"#ffe3ac";ctx.lineWidth=1.6;ctx.stroke();
  line([[x-14,y-6],[x-10,y-11],[x-6,y-13]],"#fff2d6",1.9);
  if(engine.marked(s,i)){
   const star=Array.from({length:10},(_,k)=>{const a=k*Math.PI/5,r=k%2?5:12;return [x+Math.sin(a)*r,y-29-Math.cos(a)*r]});
   poly(star,"#ffdf67");ctx.lineWidth=2;ctx.strokeStyle="#513617";ctx.stroke();
  }
  if(seed){
   ellipse(x,y,11,12,"#844120");
   ellipse(x-3,y-2,6,9,"#bc6934");
   poly([[x-3,y-10],[x,y-15],[x+5,y-9]],"#743618");
   ellipse(x,y+8,9,4,"#e5bd7f");
   line([[x-6,y-5],[x-3,y-8]],"#ffdc8d",2);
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
  if(trails.isTrail(state.mode)){
   places.render(ctx,state,W,H,reduce.matches?0:state.t);
   if(journey.length){
    const [x,y]=journey.at(-1),v=state.portrait;
    const a=16+((v?6-y:x)+.5)*(W-32)/(v?7:9),b=16+((v?8-x:y)+.5)*(H-32)/(v?9:7);
    ctx.save();ctx.beginPath();ctx.arc(a,b,23,0,7);ctx.lineWidth=4;ctx.strokeStyle="#fff4ab";ctx.stroke();ctx.restore()
   }
   return;
  }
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
  if(depth!==null&&s.mode==="water")line([[s.x+35,depth],[s.x+58,depth]],"#ffe588",4);
  if(s.inv>0){ctx.save();ctx.strokeStyle="#affde5";ctx.lineWidth=5;ctx.beginPath();ctx.arc(s.x,s.y,44,-Math.PI/2,Math.PI*(s.inv-.5));ctx.stroke();ctx.restore()}
  if(s.inv<=0||reduce.matches||Math.floor(s.t*8)%2===0)bird(s);
 }
 function resize(){
  const v=canvas.parentElement.getBoundingClientRect();
  if(v.width<=1)return;
  if(state&&trails.isTrail(state.mode)){
   const box=places.layout(v.width,v.height,state.mode);W=box.w;H=box.h;state.portrait=!!box.portrait;
   const scale=Math.min(2.2,Math.max(1,Math.min(v.width/W,v.height/H)*(window.devicePixelRatio||1)));
   canvas.width=Math.round(W*scale);canvas.height=Math.round(H*scale);
   ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);draw();return;
  }
  const aspect=v.width/Math.max(1,v.height);
  // Trim only sky and foreground on landscape phones. Keep the whole playable depth.
  const sceneH=Math.round(Math.max(360,Math.min(480,960/aspect)));
  const top=(480-sceneH)*(state?.mode==="water"?.9:.55);
  W=Math.min(1960,Math.max(220,Math.round(aspect*sceneH)));
  const scale=Math.min(2.35,Math.max(1,Math.min(v.width/W,v.height/sceneH)*(window.devicePixelRatio||1)));
  const cw=Math.round(W*scale),ch=Math.round(sceneH*scale);
  if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch;layers.clear();}
  ctx.setTransform(cw/W,0,0,ch/sceneH,0,-top*ch/sceneH);draw();
 }
 new ResizeObserver(resize).observe(canvas.parentElement);
 const foxGripReadout=(()=>{
  const friktionsvarden=trails.stops.map(bana=>bana.decel);
  const min=Math.min(...friktionsvarden),max=Math.max(...friktionsvarden);
  return n=>{
   const f=trails.stops[n].decel;
   const steg=max===min?3:Math.round(1+4*(f-min)/(max-min));
   return "Fäste "+steg+"/5 · "+["","mycket halt","halt","medel","bra fäste","mycket bra fäste"][steg];
  };
 })();
 function updateHud(){
  const st=state,g=games[key];
  if(trails.isTrail(st.mode)){
   const maze=st.mode==="maze",n=st.collected.size,seconds=Math.ceil(st.time);
   const mark=[n,st.level,st.life,st.run,st.cue,st.shield>0,seconds].join("/");
   if(mark!==hud){
    q("arcade-score").textContent=g.unit+" "+n+"/"+st.p.target;
    q("arcade-life").textContent=maze?"Liv "+st.life+" · "+seconds+" s":"Liv "+st.life;
    q("arcade-distance").textContent=maze?(st.shield>0?"Skyddad!":n===st.p.target?"Till vimpeln!":"Hitta nötterna"):trails.stops[st.level].label+" · "+foxGripReadout(st.level);
    if(!maze)q("arcade-up").textContent=st.run==="ready"?"Kör":st.run==="dash"?"Bromsa":st.run==="brake"?"Bromsar…":"Vänta…";
    q("arcade-live").textContent=st.cue;hud=mark;
   }
   return;
  }
  const d=Math.min(100,Math.floor((st.cam+st.x-160)/(st.p.length-160)*100)), air=Math.round(st.air/5)*5;
  const mark=[st.collected.size,st.life,d,air,st.stars].join("/");
  if(mark!==hud){
   q("arcade-score").textContent=g.unit+" "+st.collected.size+"/"+st.p.target+(st.collected.size>=st.p.target?" ✓":"")+(st.p.special?" · ★ "+st.stars+"/"+st.p.special+(st.stars>=st.p.special?" ✓":""):"");
   q("arcade-life").textContent="Liv: "+st.life+(st.mode==="water"?" · Luft: "+air+" %":"");
   q("arcade-distance").textContent="Tillryggalagt "+Math.max(0,d)+" %";hud=mark;
  }
  if(st.cue&&st.cue!==lastCue){q("arcade-live").textContent=st.cue;lastCue=st.cue;}
 }
 let journey=[],depth=null;
 function clearTarget(){journey=[];depth=null}
 function cancel(){clearTarget();cancelAnimationFrame(frame);frame=0;stamp=0;keys.clear();fingers.clear();pulses.clear();if(state){state.queue=null;state.held=false;}}
 function specimen(p){
  const fig=q("specimen");fig.hidden=!["intro","paused","won"].includes(p);
  if(fig.hidden)return;
  const g=q("birds").getContext("2d"),forest=games[key].mode==="forest";
  g.setTransform(3,0,0,3,0,0);
  g.clearRect(0,0,320,96);
  if(trails.isTrail(games[key].mode)){
   places.sample(g,games[key].mode);
   q("plumage").textContent=games[key].mode==="maze"?"Mården har gul strupe. Den röda pilen visar vart den springer.":"Vid samma fart blir bromssträckan längre på blankis än på grus.";
   return;
  }
  if(forest){
   g.save();g.translate(220,48);g.scale(.64,.64);art.hawk(g,0,0,0,true);g.restore();
   g.save();g.fillStyle="#795a41";g.fillRect(41,0,16,96);
   g.translate(74,42);g.rotate(Math.PI/2);g.scale(.89,.89);art.nuthatch(g,0,0);g.restore();
   q("plumage").textContent="Se hur den lilla fågeln klättrar med huvudet nedåt. Sparvhöken har en lång, tvärbandad stjärt.";
  }else{
   g.save();g.translate(80,39);g.scale(1.16,1.16);art.dipper(g,0,0);g.restore();
   g.beginPath();g.moveTo(5,38);g.quadraticCurveTo(46,45,87,39);g.lineTo(154,39);g.strokeStyle="#50848c";g.lineWidth=2;g.stroke();
   g.save();g.translate(236,53);g.scale(1.16,1.16);art.dipper(g,0,0,.35,true,.37);g.restore();
   q("plumage").textContent="Vid ytan andas fågeln luft. Under vattnet tar den sig fram med vingarna.";
  }
 }
 function panel(p,title,description,button){
  specimen(p);menu.scrollTop=0;
  q("arcade-story").hidden=p!=="intro";
  if(p==="intro")q("arcade-reading").textContent=q("readingtext").textContent;
  else q("narration").pause();
  cancel();bonus.hidden=p!=="intro"||trails.isTrail(games[key].mode);phase=p;menu.hidden=p==="running";q("arcade-phase").textContent=title;q("arcade-help").textContent=description;
  pause.hidden=p!=="running"&&p!=="paused";pause.textContent=p==="paused"?"Fortsätt":"Paus";
  retry.hidden=p!=="won";go.textContent=button;for(const b of buttons)b.disabled=p!=="running";
  if(p==="running"){canvas.focus({preventScroll:true});frame=requestAnimationFrame(tick);}else{go.focus({preventScroll:true});}
 }
 function tick(t){
  if(phase!=="running"||!dialog.open)return;
  if(stamp){
   const dt=Math.min(.12,(t-stamp)/1000), steps=Math.max(1,Math.ceil(dt/.025)),a={};
   for(const k of [...keys,...fingers.values(),...pulses])a[k]=true;
   if(state.mode==="ice")a.up=false;
   pulses.clear();
   const runner=trails.isTrail(state.mode)?trails:engine;
   for(let i=0;i<steps&&!state.finished;i++){
    steer(a);const before=state.life;runner.step(state,a,dt/steps);
    if(state.life<before){clearTarget();R45.loss(dialog)}
   }
  }
  stamp=t;draw();updateHud();
  if(state.finished){
   if(state.nextLevel!=null){
    stage=state.nextLevel;saveStage?.(stage);
    launch.textContent="Fortsätt med bana "+(stage+1);
    state=make(state.mode);extraLife=false;hud="";layers.clear();resize();updateHud();courseHeader();
    if(state.mode!=="maze"){
     panel("next","Bana "+stage+" klar!",birdGoal()+" Du får tre nya liv.","Starta bana "+(stage+1));
     return;
    }
    panel("next","Bana "+stage+" klar!",trails.levels[stage].help+" Ta dig sedan till tallen med gul vimpel. Du får tre nya liv.","Starta bana "+(stage+1));
    return;
   }
   if(state.won&&state.collected.size>=state.p.target){
    const solved=key.toLocaleLowerCase("sv");confirmed=true;
    const before=best;best=Math.max(best,state.collected.size);onWin?.(key,best);launch.textContent="Spela igen";
    const score=trails.isTrail(state.mode)?(state.mode==="maze"?"Du klarade alla fyra banorna! Nötterna som ekorren har sparat till vintern är dess nötförråd. ":"Vid samma fart behövde du bromsa tidigare på isen. I sista åket ökade farten och flaggorna flyttades. "):(state.mode==="water"?"Strömstaren söker föda i strömmande vatten. ":"När nötväckan hackar upp skalet kommer den åt en nötkärna. ")+(best>before?"Nytt personbästa på sista banan! ":"");
    note(score+"Skriv ordet "+solved+".");
    panel("won","Ordet är "+solved,score+"Skriv in ordet själv när du kommer tillbaka.","Tillbaka till ordet");
   }else panel("lost","Försök igen",state.reason,state.mode!=="ice"?"Försök igen på bana "+(stage+1):"Starta om");
  }else frame=requestAnimationFrame(tick);
 }
 function backToWord(control){
  const first=q("pattern").querySelector("input:not([readonly])");
  if(confirmed&&first){first.focus({preventScroll:true});first.scrollIntoView({block:"center"})}
  else control.focus({preventScroll:true});
 }
 function note(s){q("game-note").textContent=s;}
 function courseHeader(){
  const m=games[key].mode;
  const course=m==="maze"?trails.levels[stage]:engine.courses[m][stage];
  q("arcade-title").textContent="Bana "+(stage+1)+" av "+(m==="maze"?trails.levels.length:engine.courses[m].length)+" · "+course.name;
 }
 function birdGoal(){
  return "Ta dig i mål med minst "+state.p.target+(state.mode==="forest"?" nötter. ":" larver. ")+state.p.help;
 }
 function fresh(){if(games[key].mode!=="ice"){if(phase==="won"||(phase==="intro"&&confirmed))stage=0;courseHeader();}state=make(games[key].mode);if(extraLife&&!trails.isTrail(state.mode))state.life=4;hud="";lastCue="";q("arcade-live").textContent="";resize();updateHud();panel("running","","","");}
 function togglePause(){if(phase==="running")panel("paused","Paus","Banan står still. Fortsätt när du är redo.","Fortsätt");else if(phase==="paused")panel("running","","","");}
 go.onclick=()=>{if(phase==="won"){dialog.close();return;}if(phase==="paused"){togglePause();return;}fresh();};
 retry.onclick=fresh;pause.onclick=togglePause;close.onclick=()=>dialog.close();
 dialog.addEventListener("close",()=>{if(dialog.open)return;phase="closed";cancel();places.clear();layers.clear();if(!dock.hidden&&key)backToWord(launch);});
 canvas.style.cursor="pointer";
 function walkTo(col,row){
  const s=state;
  if(!trails.open(col,row,s.level))return;
  // Follow open tiles only. The player chooses when to move past a marten.
  const todo=[[s.tx,s.ty,[]]],visited=new Set();
  while(todo.length){
   const [x,y,path]=todo.shift(),id=x+":"+y;
   if(visited.has(id))continue;
   visited.add(id);
   if(x===col&&y===row){journey=path;s.queue=null;return}
   for(const [a,b] of [[x+1,y],[x-1,y],[x,y+1],[x,y-1]]){
    if(trails.open(a,b,s.level))todo.push([a,b,[...path,[a,b]]])
   }
  }
 }
 canvas.addEventListener("click",e=>{
  if(phase!=="running"||!state||state.finished)return;
  const p=Snow.point(canvas,e);if(!p)return;
  canvas.focus({preventScroll:true});
  if(state.mode==="maze"){
   const portrait=state.portrait;
   const a=Math.floor((p.x-16)*(portrait?7:9)/(W-32)),b=Math.floor((p.y-16)*(portrait?9:7)/(H-32));
   walkTo(portrait?8-b:a,portrait?6-a:b)
  }else if(state.mode==="water")depth=Math.max(state.p.surface+3,Math.min(440,p.y));
  else press("up")
 });
 function steer(a){
  if(state.mode==="maze"&&journey.length&&!state.walk){
   const [x,y]=journey.shift();
   let dx=x-state.x,dy=y-state.y;
   if(Math.abs(dx)+Math.abs(dy)!==1){clearTarget();return}
   if(state.portrait)[dx,dy]=[-dy,-dx];
   trails.press(state,dx>0?"right":dx<0?"left":dy>0?"down":"up")
  }
  if(state.mode==="water"&&depth!==null){
   const error=depth-state.y-.22*state.vy;
   a.down=error>3;a.up=error< -3;
  }
 }
 function press(dir){
  clearTarget();
  if(trails.isTrail(state.mode))trails.press(state,dir);
  else pulses.add(dir);
 }
 dialog.addEventListener("keydown",ev=>{
  if(ev.key==="Escape"){ev.preventDefault();ev.stopPropagation();dialog.close();return;}
  if(ev.key.toLowerCase()==="p"&&(phase==="running"||phase==="paused")){ev.preventDefault();togglePause();return;}
  if(phase!=="running"||(ev.key===" "&&ev.target instanceof HTMLButtonElement))return;
  const k=directions[ev.key];if(!k)return;
  ev.preventDefault();if(!ev.repeat&&!keys.has(k))press(k);keys.add(k);
 });
 dialog.addEventListener("keyup",ev=>{const k=directions[ev.key];if(k&&keys.has(k)){ev.preventDefault();keys.delete(k);}});
 window.addEventListener("blur",()=>{if(dialog.open&&phase==="running")togglePause();});
 document.addEventListener("visibilitychange",()=>{if(document.hidden&&dialog.open&&phase==="running")togglePause();});
 for(const b of buttons){
  let began=0;
  b.addEventListener("pointerup",e=>{
   const k=fingers.get(e.pointerId);
   if(!k||phase!=="running"||trails.isTrail(state.mode)||state.t-began>.12)return;
   if(state.mode==="water"&&(k==="up"||k==="down"))depth=k==="up"?state.p.surface+3:Math.min(440,state.y+75);
   else if(k!=="up"){const id=Symbol();fingers.set(id,k);setTimeout(()=>fingers.delete(id),100)}
  });
  b.addEventListener("pointerdown",e=>{began=state?.t||0;if(phase!=="running")return;e.preventDefault();b.setPointerCapture?.(e.pointerId);press(b.dataset.arcade);fingers.set(e.pointerId,b.dataset.arcade);});
  for(const ev of ["pointerup","pointercancel","lostpointercapture"])b.addEventListener(ev,e=>fingers.delete(e.pointerId));
  b.addEventListener("click",e=>{if(e.detail!==0||phase!=="running")return;press(b.dataset.arcade);if(trails.isTrail(state.mode))return;const id="button-"+b.dataset.arcade;fingers.set(id,b.dataset.arcade);setTimeout(()=>fingers.delete(id),125);});
 }
 launch.onclick=()=>{
  if(!puzzles.has(key)&&(Frost.games[key]||Snow.games[key]||key==="TJÄLE")){
   const current=key;
   (Frost.games[key]?Frost:key==="TJÄLE"?MoleGame:Snow).open(key,confirmed?0:stage,n=>{stage=n;saveStage(n);launch.textContent="Fortsätt spela";},()=>{
    if(key!==current)return;
    confirmed=true;onWin(current);note("Skriv ordet "+current.toLowerCase()+".");launch.textContent="Spela igen";
   },()=>backToWord(launch));return;
  }
  if(puzzles.has(key)){
   const current=key;
   puzzles.open(current,word=>{
    if(current!==key||word!==current||dock.hidden)return;
    confirmed=true;onWin?.(word);note("Skriv ordet "+word.toLocaleLowerCase("sv")+".");launch.textContent="Spela igen";
   });
   return;
  }
  const g=games[key];if(!g||dialog.open)return;
  window.dispatchEvent(new Event("winter-arcade-open"));
  if(confirmed)stage=0;
  extraLife=false;state=make(g.mode);hud="";q("arcade-title").textContent=g.name;q("arcade-scene").textContent=g.scene;
  q("arcade-up").textContent=g.action;q("arcade-down").textContent=g.mode==="maze"?"Ner":"Dyk";
  dialog.dataset.mode=g.mode;
  canvas.setAttribute("aria-label",g.name+". "+g.how);
  for(const b of buttons)b.hidden=g.mode==="ice"?b.dataset.arcade!=="up":b.dataset.arcade==="down"&&!["maze","water"].includes(g.mode);
  if(typeof dialog.showModal==="function")dialog.showModal();else dialog.setAttribute("open","");
  layers.clear();resize();updateHud();
  if(g.mode==="maze"){
   courseHeader();
   panel("intro",stage?"Fortsätt där du slutade":"Klara alla banor för att få ordet",trails.levels[stage].help+" "+g.intro+" "+g.how,"Starta bana "+(stage+1));
   return;
  }
  if(!trails.isTrail(g.mode)){
   courseHeader();
   panel("intro",stage?"Fortsätt där du slutade":"Klara alla banor för att få ordet",birdGoal()+" "+g.how,"Starta bana "+(stage+1));
   return;
  }
  panel("intro",g.title||(g.mode==="forest"?"Förbi sparvhöken":"Ner i strömmen"),g.intro+" "+g.how+(best?" Ditt rekord är "+best+".":""),"Starta");
 };
 // Correct answers here buy a single extra life. Only the game loop can report a win.
 const challenges={
  forest:[
   ["Var kan nötväckan kila fast en hasselnöt så att den ligger still när fågeln hackar?",["På en slät lodrät yta","I en smal spricka i barken","På ovansidan av en gren"],1,"Kanten på barksprickan kan hålla nöten på plats.","Tänk på vad som kan hindra ett runt frö från att falla."],
  ],
  water:[
   ["Isen har lagt sig längs bäckens kanter. Var kan du dyka och sedan stiga rakt upp till luften igen?",["I en öppen fåra mellan iskanterna","Under ett tunt, helt istäcke","Under en lång sammanhängande isyta"],0,"Fågeln andas med lungor och behöver en fri väg till ytan.","Till skillnad från många smådjur i bäcken behöver fågeln komma åt luften ovanför vattnet."],
  ]
 };
 const bonus=q("arcade-bonus");
 let extraLife=false;
 bonus.onclick=()=>{
  specimen("bonus");menu.scrollTop=0;
  const question=challenges[games[key].mode][0];
  q("arcade-phase").textContent="Ett extra liv";
  const help=q("arcade-help");help.textContent=question[0];bonus.hidden=true;
  const group=document.createElement("span");group.className="bonusQuestions";help.append(group);
  question[1].forEach((s,i)=>{
   const b=document.createElement("button");b.type="button";b.textContent=s;
   b.onclick=()=>{extraLife=i===question[2];q("arcade-phase").textContent=extraLife?"Du börjar med fyra liv!":"Du börjar med tre liv";
    help.textContent=question[3]+" "+birdGoal()+" "+games[key].how;go.textContent="Starta bana "+(stage+1);go.focus();};
   group.append(b);
  });
  go.textContent="Hoppa över och spela";group.firstChild.focus();
 };

 window.winterGames={
  show(k,already,fn,record=0,checkpoint=0,remember=null){
   stage=(Frost.games[k]||Snow.games[k]||k==="TJÄLE")&&!already?checkpoint:["NÖTFÖRRÅD","NÖTKÄRNA","STRÖMMANDE"].includes(k)&&!already&&Number.isInteger(checkpoint)&&checkpoint>0&&checkpoint<(k==="STRÖMMANDE"?5:k==="NÖTFÖRRÅD"?4:3)?checkpoint:0;saveStage=remember;
   this.hide();const task=puzzles.has(k);key=this.has(k)?k:null;onWin=fn;best=record;confirmed=already;dock.hidden=!key;if(!key)return;
   dock.classList.toggle("thought",task);
   q("game-label").textContent=task?"Klurighet":"Vinterarkad";
   q("game-heading").textContent=this.name(key);q("game-intro").textContent="";
   const recordText=best&&!task&&!trails.isTrail(games[key].mode)?"Personbästa på sista banan "+best+" av "+engine.courses[games[key].mode][2].items.length+". ":"";
   note(confirmed?recordText+"Skriv ordet "+key.toLocaleLowerCase("sv")+".":"");
   launch.textContent=confirmed?"Spela igen":stage?"Fortsätt med bana "+(stage+1):task?"Öppna klurigheten":"Spela "+games[key].name;
  },
  hide(){
   Frost.close();MoleGame.close();Snow.close();if(dialog.open){cancel();phase="closed";dialog.close()}
   puzzles.hide();key=null;onWin=null;dock.hidden=true;note("");
  },
  name:k=>puzzles.name(k)||games[k]?.name,has:k=>puzzles.has(k)||Object.hasOwn(games,k)
 };
})();
