/* Frivillig rapportering. Inga svar, namn eller hemligheter skickas med. */
(() => {
  const block=document.getElementById("progress-pilot");
  const cfg=window.VINTERSPAR_PROGRESS;
  if(!block||!cfg?.intake||cfg.mode!=="demo"||location.origin!==cfg.playerOrigin)return;
  const u=new URL(cfg.intake);
  if(u.protocol!=="https:"||u.pathname!=="/v1/progress")return;
  block.hidden=false;
  const form=document.getElementById("progress-form"),code=document.getElementById("progress-code"),status=document.getElementById("progress-status");
  let cap="", timer, revision=0, last="";
  const stop=()=>{clearTimeout(timer);cap="";last="";status.textContent="Resultaten sparas bara här.";};
  document.getElementById("progress-stop").onclick=()=>{stop();code.value="";};
  window.vinterProgressChanged=(filled,approved)=>{
    if(!cap)return;
    const value=filled+":"+approved;if(value===last)return;
    clearTimeout(timer);timer=setTimeout(async()=>{
      if(!cap)return;const used=cap, seq=revision=Math.max(Date.now(),revision+1);
      try{
        const r=await fetch(u,{method:"POST",headers:{Authorization:"Bearer "+used,"Content-Type":"application/json"},body:JSON.stringify({filled,approved,revision:seq}),credentials:"omit",referrerPolicy:"no-referrer",redirect:"error",cache:"no-store"});
        if(used!==cap||seq!==revision)return;
        if(r.ok){last=value;status.textContent="Testframstegen är skickade.";}
        else if(r.status===401){stop();status.textContent="Testkoden var ogiltig eller har gått ut. Rutorna är kvar.";}
        else status.textContent="Testframstegen kunde inte skickas. Rutorna är kvar.";
      }catch{if(used===cap)status.textContent="Ingen kontakt med testmottagaren. Rutorna är kvar.";}
    },550);
  };
  form.addEventListener("submit",e=>{
    e.preventDefault();
    const entered=code.value.trim();
    if(!/^[a-f0-9]{48}$/.test(entered)){status.textContent="Kontrollera testkoden.";return;}
    cap=entered;code.value="";last="";status.textContent="Ansluter testkoden …";window.dispatchEvent(new Event("vinter-progress-ready"));
  });
})();
