"use strict";
(()=>{
const meadows=[
 {energy:10,cold:[4,4,4],grid:['.L.#.','S.6.H','.#.L.']},
 {energy:11,cold:[5,5,5,4],grid:['..L.#.','S5.#L.','.#L.4H','....#.']},
 {energy:13,cold:[5,6,4,4],grid:['.L..#L.','.#5.L..','S..#..H','.L..4#.','..#3.L.']}
];
const rates=(m,n)=>m.cold.map(v=>Math.max(1,v-n)),sum=arr=>arr.reduce((s,n)=>s+n,0);
const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const leaf='<path d="M-22 9Q-20-13 22-12Q17 13-22 9" fill="currentColor" stroke="#713c23" stroke-width="1.4"/><path d="M-28 13L14-8M-11 4L-9-5M-3 0L6 4" fill="none" stroke="#703f1a" stroke-width="1.8"/>';
const leaves='<svg aria-hidden="true" viewBox="0 0 64 42">'+each(3,i=>'<g transform="translate('+(21+i*10)+' '+(21+i*2)+') rotate('+(i*43-48)+')" color="'+['#fcac25','#ce5424','#f5c344'][i]+'">'+leaf+'</g>')+'</svg>';
const worm='<svg aria-hidden="true" viewBox="0 0 64 42">'+['#672e29','#e87972','#ffc6a7'].map((c,i)=>'<path d="M8 27C12-3 29 11 28 23S46 45 56 12" stroke="'+c+'" stroke-linecap="round" stroke-width="'+[12,8,2][i]+'" fill="none" '+(i===2?'stroke-dasharray="1 5"':'')+'/>').join('')+'</svg>';
const hedgehog='<svg aria-hidden="true" viewBox="0 0 200 130"><ellipse cx="97" cy="113" rx="83" ry="10" fill="#261b0f" opacity=".4"/><g fill="#482d21"><ellipse cx="59" cy="107" rx="21" ry="9"/><ellipse cx="144" cy="109" rx="18" ry="8"/></g><path fill="#dbad72" stroke="#492817" stroke-width="5" d="M17 89Q45 16 107 26Q143 27 164 63L190 78Q174 103 122 105Q35 115 17 89"/><path fill="#563222" stroke="#392015" stroke-width="5" d="M15 94Q-5 20 84 13Q129 10 152 41Q121 41 103 96Q47 111 15 94"/>'+each(39,i=>{const a=(i%10)/10*2.55+3.03,r=1-Math.floor(i/10)*.19,x=81+66*Math.cos(a)*r,y=86+66*Math.sin(a)*r;return '<path transform="translate('+x+' '+y+') rotate('+(a*57.3+58)+')" d="M-6 12L0 -11L6 12" fill="'+['#be8751','#95603f','#73472f'][i%3]+'"/><path transform="translate('+x+' '+y+') rotate('+(a*57.3+58)+')" d="M-2 -3L0 -11L2 -3" fill="#ffe1a2"/>'})+'<circle cx="123" cy="55" r="13" fill="#78412a" stroke="#e4b589" stroke-width="4"/><path fill="#f6d6a2" d="M114 95Q121 68 143 59L182 83Q146 109 114 95"/><circle cx="145" cy="69" r="9" fill="#1a1c18"/><circle cx="148" cy="66" r="3" fill="white"/><ellipse cx="187" cy="78" rx="10" ry="8" fill="#211913"/></svg>';
const nest=n=>'<svg aria-hidden="true" viewBox="0 0 260 180"><ellipse cx="130" cy="150" rx="123" ry="26" fill="#302417" opacity=".54"/><path d="M17 145Q21 36 130 36T243 145Z" fill="#7d4823" stroke="#513a27" stroke-width="9"/>'+each(13+n*10,i=>{const j=Math.floor(i/13),a=Math.PI*(i%13)/12,x=130+(99+j*5)*Math.cos(a),y=143-(88+j*10)*Math.sin(a);return '<g transform="translate('+x+' '+y+') rotate('+(90-a*57.3+i%3*12)+') scale(1.13)" color="'+['#d2a137','#aa4620','#f5ba4e','#be763b'][i%4]+'">'+leaf+'</g>'})+'<path d="M56 150Q56 69 130 69T204 150Z" fill="#36251a"/></svg>';
const rock='<svg aria-hidden="true" viewBox="0 0 140 90"><ellipse cx="70" cy="73" rx="66" ry="13" fill="#302519" opacity=".62"/><path d="M2 64L25 21L59 5L103 20L138 68L96 81L42 78Z" fill="#4f5148"/><path d="M2 64L25 21L59 5L103 20L68 33L51 67Z" fill="#a2a38e"/><path d="M51 67L68 33L103 20L90 71Z" fill="#777a6b"/><path d="M14 42L25 21L59 5L103 20L82 25L69 18L53 31L32 32Z" fill="#9ea755"/></svg>';
const backdrop='<svg aria-hidden="true" class="h47bg" viewBox="0 0 900 550" preserveAspectRatio="none"><defs><linearGradient id="h47glow" x2=".3" y2="1"><stop stop-color="#e9bf79"/><stop offset=".45" stop-color="#937042"/><stop offset="1" stop-color="#3a442d"/></linearGradient></defs><rect width="900" height="550" fill="url(#h47glow)"/>'+each(83,i=>'<ellipse cx="'+(i*727%900)+'" cy="'+(i*459%550)+'" rx="'+(30+i%7*10)+'" ry="'+(14+i%5*8)+'" fill="'+['#f4b363','#464633','#ab7432','#664720'][i%4]+'" opacity=".18"/>')+each(226,i=>'<g transform="translate('+(i*329%900)+' '+(i*277%550)+') rotate('+(i*87)+') scale('+(0.22+i%6*.09)+')" color="'+['#d2a137','#ad4c22','#ebc160','#c27433'][i%4]+'" opacity=".78">'+leaf+'</g>')+'</svg>';
const css=`
#journey section.hedgehog47{display:grid;grid-template-rows:auto minmax(0,1fr) auto;background:#143b35;color:white;container-type:inline-size;min-height:256px}
.hedgehog47 .h47hud,.hedgehog47 .h47bar{display:flex;align-items:center;justify-content:space-around;gap:4px;padding:clamp(5px,1cqw,11px) 3px;font:650 clamp(12px,2.27cqw,22px)/1.25 system-ui;font-variant-numeric:tabular-nums}
.h47hud b{color:#ffdc8e}.hedgehog47 .h47bar{background:#faebce;color:#422e1c;text-align:center;font-size:clamp(12px,2.15cqw,20px)}
.hedgehog47 .h47bar.safe{background:#d1efd5;color:#1a3b2e}
.hedgehog47 .h47field{position:relative;isolation:isolate;overflow:hidden}.hedgehog47 .h47bg{position:absolute;inset:0;width:100%;height:100%}
.hedgehog47 .h47grid{position:absolute;inset:2%;display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));grid-template-rows:repeat(var(--rows),minmax(0,1fr))}
#journey .hedgehog47 .h47patch{position:relative;display:flex;align-items:center;justify-content:center;gap:0;min-height:0;min-width:0;width:auto;height:auto;margin:clamp(1px,.34cqw,4px);padding:0;background:#fff4cfdd;border:2px solid #f6dfa2b0;border-radius:clamp(7px,1.5cqw,18px);box-shadow:0 3px 1px #462d1c99;font:800 clamp(14px,3cqw,30px)/1 system-ui;color:#3f2e20;opacity:1;cursor:default}
#journey .hedgehog47 .h47patch[data-step]{background:#fffbde;border-color:#ffe177;box-shadow:inset 0 0 0 3px #ad6817,0 0 10px #f7bf52;cursor:pointer}
#journey .hedgehog47 .h47patch[data-step]:hover,#journey .hedgehog47 .h47patch[data-step]:focus-visible{background:#fff;outline:4px solid #163c39;z-index:2}
#journey .hedgehog47 .h47patch.visited{background:#d2b978b3}
#journey .hedgehog47 .h47patch.here{background:#c3db9e;border-color:#36553b}
#journey .hedgehog47 .h47patch.rock{background:#2833274f;box-shadow:none;border-color:transparent}
#journey .hedgehog47 .h47patch svg{display:block;height:80%;width:52%;background:none;position:static}
#journey .hedgehog47 .rock svg,#journey .hedgehog47 .den svg{width:96%;height:96%}
#journey .hedgehog47 .h47patch.den{background:#b3cd88}
.hedgehog47 .h47patch .h47tag{position:absolute;bottom:0;right:3%;background:#204439;color:#fff;padding:2px 6px;border-radius:8px;font:750 clamp(11px,1.7cqw,18px)/1.25 system-ui}
.hedgehog47 .h47patch .h47arrow{color:#764015;font-size:clamp(19px,4cqw,42px)}
.hedgehog47 .h47pet{position:absolute;width:calc(100% / var(--cols));height:calc(100% / var(--rows));pointer-events:none;transition:top .22s ease,left .22s ease;z-index:3;display:grid;place-items:center}
.hedgehog47 .h47pet svg{width:96%;height:91%;position:static;filter:drop-shadow(0 2px 2px #29190780)}
.hedgehog47 .h47night{position:absolute;inset:0;z-index:8;text-align:center;background:radial-gradient(ellipse at 65% 4%,#38517b,#122339 60%,#172c2a);display:flex;flex-direction:column;align-items:center;justify-content:center;font:650 clamp(13px,2.7cqw,26px)/1.3 system-ui;gap:1%;overflow:hidden}
.hedgehog47 .h47night[hidden]{display:none}.hedgehog47 .h47night.dawn{background:linear-gradient(#f5c97a,#f9e9b8);color:#43291e}
.hedgehog47 .h47night .h47house{position:relative;width:60%;height:52%}
.hedgehog47 .h47house svg{position:absolute;inset:0;width:100%;height:100%}
.hedgehog47 .h47house svg+svg{width:51%;height:51%;top:39%;left:24%;animation:breathe47 2.5s infinite ease-in-out}
.hedgehog47 .h47night .h47stars{position:absolute;inset:0;pointer-events:none;opacity:.7;background:radial-gradient(ellipse at center,#ffffdc 0 1px,transparent 2px) 0 0/71px 83px;animation:fall47 11s linear infinite}
.hedgehog47 .h47night.dawn .h47stars{display:none}
@keyframes breathe47{50%{transform:scale(1.035)}}@keyframes fall47{to{background-position:71px 166px}}
@container (max-width:490px){.hedgehog47 .h47hud{font-size:11px}#journey .hedgehog47 .h47patch svg{width:46%}#journey .hedgehog47 .h47patch{font-size:12px}#journey .hedgehog47 .h47patch.rock svg,#journey .hedgehog47 .h47patch.den svg{width:95%}}
@media(prefers-reduced-motion:reduce){.hedgehog47 *{transition:none!important;animation:none!important}}
`;
window.Hedgehog47=function({stage,pad,message,finish,level,aside,button,dialog}){
 const m=meadows[level],w=m.grid[0].length,h=m.grid.length,g=m.grid.join(''),start=g.indexOf('S'),end=g.indexOf('H'),dirs={R:1,L:-1,D:w,U:-w},marks={R:'→',L:'←',D:'↓',U:'↑'};
 const stop=n=>!g[n]||g[n]==='#',distance=(a,b)=>Math.abs(a%w-b%w)+Math.abs(Math.floor(a/w)-Math.floor(b/w));
 const steps=Array(g.length).fill(Infinity),todo=[end];steps[end]=0;
 for(const p of todo)for(const d of Object.values(dirs)){const n=p+d;if(!stop(n)&&distance(p,n)===1&&steps[n]>steps[p]+1){steps[n]=steps[p]+1;todo.push(n)}}
 const path=[start],timers=new Set();let night=false,disposed=false;
 const later=(ms,fn)=>{const t=setTimeout(()=>{timers.delete(t);if(!disposed&&dialog.open)fn()},ms);timers.add(t)};
 stage.className='hedgehog47';stage.style.backgroundImage='none';
 stage.innerHTML='<style>'+css+'</style><div class="h47hud"></div><div class="h47field">'+backdrop+'<div class="h47grid" style="--rows:'+h+';--cols:'+w+'"><div class="h47pet">'+hedgehog+'</div></div><div class="h47night" hidden></div></div><div class="h47bar" aria-live="polite"></div>';
 const q=name=>stage.querySelector('.h47'+name),pet=q('pet'),hud=q('hud'),bar=q('bar'),veil=q('night');
 aside.textContent='Nå boet i högerkanten. Tryck på en gul grannruta eller använd piltangenterna. Varje steg kostar 1 poäng. Maskar ger energi. Talet vid löven visar hur mycket du sparar under natten. Ha minst en poäng kvar i gryningen.';
 const undo=button('Ångra steg',()=>{if(!night&&!disposed&&path.length>1){path.pop();render('Steget är ångrat. Välj en ny väg.')}});
 const reset=button('Börja om banan',()=>{if(!night&&!disposed){path.length=1;render()}});
 const sleep=button('Prova natten',runNight);
 const squares=Array.from(g,(_,i)=>{const b=document.createElement('button');b.className='h47patch';b.type='button';b.onclick=()=>{if(b.dataset.step)move(b.dataset.step)};q('grid').append(b);return b});
 function state(){
  const visited=new Set(path),a=Array.from(visited,i=>g[i]),layers=a.filter(s=>s==='L').length;
  const energy=m.energy-path.length+1+sum(a.map(x=>Number(x)||0)),cost=sum(rates(m,layers));
  return {p:path[path.length-1],visited,layers,energy,cost,saving:cost-sum(rates(m,layers+1))};
 }
 function move(k){
  if(night||disposed||!dirs[k])return;
  const s=state(),n=s.p+dirs[k];
  if(s.p===end||s.energy<=0||stop(n)||distance(s.p,n)!==1)return;
  const x=s.visited.has(n)?'.':g[n];
  path.push(n);if(k==='R'||k==='L')pet.firstElementChild.style.scale=k==='R'?'1':'-1 1';
  render(x==='L'?'Ett steg kostade 1. Löven sparar '+s.saving+' under natten.':Number(x)?'Steg −1 och mat +'+x+'. Totalt fick du '+(Number(x)-1)+' energi.':'Steget kostade 1. Varje fynd kan bara tas en gång.');
 }
 function render(note){
  const {p,layers,energy,cost,visited,saving}=state(),atHome=p===end;
  const need=cost+1+steps[p]-energy;
  hud.innerHTML='<span>Energi <b>'+energy+'</b></span><span>Steg <b>−1</b></span><span>Löv <b>'+layers+'</b></span><span>Natten kostar <b>'+cost+'</b></span>';
  pet.style.left=(p%w)*100/w+'%';pet.style.top=Math.floor(p/w)*100/h+'%';
  bar.classList.toggle('safe',need<=0);
  bar.textContent=energy<=0?'Energin är slut. Ångra ett steg.':atHome?(need>0?'I boet · Det saknas '+need+' energi.':'I boet · Du klarar natten!'):'Minst '+steps[p]+' steg till boet · '+(need>0?'Det saknas '+need+' energi.':'Kortaste vägen räcker nu!');
  squares.forEach((b,i)=>{
   const x=visited.has(i)?'.':g[i],dir=Object.keys(dirs).find(k=>p+dirs[k]===i),active=!stop(i)&&dir&&distance(i,p)===1&&!atHome&&energy>0;
   b.disabled=!active;if(active)b.dataset.step=dir;else delete b.dataset.step;
   b.className='h47patch '+(g[i]==='#'?'rock':i===p?'here':i===end?'den':visited.has(i)?'visited':'');
   b.innerHTML=i===p?'':i===end?nest(layers)+'<span class="h47tag">Bo</span>':x==='#'?rock:x==='L'?leaves+'−'+saving:Number(x)?worm+'+'+x:active?'<span class="h47arrow">'+marks[dir]+'</span>':visited.has(i)?'•':'';
   const title=(i===p?'Igelkott':i===end?'Boet':x==='#'?'Sten':x==='L'?'Löv sparar '+saving+' under natten':Number(x)?'Mat ger '+x+' energi':'Stig')+(active?'. Steget kostar 1. Du har då '+(energy-1+(Number(x)||0))+' energi.':'');
   b.title=title;b.setAttribute('aria-label',title);
  });
  undo.disabled=reset.disabled=path.length===1;sleep.disabled=!atHome;sleep.hidden=!atHome;
  if(atHome){message(need>0?'Testa hur långt energin räcker eller ångra och ta en omväg efter fler fynd.':'Bra väg! Tryck på Prova natten för att gå i vila.');sleep.focus({preventScroll:true})}
  else message(energy<=0?'Prova en kortare väg eller ta mat tidigare.':note||'Sikta på både mat och löv. Du får gå tillbaka över gamla rutor. En omväg kan löna sig.');
 }
 function runNight(){
  const {p,layers,energy,cost}=state();if(disposed||night||p!==end)return;
  night=true;undo.disabled=reset.disabled=sleep.disabled=true;
  const hours=rates(m,layers);let rest=energy;
  aside.textContent='I spelmodellen sparar varje lövlager en poäng i timmen. Igelkotten behöver alltid minst en poäng per timme.';
  veil.hidden=false;veil.innerHTML='<div class="h47stars"></div><div class="h47title"></div><div class="h47house">'+nest(layers)+hedgehog+'</div><div class="h47reserve"></div>';
  const title=q('title'),reserve=q('reserve');title.textContent='Igelkotten kryper in i boet.';reserve.textContent='Energi i kväll · '+rest;
  message('Följ energin timme för timme.');bar.textContent='Löven bromsar värmeförlusten.';
  function tick(i){
   const used=hours[i],saved=m.cold[i]-used;rest-=used;
   title.textContent='Timme '+(i+1)+' av '+hours.length+' · Nattfrost';reserve.textContent='Energi kvar · '+Math.max(0,rest);
   bar.textContent='Utan löv '+m.cold[i]+' · Löven sparar '+saved+' · Kostnad '+used;
   hud.innerHTML='<span>Energi <b>'+Math.max(0,rest)+'</b></span><span>Löv <b>'+layers+'</b></span><span>Timmar kvar <b>'+(hours.length-i-1)+'</b></span>';
   if(rest>0&&i<hours.length-1){later(840,()=>tick(i+1));return}
   later(740,()=>{
    const ok=rest>0;if(ok)veil.classList.add('dawn');
    title.textContent=ok?'Gryning! Igelkotten klarade natten.':'Energin tog slut under timme '+(i+1)+'.';
    bar.textContent='Utan löv kostar hela natten '+sum(m.cold)+'. Med ditt bo kostar den '+cost+'.';
    aside.textContent=ok?'Maten fyllde på energireserven. Löven bromsade värmeförlusten.':'Det saknades '+(cost-energy+1)+' energi för att klara hela natten.';
    finish(ok,ok?'Du gick '+(path.length-1)+' steg och samlade '+layers+' lövlager.':!layers?'Ta med löv också. Varje lager sparar energi flera timmar i rad.':'Leta efter en väg med fler fynd per steg. Du får gå tillbaka över gamla rutor.');
   });
  }
  later(650,()=>tick(0));
 }
 const keys=e=>{if(night||disposed||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||!dialog.open)return;const d={ArrowRight:'R',ArrowLeft:'L',ArrowUp:'U',ArrowDown:'D'}[e.key];if(d){e.preventDefault();e.stopPropagation();if(!e.repeat)move(d)}};
 dialog.addEventListener('keydown',keys,true);render();
 return ()=>{disposed=true;dialog.removeEventListener('keydown',keys,true);timers.forEach(clearTimeout);timers.clear();squares.forEach(b=>{b.onclick=null})};
};
})();
