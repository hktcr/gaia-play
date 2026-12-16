"use strict";
(()=>{
 const q=id=>document.getElementById(id);
 const btn=q("music-toggle"),snow=q("snow-toggle");
 const src="audio/winter-r10/vinterfolk-tre-teman.mp3?v=13b", loopStart=3.40;
 const elapsed=()=>position+context.currentTime-began;
 const musicTime=()=>{const t=elapsed();return t<buffer.duration?t:loopStart+(t-loopStart)%(buffer.duration-loopStart)};
 let context,gain,reading=null,running=null,buffer=null,musicWanted=false,position=0,began=0,generation=0,staged=null,requestedAt=0;
 let theme=0,mix=0,pending=-1;
 const selected=()=>Math.min(3,Math.floor(Number(q("progress").value)/20));
 async function loadTheme(n){
  const get=async url=>{const response=await fetch(url);if(!response.ok)throw Error();return response.arrayBuffer()};
  return context.decodeAudioData(n===0?await get(src):await new Blob(await Promise.all(["aa","ab"].map(s=>get("assets/r45/part"+(n-1)+s)))).arrayBuffer());
 }
 async function crossfade(){
  const n=selected();
  if(!musicWanted||!running||pending===n)return;
  const token=++mix;pending=-1;
  if(n===theme)return;
  pending=n;
  try{
   const b=await loadTheme(n);
   if(token!==mix||!musicWanted||!running)return;
   const out=running[0],now=context.currentTime;
   out.level.gain.cancelScheduledValues(now);out.level.gain.setValueAtTime(out.level.gain.value,now);
   out.level.gain.linearRampToValueAtTime(0,now+5);out.stop(now+5.05);
   out.onended=()=>{out.disconnect();out.level.disconnect()};
   buffer=b;theme=n;running=null;position=0;resumeMusic(true);
  }catch{btn.title="Den tidigare melodin fortsätter tills nästa musikstycke är laddat."}finally{if(token===mix)pending=-1}
 }
 new MutationObserver(crossfade).observe(q('progress'),{attributes:true,attributeFilter:['value']});
 const installed=new WeakSet();
 function gainTo(value,millis){
  if(!gain)return;const t=context.currentTime,p=gain.gain;
  if(p.cancelAndHoldAtTime)p.cancelAndHoldAtTime(t);else{p.cancelScheduledValues(t);p.setValueAtTime(p.value,t);}
  p.linearRampToValueAtTime(value,t+millis/1000);
 }
 function sayMusic(){
  btn.setAttribute("aria-pressed",String(musicWanted));btn.setAttribute("aria-label",musicWanted?"Stäng av bakgrundsmusik":"Slå på bakgrundsmusik");
  btn.querySelector("span").textContent=musicWanted?"Musik på":"Musik av";
 }
 function stopMusic(){
  if(!running)return;position=elapsed();for(const node of running){try{node.stop()}catch{}node.disconnect();node.level.disconnect()}running=null;
 }
 function resumeMusic(blend=false){
  if(!musicWanted||!buffer||running)return;const loop=context.createBufferSource();
  loop.buffer=buffer;loop.loop=true;loop.loopStart=theme?0:loopStart;loop.level=context.createGain();loop.connect(loop.level);loop.level.connect(gain);
  if(blend){loop.level.gain.setValueAtTime(0,context.currentTime);loop.level.gain.linearRampToValueAtTime(1,context.currentTime+5)}
  const offset=theme?position%buffer.duration:position<loopStart?position:loopStart+(position-loopStart)%(buffer.duration-loopStart);
  began=context.currentTime;loop.start(began,offset);running=[loop];
 }
 function settle(){
  if(!reading&&musicWanted){resumeMusic();gainTo(.19,670);}
 }
 btn.disabled=!(window.AudioContext||window.webkitAudioContext);
 btn.onclick=async()=>{
  if(musicWanted){musicWanted=false;sayMusic();gainTo(0,85);setTimeout(()=>{if(!musicWanted)stopMusic()},100);return;}
  musicWanted=true;sayMusic();
  try{
   if(!context){const Audio=window.AudioContext||window.webkitAudioContext;try{context=new Audio({sampleRate:24000});}catch{context=new Audio();}gain=context.createGain();gain.gain.value=0;gain.connect(context.destination);}
   await context.resume();
   if(!buffer){theme=selected();staged??=loadTheme(theme)}
   buffer??=await staged;
   if(musicWanted){resumeMusic();crossfade();if(!reading)gainTo(.19,670);}
  }catch{staged=null;musicWanted=false;sayMusic();btn.title="Det gick inte att starta musiken.";}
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
  const duck=Boolean(running&&musicWanted);
  requestedAt=performance.now();gainTo(0,duck?325:0);
  if(duck)await new Promise(r=>setTimeout(r,305));
  if(token!==generation||el.getAttribute("src")!==path)return false;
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
  if(running&&buffer&&musicWanted&&!reading){
   target=theme?[1,.84,1.04,.92][theme]:snowAt(musicTime());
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
