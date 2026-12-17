// Sixteen warden kinds; the four named wardens on the cover are
// the first four. Every warden is tall, capped and outlined, with
// one scarf colour, one tell and one timer the rail prints.
const WARDEN_KINDS = [
  ['Rosa Flint', 'crimson scarf', 'keys jingle', 76, 'losing interest'],
  ['June Park', 'teal cap', 'nods off', 41, 'nods off in 0.8s'],
  ['Aldo Reyes', 'gold sash', 'looks away', 33, 'looks away in 1.4s'],
  ['Petra Lind', 'violet scarf', 'turns', 28, 'turns in 1.4s'],
  ['Marco Venn', 'green cap', 'sips coffee', 24, 'sips in 2.0s'],
  ['Sana Iqbal', 'white scarf', 'checks ledger', 22, 'reads in 1.8s'],
  ['Tomas Rhee', 'navy cap', 'winds clock', 20, 'winds in 2.2s'],
  ['Elif Demir', 'rose scarf', 'ties shoe', 19, 'bends in 1.6s'],
  ['Hugo Brandt', 'grey cap', 'shades eyes', 18, 'blinks in 1.2s'],
  ['Nina Kovac', 'amber scarf', 'counts coins', 17, 'counts in 2.4s'],
  ['Omar Haddad', 'sky cap', 'fans self', 16, 'fans in 1.5s'],
  ['Lena Fischer', 'mint scarf', 'smells roses', 15, 'sniffs in 1.9s'],
  ['Ivo Petrov', 'plum cap', 'adjusts badge', 14, 'fiddles in 2.1s'],
  ['Maya Chen', 'coral scarf', 'watches pigeons', 13, 'gazes in 2.6s'],
  ['Felix Wagner', 'olive cap', 'polishes bell', 12, 'polishes in 2.3s'],
  ['Ana Souza', 'indigo scarf', 'hums tune', 11, 'hums in 2.8s'],
].map(([name, dress, tell, wary, timer]) => ({ name, dress, tell, wary, timer }));
if (typeof module !== 'undefined') module.exports = { WARDEN_KINDS };
