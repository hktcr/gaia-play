"use strict";
// Run from the isolated trial view only. Neither a saved crossword nor a lesson code is used.
if(tryout&&['46','47','48','49','50'].includes(new URLSearchParams(location.search).get('kontroll'))){
 (async()=>{
  const errors=[],jobs=[],sounds=new Set,assets=new Set;
  const log=document.createElement("section");
  log.setAttribute("style","position:fixed;inset:5%;background:#f7f6ef;padding:28px;z-index:10000;overflow:auto;font:18px/1.6 system-ui;color:#124849;border-radius:19px;box-shadow:0 0 0 120vh #0e3236dd");
  document.body.append(log);
  const line=s=>{let p=document.createElement("div");p.textContent=s;log.append(p)};
  line("Vinterspår på Söderåsen · Kontroll 50a");
  addEventListener("error",e=>{if(e.message)errors.push(e.message)});
  const check=(v,s)=>{if(!v)errors.push(s)};
  let count=0,maths=0,games=0,hints=0,images=0,decoded=0;
  try{
   check(getComputedStyle(q('boardtools')).position==='absolute','Formatmall');
   const ctx=new OfflineAudioContext(1,1,24000);
   const get=async u=>{let r=await fetch(u);if(r.status>=500){await new Promise(done=>setTimeout(done,700));r=await fetch(u,{cache:'reload'})}if(!r.ok)throw Error(u+' '+r.status);return r.arrayBuffer()};
   for(const [i,x] of clues.entries()){
    const name=number(x);open(i,true);count++;
    check(q('readingtext').textContent.length>10&&!/fältbok|\\n/i.test(q('panel').innerText),name+' text');
    check(!q('help').hidden,name+' ledtrådar');
    q('help').click();q('help').click();
    check(q('hintstack').children.length===2&&x.hints[0]!==x.hints[1],name+' två steg');hints+=q('hintstack').children.length;
    if(i===55)check(!q('extra').hidden&&q('detail').src.includes('r46/korsnabb'),'20L fågel');
    if(i===72){
     const layer=q('panel').querySelector('.scope46 svg'),btns=q('panel').querySelectorAll('.scopeTools46 button');
     const section=layer.querySelector('.section'),lens=layer.querySelector('clipPath circle');
     for(let j=0;j<3;j++){
      btns[1].click();check(+section.getAttribute('opacity')===1&&+lens.getAttribute('r')===520&&layer.querySelectorAll('.particle[transform]').length===24,'69V snitt '+j);
      btns[2].click();check(+lens.getAttribute('r')===4&&+section.getAttribute('opacity')===0&&btns[0].textContent==='Pausa','69V start '+j);
      btns[0].click();check(btns[0].textContent==='Spela','69V paus '+j)
     }
    }
    if(isMath(x)){
     for(let v=0;v<96;v++){const a=WinterMath.make(i,v);check(a.hints.length===2&&Number.isInteger(a.n)&&a.n>=0&&WinterMath.next(i,a).n!==a.n,name+' räknefall '+v);if(i===55){
       const svg=decodeURIComponent(a.img),cones=(svg.match(/data-cone=/g)||[]).length,lost=(svg.match(/data-wing=/g)||[]).length;
       check(cones===3+Math.floor(v/6)%4&&lost===2+Math.floor(v/24)%4&&a.n===cones*(3+v%6)-lost,'20L bild '+v)
      }maths++}
    }
    const path=q('narration').getAttribute('src');sounds.add(path);
    jobs.push([name+' ljud',async()=>{const clip=await ctx.decodeAudioData(await get(path));check(clip.duration>3&&((gates.has(x)||isMath(x))||(x.questionAt>0&&x.questionAt<clip.duration)),name+' speltid');decoded++}]);
    for(const el of [q('preview'),...(!q('extra').hidden?[q('detail')]:[])])assets.add(el.src);
    if(gates.has(x)){
     q('game-start').click();const dlg=document.querySelector('dialog[open]');check(dlg,name+' start');
     if(dlg){games++;
     if(i===39){
      const zoom=dlg.querySelector('.birdZoom');
      check(dlg.querySelectorAll('.birdPick').length===3&&zoom,'11V tre val och förstoring');
      check(getComputedStyle(dlg.querySelector('.birdPick img')).objectFit==='contain','11V hela bilden');zoom?.click();const view=document.querySelector('#birdView47[open]');
      check(view?.querySelector('img')&&!dlg.querySelector('.birdPick:disabled'),'11V förstoring utan svar');
      view?.close()
     }
     if(i===58)check(dlg.querySelectorAll('.road .lane').length===2&&!dlg.querySelector('.road .bank')&&dlg.querySelectorAll('.lane i svg').length===4&&dlg.querySelector('.roadPause')&&dlg.querySelector('.ot #ot50fur'),'59L första vägsträckan');
     if(i===68)check(dlg.querySelectorAll('[data-hpos]').length===23&&dlg.querySelector('#jround')?.textContent.startsWith('Bana 1 av 5')&&dlg.querySelector('.h49roll'),'65V fem banor och tärning');
     if(i===74)check(dlg.querySelectorAll('[role="meter"]').length===3&&dlg.querySelector('.gcMark')&&dlg.querySelector('.gcField')&&dlg.querySelectorAll('.gcRoost').length===3&&dlg.querySelector('#jround')?.textContent==='Dygn 1 av 5','71V fri flygning, tre kvistar och fem dygn');
     if(i===69)check(dlg.querySelector('.jumpInfo strong')?.textContent==='0'&&dlg.querySelector('.jumpWind .now small')?.textContent==='Nu','66L aktuell vind');
     if(i===2){
      const animals=new Set();
      for(let j=0;j<3;j++){
       for(const el of dlg.querySelectorAll('img[src]'))assets.add(el.src);
       for(const key of Array.from(dlg.querySelectorAll('[data-animal]'),el=>el.dataset.animal)){
        animals.add(key);dlg.querySelector('[data-animal="'+key+'"]').click();dlg.querySelector('[data-track="'+key+'"]').click()
       }
       check(dlg.innerText.includes(((j+1)*4)+' av 12 par'),'41L parräknare '+(j+1));
       dlg.querySelector('[data-next]').click()
      }
      check(animals.size===10&&dlg.querySelector('[data-right]'),'41L tre omgångar')
     }
     for(const im of dlg.querySelectorAll('img[src]'))assets.add(im.src);dlg.close()}
     window.winterGames.hide()
    }
   }
   closeClue();
   for(let [k,c] of cells)check(new Set(c.members.map(i=>clues[i].a[coords(clues[i]).indexOf(k)])).size===1,'Korsning '+k);
   line(count+' uppgifter · '+hints+' ledtrådar · '+games+' spelstarter · '+maths+' räknefall');
   check(games===17&&count===78&&hints===156&&sounds.size===78&&maths===864,'Antal');
   const engine=WinterArcadeEngine,flight=engine.make('forest',1);
   const h=[220,0], [hx,hy]=engine.hawk(h,0);h[1]=flight.y-hy;flight.x=hx;
   flight.p={...flight.p,hawks:[h],obstacles:[]};
   check(engine.touchHawk(flight,h,0,0)&&engine.touchHawk(flight,h,45,0)&&!engine.touchHawk(flight,h,0,124),'36V bildkontakt');
   engine.step(flight,{},0);engine.step(flight,{},0);check(flight.life===2&&flight.inv>0,'36V träff och skydd');
   let cleared=0;
   for(const [mode,level,path] of [["water",0,"uuuudddduuuuuuudddd.uuuuuuuuuuddduuuuuuuuudddduuuuuuuuuudddduuuuuuuuuudddduuuuuuudddddduuuuuuddddddd.duduuu"],["water",1,"uuuuudddduuuuuuuuddddduuuuuuuuuuddd.uuuuuuuuuuudddddudddduu.uuuuuuuuuuuuuuddddududdu.uuuuuuuuddd..uuuuuuuuddddduuuuuuuuuuuddddududduuuduudddduudd.duuuddddu.uu"],["water",2,"uudddduuuuuuuuuddddddudduuuuuuuuuuuuuudddduudddduuuuuuuuuuddduuuuuuuddd.udddduuuuuuuuuuuuddduuuuuuuddduuuuuddddduuuuddduuuuuuuuuuuuddd.uddd...uuuuuuuuddduuudddduuduuuuuudddduu"],["water",3,"uuuuuddduuuuddddddduuuuuuuuuuuuuuuddd.uddd.u.uuudd.uuuuuuuuuuuddduuddddduuuuddu.uuuuuuuuuuudddduudddduuuuudduuuuuuuuuuuddd.ddudduuuudd.uuuuuuuuuuddduuuuuuuuuudddduu.uuuudddd.uu"],["water",4,"uuuuudddudddudduuuududuuuuuuuuddduuddddduuuuduuuuuuuuuudd.dddudduuudduuuuuuuuuuuuddddududduuududuuuuuuuuuudddduddudduuuduuuuuuuuuuuddduuuuuuuuuuuuddduuddd.uuu"],["forest",0,"rrrrrur..lllllllrrurr...l.r......u....lr......rur.....u..............u...................ur"],["forest",1,"rrrrrru........lll.rrr...u......u..............lllllllrrurrrlrur.............u.............llurr...........ll.l.rrr.....u.........u................ur"],["forest",2,"rrrrrur........u.......u.............u........lllllullr.rur.rrru..........ul..r..........u...........u.................ul..r........lur.........lulllrrr"]]){
     const run=engine.make(mode,level);
     for(const letter of path){
      const key=({r:'right',l:'left',u:'up',d:'down'})[letter];
      for(let j=0;j<12;j++)engine.step(run,key?{[key]:true}:{},1/60);
     }
     if(run.won||run.nextLevel)cleared++;else errors.push(mode+' bana '+(level+1)+' '+run.reason)
   }
   line('41L · 10 arter i 3 omgångar. Strömstare och nötväcka · '+cleared+' av 8 banor klarade.');
   for(const url of ["assets/r46/crow.jpg","assets/r46/otter.jpg","assets/r45/a0.jpg","assets/r45/a1.jpg","assets/r45/a2.jpg","assets/r45/a3.jpg","assets/r45/b0.jpg","assets/r45/b1.jpg","assets/r45/b2.jpg","assets/r45/b3.jpg","assets/r45/c0.jpg","assets/r45/c1.jpg","assets/r45/c2.jpg","assets/r45/c3.jpg","assets/r45/d0.jpg","assets/r45/d1.jpg","assets/r45/d2.jpg","assets/r45/e0.jpg","assets/r45/e1.jpg","assets/r45/e2.jpg","assets/r45/e3.jpg","assets/r45/f0.jpg","assets/r45/f1.jpg","assets/r45/f2.jpg","assets/r45/f3.jpg","assets/r45/g0.jpg","assets/r45/g1.jpg","assets/r45/g2.jpg","assets/r45/g3.jpg","assets/r45/g4.jpg","assets/r45/g5.jpg","assets/r45/g6.jpg","assets/r45/g7.jpg","assets/r45/g8.jpg","assets/r45/h0.jpg","assets/r45/h1.jpg","assets/r45/h2.jpg","assets/r45/h3.jpg","assets/r45/h4.jpg","assets/r45/h5.jpg","assets/r45/h6.jpg","assets/r45/h7.jpg","assets/r45/h8.jpg","assets/r45/i0.jpg","assets/r45/i1.jpg","assets/r45/i2.jpg","assets/r45/i3.jpg","assets/r45/j0.jpg","assets/r45/j1.jpg","assets/r45/j2.jpg","assets/r45/j3.jpg","assets/r45/d3n.jpg"])assets.add(new URL(url,location.href).href);
   jobs.push(['Vinterfolk',async()=>check((await ctx.decodeAudioData(await get('audio/winter-r10/vinterfolk-tre-teman.mp3?v=13b'))).duration>=783,'Vinterfolk')]);
   for(const img of assets)jobs.push([img.slice(0,70),async()=>{let el=new Image();el.src=img;await el.decode();images++}]);
   for(let i=0;i<3;i++)jobs.push(['Musik '+(i+1),async()=>{let b=await new Blob(await Promise.all(['aa','ab'].map(s=>get('assets/r45/part'+i+s)))).arrayBuffer();check((await ctx.decodeAudioData(b)).duration>=[145,141,116][i],'Musik '+i)}]);
   jobs.push(['Prassel',async()=>check((await ctx.decodeAudioData(await get('assets/r45/m3.mp3'))).duration>1,'Effekt')]);
   const progress=document.createElement("p");log.append(progress);let n=0;const total=jobs.length;
   await Promise.all(Array.from({length:5},async()=>{while(jobs.length){const [id,f]=jobs.shift();try{await f()}catch(e){errors.push(id+' · '+e.message)}progress.textContent=++n+' av '+total+' medieprov'}}));
   line(decoded+' uppläsningar och '+images+' bilder avkodade. Fyra musikstycken och prasselljud testade.');
  }catch(e){errors.push(e.message)}
  line(errors.length?'Avvikelser '+errors.length:'Alla kontroller godkända');errors.forEach(line);
  const link=document.createElement('a');link.href='./?v=50a';link.textContent='Öppna krysset';log.append(link)
 })()
}
