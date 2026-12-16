"use strict";
// Run from the isolated trial view only. Neither a saved crossword nor a lesson code is used.
if(tryout&&new URLSearchParams(location.search).get('kontroll')==='45'){
 (async()=>{
  const errors=[],jobs=[],sounds=new Set,assets=new Set;
  const log=document.createElement("section");
  log.setAttribute("style","position:fixed;inset:5%;background:#f7f6ef;padding:28px;z-index:10000;overflow:auto;font:18px/1.6 system-ui;color:#124849;border-radius:19px;box-shadow:0 0 0 120vh #0e3236dd");
  document.body.append(log);
  const line=s=>{let p=document.createElement("div");p.textContent=s;log.append(p)};
  line("Vinterspår på Söderåsen · Kontroll 45");
  addEventListener("error",e=>{if(e.message)errors.push(e.message)});
  const check=(v,s)=>{if(!v)errors.push(s)};
  let count=0,maths=0,games=0,hints=0,images=0,decoded=0;
  try{
   check(getComputedStyle(q('boardtools')).position==='absolute','Formatmall');
   const ctx=new OfflineAudioContext(1,1,24000);
   const get=async u=>{const r=await fetch(u);if(!r.ok)throw Error(u+' '+r.status);return r.arrayBuffer()};
   for(const [i,x] of clues.entries()){
    const name=number(x);open(i,true);count++;
    check(q('readingtext').textContent.length>10&&!/fältbok|\\n/i.test(q('panel').innerText),name+' text');
    check(!q('help').hidden,name+' ledtrådar');
    q('help').click();q('help').click();
    check(q('hintstack').children.length===2&&x.hints[0]!==x.hints[1],name+' två steg');hints+=q('hintstack').children.length;
    if(isMath(x)){
     for(let v=0;v<96;v++){const a=WinterMath.make(i,v);check(a.hints.length===2&&Number.isInteger(a.n)&&a.n>=0&&WinterMath.next(i,a).n!==a.n,name+' räknefall '+v);maths++}
    }
    const path=q('narration').getAttribute('src');sounds.add(path);
    jobs.push([name+' ljud',async()=>{const clip=await ctx.decodeAudioData(await get(path));check(clip.duration>3&&((gates.has(x)||isMath(x))||(x.questionAt>0&&x.questionAt<clip.duration)),name+' speltid');decoded++}]);
    for(const el of [q('preview'),...(!q('extra').hidden?[q('detail')]:[])])assets.add(el.src);
    if(gates.has(x)){
     q('game-start').click();const dlg=document.querySelector('dialog[open]');check(dlg,name+' start');
     if(dlg){games++;for(const im of dlg.querySelectorAll('img[src]'))assets.add(im.src);dlg.close()}
     window.winterGames.hide()
    }
   }
   closeClue();
   for(let [k,c] of cells)check(new Set(c.members.map(i=>clues[i].a[coords(clues[i]).indexOf(k)])).size===1,'Korsning '+k);
   line(count+' uppgifter · '+hints+' ledtrådar · '+games+' spelstarter · '+maths+' räknefall');
   check(games===17&&count===78&&hints===156&&sounds.size===78&&maths===864,'Antal');
   for(const img of assets)jobs.push([img.slice(0,70),async()=>{let el=new Image();el.src=img;await el.decode();images++}]);
   for(let i=0;i<3;i++)jobs.push(['Musik '+(i+1),async()=>{let b=await new Blob(await Promise.all(['aa','ab'].map(s=>get('assets/r45/part'+i+s)))).arrayBuffer();check((await ctx.decodeAudioData(b)).duration>=119,'Musik '+i)}]);
   jobs.push(['Prassel',async()=>check((await ctx.decodeAudioData(await get('assets/r45/m3.mp3'))).duration>1,'Effekt')]);
   const progress=document.createElement("p");log.append(progress);let n=0;const total=jobs.length;
   await Promise.all(Array.from({length:5},async()=>{while(jobs.length){const [id,f]=jobs.shift();try{await f()}catch(e){errors.push(id+' · '+e.message)}progress.textContent=++n+' av '+total+' medieprov'}}));
   line(decoded+' uppläsningar och '+images+' bilder avkodade. Tre musikstycken och prasselljud testade.');
  }catch(e){errors.push(e.message)}
  line(errors.length?'Avvikelser '+errors.length:'Alla kontroller godkända');errors.forEach(line);
  const link=document.createElement('a');link.href='./?v=45c';link.textContent='Öppna krysset';log.append(link)
 })()
}
