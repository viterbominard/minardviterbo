// A small "tick" made in code with the Web Audio API — no audio files.
// A tiny burst of filtered noise gives the click, a short falling tone gives it body.

const KEY = "sound";
let ctx: AudioContext | null = null;

export function isMuted(): boolean {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) return saved === "off";
  } catch {}
  // Off by default for people who ask their system for less motion.
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function setMuted(muted: boolean) {
  try {
    localStorage.setItem(KEY, muted ? "off" : "on");
  } catch {}
  window.dispatchEvent(new Event("soundchange"));
}

export function playTick() {
  if (typeof window === "undefined" || isMuted()) return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    const t = ctx.currentTime;

    // 1. Click: 12 ms of noise, high-passed so it sounds crisp, not hissy.
    const len = Math.floor(ctx.sampleRate * 0.012);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 4;
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 2400;
    const ng = ctx.createGain();
    ng.gain.value = 0.18;
    noise.connect(hp).connect(ng).connect(ctx.destination);
    noise.start(t);

    // 2. Body: a quick falling tone, gone in 60 ms.
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(1500, t);
    osc.frequency.exponentialRampToValueAtTime(520, t + 0.05);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.0001, t);
    og.gain.exponentialRampToValueAtTime(0.09, t + 0.003);
    og.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
    osc.connect(og).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.07);
  } catch {
    // Audio is a nice-to-have; never break a click over it.
  }
}
