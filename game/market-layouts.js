// Market geometry in scene coordinates (704x460). Stalls, crates
// and the fountain are occluders: vision cones are raycast-clipped
// against them, so a notch in a crimson cone is genuinely safe.
const OCCLUDERS = [
  { x: 28, y: 118, w: 150, h: 86, kind: 'tulip stall' },
  { x: 512, y: 104, w: 164, h: 92, kind: 'rose stall' },
  { x: 452, y: 286, w: 118, h: 70, kind: 'crate stack' },
  { x: 66, y: 318, w: 128, h: 66, kind: 'flower cart' },
  { x: 300, y: 196, w: 104, h: 62, kind: 'fountain' },
];
const BROOCH = { x: 352, y: 176 };
const EXIT = { x: 656, y: 392, w: 40, h: 58 };
const CAT_START = { x: 118, y: 286 };
const PATROLS = [
  [{ x: 250, y: 150 }, { x: 470, y: 150 }, { x: 470, y: 300 }, { x: 250, y: 300 }],
  [{ x: 560, y: 250 }, { x: 560, y: 380 }, { x: 420, y: 380 }],
  [{ x: 180, y: 380 }, { x: 180, y: 250 }, { x: 320, y: 380 }],
  [{ x: 620, y: 150 }, { x: 620, y: 300 }, { x: 500, y: 300 }],
];
function insideRect(x, y, r, pad = 0) {
  return x >= r.x - pad && x <= r.x + r.w + pad && y >= r.y - pad && y <= r.y + r.h + pad;
}
function blocked(x, y) {
  return OCCLUDERS.some(r => r.kind !== 'fountain' && insideRect(x, y, r, 4));
}
if (typeof module !== 'undefined') {
  module.exports = { OCCLUDERS, BROOCH, EXIT, CAT_START, PATROLS, insideRect, blocked };
}
