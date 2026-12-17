// Input and the frame loop. Keyboard and mouse, no network.
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
let state = makeState(163);
state.wary = 76; state.peak = 76; state.nearMiss = true; state.t = 31;
const keys = {};
let lastSound = '';
addEventListener('keydown', e => {
  keys[e.key.toLowerCase()] = true;
  if (e.key === ' ') { e.preventDefault(); waitToll(state); }
  if (e.key.toLowerCase() === 'f') shakeParasol(state);
  if (e.key.toLowerCase() === 'q') tossCoin(state, state.cat.x + 120, state.cat.y - 40);
  if (e.key.toLowerCase() === 'r') state = makeState(state.level.index);
  if (e.key.toLowerCase() === 'n' && (state.escaped || state.caught)) {
    state = makeState((state.level.index + 1) % CAMPAIGN.levels);
  }
});
addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
canvas.addEventListener('click', e => {
  const r = canvas.getBoundingClientRect();
  const x = (e.clientX - r.left) * 1024 / r.width - 12;
  const y = (e.clientY - r.top) * 640 / r.height - 72;
  tossCoin(state, x, y);
});
let prev = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - prev) / 1000);
  prev = now;
  const input = {
    dx: (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0),
    dy: (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0),
    dash: !!keys.shift, lift: !!keys.e,
  };
  stepState(state, input, dt);
  if (state.sound !== lastSound) { playSound(state.sound, state.wary); lastSound = state.sound; }
  drawChrome(ctx, state);
  drawScene(ctx, state, 12, 72);
  ctx.save(); ctx.translate(12, 72);
  state.wardens.forEach((w, i) => drawWarden(ctx, w, i));
  drawCat(ctx, state);
  if (state.noise) {
    ctx.strokeStyle = '#f7b500'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(state.noise.x, state.noise.y, 18, 0, 7); ctx.stroke();
    ctx.fillStyle = '#1d3557'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('♪ coin clatter', state.noise.x, state.noise.y - 26);
  }
  ctx.restore();
  // Headline redrawn over scene edge, then sound label.
  ctx.fillStyle = 'rgba(20,24,60,.9)'; rr(ctx, 24, 496, 210, 24, 12); ctx.fill();
  ctx.fillStyle = '#cdeffb'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText(`♪ ${state.sound} · ${surfaceAt(state.cat.x, state.cat.y)[0]}`, 36, 512);
  if (state.caught || state.escaped) {
    ctx.fillStyle = 'rgba(20,24,60,.88)'; rr(ctx, 262, 250, 500, 130, 16); ctx.fill();
    ctx.fillStyle = '#ffd60a'; ctx.font = 'bold 34px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(state.caught ? 'SEEN AT NOON' : `UNSEEN · GRADE ${gradeRun(state)}`, 512, 302);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 16px sans-serif';
    const med = medalsRun(state).map((m, i) => `${m ? '★' : '☆'} ${['unseen', 'under par', 'no toll'][i]}`).join('   ');
    ctx.fillText(med, 512, 334);
    ctx.font = '14px sans-serif';
    ctx.fillText('R retry · N next of 384', 512, 360);
    ctx.textAlign = 'left';
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
