let enabled = false;
let ctx = null;
const listeners = new Set();
export const isSoundOn = () => enabled;
export function onSoundChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }
export function setSound(v) {
  enabled = v;
  try { localStorage.setItem("sejjwal-sound", v ? "1" : "0"); } catch {}
  listeners.forEach((fn) => fn(v));
}
export function loadSoundPref() {
  try { enabled = localStorage.getItem("sejjwal-sound") === "1"; } catch {}
  return enabled;
}
export function beep(freq = 620, dur = 0.04, vol = 0.025, type = "square") {
  if (!enabled || typeof window === "undefined") return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type; o.frequency.value = freq; g.gain.value = vol;
    o.connect(g); g.connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + dur);
  } catch {}
}
