// The indigo shade patch drifts as the sun turns. It holds over
// the brooch lane for a printed window, slides away, then returns
// — the forecast cards price that rhythm before you move.
function shadeAt(level, t) {
  const cycle = 14;
  const phase = (t % cycle) / cycle;
  const sway = Math.sin(phase * Math.PI * 2);
  return {
    x: 330 + sway * 120 * level.sun.shadeDrift * 2.2,
    y: 268 + Math.cos(phase * Math.PI * 2) * 34,
    rx: 150, ry: 74,
    holdLeft: Math.max(0, level.sun.shadeHold - (t % cycle)),
  };
}
function shadeCovers(shade, x, y) {
  const dx = (x - shade.x) / shade.rx, dy = (y - shade.y) / shade.ry;
  return dx * dx + dy * dy <= 1;
}
if (typeof module !== 'undefined') module.exports = { shadeAt, shadeCovers };
