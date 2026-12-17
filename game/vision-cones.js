// Saturated crimson vision cones with a dark outline, raycast
// against stall and crate occluders. The polygon the renderer
// fills is the exact region detection tests, notch for notch.
const CONE_RANGE = 168;
const CONE_HALF_ANGLE = 0.46;
function rayHit(ox, oy, angle, occluders) {
  const dx = Math.cos(angle), dy = Math.sin(angle);
  let best = CONE_RANGE;
  for (const r of occluders) {
    // Slab test against the occluder rectangle.
    let t0 = 0, t1 = best;
    for (const [o, d, lo, hi] of [[ox, dx, r.x, r.x + r.w], [oy, dy, r.y, r.y + r.h]]) {
      if (Math.abs(d) < 1e-9) { if (o < lo || o > hi) { t0 = 1; t1 = 0; break; } }
      else {
        let ta = (lo - o) / d, tb = (hi - o) / d;
        if (ta > tb) [ta, tb] = [tb, ta];
        t0 = Math.max(t0, ta); t1 = Math.min(t1, tb);
        if (t0 > t1) break;
      }
    }
    if (t0 <= t1 && t0 > 4 && t0 < best) best = t0;
  }
  return best;
}
function conePolygon(w, occluders) {
  const pts = [{ x: w.x, y: w.y }];
  for (let i = 0; i <= 24; i++) {
    const a = w.angle - CONE_HALF_ANGLE + (2 * CONE_HALF_ANGLE * i) / 24;
    const d = rayHit(w.x, w.y, a, occluders);
    pts.push({ x: w.x + Math.cos(a) * d, y: w.y + Math.sin(a) * d });
  }
  return pts;
}
function seenBy(w, x, y, occluders) {
  const dx = x - w.x, dy = y - w.y;
  const dist = Math.hypot(dx, dy);
  if (dist > CONE_RANGE) return 0;
  let da = Math.atan2(dy, dx) - w.angle;
  while (da > Math.PI) da -= 2 * Math.PI;
  while (da < -Math.PI) da += 2 * Math.PI;
  if (Math.abs(da) > CONE_HALF_ANGLE) return 0;
  if (rayHit(w.x, w.y, Math.atan2(dy, dx), occluders) < dist - 2) return 0;
  return 1 - dist / CONE_RANGE;
}
if (typeof module !== 'undefined') {
  module.exports = { CONE_RANGE, CONE_HALF_ANGLE, rayHit, conePolygon, seenBy };
}
