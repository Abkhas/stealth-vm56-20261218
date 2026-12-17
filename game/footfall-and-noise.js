// Footfall surfaces: petals mask steps, cobbles click, the
// fountain rim rings. Dashing is loud on every surface.
function surfaceAt(x, y) {
  if (x > 300 && x < 404 && y > 196 && y < 258) return ['fountain rim', 4];
  if (y > 330) return ['petals mask steps', 0];
  if (x > 240 && x < 480) return ['cobbles click', 2];
  return ['boards creak', 1];
}
function noiseOf(state) {
  if (!state.moving) return 0;
  const [, base] = surfaceAt(state.cat.x, state.cat.y);
  return base + (state.dashing ? 4 : 0);
}
if (typeof module !== 'undefined') module.exports = { surfaceAt, noiseOf };
