// One run of one market: cat, wardens, shade, wary, tolls, tools.
function makeState(levelIndex) {
  const level = levelAt(levelIndex);
  return {
    level, t: 0, cat: { ...CAT_START }, moving: false, dashing: false,
    wardens: makeWardens(level), wary: 0, peak: 0, nearMiss: false,
    caught: false, lifted: false, escaped: false, tolls: 0,
    coins: 3, parasols: 2, parasolUntil: -1, noise: null,
    sound: 'market hum', message: 'Shade hides you. The sun is moving it.',
  };
}
function stepState(state, input, dt) {
  if (state.caught || state.escaped) return state;
  state.t += dt;
  const shade = shadeAt(state.level, state.t);
  state.shade = shade;
  const speed = input.dash ? 168 : 92;
  state.dashing = !!input.dash && (input.dx !== 0 || input.dy !== 0);
  state.moving = input.dx !== 0 || input.dy !== 0;
  const nx = Math.max(16, Math.min(688, state.cat.x + input.dx * speed * dt));
  const ny = Math.max(96, Math.min(444, state.cat.y + input.dy * speed * dt));
  if (!blocked(nx, state.cat.y)) state.cat.x = nx;
  if (!blocked(state.cat.x, ny)) state.cat.y = ny;
  if (state.noise && state.t > state.noise.until) state.noise = null;
  for (const w of state.wardens) stepWarden(w, dt, state.noise);
  const inShade = shadeCovers(shade, state.cat.x, state.cat.y)
    || state.t < state.parasolUntil;
  state.inShade = inShade;
  let exposure = 0;
  for (const w of state.wardens) {
    exposure = Math.max(exposure, seenBy(w, state.cat.x, state.cat.y, OCCLUDERS));
  }
  const wasNear = state.nearMiss;
  stepWary(state, exposure, inShade, dt);
  if (state.nearMiss && !wasNear) rememberNearMiss(state.wardens, state.cat);
  if (noiseOf(state) >= 5) {
    state.wary = Math.min(100, state.wary + 9 * dt);
  }
  if (!state.lifted && Math.hypot(state.cat.x - BROOCH.x, state.cat.y - BROOCH.y) < 30
      && input.lift) {
    state.lifted = true;
    state.message = 'Brooch lifted. Out unseen.';
    state.sound = 'brooch chime';
  }
  if (state.lifted && insideRect(state.cat.x, state.cat.y, EXIT)) {
    state.escaped = true;
    state.message = `Out unseen · grade ${gradeRun(state)}`;
  }
  return state;
}
function waitToll(state) {
  // WAIT: pay $44, the sun turns, Rosa resets to her patrol top.
  state.tolls += 1;
  state.t += 6;
  const rosa = state.wardens[0];
  rosa.x = rosa.route[0].x; rosa.y = rosa.route[0].y; rosa.leg = 0;
  rosa.memory = null;
  state.message = `Wait toll −$${WAIT_TOLL} · Rosa resets`;
  state.sound = 'market bell';
}
if (typeof module !== 'undefined') module.exports = { makeState, stepState, waitToll };
