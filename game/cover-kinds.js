// Twenty kinds of cover in the noon market. Each kind has a
// hiding strength, a footfall surface and a silhouette the player
// learns to read: indigo shade is the strongest, pale petals the
// weakest but silent.
const COVER_KINDS = [
  ['indigo awning shade', 1.00, 'petals'], ['parasol shade', 0.96, 'cobbles'],
  ['fountain shadow', 0.92, 'wet stone'], ['tulip stall shadow', 0.90, 'boards'],
  ['crate stack', 0.88, 'cobbles'], ['flower cart', 0.86, 'petals'],
  ['topiary ball', 0.84, 'grass'], ['vine trellis', 0.82, 'grass'],
  ['canvas awning', 0.80, 'boards'], ['water barrel', 0.78, 'wet stone'],
  ['rose arch', 0.76, 'petals'], ['ladder shadow', 0.74, 'boards'],
  ['market umbrella', 0.72, 'cobbles'], ['planter row', 0.70, 'grass'],
  ['ribbon curtain', 0.68, 'boards'], ['seed sacks', 0.66, 'sacking'],
  ['wheelbarrow', 0.64, 'cobbles'], ['bunting shadow', 0.60, 'cobbles'],
  ['petal drift', 0.55, 'petals'], ['sunbeam gap', 0.50, 'cobbles'],
].map(([name, strength, surface]) => ({ name, strength, surface }));
function coverAt(x, y, shade) {
  // Inside the indigo shade patch the cat is fully hidden; the
  // dashed boundary is the exact edge the renderer draws.
  const dx = (x - shade.x) / shade.rx, dy = (y - shade.y) / shade.ry;
  if (dx * dx + dy * dy <= 1) return COVER_KINDS[0];
  return null;
}
if (typeof module !== 'undefined') module.exports = { COVER_KINDS, coverAt };
