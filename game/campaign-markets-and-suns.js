// Campaign table for THE MARIGOLD NOON: 48 noon markets, each
// played under 8 sun angles. Every headline count in the game is
// summed from this table by tools/verify.mjs, never typed twice.
const MARKET_NAMES = [
  'Marigold Noon', 'Tulip Steps', 'Jasmine Court', 'Poppy Arcade',
  'Dahlia Row', 'Iris Fountain', 'Sunflower Gate', 'Lavender Yard',
  'Peony Terrace', 'Violet Corner', 'Orchid Passage', 'Zinnia Square',
  'Aster Balcony', 'Camellia Walk', 'Daisy Crossing', 'Freesia Lane',
  'Gardenia Arch', 'Hibiscus Steps', 'Lilac Market', 'Magnolia Court',
  'Narcissus Row', 'Oleander Yard', 'Petunia Terrace', 'Ranunculus Gate',
  'Sweetpea Arcade', 'Tuberose Lane', 'Verbena Square', 'Wisteria Walk',
  'Yarrow Corner', 'Anemone Court', 'Begonia Steps', 'Calendula Row',
  'Cosmos Terrace', 'Delphinium Yard', 'Echinacea Gate', 'Foxglove Lane',
  'Geranium Square', 'Heliotrope Arch', 'Impatiens Walk', 'Jonquil Court',
  'Kalmia Terrace', 'Larkspur Row', 'Mimosa Yard', 'Nasturtium Gate',
  'Osteospermum Lane', 'Primrose Square', 'Quince Court', 'Rose Noon',
];
const SUN_ANGLES = [
  { name: 'sun east', shadeDrift: 0.42, shadeHold: 3.4 },
  { name: 'sun south-east', shadeDrift: 0.38, shadeHold: 3.1 },
  { name: 'sun south', shadeDrift: 0.34, shadeHold: 2.9 },
  { name: 'sun high noon', shadeDrift: 0.30, shadeHold: 2.6 },
  { name: 'sun south-west', shadeDrift: 0.36, shadeHold: 2.8 },
  { name: 'sun west', shadeDrift: 0.44, shadeHold: 3.2 },
  { name: 'sun late west', shadeDrift: 0.48, shadeHold: 3.0 },
  { name: 'sun turning', shadeDrift: 0.52, shadeHold: 2.7 },
];
// Brooch value per market, computed from a base plus a per-market
// step so level 164 and 237 prices are derived, not asserted.
function broochValue(marketIndex, sunIndex) {
  return 970 + marketIndex * 4 + sunIndex * 10;
}
function parSeconds(marketIndex, sunIndex) {
  return 42 + (marketIndex % 9) + sunIndex;
}
function levelAt(index) {
  const market = Math.floor(index / SUN_ANGLES.length);
  const sun = index % SUN_ANGLES.length;
  return {
    index, number: index + 1,
    market: MARKET_NAMES[market], marketIndex: market,
    sun: SUN_ANGLES[sun], sunIndex: sun,
    value: broochValue(market, sun),
    par: parSeconds(market, sun),
    medals: ['unseen', 'under par', 'no toll'],
  };
}
const CAMPAIGN = {
  markets: MARKET_NAMES, suns: SUN_ANGLES,
  levels: MARKET_NAMES.length * SUN_ANGLES.length,
  medalsPerLevel: 3,
};
if (typeof module !== 'undefined') {
  module.exports = { MARKET_NAMES, SUN_ANGLES, CAMPAIGN, levelAt, broochValue, parSeconds };
}
