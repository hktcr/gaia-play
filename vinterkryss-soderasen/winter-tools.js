"use strict";
(()=>{
 const q=id=>document.getElementById(id);
 const btn=q("music-toggle"),snow=q("snow-toggle"),pan=q("pan-toggle"),scroller=document.querySelector(".boardScroll");
 const src="audio/winter-r10/vinterfolkslinga.mp3", loopStart=3.40;
 const musicTime=()=>{const t=position+context.currentTime-began;if(t<buffer.duration)return t;return loopStart+(t-buffer.duration)%(buffer.duration-loopStart)};
 let context,gain,reading=null,running=null,buffer=null,musicWanted=false,position=0,began=0,generation=0,staged=null,requestedAt=0;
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
  if(!running)return;position=musicTime();try{running.stop()}catch{}running=null;
 }
 function resumeMusic(){
  if(!musicWanted||!buffer||running)return;const loop=context.createBufferSource();
  loop.buffer=buffer;loop.loop=true;loop.loopStart=loopStart;loop.connect(gain);loop.start(0,position);running=loop;began=context.currentTime;
 }
 function settle(){
  if(!reading&&musicWanted){resumeMusic();gainTo(.19,450);}
 }
 btn.disabled=!(window.AudioContext||window.webkitAudioContext);
 btn.onclick=async()=>{
  if(musicWanted){musicWanted=false;sayMusic();gainTo(0,85);setTimeout(()=>{if(!musicWanted)stopMusic()},100);return;}
  musicWanted=true;sayMusic();
  try{
   if(!context){context=new (window.AudioContext||window.webkitAudioContext)();gain=context.createGain();gain.gain.value=0;gain.connect(context.destination);}
   await context.resume();
   staged??=fetch(src).then(r=>{if(!r.ok)throw Error();return r.arrayBuffer()}).then(b=>context.decodeAudioData(b));
   buffer??=await staged;
   if(musicWanted){resumeMusic();if(!reading)gainTo(.19,450);}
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
  requestedAt=performance.now();gainTo(0,duck?105:0);
  if(duck)await new Promise(r=>setTimeout(r,110));
  if(token!==generation||el.getAttribute("src")!==path)return false;
  try{
   reading.started=true;await el.play();return token===generation;
  }catch(e){if(token===generation){reading=null;settle();}throw e;}
 }};
 const snowRates=[0.88, 0.84, 0.82, 0.82, 0.82, 0.82, 0.82, 0.82, 0.82, 0.82, 0.82, 0.82, 0.82, 0.82, 0.82, 0.82, 0.82, 0.82, 0.82, 0.82, 0.82, 0.82, 0.82, 0.83, 0.84, 0.85, 0.86, 0.88, 0.89, 0.9, 0.9, 0.9, 0.89, 0.9, 0.91, 0.91, 0.92, 0.92, 0.92, 0.93, 0.92, 0.93, 0.94, 0.96, 0.99, 1.02, 1.06, 1.1, 1.14, 1.16, 1.17, 1.16, 1.15, 1.13, 1.12, 1.11, 1.11, 1.11, 1.11, 1.11, 1.12, 1.13, 1.13, 1.14, 1.15, 1.16, 1.17, 1.19, 1.23, 1.27, 1.32, 1.35, 1.35, 1.35, 1.35, 1.35, 1.35, 1.35, 1.35, 1.35, 1.34, 1.33, 1.33, 1.34, 1.34, 1.32, 1.31, 1.29, 1.27, 1.24, 1.2, 1.18, 1.17, 1.17, 1.15, 1.13, 1.1, 1.07, 1.05, 1.03, 0.99, 0.93];
 let snowRate=1;
 setInterval(()=>{
  const off=document.body.classList.contains("snow-off");
  const animations=off?[]:[...document.querySelectorAll(".winter-edges i")].flatMap(e=>e.getAnimations());
  if(!animations.length)return;
  let target=1;
  if(running&&buffer&&musicWanted&&!reading){
   const seconds=musicTime();
   const index=seconds/buffer.duration*snowRates.length;
   const a=Math.floor(index),f=index-a;
   target=snowRates[a%snowRates.length]*(1-f)+snowRates[(a+1)%snowRates.length]*f;
  }
  snowRate+=(target-snowRate)*.24;
  animations.forEach(x=>x.updatePlaybackRate(snowRate));
 },300);
 const reduced=matchMedia("(prefers-reduced-motion: reduce)");
 let snowOn;try{snowOn=localStorage.getItem("vinterspor:snow")!=="off"}catch{snowOn=true}
 function syncSnow(){const enabled=snowOn&&!reduced.matches;document.body.classList.toggle("snow-off",!enabled);snow.setAttribute("aria-pressed",String(enabled));snow.disabled=reduced.matches;snow.textContent=reduced.matches?"Snö av · minskad rörelse":enabled?"Snö på":"Snö av";}
 snow.onclick=()=>{snowOn=!snowOn;try{localStorage.setItem("vinterspor:snow",snowOn?"on":"off")}catch{}syncSnow()};
 reduced.addEventListener?.("change",syncSnow);syncSnow();
 let drag=null;
 pan.onclick=()=>pan.setAttribute("aria-pressed",String(scroller.classList.toggle("panning")));
 scroller.addEventListener("pointerdown",e=>{
  if(e.pointerType!=="mouse"||e.button!==0||!scroller.classList.contains("panning"))return;
  scroller.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,l:scroller.scrollLeft,t:scroller.scrollTop};scroller.classList.add("pressed");e.preventDefault();
 });
 scroller.addEventListener("pointermove",e=>{
  if(drag?.id!==e.pointerId)return;scroller.scrollLeft=drag.l+drag.x-e.clientX;scroller.scrollTop=drag.t+drag.y-e.clientY;
 });
 for(const type of ["pointerup","pointercancel","lostpointercapture"])scroller.addEventListener(type,()=>{drag=null;scroller.classList.remove("pressed")});
})();
