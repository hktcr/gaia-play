"use strict";
(()=>{
 const {marten,pose,paint,oval,nut,squirrel,fox}=WinterAnimals;
 const {stops,open}=WinterTrails;
 const cream="#fff8d9",pine="#183e3c",gold="#ffc24d";
 function box(c,x,y,w,h,fill){c.fillStyle=fill;c.fillRect(x,y,w,h);}
 function poly(c,d,fill,edge,width=1){
  c.beginPath();for(let j=0;j<d.length;j+=2)j?c.lineTo(d[j],d[j+1]):c.moveTo(d[0],d[1]);
  if(fill){c.closePath();c.fillStyle=fill;c.fill();}
  if(edge){c.lineCap=c.lineJoin="round";c.strokeStyle=edge;c.lineWidth=width;c.stroke();}
 }
 function label(c,v,x,y,size,color=pine){
  c.fillStyle=color;c.font="bold "+size+"px system-ui, sans-serif";c.textAlign="center";c.fillText(v,x,y,830);
 }
 function grad(c,end,colors){
  const g=c.createLinearGradient(0,0,0,end);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;
 }
 function flag(c,x,y,h=60,way=1){
  poly(c,[x,y,x,y-h],null,"#5a3c2c",4);poly(c,[x+1,y,x+1,y-h],null,cream,1);
  poly(c,[x,y-h,x+way*h*.62,y-h*.85,x,y-h*.59],gold,"#61371b",1.7);
 }
 function fir(c,x,y,z,shade=false){
  pose(c,x,y,z);
  box(c,-4,-27,8,27,shade?"#4a6262":"#624637");
  const dark=shade?"#617e82":"#1c4948",mid=shade?"#879e9c":"#32645d";
  for(let i=0;i<3;i++){
   const h=i*17,w=33-i*6;
   poly(c,[-w,-10-h,0,-58-h,w,-12-h,9,-10-h,0,-6-h],dark);
   poly(c,[-w,-10-h,0,-58-h,3,-23-h,-10,-15-h,-8,-24-h],mid);
   poly(c,[-w*.78,-19-h,0,-58-h,w*.7,-23-h,6,-29-h,0,-20-h,-8,-24-h],shade?"#c3d5d4":"#bdd4ce");
   poly(c,[-w*.78,-19-h,0,-58-h,8,-39-h,0,-36-h,-4,-29-h,-10,-26-h],shade?"#dce7dc":"#fff7e2");
  }
  c.restore();
 }
 function pineTree(c,x,y,z){
  pose(c,x,y,z);
  paint(c,"M-5 0 L-4 -31 L-18 -47 L-14 -51 L-2 -40 L2 -66 L4 -36 L17 -49 L22 -47 L4 -29 L5 0Z","#83452c");
  paint(c,"M0 -3 L1 -20 L4 -28 L5 0Z","#e3a057");
  for(const [a,b,r] of [[-13,-46,1],[10,-50,.88],[0,-62,.84]]){
   pose(c,a,b,r);
   paint(c,"M-19 1 L-12 -11 L2 -15 L15 -11 L22 2 L10 7 L1 5 L-9 10Z","#1d4940");
   paint(c,"M-19 1 L-12 -11 L2 -15 L15 -11 L18 -2 L10 -6 L0 -1 L-10 -4Z","#649386");
   paint(c,"M-19 -3 L-12 -14 L2 -18 L15 -14 L17 -9 L8 -8 L-2 -11 L-10 -7Z","#fffaf0");c.restore();
  }c.restore();
 }
 function boulder(c,x,y,z){
  pose(c,x,y,z);
  paint(c,"M-36 11 L-32 -11 L-13 -21 L19 -18 L32 -6 L36 11 L13 18 L-13 18Z","#526a72");
  paint(c,"M-36 11 L-32 -11 L-12 -6 L-19 14Z M-8 -3 L14 -9 L22 4 L14 13Z","#849798");
  paint(c,"M-36 -6 L-27 -20 L-10 -25 L23 -22 L35 -8 L15 -11 L5 -6 L-12 -10Z","#fef8e6");c.restore();
 }
 function layout(w,h,m){
  if(m==="ice")return {w:900,h:Math.max(330,Math.min(1440,Math.round(900*h/w)))};
  return w<h?{w:590,h:Math.min(1050,Math.round(h/w*590)),portrait:true}:{w:Math.min(1350,Math.round(w/h*620)),h:620,portrait:false};
 }
 function mapPoint(s,x,y,w,h){
  const cols=s.portrait?7:9,rows=s.portrait?9:7;
  const dx=(w-32)/cols,dy=(h-32)/rows;
  return [16+((s.portrait?6-y:x)+.5)*dx,16+((s.portrait?8-x:y)+.5)*dy,dx,dy];
 }
 function woods(c,s,w,h){
  box(c,0,0,w,h,grad(c,h,[["#bbceaa","#789981","#426b61"],["#88a79d","#47756a","#305956"],["#897e98","#455775","#233c54"]][Math.min(s.level,2)]));
  for(let j=0;j<7;j++)for(let i=0;i<9;i++){
   const [x,y,a,b]=mapPoint(s,i,j,w,h);
   const z=Math.min(a,b)/86,r=z*32;
   if(!open(i,j,s.level))continue;
   for(const [u,v] of [[0,1],[1,0]])if(open(i+u,j+v,s.level)){
    const [x2,y2]=mapPoint(s,i+u,j+v,w,h);
    poly(c,[x,y+5,x2,y2+5],null,"#274f50",r*2+9);
   }
  }
  for(const [dy,col] of [[3,"#a4c4ca"],[0,"#e3eeea"]]){
   for(let j=0;j<7;j++)for(let i=0;i<9;i++){
    const [x,y,a,b]=mapPoint(s,i,j,w,h),r=Math.min(a,b)*.372;
    if(!open(i,j,s.level))continue;
    oval(c,x,y+dy,r,r,col);
    for(const [u,v] of [[0,1],[1,0]])if(open(i+u,j+v,s.level)){
     const [x2,y2]=mapPoint(s,i+u,j+v,w,h);
     poly(c,[x,y+dy,x2,y2+dy],null,col,r*2);
    }
   }
  }
  for(let j=0;j<7;j++)for(let i=0;i<9;i++){
   const [x,y,a,b]=mapPoint(s,i,j,w,h),z=Math.min(a,b)/86;
   if(open(i,j,s.level)){
    pose(c,x,y,z);
    paint(c,"M-25 -5 L-12 -15 L20 -10 L6 -9 L-16 -4Z M10 12 L25 7 L18 14Z","#fdfaf0");c.restore();
   }else{
    oval(c,x,y+17*z,32*z,10*z,"#213e4755");
    if((i+j)%3===1)boulder(c,x,y,z*.95);
    else{fir(c,x+9*z,y+28*z,.83*z);fir(c,x-17*z,y+23*z,z*.56);}
   }
  }
  const [tx,ty,tw,th]=mapPoint(s,8,0,w,h),k=Math.min(tw,th)/86;
  oval(c,tx,ty,33*k,31*k,"#fbdc84");
  pineTree(c,tx-7*k,ty+26*k,.81*k);flag(c,tx+8*k,ty+16*k,53*k);
 }
 function drawMaze(c,s,w,h,t){
  for(const [i,[ox,oy,u,v]] of s.trail.entries()){
   const [x,y,tw,th]=mapPoint(s,ox,oy,w,h),z=Math.min(tw,th)/86;
   pose(c,x,y,z,s.portrait?Math.atan2(-u,-v):Math.atan2(v,u));
   c.globalAlpha=.22+.78*(i+1)/s.trail.length;
   for(const [dx,dy] of [[-8,-2],[-2,2],[5,-5],[6,5]])oval(c,dx,dy,dx>0?4:2.6,2,"#54838b");c.restore();
  }
  s.p.items.forEach(([i,j],id)=>{
   if(s.collected.has(id))return;
   const [x,y,a,b]=mapPoint(s,i,j,w,h),z=Math.min(a,b)/86;
   oval(c,x,y+2,25*z,25*z,"#f4bd477d");oval(c,x,y,21*z,21*z,cream);
   nut(c,x,y+2*Math.sin(t*3+id),z*1.12,-.33);
  });
  for(const m of s.martens){
   const [mx,my,tw,th]=mapPoint(s,m.x,m.y,w,h),k=Math.min(tw,th)/86;
   const u=s.portrait?-m.dy:m.dx,v=s.portrait?-m.dx:m.dy;
   oval(c,mx,my+10*k,28*k,9*k,"#40222a42");
   pose(c,mx+u*43*k,my+v*38*k,k,Math.atan2(v,u));
   paint(c,"M-6 -11L10 0 -6 11 -3 0Z","#b93327","#fff5dd",2.4);c.restore();
   marten(c,mx+4*(u||1)*k,my+3*k,k*.60,t,u||1);
  }
  const [x,y,a,b]=mapPoint(s,s.x,s.y,w,h),z=Math.min(a,b)/86;
  if(s.shield>0){
   c.beginPath();c.arc(x,y,34*z,0,Math.PI*2);c.fillStyle="#ffd879aa";c.fill();
   c.strokeStyle="#b1571b";c.lineWidth=3*z;c.stroke();
  }
  const dx=s.portrait?-s.dy:s.dx;if(dx)s.face=dx;
  oval(c,x,y+20*z,26*z,6*z,"#2642504a");
  squirrel(c,x+4*s.face*z,y+6*z,z*.79,t,!!s.walk,s.face);
 }
 function winter(c,s,w,h){
  const g=Math.min(h*.68,h-90),ice=!!s.level&&s.level!==3;
  box(c,0,0,w,h,grad(c,g,["#6993a1","#efceae","#ffefd2"]));
  oval(c,660,g*.386,Math.min(60,g*.21),Math.min(60,g*.21),"#fff5ce");
  for(let i=0;i<2;i++){
   const d=g*(.56+.21*i);
   poly(c,[0,d-17,123,d-61,212,d-48,397,d-5,565,d-19,810,d-92,900,d-55,900,g,0,g],i?"#6b8e8d":"#a1aead");
   for(let j=0;j<17;j++)fir(c,j*63-30,d+49,.6+Math.sin(j*78+i)*.37,true);
  }
  for(let i=0;i<7;i++){
   const x=[-18,85,155,368,552,826,898][i],d=g-6;
   pose(c,x,d,.8+Math.cos(i*36)*.24,.02,i%2?1:-1);
   paint(c,"M-27 4 L-12 -39 L-1 -192 L-8 -435 L3 -900 L10 -488 L15 -245 L7 -182 L14 -35 L31 6Z","#56676b");
   paint(c,"M-18 -9 L-6 -100 L-2 -225 L-3 -539 L5 -900 L6 -420 L4 -125 L-1 -29Z","#899797");
   paint(c,"M-2 -105 L-38 -148 L-64 -231 M-40 -155 L-91 -176 M6 -173 L47 -231 L53 -293 M44 -228 L92 -259",null,"#56676b",6);
   paint(c,"M-88 -179 L-43 -158 M50 -234 L89 -261 M-13 -59 L-4 -57 L3 -59 M-6 -127 L2 -124",null,"#edf3e6",2);
   for(const [lx,ly] of [[-64,-166],[-81,-174],[61,-240],[72,-246]])poly(c,[lx,ly,lx+5,ly+8,lx-1,ly+17,lx-6,ly+10],"#b36935");c.restore();
  }
  fir(c,222,g-24,1.15);fir(c,267,g-14,.77);fir(c,729,g-23,1.36);
  poly(c,[0,g-48,120,g-21,317,g-37,499,g-24,729,g-35,900,g-21,900,g+40,0,g+40],"#ebeee5");
  box(c,0,g-12,w,h-g+12,ice?"#94c6d3":"#ab9274");
  for(let i=0;i<45;i++){
   const x=(i*173)%900,y=g-6+((i*97)%Math.round(h-g-2));
   if(ice)poly(c,[x-61,y+3,x,y-3,x+41,y-1,x+4,y],"#d4ebedb3");
   else{oval(c,x,y,8+i%6,3,"#766855");oval(c,x-3,y-2,7+i%3,2.5,"#d4bd96");}
  }
  const end=stops[s.level];
  box(c,end.goal-end.half,g-12,end.half*2,66,"#ffdf6d9e");
  for(const side of [-1,1]){
   const x=end.goal+end.half*side;
   flag(c,x,g-8,83,side);poly(c,[x,g-9,x,g+53],null,"#fff9ce",4);
  }
  poly(c,[0,g+60,108,g+52,229,g+68,493,g+52,600,g+62,833,g+55,900,g+60,900,h,0,h],"#d6e5e3");
  for(let i=0;i<16;i++){
   const x=(i*129)%914,y=g+75+(i*179)%Math.max(12,Math.round(h-g-82));
   poly(c,[x-64,y+8,x-22,y-5,x+111,y-15,x+19,y+1],"#acc9d2");if(i%4===0)boulder(c,x,y+32,.8);
  }
 }
 function dash(c,s,w,h,t){
  const surface=Math.min(h*.68,h-90),y=surface+17,level=stops[s.level];
  if(s.previous!=null){
   const x=s.previous;poly(c,[x-9,y+29,x,y+16,x+9,y+29],"#812f20");
  }
  if(s.brake!=null)for(const d of [4,11])poly(c,[s.brake,y+d,s.x,y+d],null,"#43585c88",3);
  oval(c,s.x,y+3,72,8,"#203b4149");
  fox(c,s.x,y,.63,t,s.run==="dash",s.run==="brake");
  if(s.run==="brake")for(let j=0;j<7;j++){
   const q=(t*4+.26*j)%1;oval(c,s.x-48-q*68,y-26*Math.sin(q*3.14),4*(1-q),3*(1-q),s.level?"#edf7ff":"#755039");
  }
  poly(c,[s.x-10,y+13,s.x,y+27,s.x+10,y+13],pine,cream,2);
  if(s.brake!=null){
   const base=y+44, size=w/h<1?26:19;
   poly(c,[s.brake,base,s.x,base],null,"#163e43",5);
   for(const [x,txt,side] of [[s.brake,"Bromsstart",-1],[s.x,"Stopp",1]]){
    if(side===1&&s.v>0)continue;
    poly(c,[x,base-11,x,base+11],null,"#163e43",6);
    const half=size*(side===1?1.8:3.4),cx=Math.max(half,Math.min(w-half,x+side*half));
    box(c,cx-half,y-116,2*half,1.55*size,"#163e43");
    label(c,txt,cx,y-116+size*1.08,size,cream);
    poly(c,[x,y-116+1.55*size,x,y-40],null,"#163e43",3);
   }
  }
  if(s.run==="ready"||s.run==="result"){
   const note=s.run==="result"?(s.success?"Inom fältet!":s.brake===null?"Tryck igen för att bromsa":s.x<level.goal?"Bromsa senare":"Bromsa tidigare"):"Starta när du är redo";
   const size=w/h<1?38:25;
   const cx=w/2,cy=Math.min(110,h*.115);
   const half=Math.min(w*.49,Math.max(size*5.2,note.length*size*.321));
   box(c,cx-half,cy-size,half*2,1.7*size,"#143834ed");label(c,note,cx,cy+.18*size,size,cream);
  }
 }
 let cache=null;
 function render(c,s,w,h,t){
  const id=[s.mode,s.level,w,h,c.canvas?.width,c.canvas?.height].join("/");
  if(!cache||cache.id!==id){
   const layer=document.createElement("canvas");
   layer.width=c.canvas?.width||w;layer.height=c.canvas?.height||h;
   const g=layer.getContext("2d");g.setTransform(layer.width/w,0,0,layer.height/h,0,0);
   (s.mode==="maze"?woods:winter)(g,s,w,h);cache={id,layer};
  }
  c.drawImage(cache.layer,0,0,w,h);
  (s.mode==="maze"?drawMaze:dash)(c,s,w,h,t);
 }
 function sample(c,mode){
  if(mode==="maze"){squirrel(c,69,67,1);nut(c,141,54,1.15);marten(c,234,61,1.13,0,-1);}
  else{fox(c,120,87,.79);flag(c,227,86,69,-1);flag(c,290,86,69,1);box(c,227,84,64,5,gold);}
 }
 globalThis.WinterPlaces={layout,render,sample,clear(){cache=null;}};
})();
