// Patrols with tells, plus memory: a warden who nearly saw the
// cat remembers the aisle and hunts the wrong one, route changed.
function makeWardens(level) {
  return PATROLS.map((route, i) => ({
    kind: WARDEN_KINDS[(i + level.marketIndex) % 4 === 0 ? i : i],
    route, leg: 0, x: route[0].x, y: route[0].y,
    angle: 0, pause: 0, memory: null, state: 'patrol',
    speed: 34 + i * 5 + level.sunIndex * 1.5,
  }));
}
function stepWarden(w, dt, noise) {
  if (noise && Math.hypot(noise.x - w.x, noise.y - w.y) < 260) {
    w.angle = Math.atan2(noise.y - w.y, noise.x - w.x);
    w.state = 'turns to noise';
    return;
  }
  const target = w.memory || w.route[w.leg];
  const dx = target.x - w.x, dy = target.y - w.y;
  const dist = Math.hypot(dx, dy);
  if (dist < 6) {
    if (w.memory) { w.memory = null; w.state = 'hunts wrong aisle'; }
    w.leg = (w.leg + 1) % w.route.length;
    w.pause = 0.9; // the tell: a readable pause at each corner
    return;
  }
  if (w.pause > 0) { w.pause -= dt; w.state = w.kind.timer; return; }
  w.state = 'patrol';
  w.angle = Math.atan2(dy, dx);
  w.x += (dx / dist) * w.speed * dt;
  w.y += (dy / dist) * w.speed * dt;
}
function rememberNearMiss(wardens, cat) {
  const rosa = wardens[0];
  rosa.memory = { x: cat.x < 352 ? 560 : 160, y: cat.y };
  rosa.state = 'remembers · route changed';
}
if (typeof module !== 'undefined') {
  module.exports = { makeWardens, stepWarden, rememberNearMiss };
}
