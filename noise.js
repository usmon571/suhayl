// Brown noise for concentration, made in the browser. Computers show a bar that can be dragged anywhere, phones a button in the header.
// It goes quiet by itself while a recording plays or the learner's voice is being recorded.
const noise = { on: false, busy: false, ctx: null, gain: null, src: null, timer: null, volume: .6 };

// Deep and soft: rumble from 12 Hz up, the hiss above 800 Hz rolled off twice as fast. Left and right differ, which makes it wide.
function brownBuffer(ctx) {
  const rate = ctx.sampleRate, fade = rate, n = rate * 20, buffer = ctx.createBuffer(2, n, rate), sides = [0, 1].map(c => buffer.getChannelData(c));
  const deep = Math.exp(-2 * Math.PI * 12 / rate), soft = 1 - Math.exp(-2 * Math.PI * 800 / rate);
  let peak = 0;
  for (const out of sides) {
    const raw = new Float32Array(n + fade);
    let brown = 0, last = 0;
    for (let i = -rate; i < raw.length; i++) { brown = brown * deep + Math.random() * 2 - 1; last += soft * (brown - last); if (i >= 0) raw[i] = last; } // the first second only settles the filters
    out.set(raw.subarray(0, n));
    // The end flows into the start, so that the loop has no click
    for (let i = 0; i < fade; i++) { const x = i / fade * Math.PI / 2; out[i] = raw[i] * Math.sin(x) + raw[n + i] * Math.cos(x); }
    for (const x of out) peak = Math.max(peak, Math.abs(x));
  }
  for (const out of sides) for (let i = 0; i < n; i++) out[i] *= .9 / peak;
  return buffer;
}
const noiseBusy = () => (sound && !sound.paused && !sound.ended) || window.speechSynthesis?.speaking || talk?.rec?.state === "recording" || [...document.querySelectorAll("audio")].some(a => !a.paused);
function noiseLevel() {
  if (!noise.ctx) return;
  const busy = noise.on && !!noiseBusy();
  noise.gain.gain.setTargetAtTime(noise.on && !busy ? noise.volume ** 2 : 0, noise.ctx.currentTime, .08);
  if (busy !== noise.busy) { noise.busy = busy; drawNoise(); }
}
function toggleNoise(on = !noise.on) {
  if (on === noise.on) return;
  if (!noise.ctx) {
    const Ctx = window.AudioContext || window.webkitAudioContext; if (!Ctx) return toast("Bu brauzer fon ovozini qo‘llamaydi.");
    noise.ctx = new Ctx(); noise.gain = noise.ctx.createGain(); noise.gain.gain.value = 0; noise.gain.connect(noise.ctx.destination);
    noise.src = noise.ctx.createBufferSource(); noise.src.buffer = brownBuffer(noise.ctx); noise.src.loop = true; noise.src.connect(noise.gain); noise.src.start();
  }
  noise.on = on; clearInterval(noise.timer);
  if (noise.on) { noise.ctx.resume(); noise.timer = setInterval(noiseLevel, 150); }
  else setTimeout(() => { if (!noise.on) noise.ctx.suspend(); }, 600); // after the fade
  noiseLevel(); drawNoise();
}

/* ---------- Controls: the same parts in the bar, in the phone panel and on the settings page ---------- */
const noiseShown = () => store.get("noisebar", true) !== false;
const noiseRange = () => `<span class="nrange">${icon("quiet")}<input type="range" min="5" max="100" data-noise="volume" aria-label="Brown noise balandligi">${icon("loud")}</span>`;
const noiseButton = () => `<button class="nswitch" data-noise="toggle"></button>`;
function drawNoise() {
  const label = noise.on ? "O‘chirish" : "Yoqish", v = Math.round(noise.volume * 100);
  document.documentElement.classList.toggle("noise-on", noise.on);
  document.querySelectorAll(".nswitch").forEach(b => { b.innerHTML = `${icon(noise.on ? "pause" : "play")}<span>${label}</span>`; b.setAttribute("aria-label", `Brown noise: ${label.toLowerCase()}`); b.classList.toggle("on", noise.on); });
  document.querySelectorAll("[data-noise=volume]").forEach(i => { i.value = v; i.style.setProperty("--v", v + "%"); });
  document.querySelectorAll(".nstate").forEach(p => p.textContent = noise.busy ? "Yozuv tugaguncha jim turibdi" : noise.on ? "Yoqilgan" : "Diqqatni jamlash uchun sokin fon ovozi");
  document.querySelectorAll("[data-noise=show]").forEach(c => c.checked = noiseShown());
  $("#nbar").hidden = $("#nbtn").hidden = !noiseShown(); if (!noiseShown()) closeNoise();
  $("#nbtn").setAttribute("aria-label", `Brown noise ${noise.on ? "yoqilgan" : "o‘chirilgan"}: ovoz paneli`);
}
function closeNoise() { const p = $("#npop"); if (p.hidden) return; const inside = p.contains(document.activeElement); p.hidden = true; $("#nbtn").setAttribute("aria-expanded", false); if (inside) $("#nbtn").focus(); }
function hideNoise() {
  const was = noise.on; toggleNoise(false); store.set("noisebar", false); drawNoise();
  toast("Brown noise paneli yashirildi. Uni Sozlamalardan qaytarasiz.", "Qaytarish", () => { store.set("noisebar", true); if (was) toggleNoise(true); drawNoise(); });
}

/* The bar sits in the middle of the header until it is dragged; the place is kept as a share of the window */
function placeBar(p = store.get("noisepos", null)) {
  const bar = $("#nbar"), ok = p && Number.isFinite(p.x) && Number.isFinite(p.y);
  bar.classList.toggle("moved", !!ok); if (!ok) return bar.removeAttribute("style");
  const w = bar.offsetWidth || 320, h = bar.offsetHeight || 46;
  bar.style.left = Math.max(8, Math.min(innerWidth - w - 8, p.x * innerWidth)) + "px"; bar.style.top = Math.max(8, Math.min(innerHeight - h - 8, p.y * innerHeight)) + "px";
}
const moveBar = (x, y) => { const p = { x: x / innerWidth, y: y / innerHeight }; placeBar(p); const r = $("#nbar").getBoundingClientRect(); store.set("noisepos", { x: r.left / innerWidth, y: r.top / innerHeight }); };
const dockBar = () => { store.set("noisepos", null); placeBar(null); };

function initNoise() {
  noise.volume = Math.min(1, Math.max(.05, +store.get("noise", .6) || .6));
  $("#nbar").innerHTML = `<button class="grip" aria-label="Panelni surish: strelkalar bilan ham suriladi, Home tugmasi joyiga qaytaradi" title="Surish. Ikki marta bossangiz, joyiga qaytadi">${icon("grip")}</button>
    <span class="nnote" title="Brown noise">${icon("note")}</span>${noiseRange()}${noiseButton()}<button class="ibtn small" data-noise="hide" aria-label="Brown noise panelini yashirish" title="Yashirish">${icon("x")}</button>`;
  $("#nbtn").innerHTML = icon("note");
  $("#npop").innerHTML = `<div class="nhead"><span class="tile">${icon("note")}</span><span><strong>Brown noise</strong><small class="nstate"></small></span><button class="ibtn small" data-noise="close" aria-label="Yopish">${icon("x")}</button></div>
    ${noiseButton()}${noiseRange()}<button class="nhide" data-noise="hide">${icon("eyeoff")}Bu tugmani yashirish</button>`;
  drawNoise(); placeBar(); addEventListener("resize", () => placeBar());

  const grip = $("#nbar .grip"); let from = null;
  grip.addEventListener("pointerdown", e => { const r = $("#nbar").getBoundingClientRect(); from = { x: e.clientX - r.left, y: e.clientY - r.top, at: [e.clientX, e.clientY], moved: false }; grip.setPointerCapture(e.pointerId); });
  grip.addEventListener("pointermove", e => { if (!from) return; if (!from.moved && Math.hypot(e.clientX - from.at[0], e.clientY - from.at[1]) < 4) return; from.moved = true; moveBar(e.clientX - from.x, e.clientY - from.y); });
  ["pointerup", "pointercancel"].forEach(n => grip.addEventListener(n, () => from = null));
  grip.addEventListener("dblclick", dockBar);
  grip.addEventListener("keydown", e => {
    const step = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }[e.key], r = $("#nbar").getBoundingClientRect();
    if (e.key === "Home") { e.preventDefault(); dockBar(); } else if (step) { e.preventDefault(); moveBar(r.left + step[0], r.top + step[1]); }
  });
}
document.addEventListener("click", e => {
  const b = e.target.closest("button"), what = b?.dataset.noise;
  if (b?.id === "nbtn") { const p = $("#npop"); p.hidden ? (p.hidden = false, b.setAttribute("aria-expanded", true)) : closeNoise(); return; }
  if (what === "toggle") toggleNoise(); else if (what === "hide") hideNoise(); else if (what === "close") closeNoise();
  else if (!e.target.closest("#npop") && $("#npop")) closeNoise();
});
document.addEventListener("input", e => {
  if (e.target.dataset.noise === "volume") { noise.volume = e.target.value / 100; store.set("noise", noise.volume); noiseLevel(); drawNoise(); }
  if (e.target.dataset.noise === "show") { store.set("noisebar", e.target.checked); if (!e.target.checked) toggleNoise(false); drawNoise(); placeBar(); }
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && $("#npop")) closeNoise(); });
