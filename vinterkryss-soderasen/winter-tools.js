"use strict";
(()=>{
 const q=id=>document.getElementById(id);
 const btn=q("music-toggle"),snow=q("snow-toggle");
 const src="audio/winter-r10/vinterfolkslinga.mp3", loopStart=3.40;
 // Two passes of the 240-bar tune, with one pickup and a shared loop seam.
 // The second pass carries a new D minor part. All loops use the audio clock.
 let colour=null;
 function arrange(){
  const span=buffer.duration-loopStart,period=2*span,sr=12000,bar=5/3;
  const music=context.createBuffer(1,Math.round(period*sr),sr),a=music.getChannelData(0);
  const control=context.createBuffer(1,Math.round(period*100),10000),env=control.getChannelData(0);
  const ramp=n=>Math.min(1,Math.max(0,n));
  for(let j=0;j<env.length;j++){
   const t=j/100-span;
   env[j]=-.32*ramp((t-5)/26)*ramp((390-t)/32)+.14*ramp((t-172)/22)*ramp((330-t)/25);
  }
  const cache=new Map(),tau=2*Math.PI;
  function part(t,n,volume,pluck){
   const id=n+(pluck?"p":"b");
   if(!cache.has(id)){
    const f=440*2**((n-69)/12),len=pluck?2.4:3.8,w=new Float32Array(sr*len);
    for(let k=0;k<w.length;k++){
     const x=k/sr,p=tau*f*x;
     if(pluck){
      w[k]=ramp(x/.012)*Math.exp(-3.25*x)*(Math.sin(p)+.34*Math.sin(2.002*p)*Math.exp(-3*x)+.11*Math.sin(3.004*p));
     }else{
      const z=p+.038*Math.sin(tau*4.7*x);
      w[k]=Math.sin(Math.PI*x/len)**2*(.77*Math.sin(z)+.22*Math.sin(2*z)+.1*Math.sin(3*z)+.25*Math.sin(p*1.002));
     }
    }
    cache.set(id,w);
   }
   const w=cache.get(id),at=Math.round((span+t)*sr);
   for(let j=0;j<w.length;j++)a[at+j]+=volume*w[j];
  }
  const bows=[[50,53,55,57],[50,48,45,50],[53,57,55,50],[50,45,48,50]];
  const strings=[[62,69,74,69,65,69],[60,67,72,67,64,67],[55,62,67,69,67,62],[57,65,69,74,69,65]];
  for(let b=4;b<232;b++){
   const t=b*bar,level=ramp((t-5)/65)*ramp((388-t)/40);
   if(b%2===0 && (b<108||b>=200)){
    const pitch=bows[(b>>3)%4][(b>>1)%4];
    part(t,pitch,.115*level,false);
    if(b%8===0)part(t,38,.062*level,false);
   }
   if(b>=108&&b<212){
    const line=strings[[0,0,2,3,0,1,2,0][b%8]];
    for(const j of (b%4===3?[0,3]:b%2?[0,2,3,5]:[0,2,4])){
     part(t+j*bar/6,line[j],level*(j===0?.105:.067)*ramp((b-107)/8)*ramp((212-b)/12),true);
    }
   }
  }
  for(let j=a.length-1;j>0;j--)if(a[j]){a[j+3456]+=.18*a[j];a[j+7320]+=.09*a[j]}
  // Blend the quiet tail into the material immediately before the loop point.
  for(let c=0;c<buffer.numberOfChannels;c++){
   const w=buffer.getChannelData(c),end=Math.round(buffer.sampleRate*loopStart),l=Math.round(.18*buffer.sampleRate);
   for(let i=0;i<l;i++){const m=.5-.5*Math.cos(Math.PI*i/l);w[w.length-l+i]=w[w.length-l+i]*(1-m)+w[end-l+i]*m}
  }
  return {music,control,period};
 }
 const elapsed=()=>position+context.currentTime-began;
 const musicTime=()=>{const t=elapsed();return t<buffer.duration?t:loopStart+(t-loopStart)%(buffer.duration-loopStart)};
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
  if(!running)return;position=elapsed();for(const node of running){try{node.stop()}catch{}node.disconnect()}running=null;
 }
 function resumeMusic(){
  if(!musicWanted||!buffer||running)return;const loop=context.createBufferSource();
  colour??=arrange();
  const layer=context.createBufferSource(),swell=context.createBufferSource(),mix=context.createGain();
  loop.buffer=buffer;loop.loop=true;loop.loopStart=loopStart;loop.connect(mix);mix.connect(gain);
  layer.buffer=colour.music;layer.loop=true;layer.connect(gain);
  swell.buffer=colour.control;swell.playbackRate.value=.01;swell.loop=true;swell.connect(mix.gain);
  const offset=position<loopStart?position:loopStart+(position-loopStart)%(buffer.duration-loopStart);
  const cycle=Math.max(0,position-loopStart)%colour.period;
  began=context.currentTime;const entry=began+Math.max(0,loopStart-position);
  loop.start(began,offset);layer.start(entry,cycle);swell.start(entry,cycle/100);
  running=[loop,layer,swell];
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
  const animations=off?[]:[...document.querySelectorAll(".winter-edges i")].flatMap(e=>(e.getAnimations?.()??[]));
  if(!animations.length)return;
  let target=1;
  if(running&&buffer&&musicWanted&&!reading){
   const seconds=musicTime();
   const index=seconds/buffer.duration*snowRates.length;
   const a=Math.floor(index),f=index-a;
   target=snowRates[a%snowRates.length]*(1-f)+snowRates[(a+1)%snowRates.length]*f;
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
