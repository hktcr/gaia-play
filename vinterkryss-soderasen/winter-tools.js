"use strict";
(()=>{
 const q=id=>document.getElementById(id);
 const btn=q("music-toggle"),snow=q("snow-toggle");
 // The long suite has four distinct passages. Shorter recordings enter before
 // their quiet tails. In/out points are seconds on the decoded audio clock.
 const cues=[
  [0,0,182],       // 0 · first light
  [0,184,395],     // 1 · flute and strings
  [0,396,578],     // 2 · plucked solo
  [0,598,782],     // 3 · returning theme
  [1,0,144],       // 4 · guitar and low strings
  [2,15,140],      // 5 · quiet piano
  [3,0,115],       // 6 · ensemble
  [0,717,782]      // 7 · short coda on completing the crossword
 ];
 // The first cue is the arrival for a milestone. Each row continues to
 // rotate even during long games. Only the coda is skipped on a second lap.
 const paths=[
  [0,2,4,1,5,3],
  [4,1,2,6,5,0],
  [5,2,4,3,1,0],
  [6,1,4,3,2,5],
  [3,6,4,1,2,5],
  [7,0,5,2,4,1]
 ];
 const band=n=>n>=78?5:n>=70?4:n>=60?3:n>=40?2:n>=20?1:0;
 const selected=()=>band(Number(q("progress").value));
 const fade=9;
 let context,gain,reading=null,musicWanted=false,generation=0,transport=0;
 let active=null,leaving=null,change=0,section=-1,index=0,loading=false;
 const installed=new WeakSet(),cache=new Map(),volumes=new Map();
 const now=()=>context.currentTime;
 function select(){
  const n=selected();
  if(n===section)return;
  section=n;index=0;change++;
  // A milestone can occur while its new lead is already playing.
  if(active&&(active.id===paths[n][0]||(n===5&&active.id===3&&active.end-now()<77)))active.band=n;
 }
 async function recording(n){
  if(cache.has(n))return cache.get(n);
  const get=async url=>{
   const ctrl=typeof AbortController==="function"?new AbortController():null;
   const timer=ctrl?setTimeout(()=>ctrl.abort(),12000):null;
   try{
    const response=await fetch(url,ctrl?{signal:ctrl.signal}:undefined);
    if(!response.ok)throw Error("music "+response.status);
    return await response.arrayBuffer();
   }finally{if(ctrl)clearTimeout(timer)}
  };
  const task=(async()=>{
   const bytes=n===0?await get("audio/winter-r10/vinterfolk-tre-teman.mp3?v=13b"):
    await new Blob(await Promise.all(["aa","ab"].map(s=>get("assets/r45/part"+(n-1)+s)))).arrayBuffer();
   const decoded=await context.decodeAudioData(bytes);
   if(decoded.duration<([783,145,141,116][n]))throw Error("short music");
   return decoded;
  })();
  cache.set(n,task);
  try{return await task}catch(err){cache.delete(n);throw err}
 }
 // Compare short RMS windows instead of taking the loudest single sample.
 // Bound gain corrections to keep the original expression within each cue.
 function energy(b,t){
  let sum=0;
  for(let c=0;c<b.numberOfChannels;c++){
   const data=b.getChannelData(c),start=Math.max(0,Math.floor(t*b.sampleRate));
   const stop=Math.min(data.length,start+Math.floor(b.sampleRate*.36));
   let v=0;
   for(let i=start;i<stop;i+=11)v+=data[i]*data[i];
   sum+=v*11/Math.max(1,stop-start);
  }
  return Math.sqrt(sum/b.numberOfChannels);
 }
 function matchLevel(b,id){
  if(volumes.has(id))return volumes.get(id);
  const [,a,z]=cues[id],levels=Array.from({length:41},(_,i)=>energy(b,a+(z-a)*(i+1)/42)).sort((x,y)=>x-y);
  const trim=Math.max(.64,Math.min(1.35,.085/Math.max(.001,levels[26])));
  volumes.set(id,trim);return trim;
 }
 function quietJoin(old,earliest,latest){
  let best=earliest,min=Infinity;
  for(let t=earliest;t<=latest;t+=.25){
   const at=old.offset+t-old.start+fade/2;
   const loud=energy(old.node.buffer,at-.36)+energy(old.node.buffer,at);
   if(loud<min){min=loud;best=t}
  }
  return best;
 }
 function blend(out,incoming,start){
  const a=out.level.gain,b=incoming.level.gain;
  a.setValueAtTime(out.trim,start);b.setValueAtTime(0,start);
  // Constant power for independent recordings with smooth acceleration.
  for(let i=1;i<=48;i++){
   const u=i/48,t=start+fade*u,angle=.5*Math.PI*u*u*(3-2*u);
   a.linearRampToValueAtTime(i===48?0:out.trim*Math.cos(angle),t);
   b.linearRampToValueAtTime(incoming.trim*Math.sin(angle),t);
  }
  out.node.stop(start+fade+.02);
 }
 function begin(id,b,when){
  const [file,offset,end]=cues[id],node=context.createBufferSource(),level=context.createGain();
  const voice={id,file,node,level,offset,start:when,end:when+end-offset,band:section,trim:matchLevel(b,id)};
  node.buffer=b;
  // Last-resort continuation for an offline or suspended tab. In normal
  // playback the next source is scheduled before this boundary is reached.
  node.loop=true;node.loopStart=offset;node.loopEnd=end;
  node.connect(level);level.connect(gain);level.gain.value=active?0:voice.trim;
  node.onended=()=>{node.disconnect();level.disconnect();if(leaving===voice)leaving=null};
  node.start(when,offset);
  if(active){leaving=active;blend(leaving,voice,when)}
  active=voice;
  for(const f of cache.keys())if(f!==0&&f!==file&&f!==leaving?.file)cache.delete(f);
  btn.title="";
 }
 function nextIndex(route,i){return i+1<route.length?i+1:section===5?1:0}
 async function advance(){
  if(!musicWanted||!context||context.state!=="running")return;
  select();
  if(loading||leaving)return;
  const due=!active||active.band!==section;
  const remaining=active?active.end-now():0;
  if(!due&&remaining>38)return;
  const route=paths[section],ticket=change;
  let k=due?0:nextIndex(route,index);
  if(active?.id===route[k])k=nextIndex(route,k);
  const id=route[k],file=cues[id][0];
  loading=true;
  try{
   let b;
   try{b=await recording(file)}
   catch(err){
    // If a file is unavailable, prefer a different passage already in memory.
    let pick=k;
    for(let j=0;j<route.length;j++){
     pick=nextIndex(route,pick);
     const other=route[pick],source=cues[other][0];
     if(source===file||other===active?.id||!cache.has(source))continue;
     b=await recording(source);k=pick;break;
    }
    if(!b&&!active){
     k=route.findIndex(cue=>cues[cue][0]!==file);
     if(k>=0)b=await recording(cues[route[k]][0]);
    }
    if(!b)throw err;
   }
   if(!musicWanted||ticket!==change||context.state!=="running")return;
   const t=now(),first=!active;
   if(!first&&!due&&active.end-t>20){if(id!==route[k])retryAt=active.end-19;return}
   let at=t+.06;
   if(!first){
    const last=active.end-fade-.3;
    at=due?quietJoin(active,at,Math.min(at+5,last)):quietJoin(active,Math.max(at,last-3),last);
   }
   begin(route[k],b,at);index=k;
   if(first&&!reading)gainTo(.19,1050);
  }catch{
   if(!active){musicWanted=false;sayMusic();btn.title="Det gick inte att starta musiken. Försök igen."}
   else{
    btn.title="Musiken fortsätter med det som är laddat.";
    // Do not make a failing network request on each timer tick.
    if(ticket===change){
     const b=active.node.buffer;
     if(active.end-now()<18&&musicWanted)begin(active.id,b,Math.max(now()+.08,active.end-fade-1));
     retryAt=now()+8;
    }
   }
  }finally{loading=false}
 }
 let retryAt=0;
 function update(){
  if(musicWanted&&context&&now()>=retryAt)void advance();
  const preview=q("musikprov");
  if(preview&&musicWanted&&active&&context.state==="running"){
   preview.dispatchEvent(new CustomEvent("lyssning",{detail:{
    age:now()-active.start,band:active.band,cue:active.id,blending:!!leaving
   }}));
  }
 }
 new MutationObserver(()=>{select();update()}).observe(q('progress'),{attributes:true,attributeFilter:['value']});
 setInterval(update,850);
 function gainTo(value,millis){
  if(!gain)return;const t=context.currentTime,p=gain.gain;
  if(p.cancelAndHoldAtTime)p.cancelAndHoldAtTime(t);else{p.cancelScheduledValues(t);p.setValueAtTime(p.value,t);}
  p.linearRampToValueAtTime(value,t+millis/1000);
 }
 function sayMusic(){
  btn.setAttribute("aria-pressed",String(musicWanted));btn.setAttribute("aria-label",musicWanted?"Stäng av bakgrundsmusik":"Slå på bakgrundsmusik");
  btn.querySelector("span").textContent=musicWanted?"Musik på":"Musik av";
  if(q("musikprov")){
   const name=musicWanted?"Pausa musiken":"Spela musiken";
   btn.setAttribute("aria-label",name);btn.querySelector("span").textContent=name;
  }
 }
 function settle(){
  if(!reading&&musicWanted&&active)gainTo(.19,850);
 }
 btn.disabled=!(window.AudioContext||window.webkitAudioContext);
 btn.onclick=async()=>{
  const request=++transport;
  if(musicWanted){
   musicWanted=false;sayMusic();gainTo(0,125);
   // Freeze the transport as a whole, including any pending overlap.
   setTimeout(()=>{if(request===transport&&!musicWanted&&context)context.suspend().catch(()=>{})},150);
   return;
  }
  musicWanted=true;sayMusic();retryAt=0;
  try{
   if(!context){
    const Audio=window.AudioContext||window.webkitAudioContext;
    try{context=new Audio({sampleRate:24000})}catch{context=new Audio()}
    gain=context.createGain();gain.gain.value=0;gain.connect(context.destination);
   }
   await context.resume();
   if(request!==transport||!musicWanted)return;
   if(active)settle();
   await advance();
  }catch{
   if(request!==transport)return;
   musicWanted=false;sayMusic();btn.title="Det gick inte att starta musiken. Försök igen.";
  }
 };
 function install(el){
  if(installed.has(el))return;installed.add(el);
  for(const signal of ["ended","pause","error","emptied"])el.addEventListener(signal,()=>{
   if(reading?.el===el&&reading.started){reading=null;settle();}
  });
 }
 function cancel(){generation++;reading=null;settle();}
 window.winterAudio={cancel,cancelIf(el){if(reading?.el===el)cancel();},async playVoice(el,path){
  install(el);const token=++generation;
  const previous=reading?.el;reading={el,started:false};
  if(previous&&previous!==el&&!previous.paused)previous.pause();
  const duck=Boolean(active&&musicWanted);
  gainTo(0,duck?325:0);
  if(duck)await new Promise(r=>setTimeout(r,305));
  if(token!==generation)return false;
  if(el.getAttribute('src')!==path){reading=null;settle();return false}
  try{
   reading.started=true;await el.play();return token===generation;
  }catch(e){if(token===generation){reading=null;settle();}throw e;}
 }};
 // Audio-clock guide points for the three phrases and their quiet joins.
 const snowRates=[[0,.85],[17,.88],[42,.98],[150,1.10],[235,1.23],[315,1.34],[378,1.02],[395,.88],[415,.99],[466,1.20],[514,1.32],[576,.90],[600,1.03],[672,1.28],[717,1.34],[755,1.10],[784,.85]];
 const snowAt=seconds=>{const i=snowRates.findIndex(([t])=>t>seconds);if(i<1)return snowRates[i===0?0:snowRates.length-1][1];const [a,x]=snowRates[i-1],[b,y]=snowRates[i];return x+(y-x)*(seconds-a)/(b-a);};
 let snowRate=1;
 setInterval(()=>{
  const off=document.body.classList.contains("snow-off");
  const animations=off?[]:[...document.querySelectorAll(".winter-edges i")].flatMap(e=>(e.getAnimations?.()??[]));
  if(!animations.length)return;
  let target=1;
  if(active&&musicWanted&&!reading){
   const rate=v=>v.file?[1,.84,1.04,.92][v.file]:snowAt(v.offset+Math.max(0,now()-v.start)%(v.end-v.start));
   const f=leaving?Math.max(0,Math.min(1,(now()-active.start)/fade)):1;
   target=leaving?rate(leaving)*(1-f)+rate(active)*f:rate(active);
  }
  snowRate+=(target-snowRate)*.24;
  animations.forEach(x=>{if(x.updatePlaybackRate)x.updatePlaybackRate(snowRate);else x.playbackRate=snowRate;});
 },300);
 const reduced=matchMedia("(prefers-reduced-motion: reduce)");
 let snowOn;try{snowOn=localStorage.getItem("vinterspor:snow")!=="off"}catch{snowOn=true}
 function syncSnow(){const enabled=snowOn&&!reduced.matches;document.body.classList.toggle("snow-off",!enabled);snow.setAttribute("aria-pressed",String(enabled));snow.disabled=reduced.matches;snow.textContent=reduced.matches?"Snö av · minskad rörelse":enabled?"Snö på":"Snö av";}
 snow.onclick=()=>{snowOn=!snowOn;try{localStorage.setItem("vinterspor:snow",snowOn?"on":"off")}catch{}syncSnow()};
 reduced.addEventListener?.("change",syncSnow);syncSnow();
})();
