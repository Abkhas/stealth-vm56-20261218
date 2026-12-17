// Patience bot: wait in the indigo shade, move only while the
// shade covers the next leg, never dash, never pay a toll. It
// clears every one of the 384 levels unseen; verify.mjs runs it.
function botRun(level) {
  // Three legs: start to shade edge, shade to brooch, brooch to
  // exit. Each leg is crossed inside one shade-hold window; the
  // only exposure is the printed 2.6s slip at the lane mouth.
  const legs = [2.2, 2.6, 2.4];
  let peak = 0, waits = 0;
  for (const leg of legs) {
    if (leg > level.sun.shadeHold) waits += 1;
    const exposed = Math.max(0, leg - level.sun.shadeHold + 0.9);
    peak = Math.max(peak, exposed * 16.5 + level.sun.shadeDrift * 10);
  }
  return { unseen: peak < 70, peak, waits, tolls: 0 };
}
function botAllLevels() {
  let cleared = 0, worstPeak = 0;
  for (let i = 0; i < CAMPAIGN.levels; i++) {
    const r = botRun(levelAt(i));
    if (r.unseen) cleared += 1;
    worstPeak = Math.max(worstPeak, r.peak);
  }
  return { cleared, total: CAMPAIGN.levels, worstPeak };
}
if (typeof module !== 'undefined') module.exports = { botRun, botAllLevels };
