"use strict";
(()=>{
 const known=new Map(),outline="#422923",black="#1d252c",cream="#fff4d9",rust="#bb4c25";
 function pose(c,x,y,size=1,angle=0,flip=1){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(size*flip,size);c.lineJoin="round";c.lineCap="round";
 }
 function paint(c,d,color,stroke,w=1.6){
  if(!known.has(d))known.set(d,new Path2D(d));
  const p=known.get(d);
  if(color){c.fillStyle=color;c.fill(p);}
  if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke(p);}
 }
 function oval(c,x,y,a,b,color){
  c.beginPath();c.ellipse(x,y,a,b,0,0,2*Math.PI);c.fillStyle=color;c.fill();
 }
 function eye(c,x,y,r){
  oval(c,x,y,r+1,r+1,"#e2af6c");oval(c,x,y,r,r,black);oval(c,x-r*.27,y-r*.33,r*.27,r*.27,"#fff");
 }
 function nut(c,x,y,size=1,angle=.25){
  pose(c,x,y,size,angle);
  paint(c,"M-13 0 Q-16 -16 0 -19 Q15 -17 14 0 Q12 11 0 17 Q-12 11 -13 0Z","#b65f20","#58301d",2.5);
  paint(c,"M-11 -6 Q-9 -16 0 -17 Q-5 -9 0 12 Q-8 9 -11 -6Z","#fbb64c");
  paint(c,"M-13 0 Q0 5 13 0 L12 8 Q0 17 -12 8 Z","#844524",outline,1.3);
  paint(c,"M-9 4 L-6 7 M-3 5 L-1 8 M3 5 L6 6 M-7 -7 L-4 -12",null,"#ffdf95",2);
  c.restore();
 }
 function squirrel(c,x,y,size=1,t=0,moving=false,flip=1){
  const stride=moving?Math.sin(22*t):0;
  pose(c,x,y-stride*1.6*size,size,0,flip);
  pose(c,-14,10,1,.08*Math.sin(6*t)+.06*stride);
  paint(c,"M3 4 Q-20 6 -29 -8 Q-46 -38 -28 -52 Q-21 -60 -10 -60 L-14 -56 Q1 -58 8 -47 L4 -48 Q13 -40 10 -29 L7 -32 Q8 -18 -3 -20 Q-12 -20 -10 -32 Q-18 -26 -12 -15 Q-8 -7 5 -6Z","#9a3820",outline,2);
  paint(c,"M3 0 Q-19 1 -27 -16 L-26 -10 Q-39 -38 -22 -50 L-25 -45 Q-12 -58 2 -45 L-4 -46 Q6 -40 5 -32 L-2 -38 Q-13 -44 -18 -32 Q-24 -20 -13 -10Z","#d4672b");
  paint(c,"M-30 -30 Q-26 -48 -11 -50 L-18 -46 L-13 -45 Q-23 -41 -30 -30Z M-21 -14 L-14 -8 L-15 -13 L-5 -5Z","#f0a151");c.restore();
  paint(c,"M9 -23 Q12 -43 21 -49 L22 -27Z","#622d24",outline);
  paint(c,"M-24 12 Q-27 -9 -6 -20 L9 -30 Q22 -34 29 -21 L36 -15 Q36 -8 19 -6 Q22 9 10 18 L-11 20Z","#bf5325",outline,2);
  paint(c,"M8 -24 Q-2 -11 0 -3 Q3 9 15 11 Q23 5 19 -6 L33 -11 L19 -11Z",cream);
  paint(c,"M-22 4 Q-19 -12 0 -17 L-10 -6 Q4 -8 6 8 Q3 18 -15 17Z","#e47c31");
  paint(c,"M4 -23 L1 -40 L-1 -46 L5 -42 L5 -49 Q15 -40 14 -26Z","#a14622",outline);
  paint(c,"M6 -27 L5 -40 Q13 -36 11 -26Z","#f8b96c");
  paint(c,"M13 -29 L22 -28 L29 -21 L19 -23 L11 -17Z","#ee8b39");
  eye(c,22,-19,3.8);oval(c,34,-14,2.4,1.9,black);
  paint(c,"M30 -11 L36 -8 M29 -12 L38 -12 M29 -13 L37 -16",null,"#78433a",.9);
  pose(c,-8,12,1,stride*.6);
  paint(c,"M-13 -4 L-12 8 L10 8 Q14 6 8 4 L-3 2 L3 -5Z","#a44324",outline);c.restore();
  pose(c,8,-6,1,moving?.5+stride*.7:.03);
  paint(c,"M1 -3 Q2 9 13 8 L21 3 L19 0 L12 2 L8 -3Z","#dc6d2e",outline);
  paint(c,"M16 2 L20 5 M13 4 L16 6",null,"#773219",1);c.restore();c.restore();
 }
 function fox(c,x,y,size,t=0,running=false,sliding=false){
  const a=running?Math.sin(t*17):0;
  pose(c,x,y,size);
  // A low head and forward-set forepaws during the stop. Draw far legs first.
  pose(c,-41,-51,1,(running?.17:sliding?.32:.12)+a*.09);
  paint(c,"M0 -9 Q-32 -19 -60 3 Q-81 17 -104 14 Q-79 43 -49 33 L-53 37 Q-22 34 8 10Z","#bc4821",outline,2);
  paint(c,"M-8 -7 Q-36 -14 -59 7 L-45 3 L-50 9 Q-29 1 -9 9Z","#ee903e");
  paint(c,"M-62 7 L-58 17 L-66 16 L-57 24 L-64 25 L-49 32 Q-78 39 -102 15 Q-80 19 -62 7Z",cream);
  c.restore();
  for(let n=0;n<2;n++){
   pose(c,-38,-41,1,sliding?-.35:(n?1:-1)*(.18+.64*a));
   paint(c,"M-12 0 L5 -1 L11 12 L-3 23 L-5 36 L6 38 L8 41 L-10 41 L-14 21 L-4 12Z",n?"#a44725":"#693321",outline);
   paint(c,"M-13 19 L-3 23 L-5 36 L6 38 L8 41 L-10 41Z",black);c.restore();
   pose(c,28,-44,1,sliding?-.68+(n*.25):(n?1:-1)*(.18-.62*a));
   paint(c,"M-8 -4 L7 -5 L3 17 L0 38 L10 40 L10 44 L-6 44 L-9 16Z",n?"#be5326":"#7d3b24",outline);
   paint(c,"M-9 13 L3 17 L0 38 L10 40 L10 44 L-6 44Z",black);c.restore();
  }
  pose(c,0,sliding?6:Math.abs(a)*-2);
  paint(c,"M-57 -44 Q-56 -65 -34 -69 L8 -67 Q24 -69 41 -76 L61 -55 L44 -40 L38 -28 L36 -33 L32 -28 L27 -33 Q12 -39 -16 -37 L-19 -33 L-26 -38 Q-36 -25 -52 -28Z","#ce5522",outline,2);
  paint(c,"M-54 -49 L-40 -63 L-10 -66 L13 -62 L37 -71 L25 -52 L-14 -48 L-4 -54 L-32 -55Z","#f2933b");
  paint(c,"M-53 -44 Q-42 -52 -27 -40 L-19 -33 L-28 -35 L-39 -29 L-49 -30Z","#aa4221");
  paint(c,"M16 -43 L35 -62 L53 -51 L40 -34 L38 -28 L33 -34 L31 -30Z",cream);
  pose(c,47,-65,1,sliding?.3:.06+a*.04);
  paint(c,"M3 -11 L15 -34 Q21 -30 20 -7Z",black,outline);
  paint(c,"M-19 -3 L-22 -35 L-4 -21 Q17 -22 25 -8 L44 1 L40 8 L22 13 L15 19 L15 15 L4 20 L-11 14 L-16 17 L-12 9 L-24 12Z","#dc6325",outline,2);
  paint(c,"M-22 -35 L-6 -21 L-16 -16 L-18 -5Z",black);
  paint(c,"M-15 -26 L-7 -20 L-12 -11Z","#f2ac75");
  paint(c,"M-9 -2 Q0 -11 14 -9 L25 -1 L40 5 L24 3 L10 2 L0 7Z","#f28d32");
  paint(c,"M-16 8 L-5 3 L13 1 L21 6 L41 4 L36 9 L21 12 L15 18 L14 13 L5 19 L-9 13 L-15 16 L-11 9Z",cream);
  eye(c,16,-6,3);oval(c,42,2,4,3.4,black);
  paint(c,"M26 7 L37 7 L42 4 M10 -10 L17 -11",null,outline,1.6);
  c.restore();c.restore();c.restore();
 }
 function marten(c,x,y,z,t,flip){
  // Low body, rounded pale ear rims, golden bib, long bushy tail.
  const a=Math.sin(t*13);
  pose(c,x,y+1.6*a*z,z,0,flip);
  pose(c,-24,-4,1,.1*a);
  paint(c,"M3 -6C-18 -21 -33 -11 -47 1Q-57 12 -69 6 Q-55 23 -39 15L-42 19Q-20 15 -18 6L2 7Z","#321f21","#281b20",2);
  paint(c,"M1 -5Q-11 -15 -25 -8L-43 5 -33 3 -37 8 -14 0Z","#654338");c.restore();
  for(let n=0;n<2;n++)for(const back of [0,1]){
   pose(c,back?-18:16,-2,1,(n?1:-1)*(back?-.63:.63)*a);
   paint(c,"M-6 2L-5 17Q-1 22 10 18L9 15 3 13 5 0Z",n?"#41252a":"#231922","#241925",1.3);c.restore();
  }
  paint(c,"M-32 4Q-35 -19 -12 -17L11 -14 21 -27 43 -18 32 -6 22 6 8 8 -10 6 -21 10Z","#52332b","#271d22",2.4);
  paint(c,"M-29 -6 Q-25 -17 -11 -14L11 -11 1 -7 -12 -8 -19 -4Z","#805843");
  paint(c,"M16 -16L24 -21 39 -10 28 -4 23 6 18 2 14 8 10 -2Z","#e8a43c");
  paint(c,"M22 -13L35 -11 28 -5 22 -6 21 0 17 -8Z","#ffda80");
  paint(c,"M27 -23Q31 -38 40 -32L39 -20Z","#a97141","#302123",2);
  paint(c,"M17 -13L20 -26Q31 -31 40 -21L50 -15 45 -9 33 -10 27 -8 19 -12Z","#51332c",outline,1.8);
  paint(c,"M25 -18Q10 -15 12 -29Q13 -37 22 -33Q30 -31 25 -18Z","#39242a","#e9b878",3);
  paint(c,"M16 -28Q23 -32 23 -22L16 -24Z","#aa6b4c");
  paint(c,"M29 -22L35 -25 43 -18 38 -18Z","#996342");
  paint(c,"M39 -14L49 -15 44 -10 34 -10Z","#eac89e");
  eye(c,36,-19,3.3);oval(c,49,-15,3.1,2.4,black);
  c.restore();
 }
 globalThis.WinterAnimals={marten,pose,paint,oval,nut,squirrel,fox};
})();
