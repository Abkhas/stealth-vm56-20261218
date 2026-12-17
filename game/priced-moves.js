// The NEXT MOVE forecast: three numbered, priced moves printed
// before the player commits. No free safe move exists; each card
// states its seen-risk, its toll and what it changes.
const PRICED_MOVES = [
  { n: 1, verb: 'SLIP NOW', detail: 'through the shade · 2.6s window',
    seen: '+0%', price: 'keep $1,080', key: 'move' },
  { n: 2, verb: 'WAIT', detail: 'sun turns · Rosa resets to patrol top',
    seen: '+0%', price: 'toll −$44', key: 'Space' },
  { n: 3, verb: 'SHAKE PARASOL', detail: 'make shade anywhere · noise 5',
    seen: '+84%', price: 'every head turns', key: 'F' },
];
const WAIT_TOLL = 44;
const PARASOL_SEEN = 84;
const SHADE_WINDOW = 2.6;
function moveCards(level) {
  return PRICED_MOVES.map(m => ({
    ...m,
    price: m.n === 1 ? `keep $${level.value.toLocaleString('en-US')}` : m.price,
  }));
}
if (typeof module !== 'undefined') {
  module.exports = { PRICED_MOVES, WAIT_TOLL, PARASOL_SEEN, SHADE_WINDOW, moveCards };
}
