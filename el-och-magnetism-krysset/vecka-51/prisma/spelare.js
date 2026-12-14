(() => {
  const files = {}/*FILES*/;
  const panel = document.querySelector("aside");
  const controls = document.createElement("div");
  controls.innerHTML = '<button type="button" class="listen"></button><small role="status"></small>';
  const [toggle, notice] = controls.children;
  const style = document.createElement("style");
  style.textContent = `
    .listen {display:inline-flex;align-items:center;gap:.55rem;min-height:44px;
      padding:.5rem .85rem;border-radius:2rem;color:#102321;background:#ffda83;
      font:600 .94rem system-ui;cursor:pointer;margin:.35rem 0}
    .listen:focus-visible {outline:3px solid white;outline-offset:3px}
    .listen+small {display:block}
    @media print {.listen {display:none}}
  `;
  document.head.append(style);
  const narrow = matchMedia("(max-width: 820px)");
  function place() {
    if (narrow.matches) $("active").after(controls);
    else panel.prepend(controls);
  }
  place();
  narrow.addEventListener("change",place);
  let clip, selected;
  function paint() {
    const playing = clip && !clip.paused;
    const label = playing ? "Pausa" : clip && clip.currentTime>0 ? "Fortsätt" : "Lyssna";
    toggle.textContent = (playing ? "Ⅱ " : "▶ ") + label + " · " + heading(active);
    toggle.setAttribute("aria-label",label+" på ledtråd "+heading(active));
  }
  function stop() {
    const old = clip;
    clip = null;
    if (old) { old.pause(); old.removeAttribute("src"); old.load(); }
    notice.textContent = "";
    paint();
  }
  function sync() {
    if (selected !== active) { selected = active; stop(); }
  }
  new MutationObserver(sync).observe($("active"),{childList:true});
  sync();
  toggle.onclick = () => {
    sync();
    if (clip && !clip.paused) { clip.pause(); paint(); return; }
    const audio = clip || new Audio("ljud/"+files[active.d+active.n]);
    clip = audio;
    notice.textContent = "";
    function fail() {
      if (clip !== audio) return;
      stop();
      notice.textContent = "Det gick inte att spela upp frågan. Försök igen.";
    }
    audio.onerror = fail;
    audio.onended = () => { if (clip === audio) stop(); };
    audio.onpause = audio.onplay = paint;
    audio.play().catch(fail);
    paint();
  };
  window.addEventListener("pagehide",stop);
})();
