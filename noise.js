// Brown noise for concentration: made in the browser, on and off with one button in the header.
// It goes quiet by itself while a recording plays or the learner's voice is being recorded.
const noise = { on: false, ctx: null, gain: null, src: null, timer: null, volume: Math.min(1, Math.max(.05, +store.get("noise", .6) || .6)) };

function brownBuffer(ctx) {
  const rate = ctx.sampleRate, fade = rate, n = rate * 20, raw = new Float32Array(n + fade);
  let last = 0; for (let i = 0; i < raw.length; i++) raw[i] = last = (last + .02 * (Math.random() * 2 - 1)) / 1.02;
  const buffer = ctx.createBuffer(1, n, rate), out = buffer.getChannelData(0);
  out.set(raw.subarray(0, n));
  // The end flows into the start, so that the loop has no click
  for (let i = 0; i < fade; i++) { const x = i / fade * Math.PI / 2; out[i] = raw[i] * Math.sin(x) + raw[n + i] * Math.cos(x); }
  let peak = 0; for (const x of out) peak = Math.max(peak, Math.abs(x));
  for (let i = 0; i < n; i++) out[i] *= .8 / peak;
  return buffer;
}
const noiseBusy = () => (sound && !sound.paused && !sound.ended) || window.speechSynthesis?.speaking || talk?.rec?.state === "recording" || [...document.querySelectorAll("audio")].some(a => !a.paused);
function noiseLevel() { noise.gain.gain.setTargetAtTime(noise.on && !noiseBusy() ? noise.volume ** 2 : 0, noise.ctx.currentTime, .08); }

function toggleNoise() {
  if (!noise.ctx) {
    const Ctx = window.AudioContext || window.webkitAudioContext; if (!Ctx) return;
    noise.ctx = new Ctx(); noise.gain = noise.ctx.createGain(); noise.gain.gain.value = 0; noise.gain.connect(noise.ctx.destination);
    noise.src = noise.ctx.createBufferSource(); noise.src.buffer = brownBuffer(noise.ctx); noise.src.loop = true; noise.src.connect(noise.gain); noise.src.start();
  }
  noise.on = !noise.on; clearInterval(noise.timer);
  if (noise.on) { noise.ctx.resume(); noise.timer = setInterval(noiseLevel, 150); }
  else setTimeout(() => { if (!noise.on) noise.ctx.suspend(); }, 600); // after the fade
  noiseLevel(); drawNoise();
}
function drawNoise() {
  const b = $("#noise button"), name = noise.on ? "Jigarrang shovqinni o‘chirish" : "Jigarrang shovqinni yoqish (diqqatni jamlash uchun)";
  b.setAttribute("aria-pressed", noise.on); b.setAttribute("aria-label", name); b.title = name; $("#noise input").hidden = !noise.on;
}
$("#noise").innerHTML = `<input type="range" min="5" max="100" value="${Math.round(noise.volume * 100)}" aria-label="Shovqin balandligi" hidden>
  <button><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 10v4M7.5 6v12M12 3v18M16.5 7v10M21 10v4"/></svg></button>`;
drawNoise();
$("#noise button").addEventListener("click", toggleNoise);
$("#noise input").addEventListener("input", e => { noise.volume = e.target.value / 100; store.set("noise", noise.volume); noiseLevel(); });
