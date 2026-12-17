"use strict";
(()=>{
// Art and coordinates share the same viewBox. Markers are spaced by distance along the trail.
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const round=n=>Math.round(n*10)/10;
const symbols={
 food:'<path d="M5 30C6 7 22 6 23 24C24 42 38 40 43 17" stroke="#6f302a" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M5 30C6 7 22 6 23 24C24 42 38 40 43 17" stroke="#ef816d" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M5 30C6 7 22 6 23 24C24 42 38 40 43 17" stroke="#ffd3a1" stroke-width="4" fill="none" stroke-dasharray="1.7 4.5"/>',
 leaf:'<path fill="#ab4b20" stroke="#713510" stroke-width="1.7" d="M16 37Q0 23 13 4Q29 17 19 35Z"/><path fill="#ed942d" stroke="#6f3713" stroke-width="2.1" d="M15 39Q12 15 43 8Q45 41 15 39Z"/><path d="M9 45L37 15M20 33L21 23M24 29L34 29M29 23L30 17M16 31L13 12" fill="none" stroke="#76370f" stroke-width="2.3" stroke-linecap="round"/>',
 shelter:'<path d="M10 20L10 40M38 20V40M6 40H42" stroke="#654125" stroke-width="4" stroke-linecap="round"/><path fill="#2a6c56" stroke="#124435" stroke-width="2.2" stroke-linejoin="round" d="M24 4Q18 12 2 23L9 22L5 28L17 24L16 28L24 23L32 28L31 24L43 28L39 22L46 23Q31 12 24 4Z"/><path d="M6 20L24 5L42 20M24 8L15 20M24 8L33 20" stroke="#8cba85" stroke-linecap="round" stroke-width="3" fill="none"/>',
 event:'<path d="M24 2L46 24L24 46L2 24Z" fill="#ffcb39" stroke="#633207" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 12H28L26.5 27H21.5Z" fill="#46280d"/><circle cx="24" cy="33" r="3.4" fill="#46280d"/>',
 home:'<path fill="#8a5029" stroke="#53331c" stroke-width="2" d="M2 41C0 1 47 1 46 41Z"/><path fill="#381f17" d="M14 41Q14 25 24 25T34 41Z"/><path d="M6 30L2 23L13 24L11 13L21 17L25 6L32 16L41 12L39 23L46 24L41 30Q26 16 6 30Z" fill="#ef9e35" stroke="#724317" stroke-width="2"/><path d="M3 39H45" stroke="#684629" stroke-width="3" stroke-linecap="round"/>',
 start:'<path d="M14 43V6Q24 0 38 8V25Q24 17 14 23" fill="#bc5128" stroke="#61361d" stroke-linecap="round" stroke-width="3"/>',
 plain:'<circle cx="24" cy="24" r="18" fill="#fff6d9" stroke="#684629" stroke-width="3"/>'
};
function route(level,n){
 const curve=[];
 const put=(x,y)=>{const prev=curve.at(-1);curve.push([x,y,prev?prev[2]+Math.hypot(x-prev[0],y-prev[1]):0])};
 const left=[135,157,125,132,118][level],right=[867,857,849,875,877][level],gap=119;
 for(let j=0;j<4;j++){
  const dir=j%2?-1:1,a=dir>0?left:right,b=dir>0?right:left,h=465-gap*j;
  for(let k=0;k<=130;k++){
   const t=k/130,u=dir>0?t:1-t,p=Math.PI*u;
   put(a+(b-a)*t,h+Math.sin(p)**2*(29*Math.sin(3.8*p+j*.44+level*1.5)+4*Math.cos(5*p+level)));
  }
  if(j<3)for(let k=1;k<46;k++){
   const theta=k*Math.PI/46;
   put(b+dir*(gap/2)*Math.sin(theta),h-gap/2*(1-Math.cos(theta)));
  }
 }
 const at=t=>{
  const m=t*curve.at(-1)[2];let k=1;
  while(k<curve.length-1&&curve[k][2]<m)k++;
  const a=curve[k-1],b=curve[k],u=(m-a[2])/(b[2]-a[2]);
  return [round(a[0]+u*(b[0]-a[0])),round(a[1]+u*(b[1]-a[1]))];
 };
 const points=Array.from({length:n},(_,i)=>at(i/(n-1)));
 const d='M'+curve.filter((p,i)=>i%4===0||i===curve.length-1).map(([x,y])=>round(x)+' '+round(y)).join('L');
 return {d,points,at}
}
// Five stages from the copper light of autumn to a blue, frosted forest.
const palettes=[
 ['#d3834b','#ffe3a3','#9f8d4b','#504e34','#203f37','#455338','#efd17a'],
 ['#b47965','#ffd391','#988545','#545135','#203b35','#455b40','#e5c599'],
 ['#889ca0','#ffe0ad','#827d52','#4a5743','#193d3a','#39615a','#e4daca'],
 ['#6e889c','#f1ceae','#829589','#435d59','#133843','#385b60','#ecf3f3'],
 ['#475e81','#e8c4ae','#9eb2b3','#385363','#123746','#365365','#f4fbff']
];
function scene(l){
 const [sky,sun,land,shade,pine,light,snow]=palettes[l],frost=[0,.12,.33,.66,.95][l];
 let seed=509+l*973;
 const rand=n=>{seed=seed*16807%2147483647;return Math.floor(n*seed/2147483647)};
 const use=(id,x,y,s=1,ang=0)=>'<use href="#hb49'+id+'" transform="translate('+x+' '+y+') rotate('+ang+') scale('+s+')"/>';
 const defs='<defs>'+
 '<linearGradient id="hb49sky" x2="0" y2="1"><stop stop-color="'+sky+'"/><stop offset="1" stop-color="'+sun+'"/></linearGradient>'+
 '<linearGradient id="hb49land" x2=".2" y2="1"><stop stop-color="'+land+'"/><stop offset="1" stop-color="'+shade+'"/></linearGradient>'+
 '<radialGradient id="hb49sun"><stop stop-color="#fff7c9" stop-opacity=".8"/><stop offset="1" stop-color="'+sun+'" stop-opacity="0"/></radialGradient>'+
 '<g id="hb49fir"><path d="M-4 0L-1 -109H1L5 0Z" fill="#523f2e"/>'+
 repeat(4,i=>'<g transform="translate(0 '+(-8-19*i)+') scale('+(1-i*.142)+')"><path fill="'+pine+'" d="M0-72Q-4-48-25-30L-19-30L-33-21L-19-23L-41-5L-23-9L-29-3L-12-8L-13-3L0-9L16-4L14-9L28-2L23-9L40-4L21-20L31-17L16-33L22-30Q8-46 0-72"/><path fill="'+light+'" d="M0-72L-4-32L-14-25L-10-25L-29-13L-18-22L-24-22L-9-37L-14-36Z"/><path opacity="'+frost+'" fill="'+snow+'" d="M0-72Q-7-49-26-29L-16-33Q-18-30-25-24Q-9-29-4-36L-6-29L1-36L10-32L8-37L23-29Q8-46 0-72Z"/></g>')+'</g>'+
 '<g id="hb49woods">'+repeat(17,i=>{let x=i*15,h=25+rand(62);return '<path d="M'+x+' 0l-15 2 9-13-6 1 8-14-4 1 8-'+(h-23)+' 8 '+(h-23)+'-4-1 8 14-6-1 9 13Z"/>'})+'</g>'+
 '<g id="hb49rock"><ellipse rx="29" ry="6" opacity=".24" fill="#182c29"/><path fill="#445049" d="M-23-2L-13-19L7-22L24-4L10 0H-8Z"/><path fill="#808576" d="M-23-2L-13-19L7-22L16-12L6-14L-4-3Z"/><path fill="'+snow+'" opacity="'+(.22+frost*.74)+'" d="M-19-9L-14-20L7-24L20-10L4-15L-1-12L-11-13Z"/></g>'+
 '<g id="hb49grass"><path fill="#283c2e" d="M0 0Q-4-12-19-13L-7-10L-11-24L-1-8L5-30L4-7L17-19L7-2Z"/><path fill="none" stroke="'+snow+'" opacity=".64" stroke-width="2" d="M1-2Q-3-14-12-21M4-4Q9-12 18-12"/></g>'+
 '<g id="hb49flakes" fill="'+snow+'">'+repeat(26,i=>'<circle cx="'+rand(235)+'" cy="'+rand(145)+'" r="'+(1+rand(3))+'"/>')+'</g>'+
 '<g id="hb49litter">'+repeat(10,i=>'<path d="M-9 1Q-2-7 9-2Q4 6-9 1" fill="'+['#d08f36','#bd5930','#e9bd66','#875838'][i%4]+'" transform="translate('+rand(115)+' '+rand(42)+') rotate('+rand(170)+')"/>')+'</g>'+
 '<g id="hb49birch"><path d="M-14 2Q-2-25 -10-110L-8-230H6L4-100L10-8L21 2L3-1Z" fill="#dcc8a5"/><path d="M4-224L3-100L10-8L21 2L3-1L-1-96Z" fill="#938b77"/><path stroke="#574733" stroke-width="3" fill="none" d="M-7-24L1-25M8-38L-1-35M-8-63H2M4-87H-4M-10-108L-2-110M-9-137L0-134M-4-156L5-157M-6-184H1"/><path d="M-5-118L-39-165L-73-181L-37-171L0-128M3-97L39-137L55-177L42-131L1-87" fill="#69553c"/></g>'+
 Object.entries(symbols).map(([name,s])=>'<g id="hb49i'+name+'">'+s+'</g>').join('')+'</defs>';
 const sx=[758,660,525,398,252][l];
 return defs+'<rect width="1000" height="188" fill="url(#hb49sky)"/><circle cx="'+sx+'" cy="57" r="163" fill="url(#hb49sun)"/><circle cx="'+sx+'" cy="59" r="32" fill="#fff4cb"/>'+
 '<path fill="#586c68" opacity=".38" d="M0 85Q144 25 328 69T662 66Q886 14 1000 74V159H0Z"/>'+
 '<g fill="'+light+'" opacity=".5">'+repeat(5,i=>use('woods',i*236,94+rand(20)))+'</g>'+
 '<g fill="'+pine+'" opacity=".88">'+repeat(5,i=>use('woods',i*239,126+rand(20),1.04))+'</g>'+
 '<path fill="url(#hb49land)" d="M0 108Q170 96 349 120T682 122Q837 92 1000 116V540H0Z"/>'+
 '<g fill="'+snow+'" opacity="'+(.18+.6*frost)+'">'+repeat(9,i=>'<path d="M0 0Q96-13 166-2T299-9Q225 11 112 3Q67 2 0 14Z" transform="translate('+(-120+rand(980))+' '+(140+rand(394))+') scale(1.4 '+(1+rand(3))+')"/>')+'</g>'+
 '<g opacity="'+(.79-.64*frost)+'">'+repeat(22,i=>use('litter',rand(967),135+rand(388)))+'</g>'+
 '<g opacity="'+(.09+.68*frost)+'">'+repeat(15,i=>use('flakes',(i%5)*224,120+Math.floor(i/5)*139))+'</g>'+
 repeat(15,i=>use('grass',28+rand(940),161+rand(365),.6+rand(7)/10))+
 repeat(9,i=>use('rock',67+rand(892),173+rand(335),.65+rand(6)/10))+
 use('birch',29,186,1.2,-5)+use('birch',968,203,1.45,7)+
 use('fir',45,163,1.8)+use('fir',941,155,1.6)+use('fir',985,207,1.93)+
 use('fir',23,320,1.36)+use('fir',957,439,1.18)+
 use('fir',58,525,1.84)+use('fir',9,549,2.18)+use('fir',884,531,1.49)+use('fir',951,537,2.2)+use('fir',997,535,1.69)+
 use('rock',99,537,1.23)+use('grass',146,534,1.4)+use('grass',863,536,1.47)+use('rock',812,539,1.14);
}
function board(level,cells){
 const {d,points,at}=route(level,cells.length);
 const title={start:'Start',home:'Boet',event:'Händelse',shelter:'Skydd',food:'Mat',leaf:'Löv',plain:'Stig'};
 const ground={start:'#fff2ba',home:'#ffdf87',event:'#ffe69a',shelter:'#d3efd7',food:'#ffe4d3',leaf:'#fff0bf',plain:'#fff3d7'};
 let svg='<svg xmlns="http://www.w3.org/2000/svg" class="h49map" viewBox="0 0 1000 540" preserveAspectRatio="xMidYMid meet" width="100%" height="100%" role="img" aria-label="Stigen genom skogen. Från start till boet är det '+(cells.length-1)+' steg.">'+scene(level);
 svg+='<g stroke-linejoin="round" stroke-linecap="round" fill="none"><defs><path id="hb49trail" d="'+d+'"/></defs><use href="#hb49trail" stroke="#273729" stroke-opacity=".64" stroke-width="52"/><use href="#hb49trail" stroke="#c2965b" stroke-width="48"/><use href="#hb49trail" stroke="#ecd1a1" stroke-width="41"/><use href="#hb49trail" stroke="#b38350" stroke-width="29" stroke-dasharray="1 9" opacity=".26"/><use href="#hb49trail" stroke="#ecd1a1" stroke-width="24"/></g>';
 for(let i=0;i<points.length-1;i++){
  const t=(i+.5)/(points.length-1),[x,y]=at(t),a=at(t-.002),b=at(t+.002),angle=round(Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI);
  svg+='<path d="M-4-8L4 0L-4 8" fill="none" stroke="#775234" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" transform="translate('+x+' '+y+') rotate('+angle+')"/>';
 }
 svg+='<g font-family="system-ui,sans-serif" font-weight="800" text-anchor="middle" fill="#24362c">';
 cells.forEach((kind,i)=>{
  const [x,y]=points[i],plain=kind==='plain';
  svg+='<g data-hpos="'+i+'" data-kind="'+kind+'" transform="translate('+x+' '+y+')"><title>'+i+' · '+title[kind]+'</title><circle r="33" cy="2" fill="#263727" opacity=".76"/><circle r="32" stroke="#614525" stroke-width="2.6" fill="'+ground[kind]+'"/><circle r="28.7" stroke="#fffefa" stroke-opacity=".78" stroke-width="1.6" fill="none"/>';
  if(!plain)svg+='<use href="#hb49i'+kind+'" transform="translate(-17.5 -27) scale(.73)"/>';
  svg+='<text y="'+(plain?9:24)+'" font-size="'+(plain?26:19)+'">'+i+'</text></g>';
 });
 return {svg:svg+'</g></svg>',points};
}
board.icon=kind=>'<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">'+(symbols[kind]||symbols.plain)+'</svg>';
window.Hedgeboard49=board;
})();
