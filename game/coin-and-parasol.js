// Two verb tools with printed prices: a tossed coin clatters a
// warden around (3 charges), a shaken parasol makes instant shade
// anywhere at seen +84%, noise 5 (2 charges).
function tossCoin(state, x, y) {
  if (state.coins <= 0) return null;
  state.coins -= 1;
  state.noise = { x, y, until: state.t + 1.6 };
  state.sound = 'coin clatter';
  return state.noise;
}
function shakeParasol(state) {
  if (state.parasols <= 0) return false;
  state.parasols -= 1;
  state.parasolUntil = state.t + 4;
  state.wary = Math.min(99, state.wary + PARASOL_SEEN * 0.35);
  state.noise = { x: state.cat.x, y: state.cat.y, until: state.t + 1.2 };
  state.sound = 'parasol snap';
  return true;
}
if (typeof module !== 'undefined') module.exports = { tossCoin, shakeParasol };
