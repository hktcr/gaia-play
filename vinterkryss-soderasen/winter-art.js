"use strict";
// Vector artwork in local body coordinates. The shoulders and wrists move independently of the flight path.
(()=>{
 const cache=new Map(), ink="#192b3a",ivory="#fff4d8",tau=2*Math.PI;
 function path(c,d,paint,edge,w=1){
  let p=cache.get(d);
  if(!p){p=new Path2D(d);cache.set(d,p);}
  if(paint){c.fillStyle=paint;c.fill(p);}
  if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke(p);}
  return p;
 }
 function dot(c,x,y,rx,ry,fill){
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);c.fillStyle=fill;c.fill();
 }
 function local(c,x,y,r=0,sx=1,sy=sx){
  c.save();c.translate(x,y);c.rotate(r);c.scale(sx,sy);c.lineJoin="round";c.lineCap="round";
 }
 function eye(c,x,y,hue,size){
  dot(c,x,y,size+1,size+1,"#11202b");dot(c,x,y,size,size,hue);dot(c,x-.35,y,size*.58,size*.66,"#0a1119");
  dot(c,x-size*.39,y-size*.41,size*.23,size*.23,"white");
 }
 // Accipiter nisus. A view across the breast of a banking male, leftward flight.
 const hand="M-21 -31 Q-24 -42 -20 -53 Q-17 -64 -10 -67 L-13 -57 Q-5 -73 2 -74 L-3 -61 Q5 -77 12 -76 L7 -61 Q16 -75 22 -72 L17 -58 Q27 -70 32 -66 L27 -55 Q36 -61 40 -56 L35 -47 Q43 -50 45 -44 L40 -34 L39 -26 L15 -18 L-10 -20 Z";
 function wing(c,back,lift,flex){
  const edge=back?"#334557":ink,feathers=back?"#ede2c9":"#627e98", dark=back?"#6e6c6d":"#243a52";
  local(c,back?-5:1,back?-6:1,back?lift*.14:-.09+lift*.115,back?.89:1,(back?1:-1)*flex);
  // The wing tapers at the wrist, then fans out in distinct rounded fingers.
  const wrist=lift*.13;
  local(c,-12,-30,back?wrist:-wrist);
  c.translate(12,30);
  path(c,hand,feathers,edge,1.8);
  c.save();c.clip(cache.get(hand));
  path(c,"M-23 -61 Q5 -87 47 -61 L46 -50 Q15 -72 -25 -51 Z",dark);
  path(c,"M-25 -50 Q10 -70 46 -49 L46 -43 Q12 -63 -24 -44 Z M-24 -40 Q6 -57 46 -40 L46 -34 Q8 -49 -25 -35Z M-24 -30 Q4 -45 43 -30 L43 -26 Q8 -36 -22 -26Z",dark);
  path(c,"M-8 -28 L-13 -57 M-6 -27 L-3 -61 M-2 -26 L7 -61 M2 -25 L17 -58 M7 -23 L27 -55 M12 -22 L35 -47 M16 -21 L40 -34",null,edge,1.3);
  path(c,"M-11 -30 L-16 -57 M-8 -33 L-6 -60 M-4 -28 L4 -62 M0 -26 L14 -58 M5 -25 L24 -55 M10 -24 L32 -47",null,back?"#fff6dcc9":"#bad0de8c",1);
  c.restore();c.restore();
  path(c,"M-17 1 Q-26 -21 -21 -39 L-13 -40 Q-8 -37 1 -37 Q21 -36 38 -34 Q43 -31 40 -27 Q43 -21 38 -19 Q41 -12 35 -11 Q36 -5 30 -5 L21 1 L7 4 Z",feathers,edge,1.4);
  path(c,"M28 -34 Q36 -18 25 -2 L20 -1 Q29 -17 22 -35Z M14 -36 Q23 -20 11 2 L7 2 Q15 -20 8 -36Z",dark);
  path(c,"M4 -29 L40 -27 M5 -23 L38 -19 M8 -15 L35 -11 M5 -10 L30 -5",null,edge,1.1);
  path(c,"M-19 2 Q-32 -27 -18 -49 Q-9 -46 -10 -42 L-4 -44 L-6 -38 L4 -39 L1 -34 L11 -33 L8 -28 L17 -27 L13 -22 L20 -20 L15 -16 L19 -11 L12 -8 L15 -3 L4 4Z",back?"#fff2d6":"#456682");
  path(c,"M-20 1 Q-33 -31 -16 -53 Q-19 -41 -13 -37 Q-8 -28 -15 -20 L-11 -14 L-14 -7 L-9 0Z",back?"#c79c71":"#91aabb");
  path(c,"M-11 -39 L-10 -34 L-5 -35 M-5 -31 L-5 -26 L1 -27 M2 -24 L2 -20 L8 -20 M4 -17 L6 -13 L12 -13 M-10 -23 L-6 -18 L-4 -19 M-7 -13 L-5 -9 L0 -10",null,back?"#975938":"#a8c4d5",2);
  c.restore();
 }
 function hawk(c,x,y,t=0,still=false){
  const phase=(t*2.35)%tau,beat=still||phase>=3.55?0:Math.sin(phase*5.31)*Math.sin(phase*.885);
  local(c,x,y,still?-.07:Math.sin(t*2.6)*.06,.92);
  wing(c,true,-beat,.9-.24*beat);
  local(c,20,1,still?.045:.06+Math.sin(t*2.4)*.068);
  const tail="M-14 -10 L61 -13 Q64 -7 62 -2 L64 0 L63 11 L59 11 L58 14 L-9 8 Z";
  path(c,tail,"#92a7b3",ink,2);
  c.save();c.clip(cache.get(tail));
  path(c,"M-6 2 L65 0 L63 13 L0 7Z","#d8d6bf");
  path(c,"M5 -14 L11 -14 L15 12 L8 12Z M20 -15 L26 -15 L30 14 L23 14Z M34 -15 L41 -15 L44 14 L37 14Z M49 -15 L58 -15 L59 15 L51 15Z","#293849");
  path(c,"M59 -14 L66 -14 L66 15 L56 15 L60 11Z",ivory);
  path(c,"M0 -3 L65 -5 M0 3 L65 4 M7 6 L65 9",null,"#2133499c",1);c.restore();c.restore();
  path(c,"M-44 -11 Q-22 -19 0 -12 L42 -6 L28 4 L42 7 L18 9 Q-5 20 -26 15 Q-38 12 -45 5 Z","#45647e",ink,2);
  path(c,"M-43 0 Q-31 -5 -18 -7 L-2 -3 L21 5 L33 7 L18 11 Q-13 25 -38 9 Z","#fff1d5");
  path(c,"M-31 -1 Q-28 8 -33 12 M-24 -3 Q-19 9 -24 14 M-17 -3 Q-12 8 -16 16 M-10 -2 Q-4 8 -8 16 M-3 1 Q3 8 0 15 M5 4 Q10 8 8 13",null,"#b95d32",3.3);
  path(c,"M-32 -11 Q-17 -19 6 -12 L27 -8 L5 -8 L12 -4 L-12 -7Z","#7f9db3");
  path(c,"M8 11 L20 11 L28 10 L32 12 L29 13 M23 11 L28 14 L32 14 M20 11 L25 15",null,ink,3.8);
  path(c,"M8 11 L20 11 L28 10 L30 11 M23 11 L27 14 L30 14 M20 11 L24 14",null,"#eda934",2);
  // Short hooked bill, yellow cere, warm cheek patch and bright iris.
  path(c,"M-57 -6 Q-55 -17 -45 -18 Q-35 -19 -24 -11 L-32 -5 Q-31 6 -35 10 L-45 6 L-54 4 Z","#b65f35",ink,1.4);
  path(c,"M-56 -4 Q-56 -15 -46 -17 Q-35 -19 -24 -11 L-28 -7 L-21 -6 L-34 -4 L-39 -8 L-51 -6 Z","#37536b");
  path(c,"M-53 -11 Q-44 -20 -28 -12 L-42 -14Z","#91aec1");
  path(c,"M-53 -7 Q-48 -12 -38 -10 L-43 -8Z",ivory);
  path(c,"M-53 -2 L-41 4 L-36 4 L-39 6 L-30 9 L-41 8 L-50 4Z",ivory);
  path(c,"M-56 -6 Q-69 -5 -63 6 L-60 1 L-51 1 Z","#172635");
  path(c,"M-57 -6 L-51 -6 L-52 1 L-56 2 L-60 -3Z","#ffbd3c");
  path(c,"M-64 -1 L-61 -3 L-58 -3",null,"#8ba4b5",1.3);dot(c,-55.4,-3.3,1.25,.78,ink);
  eye(c,-46.8,-5.5,"#ffd442",3.45);
  wing(c,false,beat,.93+.24*beat);
  c.restore();
 }
 function nuthatch(c,x,y,t=0,flying=false){
  local(c,x,y,0,.94);
  const step=Math.sin(t*23),flap=Math.sin(t*21);
  for(const [x0,f] of [[-11,1],[1,-1]]){
   const dx=flying?-6:f*step*4,dy=flying?-7:Math.min(0,step*f*3);
   local(c,x0,11);
   c.beginPath();c.moveTo(0,-3);c.lineTo(-2,3);c.lineTo(1+dx,8+dy);c.lineTo(8+dx,8+dy);c.lineTo(9+dx,10+dy);c.moveTo(1+dx,8+dy);c.lineTo(-5+dx,9+dy);c.strokeStyle="#402e28";c.lineWidth=2.2;c.stroke();c.restore();
  }
  path(c,"M-18 5 L-44 4 L-47 10 L-41 12 L-43 14 L-24 13 L-12 10 Z","#274359",ink,1.5);
  path(c,"M-43 10 L-32 10 L-38 12Z",ivory);
  path(c,"M-34 7 Q-19 -10 3 -14 Q11 -24 25 -21 Q35 -18 35 -10 Q34 -2 27 3 Q25 15 3 16 L-22 13 Z","#7e9fbd",ink,1.9);
  path(c,"M-30 9 Q-14 -1 12 -6 L34 -11 Q35 1 27 3 Q23 15 5 15 L-20 13Z","#fff8e6");
  path(c,"M-31 9 L-20 6 L-6 7 L5 11 L-2 12 L4 15 L-19 14Z","#bd5d2c");
  path(c,"M-29 10 L-18 10 L-25 13 M-17 11 L-10 12 L-14 14",null,ivory,1.5);
  path(c,"M2 -12 Q13 -25 28 -19 L18 -19 L9 -13Z","#bad7e2");
  path(c,"M-2 -4 Q10 -14 22 -14 L34 -13 L36 -10 L22 -9 L9 -5 L-3 -2Z","#0e1c29");
  path(c,"M31 -13 L56 -13 L33 -7Z","#152c3e");
  path(c,"M34 -10 L50 -12 L34 -8Z","#aab8bc");
  eye(c,24,-12,"#4d4438",2.4);
  local(c,6,-5,flying?.9+flap*.67:0,1,flying?1.17:1);
  path(c,"M0 -1 Q-8 -13 -24 -5 L-43 11 L-35 11 L-38 14 Q-6 12 0 3Z","#354e68",ink,1.35);
  path(c,"M0 -1 Q-10 -14 -26 -4 L-36 6 L-25 5 L-29 9 L-16 7 L-14 9 Q-5 8 0 -1Z","#6588a9");
  path(c,"M-2 0 Q-12 -9 -25 -3 L-31 2 L-18 -1 L-22 3Z","#91b5cd");
  path(c,"M-34 11 L-18 7 M-30 12 L-13 8 M-19 4 L-8 1",null,"#b0c9d4",1.3);c.restore();c.restore();
 }
 function dipper(c,x,y,t=0,deep=false,pitch=0){
  const beat=Math.sin(t*14);
  local(c,x,y,deep?pitch:0,.97);
  if(deep){
   local(c,0,-6,.2+beat*.48);
   path(c,"M-7 0 Q-30 -8 -34 -32 Q-10 -31 6 0Z","#455962",ink,1.5);c.restore();
  }
  for(const [dx,dy] of [[-10,10],[-3,14]]){
   local(c,dx,dy,beat*.1);
   path(c,"M0 0 L-8 4 L-17 5 L-24 8 M-17 5 L-24 4 M-16 5 L-16 9",null,"#202a31",2.4);c.restore();
  }
  path(c,"M-22 6 L-36 -2 L-42 -17 L-36 -14 L-36 -17 L-17 -3Z","#253443","#101e28",1.6);
  path(c,"M-37 -12 L-26 -2 L-34 -6Z","#829292");
  path(c,"M-29 0 Q-25 -11 4 -14 Q11 -28 26 -23 Q37 -20 34 -8 L29 2 Q26 16 6 19 Q-23 20 -29 0Z","#603b2c","#172837",2);
  path(c,"M-28 0 Q-22 -12 3 -14 L12 -7 L-7 8 L-21 10Z","#516879");
  path(c,"M-28 1 L-11 0 Q0 16 9 18 Q-19 21 -28 1Z","#263743");
  path(c,"M4 -12 Q13 -29 27 -21 L35 -13 L30 -4 L13 -3Z","#472f27");
  path(c,"M8 -15 Q16 -27 29 -19 L19 -19 L12 -14Z","#916044");
  path(c,"M12 -5 Q20 -1 31 -10 L34 -8 Q34 7 19 14 L6 11 L9 6 L6 5 Z","#fffbec");
  path(c,"M10 8 Q21 15 31 1 Q26 11 19 14 L6 11Z","#d3dfdc");
  path(c,"M32 -14 L48 -11 L32 -8Z","#131f29");
  path(c,"M34 -10 L44 -11 L34 -9Z","#9aafb3");
  eye(c,25,-14,"#7f6250",2.45);
  local(c,6,-4,deep?-.57+.65*beat:-.02,1,deep?1.32:1);
  path(c,"M0 0 Q-11 -12 -23 -3 L-34 8 L-27 8 L-31 11 L-22 12 L-25 14 Q-7 15 0 4Z","#213242",ink,1.4);
  path(c,"M0 0 Q-9 -10 -22 -4 L-31 4 L-21 3 L-25 7 L-11 6 L-14 8 Q-1 7 0 0Z","#415a6a");
  path(c,"M-30 7 L-18 4 M-26 10 L-13 7 M-19 12 L-8 8 M-16 -2 L-14 0 L-10 -2 M-9 0 L-6 2 L-3 0",null,"#88a4ae",1.2);
  c.restore();c.restore();
 }
 globalThis.WinterArt=Object.freeze({hawk,nuthatch,dipper});
})();
