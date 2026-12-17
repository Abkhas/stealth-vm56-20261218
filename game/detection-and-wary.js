// Detection and the WARY meter. Peaking at 70-99% is a near miss:
// the market stays wary, Rosa remembers, and hiding in indigo
// shade cools wary 76% to 18% in six seconds. At 100% you are seen.
const WARY_DECAY_PER_SEC = (76 - 18) / 6;
function stepWary(state, exposure, inShade, dt) {
  if (exposure > 0 && !inShade) {
    state.wary = Math.min(100, state.wary + exposure * 46 * dt);
    state.peak = Math.max(state.peak, state.wary);
  } else if (inShade) {
    state.wary = Math.max(0, state.wary - WARY_DECAY_PER_SEC * dt);
  } else {
    state.wary = Math.max(0, state.wary - 3.2 * dt);
  }
  if (state.wary >= 70 && state.wary < 100) state.nearMiss = true;
  if (state.wary >= 100) state.caught = true;
  return state;
}
function waryLabel(wary) {
  if (wary >= 100) return 'SEEN';
  if (wary >= 70) return 'NEAR MISS';
  if (wary >= 40) return 'WARY';
  if (wary >= 15) return 'CURIOUS';
  return 'CALM';
}
if (typeof module !== 'undefined') {
  module.exports = { WARY_DECAY_PER_SEC, stepWary, waryLabel };
}
