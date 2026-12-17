// Grades and the three medals every level carries: unseen,
// under par, and no toll paid. 384 levels x 3 = 1,152 medals.
function gradeRun(state) {
  if (state.caught) return 'SEEN';
  if (state.peak < 20 && state.t <= state.level.par) return 'S';
  if (state.peak < 45) return 'A';
  if (state.peak < 70) return 'B';
  return 'C';
}
function medalsRun(state) {
  return [
    state.peak < 70,
    state.t <= state.level.par,
    state.tolls === 0,
  ];
}
if (typeof module !== 'undefined') module.exports = { gradeRun, medalsRun };
