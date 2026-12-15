"use strict";
(()=>{
 const dock=document.getElementById("winter-game"), heading=document.getElementById("game-heading"), intro=document.getElementById("game-intro"), board=document.getElementById("game-board"), launch=document.getElementById("game-start"), pad=document.getElementById("game-pad"), note=document.getElementById("game-note");
 const directions={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]," ":[0,0]};
 const games={
  "NÖTVÄCKA":{title:"Göm vinterförrådet",desc:"Ta med ett frö i taget till en gömma. När tre gömmor är fyllda, ta dig hem. Håll dig undan sparvhökens öppna stråk; i en gran kan du vänta.",map:["S..#..C",".#...#.","..F.E..",".#..#C.","F..G..F","..C.#..","G...F.."],patrol:[[4,2],[5,2],[6,2],[6,3],[6,4],[5,4],[4,4],[3,4],[3,3],[3,2],[4,2],[4,1]]},
  "STRÖMSTARE":{title:"Under isranden",desc:"Hitta tre larver och ta dig tillbaka till startstenen. Strömpilarna flyttar dig ett steg om du hamnar i deras fåra. Vila på en sten för att få tillbaka luft.",map:["S.~..~L",".~>B~>.","..~.L~.","B#>~~#.","~L.~B..",".~#..>~","..B.~.."]}
 };
 const icon={S:"⌂","#":"",G:"♠",F:"●",C:"◌",E:"",L:"◒",B:"◉",">":"›","~":"≈",".":""};
 const words={S:"start",G:"skyddande gran",F:"frö",C:"gömma",E:"öppen mark",L:"larv",B:"sten att vila på",">":"ström åt höger","~":"strömmande vatten",".":"fri väg","#":"hinder"};
 let key,state,win;
 function draw(){
  if(!state)return;
  const g=games[key], h=g.patrol?.[state.turn%g.patrol.length];
  const frag=document.createDocumentFragment(), f=state.map.flat();
  f.forEach((v,i)=>{const a=document.createElement("span"), x=i%7,y=Math.floor(i/7);a.className="game-tile";a.dataset.kind=v;
   const player=x===state.x&&y===state.y, hawk=h&&h[0]===x&&h[1]===y&&!player;
   if(player)a.classList.add("player");if(hawk)a.classList.add("hawk");
   a.textContent=player?"◆":hawk?"✦":icon[v]??"";a.dataset.cell=words[v]??"fylld gömma";frag.append(a);
  });board.replaceChildren(frag);
  const x=state.x,y=state.y, near=Object.entries(directions).filter(([k])=>k!==" ").map(([k,[dx,dy]])=>({ArrowLeft:"vänster",ArrowRight:"höger",ArrowUp:"upp",ArrowDown:"ned"}[k]+": "+(words[state.map[y+dy]?.[x+dx]]??"ytterkant"))).join(", ");
  note.textContent=state.done?state.message:(g.patrol?state.count+"/3 gömmor"+(state.carry?" · Ett frö i näbben":""):state.count+"/3 larver · Luft "+state.life+"/7")+" · Rad "+(y+1)+", kolumn "+(x+1)+". "+near+".";
  launch.textContent=state.done?(state.success?"Spela igen":"Försök igen"):"Börja om";
 }
 function start(){if(!games[key])return;state={x:0,y:0,map:games[key].map.map(x=>[...x]),turn:0,count:0,carry:false,life:7,done:false};board.hidden=pad.hidden=false;draw();board.focus();}
 function finish(ok,message){state.done=true;state.success=ok;state.message=message;if(ok)win(key);draw();launch.focus();}
 function move([dx,dy]){
  if(!state||state.done)return;
  const g=games[key],m=state.map;let x=state.x+dx,y=state.y+dy,v=m[y]?.[x];if(!v||v==="#")return;
  state.turn++;
  if(!g.patrol&&v===">"&&m[y][x+1]&&m[y][x+1]!=="#"){x++;v=m[y][x];}
  state.x=x;state.y=y;
  if(g.patrol){
   const h=g.patrol[state.turn%g.patrol.length];
   if(v!=="G"&&v!=="S"&&h[0]===x&&h[1]===y){finish(false,"Sparvhöken såg dig. Prova att ta skydd eller välj en annan väg.");return;}
   if(v==="F"&&!state.carry){state.carry=true;m[y][x]="."}
   if(v==="C"&&state.carry){state.carry=false;state.count++;m[y][x]="◉";}
  }else{
   if(v==="S"||v==="B")state.life=7;else if(dx||dy)state.life--;
   if(state.life<=0){finish(false,"Du hann inte tillbaka till en sten. Planera ett kortare dyk.");return;}
   if(v==="L"){state.count++;m[y][x]="~"}
  }
  if(x===0&&y===0&&state.count===3){finish(true,"Klar! Ordet är "+key.toLocaleLowerCase("sv")+". Skriv in det själv i rutorna.");return;}
  draw();
 }
 launch.onclick=start;
 board.addEventListener("keydown",ev=>{if(!directions[ev.key])return;ev.preventDefault();move(directions[ev.key])});
 pad.querySelectorAll("button").forEach(b=>b.onclick=()=>move(directions[b.dataset.dir]));
 window.winterGames={show(k,already,onWin){if(k===key&&!dock.hidden)return;key=games[k]?k:null;state=null;win=onWin;dock.hidden=!key;if(!key)return;
  heading.textContent=games[k].title;intro.textContent=games[k].desc;board.hidden=pad.hidden=true;launch.textContent="Spela";note.textContent=already?"Spelet är klarat. Skriv ordet: "+k.toLocaleLowerCase("sv")+".":"";
 },hide(){key=null;state=null;dock.hidden=true;},has:k=>Boolean(games[k])};
})();
