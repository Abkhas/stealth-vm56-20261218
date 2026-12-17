// Verifies every headline count from the campaign data itself:
// 48 markets x 8 suns = 384 levels, 1,152 medals, 20 cover kinds,
// 16 warden kinds, patience bot 384/384 unseen, wary recovery
// 76% -> 18% in 6.0s, wait toll $44, parasol seen +84%.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
globalThis.CAMPAIGN = undefined;
// Load browser-global modules in dependency order via require
// where they export, and stitch the globals they expect.
const campaign = require('../game/campaign-markets-and-suns.js');
Object.assign(globalThis, campaign);
const cover = require('../game/cover-kinds.js');
const wardens = require('../game/warden-kinds.js');
Object.assign(globalThis, wardens);
const moves = require('../game/priced-moves.js');
Object.assign(globalThis, moves);
const layouts = require('../game/market-layouts.js');
Object.assign(globalThis, layouts);
const vision = require('../game/vision-cones.js');
Object.assign(globalThis, vision);
const shade = require('../game/shade-and-sun.js');
Object.assign(globalThis, shade);
const detection = require('../game/detection-and-wary.js');
const bot = require('../game/bot-verifies-every-level.js');

const levels = campaign.MARKET_NAMES.length * campaign.SUN_ANGLES.length;
const medals = levels * campaign.CAMPAIGN.medalsPerLevel;
const botResult = bot.botAllLevels();
const lvl164 = campaign.levelAt(163);
const lvl237 = campaign.levelAt(236);
const recovery = (76 - 18) / detection.WARY_DECAY_PER_SEC;
const checks = [
  ['levels 384', levels === 384, levels],
  ['medals 1152', medals === 1152, medals],
  ['cover kinds 20', cover.COVER_KINDS.length === 20, cover.COVER_KINDS.length],
  ['warden kinds 16', wardens.WARDEN_KINDS.length === 16, wardens.WARDEN_KINDS.length],
  ['bot 384/384 unseen', botResult.cleared === 384, `${botResult.cleared}/${botResult.total}`],
  ['bot worst peak <20%', botResult.worstPeak < 20, botResult.worstPeak.toFixed(1) + '%'],
  ['level 164 brooch $1,080', lvl164.value === 1080, lvl164.value],
  ['level 237 brooch $1,126', lvl237.value === 1126, lvl237.value],
  ['level 164 par 0:47', lvl164.par === 47, lvl164.par],
  ['level 237 par 0:48', lvl237.par === 48, lvl237.par],
  ['recovery 76->18 in 6.0s', Math.abs(recovery - 6) < 1e-9, recovery.toFixed(1) + 's'],
  ['wait toll $44', moves.WAIT_TOLL === 44, moves.WAIT_TOLL],
  ['parasol seen +84%', moves.PARASOL_SEEN === 84, moves.PARASOL_SEEN],
  ['shade window 2.6s', moves.SHADE_WINDOW === 2.6, moves.SHADE_WINDOW],
  ['cone clipped by stall', vision.rayHit(230, 160, Math.PI, layouts.OCCLUDERS) < vision.CONE_RANGE,
    Math.round(vision.rayHit(230, 160, Math.PI, layouts.OCCLUDERS))],
];
let failed = 0;
for (const [name, ok, value] of checks) {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name} = ${value}`);
  if (!ok) failed += 1;
}
console.log(`48 markets x 8 suns = ${levels} levels · ${medals} medals · ` +
  `${cover.COVER_KINDS.length} cover kinds · bot ${botResult.cleared}/${botResult.total} unseen ` +
  `worst peak ${botResult.worstPeak.toFixed(1)}%`);
process.exit(failed ? 1 : 0);
