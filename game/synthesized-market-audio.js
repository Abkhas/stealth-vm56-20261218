// Synthesized market audio, no files: hum pitch rises with wary,
// key jingle warns of Rosa, coin and parasol have their own snaps.
// Every sound also prints an on-screen label for silent play.
let audioCtx = null;
function ensureAudio() {
  if (!audioCtx && typeof AudioContext !== 'undefined') {
    audioCtx = new AudioContext();
  }
  return audioCtx;
}
function blip(freq, dur, type = 'sine', gain = 0.05) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
  o.connect(g).connect(ctx.destination);
  o.start(); o.stop(ctx.currentTime + dur);
}
function playSound(name, wary) {
  if (name === 'coin clatter') { blip(1900, 0.12, 'square', 0.03); blip(2400, 0.1, 'square', 0.02); }
  else if (name === 'parasol snap') blip(520, 0.18, 'triangle', 0.06);
  else if (name === 'brooch chime') { blip(1320, 0.3); blip(1760, 0.35); }
  else if (name === 'market bell') blip(880, 0.4, 'triangle', 0.05);
  else blip(180 + wary * 3, 0.25, 'sine', 0.015);
}
if (typeof module !== 'undefined') module.exports = { playSound };
