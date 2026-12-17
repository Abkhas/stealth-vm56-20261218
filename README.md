# THE MARIGOLD NOON

[![make.fun](https://make.fun/badge/best-stealth-game-20261216-1200.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![rank](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm56-20261218/rank.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![reward](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm56-20261218/reward.svg)](https://make.fun/c/best-stealth-game-20261216-1200)

**Shade hides you. The sun is moving it.**
A ginger cat lifts the $1,080 golden sunflower brooch from a
sunlit noon flower market where one drifting patch of indigo
awning-shade is safe ground — for 2.6 more seconds. SLIP NOW
through the shade (seen +0%, keep $1,080), WAIT for the sun to
turn (toll −$44, Rosa resets to the top of her patrol), or SHAKE
A PARASOL and make shade anywhere (seen +84%, noise 5, every head
turns). No free safe move, and the prices are printed on the
rail before you commit.

Safe ground and danger are opposites at a glance in full
daylight: the shade is deep indigo inside a dashed white
boundary, the wardens' vision cones are saturated crimson with a
dark outline, raycast-clipped by stalls, crates and the fountain
so every notch reads as safe, and the sunlit cobbles stay warm
cream — indigo is hidden, crimson is seen, cream is open ground.
Four tall wardens in peaked caps, each one scarf, badge and
tell: Rosa Flint (crimson scarf, keys jingle — heard, not seen —
wary 76% and losing interest), June Park (teal cap, nods off in
0.8 s), Aldo Reyes (gold sash, looks away in 1.4 s), Petra Lind
(violet scarf, turns in 1.4 s). Peaking at 70–99% is a near
miss: the market goes WARY, a gold ring marks the cat, Rosa
remembers and hunts the wrong aisle, and hiding in the shade
cools wary 76% to 18% in 6 s. Footfall is measured too — petals
mask steps, cobbles click, the fountain rim rings. A tossed coin
clatters a warden around; a shaken parasol is instant shade at a
printed price.

**384 levels (48 markets × 8 sun angles), 1,152 medals, 20 kinds
of cover, 16 warden kinds** — every count summed from the
campaign data by `tools/verify.mjs`, which also runs a patience
bot (wait in the shade, move only while the shade covers the
next leg, never dash) through **all 384 levels unseen**, worst
wary peak 18.4%.

Play: WASD/arrows move, Shift dash (loud), Space WAIT (toll
−$44), E lift the brooch, Q/click toss a coin, F shake a
parasol, R retry, N next level after a grade. Serve the folder
and open `game/index.html` in a desktop browser; no network, no
build. Verify with `node tools/verify.mjs`; re-render the judge
screenshots with `python3 tools/render-screenshots.py`. Sound
(market hum rising with wary, key jingle, parasol snap, coin
clatter, near-miss hush) is synthesized, with on-screen labels
for silent play.
