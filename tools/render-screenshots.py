#!/usr/bin/env python3
"""Render the four judge screenshots for THE MARIGOLD NOON.

One large sunlit flower-market scene (704x452) with the priced
NEXT MOVE rail, MARKET WATCH roster, near-miss strip, controls
line and dark counts footer. Indigo shade (dashed white boundary)
is the opposite of the saturated crimson, dark-outlined,
raycast-clipped vision cones, so hidden vs seen reads at 384px.
"""
import math
import os
import random

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(__file__), "..")
OUT = os.path.join(ROOT, "screenshots")
os.makedirs(OUT, exist_ok=True)
BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"


def F(size, bold=True):
    return ImageFont.truetype(BOLD if bold else REG, size)


NAVY = (29, 53, 87)
DARK = (20, 24, 51)
GOLD = (255, 214, 10)
CRIMSON = (220, 20, 45)
INDIGO = (38, 44, 140)
CREAM = (253, 246, 227)
INK = (26, 26, 46)
SX, SY, SW, SH = 12, 72, 704, 452

OCCLUDERS = [
    (28, 118, 150, 86), (512, 104, 164, 92), (452, 286, 118, 70),
    (66, 318, 128, 66), (300, 196, 104, 62),
]


def rr(d, box, r, **kw):
    d.rounded_rectangle(box, radius=r, **kw)


def text(d, xy, s, size=13, fill=NAVY, bold=True, anchor="la"):
    d.text(xy, s, font=F(size, bold), fill=fill, anchor=anchor)


def ray_hit(ox, oy, angle, max_d=150):
    dx, dy = math.cos(angle), math.sin(angle)
    best = max_d
    for (x, y, w, h) in OCCLUDERS:
        t0, t1 = 0.0, best
        ok = True
        for o, dd, lo, hi in ((ox, dx, x, x + w), (oy, dy, y, y + h)):
            if abs(dd) < 1e-9:
                if o < lo or o > hi:
                    ok = False
                    break
            else:
                ta, tb = (lo - o) / dd, (hi - o) / dd
                if ta > tb:
                    ta, tb = tb, ta
                t0, t1 = max(t0, ta), min(t1, tb)
                if t0 > t1:
                    ok = False
                    break
        if ok and 4 < t0 < best:
            best = t0
    return best


def cone(d, ox, oy, angle, overlay):
    pts = [(SX + ox, SY + oy)]
    for i in range(33):
        a = angle - 0.46 + 0.92 * i / 32
        dist = ray_hit(ox, oy, a)
        pts.append((SX + ox + math.cos(a) * dist, SY + oy + math.sin(a) * dist))
    od = ImageDraw.Draw(overlay)
    od.polygon(pts, fill=(220, 20, 45, 205))
    od.line(pts + [pts[0]], fill=(93, 10, 22, 255), width=3)
    # Sight line to cone centre.
    dist = ray_hit(ox, oy, angle)
    od.line([(SX + ox, SY + oy),
             (SX + ox + math.cos(angle) * dist, SY + oy + math.sin(angle) * dist)],
            fill=(255, 220, 220, 200), width=2)


def stall(d, x, y, w, h, colour, seed):
    rng = random.Random(seed)
    x, y = SX + x, SY + y
    # Shadow, counter, posts.
    d.ellipse([x + 4, y + h - 8, x + w - 4, y + h + 8], fill=(214, 178, 110))
    d.rectangle([x + 8, y + 34, x + w - 8, y + h], fill=(138, 90, 51), outline=(90, 56, 28), width=2)
    for px in (x + 10, x + w - 16):
        d.rectangle([px, y + 18, px + 6, y + h], fill=(90, 56, 28))
    # Striped awning with scalloped edge.
    for i in range(7):
        c = (255, 246, 229) if i % 2 else colour
        x0 = x + i * w / 7
        d.polygon([(x0, y + 30), (x0 + w / 7, y + 30),
                   (x0 + w / 7 - 7, y), (x0 + 7, y)], fill=c, outline=(90, 56, 28))
        d.pieslice([x0, y + 22, x0 + w / 7, y + 42], 0, 180, fill=c, outline=(90, 56, 28))
    # Flower buckets: tin, stems, blossoms.
    cols = [(230, 57, 70), (244, 162, 97), (233, 196, 106),
            (239, 71, 111), (155, 93, 229), (255, 133, 27)]
    for i in range(7):
        bx = x + 16 + i * (w - 32) / 6
        d.polygon([(bx - 9, y + h - 26), (bx + 9, y + h - 26),
                   (bx + 6, y + h - 4), (bx - 6, y + h - 4)],
                  fill=(150, 165, 175), outline=(80, 95, 105))
        for j in range(5):
            fx = bx + rng.uniform(-9, 9)
            fy = y + 44 + rng.uniform(-6, 10)
            d.line([(bx, y + h - 24), (fx, fy)], fill=(42, 120, 60), width=2)
            d.ellipse([fx - 7, fy - 7, fx + 7, fy + 7],
                      fill=cols[(i + j) % len(cols)], outline=(120, 60, 20))
            d.ellipse([fx - 2.5, fy - 2.5, fx + 2.5, fy + 2.5], fill=(255, 240, 180))
    # Price tags.
    for i, tag in enumerate(("$3", "$5", "$4")):
        tx = x + 24 + i * (w - 48) / 2
        rr(d, [tx - 13, y + h - 40, tx + 13, y + h - 24], 3,
           fill=(255, 255, 255), outline=(90, 56, 28))
        text(d, (tx, y + h - 32), tag, 11, NAVY, anchor="mm")


def crates(d, x, y):
    x, y = SX + x, SY + y
    for cx, cy in ((0, 26), (56, 26), (28, -22)):
        d.rectangle([x + cx, y + cy, x + cx + 54, y + cy + 54],
                    fill=(176, 122, 69), outline=(110, 69, 32), width=3)
        d.line([(x + cx, y + cy), (x + cx + 54, y + cy + 54)], fill=(110, 69, 32), width=2)
        d.line([(x + cx + 54, y + cy), (x + cx, y + cy + 54)], fill=(110, 69, 32), width=2)
    # Marigolds spilling from the top crate.
    rng = random.Random(7)
    for _ in range(16):
        fx, fy = x + 34 + rng.uniform(0, 42), y - 26 + rng.uniform(-4, 8)
        d.ellipse([fx - 6, fy - 6, fx + 6, fy + 6],
                  fill=rng.choice([(255, 133, 27), (247, 181, 0), (230, 57, 70)]),
                  outline=(140, 70, 10))


def cart(d, x, y):
    x, y = SX + x, SY + y
    d.ellipse([x + 2, y + 58, x + 130, y + 74], fill=(214, 178, 110))
    d.rectangle([x, y + 20, x + 128, y + 54], fill=(122, 74, 43), outline=(80, 48, 24), width=2)
    for wx in (x + 24, x + 104):
        d.ellipse([wx - 14, y + 44, wx + 14, y + 72], fill=(58, 42, 26), outline=INK, width=2)
        d.ellipse([wx - 4, y + 54, wx + 4, y + 62], fill=(200, 170, 120))
    d.line([(x + 128, y + 30), (x + 152, y + 16)], fill=(80, 48, 24), width=5)
    rng = random.Random(11)
    for i in range(22):
        fx, fy = x + 10 + i * 5.4, y + 14 + rng.uniform(-6, 6)
        d.ellipse([fx - 8, fy - 8, fx + 8, fy + 8],
                  fill=rng.choice([(239, 71, 111), (233, 196, 106),
                                   (244, 162, 97), (230, 57, 70)]),
                  outline=(120, 60, 20))
        d.ellipse([fx - 2.5, fy - 2.5, fx + 2.5, fy + 2.5], fill=(255, 240, 180))


def fountain(d, cx, cy):
    cx, cy = SX + cx, SY + cy
    d.ellipse([cx - 66, cy - 6, cx + 66, cy + 40], fill=(214, 178, 110))
    d.ellipse([cx - 60, cy - 28, cx + 60, cy + 30], fill=(127, 209, 232),
              outline=(61, 122, 150), width=4)
    d.ellipse([cx - 44, cy - 20, cx + 44, cy + 20], fill=(168, 226, 244))
    for r in (16, 30, 44):
        d.arc([cx - r, cy - r * 0.42, cx + r, cy + r * 0.42], 15, 165,
              fill=(255, 255, 255), width=2)
    d.rectangle([cx - 8, cy - 58, cx + 8, cy - 8], fill=(201, 184, 163),
                outline=(140, 120, 95), width=2)
    d.ellipse([cx - 22, cy - 68, cx + 22, cy - 48], fill=(168, 226, 244),
              outline=(61, 122, 150), width=3)
    for dx in (-38, -20, 20, 38):
        pts = [(cx + dx * t / 10, cy - 60 + (t / 10) ** 2 * 52) for t in range(11)]
        d.line(pts, fill=(210, 245, 255), width=3)


def brooch(d, x, y, label="$1,080"):
    x, y = SX + x, SY + y
    # Pedestal cushion.
    d.rectangle([x - 26, y + 20, x + 26, y + 34], fill=(122, 16, 32), outline=INK, width=2)
    for i in range(12):
        a = i / 12 * math.pi * 2
        px, py = x + math.cos(a) * 17, y + math.sin(a) * 17
        d.ellipse([px - 9, py - 6, px + 9, py + 6], fill=(247, 181, 0),
                  outline=(138, 90, 0), width=2)
    d.ellipse([x - 10, y - 10, x + 10, y + 10], fill=(138, 90, 0), outline=INK, width=2)
    d.ellipse([x - 4, y - 4, x + 4, y + 4], fill=(255, 214, 10))
    msg = f"STEAL {label} BROOCH"
    tw = d.textlength(msg, font=F(13)) + 20
    rr(d, [x - tw / 2, y + 38, x + tw / 2, y + 62], 12, fill=NAVY, outline=GOLD, width=2)
    text(d, (x, y + 50), msg, 13, GOLD, anchor="mm")


WARDENS = [
    # name, coat, scarf, skin, chip
    ("Rosa", (39, 53, 110), (230, 57, 70), (242, 196, 155), "Rosa · wary 76% · keys jingle"),
    ("June", (20, 85, 90), (46, 196, 182), (201, 141, 100), "June · nods off 0.8s"),
    ("Aldo", (90, 58, 20), (247, 181, 0), (138, 90, 59), "Aldo · looks away 1.4s"),
    ("Petra", (61, 42, 99), (155, 93, 229), (247, 215, 181), "Petra · turns 1.4s"),
]


def warden(d, x, y, i, chip=True):
    name, coat, scarf, skin, chip_text = WARDENS[i]
    x, y = SX + x, SY + y
    d.ellipse([x - 24, y + 46, x + 24, y + 58], fill=(205, 168, 100))
    # Legs, boots.
    d.rectangle([x - 13, y + 16, x - 3, y + 46], fill=(34, 34, 58), outline=INK, width=2)
    d.rectangle([x + 4, y + 16, x + 14, y + 46], fill=(34, 34, 58), outline=INK, width=2)
    d.rectangle([x - 16, y + 44, x - 1, y + 51], fill=(20, 16, 12), outline=INK)
    d.rectangle([x + 3, y + 44, x + 18, y + 51], fill=(20, 16, 12), outline=INK)
    # Long coat with belt and gold buttons.
    d.polygon([(x - 19, y + 24), (x - 15, y - 26), (x + 15, y - 26), (x + 19, y + 24)],
              fill=coat, outline=INK, width=3)
    d.rectangle([x - 17, y + 6, x + 17, y + 13], fill=(30, 22, 14))
    d.rectangle([x - 5, y + 6, x + 5, y + 13], fill=GOLD, outline=INK)
    for b in range(3):
        d.ellipse([x - 3, y - 18 + b * 11, x + 3, y - 12 + b * 11], fill=GOLD, outline=INK)
    # Arms; right hand holds a ring of keys / ledger.
    d.line([(x - 15, y - 20), (x - 26, y + 8)], fill=coat, width=10)
    d.line([(x + 15, y - 20), (x + 27, y + 2)], fill=coat, width=10)
    d.ellipse([x - 30, y + 5, x - 21, y + 14], fill=skin, outline=INK, width=2)
    d.ellipse([x + 23, y - 1, x + 32, y + 8], fill=skin, outline=INK, width=2)
    if i == 0:
        d.ellipse([x + 24, y + 8, x + 36, y + 20], outline=(247, 181, 0), width=3)
        for kx in (26, 31):
            d.line([(x + kx, y + 18), (x + kx, y + 28)], fill=(247, 181, 0), width=3)
    else:
        d.rectangle([x + 24, y + 4, x + 40, y + 20], fill=(255, 250, 235), outline=INK, width=2)
        d.line([(x + 27, y + 10), (x + 37, y + 10)], fill=(120, 120, 140), width=2)
    # Scarf with hanging tail.
    rr(d, [x - 13, y - 36, x + 13, y - 24], 6, fill=scarf, outline=INK, width=2)
    d.polygon([(x + 6, y - 26), (x + 15, y - 26), (x + 13, y - 4), (x + 7, y - 8)],
              fill=scarf, outline=INK, width=2)
    # Head, ears, eyes looking along facing, peaked cap + badge.
    d.ellipse([x - 14, y - 58, x + 14, y - 30], fill=skin, outline=INK, width=3)
    d.ellipse([x - 16, y - 48, x - 11, y - 40], fill=skin, outline=INK, width=2)
    d.ellipse([x + 11, y - 48, x + 16, y - 40], fill=skin, outline=INK, width=2)
    for ex in (-6, 5):
        d.ellipse([x + ex - 2, y - 47, x + ex + 2, y - 42], fill=INK)
    d.arc([x - 6, y - 42, x + 6, y - 32], 15, 165, fill=(140, 80, 60), width=2)
    d.pieslice([x - 16, y - 72, x + 16, y - 44], 180, 360, fill=(29, 53, 87), outline=INK, width=3)
    d.rectangle([x - 19, y - 60, x + 19, y - 54], fill=(20, 36, 64), outline=INK, width=2)
    d.ellipse([x - 4, y - 70, x + 4, y - 62], fill=GOLD, outline=INK, width=2)
    if chip:
        tw = d.textlength(chip_text, font=F(12)) + 18
        cx = min(max(x, SX + tw / 2 + 4), SX + SW - tw / 2 - 4)
        rr(d, [cx - tw / 2, y - 96, cx + tw / 2, y - 76], 10, fill=DARK, outline=GOLD, width=2)
        text(d, (cx, y - 86), chip_text, 12, (255, 255, 255), anchor="mm")


def cat(d, x, y, hidden=True, ring=True):
    x, y = SX + x, SY + y
    if ring:
        d.ellipse([x - 36, y - 16, x + 40, y + 30], outline=(247, 181, 0), width=4)
    d.ellipse([x - 28, y + 16, x + 30, y + 28], fill=(205, 168, 100))
    # Ringed tail curling up.
    for i in range(5):
        a0 = math.radians(200 - i * 34)
        a1 = math.radians(200 - (i + 1) * 34)
        col = (138, 74, 18) if i % 2 else (232, 131, 58)
        pts = [(x - 22 + math.cos(a0 + (a1 - a0) * t / 6) * 18,
                y + 4 + math.sin(a0 + (a1 - a0) * t / 6) * 18) for t in range(7)]
        d.line(pts, fill=col, width=8)
    # Body, stripes, legs, paws.
    d.ellipse([x - 26, y - 8, x + 26, y + 22], fill=(240, 149, 67), outline=(93, 50, 8), width=3)
    for sx in (-14, -5, 4):
        d.line([(x + sx, y - 7), (x + sx + 4, y + 8)], fill=(179, 95, 22), width=4)
    for lx in (-16, 10):
        d.rectangle([x + lx, y + 16, x + lx + 8, y + 26], fill=(240, 149, 67), outline=(93, 50, 8), width=2)
    # Head, ears with pink inner, eyes, whiskers, red collar + bell.
    d.ellipse([x + 8, y - 26, x + 38, y + 2], fill=(240, 149, 67), outline=(93, 50, 8), width=3)
    for ex in (11, 27):
        d.polygon([(x + ex, y - 22), (x + ex + 4, y - 36), (x + ex + 10, y - 21)],
                  fill=(240, 149, 67), outline=(93, 50, 8), width=2)
        d.polygon([(x + ex + 3, y - 23), (x + ex + 5, y - 31), (x + ex + 8, y - 22)],
                  fill=(255, 170, 180))
    for ex in (19, 30):
        d.ellipse([x + ex - 2.5, y - 16, x + ex + 2.5, y - 10], fill=INK)
    d.polygon([(x + 23, y - 8), (x + 28, y - 8), (x + 25.5, y - 4)], fill=(220, 90, 110))
    for wy in (-8, -4):
        d.line([(x + 34, y + wy), (x + 48, y + wy - 3)], fill=(255, 255, 255), width=2)
        d.line([(x + 12, y + wy), (x - 2, y + wy - 3)], fill=(255, 255, 255), width=2)
    d.rectangle([x + 10, y - 2, x + 34, y + 4], fill=(230, 57, 70), outline=INK, width=2)
    d.ellipse([x + 19, y + 3, x + 27, y + 11], fill=GOLD, outline=INK, width=2)
    label = "YOU · HIDDEN" if hidden else "YOU"
    tw = d.textlength(label, font=F(12)) + 18
    rr(d, [x + 4 - tw / 2, y - 62, x + 4 + tw / 2, y - 42], 10, fill=DARK, outline=GOLD, width=2)
    text(d, (x + 4, y - 52), label, 12, GOLD, anchor="mm")


def tree(d, x, y, s=1.0, seed=3):
    rng = random.Random(seed)
    x, y = SX + x, SY + y
    d.polygon([(x - 7 * s, y), (x + 7 * s, y), (x + 4 * s, y - 52 * s), (x - 4 * s, y - 52 * s)],
              fill=(110, 72, 40), outline=(80, 48, 24), width=2)
    for cx, cy, r in ((0, -78, 40), (-32, -58, 30), (32, -58, 30), (0, -52, 34)):
        d.ellipse([x + (cx - r) * s, y + (cy - r) * s, x + (cx + r) * s, y + (cy + r) * s],
                  fill=(58, 150, 74), outline=(34, 100, 50), width=2)
    for _ in range(26):
        fx, fy = x + rng.uniform(-44, 44) * s, y + rng.uniform(-104, -34) * s
        d.ellipse([fx - 5, fy - 5, fx + 5, fy + 5],
                  fill=rng.choice([(255, 214, 10), (255, 133, 27), (255, 240, 160)]),
                  outline=(160, 110, 20))


def scene(img, shade=(330, 268, 150, 74), wardens=None, cat_pos=(300, 300),
          cat_hidden=True, cat_ring=True, brooch_label="$1,080",
          headline=True, parasol=False):
    d = ImageDraw.Draw(img, "RGBA")
    # Bright noon sky, sun with rays, rooftops, clock tower.
    for i in range(120):
        t = i / 120
        c = tuple(int(a + (b - a) * t) for a, b in
                  zip((116, 196, 240), (205, 239, 251)))
        d.line([(SX, SY + i), (SX + SW, SY + i)], fill=c)
    sunx, suny = SX + 648, SY + 42
    for i in range(12):
        a = i / 12 * math.pi * 2
        d.line([(sunx + math.cos(a) * 32, suny + math.sin(a) * 32),
                (sunx + math.cos(a) * 44, suny + math.sin(a) * 44)],
               fill=(255, 190, 40), width=4)
    d.ellipse([sunx - 28, suny - 28, sunx + 28, suny + 28],
              fill=(255, 236, 150), outline=(255, 180, 30), width=3)
    for i in range(7):
        rx, rh = SX + i * 104 - 10, 40 + (i % 3) * 14
        d.rectangle([rx, SY + 118 - rh, rx + 98, SY + 118], fill=(250, 224, 186),
                    outline=(190, 140, 95), width=2)
        d.polygon([(rx - 4, SY + 118 - rh), (rx + 102, SY + 118 - rh),
                   (rx + 49, SY + 92 - rh)], fill=(214, 96, 62), outline=(150, 60, 36), width=2)
        for wx in (18, 48, 74):
            d.rectangle([rx + wx, SY + 100 - rh + 22, rx + wx + 14, SY + 100 - rh + 40],
                        fill=(140, 200, 225), outline=(110, 90, 70), width=2)
    # Clock tower behind the fountain.
    tx = SX + 352
    d.rectangle([tx - 24, SY + 30, tx + 24, SY + 118], fill=(244, 214, 170),
                outline=(170, 125, 85), width=2)
    d.polygon([(tx - 30, SY + 32), (tx + 30, SY + 32), (tx, SY - 2)],
              fill=(42, 120, 110), outline=(24, 80, 74), width=2)
    d.ellipse([tx - 16, SY + 44, tx + 16, SY + 76], fill=(255, 252, 240), outline=NAVY, width=3)
    d.line([(tx, SY + 60), (tx, SY + 50)], fill=NAVY, width=3)
    d.line([(tx, SY + 60), (tx + 9, SY + 64)], fill=NAVY, width=3)
    # Bunting across the market.
    for s in range(1):
        pts = [(SX + t * SW / 40, SY + 58 + s * 22 + math.sin(t / 40 * math.pi) * 26)
               for t in range(41)]
        d.line(pts, fill=(122, 74, 43), width=2)
        for i in range(16):
            bx = SX + 22 + i * 42
            by = SY + 62 + s * 22 + math.sin((bx - SX) / SW * math.pi) * 26
            d.polygon([(bx, by), (bx + 16, by), (bx + 8, by + 17)],
                      fill=[(230, 57, 70), (244, 162, 97), (42, 157, 143), (233, 196, 106)][i % 4],
                      outline=(100, 60, 30))
    # Sunlit cobbled ground with petal drifts and flower beds.
    d.rectangle([SX, SY + 118, SX + SW, SY + SH], fill=(247, 227, 176))
    for y in range(150, SH, 28):
        d.line([(SX, SY + y), (SX + SW, SY + y)], fill=(222, 190, 128), width=2)
    for x in range(46, SW, 46):
        d.line([(SX + x, SY + 128), (SX + x - 44, SY + SH)], fill=(222, 190, 128), width=2)
    rng = random.Random(42)
    for _ in range(130):
        px, py = SX + rng.uniform(6, SW - 6), SY + rng.uniform(150, SH - 8)
        d.ellipse([px - 4, py - 2.5, px + 4, py + 2.5],
                  fill=rng.choice([(255, 180, 200), (255, 214, 10), (255, 255, 255), (255, 150, 90)]))
    for bx, bw in ((8, 210), (492, 148)):
        rr(d, [SX + bx, SY + 404, SX + bx + bw, SY + 444], 12,
           fill=(70, 140, 70), outline=(40, 95, 45), width=2)
        for i in range(26):
            fx = SX + bx + 12 + (i * 37) % (bw - 24)
            fy = SY + 414 + (i * 13) % 22
            d.ellipse([fx - 6, fy - 6, fx + 6, fy + 6],
                      fill=rng.choice([(230, 57, 70), (255, 214, 10), (239, 71, 111), (255, 255, 255)]),
                      outline=(90, 60, 30))
    tree(d, 222, 168, 0.82, 5)
    tree(d, 486, 160, 0.74, 9)
    # Indigo shade: deep blue, dashed white boundary, labelled.
    cx, cy, rx, ry = shade
    overlay = Image.new("RGBA", img.size, (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    od.ellipse([SX + cx - rx, SY + cy - ry, SX + cx + rx, SY + cy + ry],
               fill=(38, 44, 140, 232))
    img.alpha_composite(overlay)
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(56):
        if i % 2:
            continue
        a0, a1 = i / 56 * math.pi * 2, (i + 1) / 56 * math.pi * 2
        d.line([(SX + cx + math.cos(a0) * rx, SY + cy + math.sin(a0) * ry),
                (SX + cx + math.cos(a1) * rx, SY + cy + math.sin(a1) * ry)],
               fill=(255, 255, 255), width=4)
    # Crimson cones over shade/ground, under the props that clip them.
    overlay = Image.new("RGBA", img.size, (0, 0, 0, 0))
    for (wx, wy, ang, _i) in wardens:
        cone(d, wx, wy, ang, overlay)
    mask = Image.new("L", img.size, 0)
    ImageDraw.Draw(mask).rectangle([SX, SY, SX + SW, SY + SH], fill=255)
    overlay.putalpha(Image.composite(overlay.getchannel("A"),
                                     Image.new("L", img.size, 0), mask))
    img.alpha_composite(overlay)
    d = ImageDraw.Draw(img, "RGBA")
    stall(d, 28, 118, 150, 86, (230, 57, 70), 21)
    stall(d, 512, 104, 164, 92, (42, 157, 143), 33)
    crates(d, 452, 286)
    cart(d, 66, 318)
    fountain(d, 352, 227)
    # Exit arch, bottom right of scene.
    ex, ey = SX + 644, SY + 366
    rr(d, [ex, ey, ex + 48, ey + 72], 10, fill=(29, 122, 79), outline=INK, width=3)
    d.pieslice([ex, ey - 18, ex + 48, ey + 30], 180, 360, fill=(29, 122, 79), outline=INK, width=3)
    text(d, (ex + 24, ey + 26), "EXIT", 15, (255, 255, 255), anchor="mm")
    text(d, (ex + 24, ey + 48), "unseen", 11, GOLD, anchor="mm")
    # Footfall label, small.
    for (wx, wy, ang, i) in wardens:
        warden(d, wx, wy, i)
    cat(d, cat_pos[0], cat_pos[1], cat_hidden, cat_ring)
    if parasol:
        px, py = SX + cat_pos[0], SY + cat_pos[1]
        for i in range(8):
            a0, a1 = math.pi + i * math.pi / 8, math.pi + (i + 1) * math.pi / 8
            d.pieslice([px - 74, py - 104, px + 74, py + 18], math.degrees(a0),
                       math.degrees(a1),
                       fill=(255, 246, 229) if i % 2 else (230, 57, 70), outline=INK, width=2)
        d.line([(px, py - 58), (px + 8, py + 16)], fill=(90, 56, 28), width=5)
    brooch(d, 352, 150, brooch_label)
    label = "INDIGO SHADE — HIDDEN HERE"
    tw = d.textlength(label, font=F(14)) + 22
    lx = SX + cx - 58
    rr(d, [lx - tw / 2, SY + cy + ry - 30, lx + tw / 2, SY + cy + ry - 4], 13,
       fill=DARK, outline=(255, 255, 255), width=2)
    text(d, (lx, SY + cy + ry - 17), label, 14, (255, 255, 255), anchor="mm")
    rr(d, [SX + 390, SY + 416, SX + 628, SY + 440], 12, fill=DARK, outline=GOLD, width=2)
    text(d, (SX + 509, SY + 428), "petals mask steps · cobbles click", 12,
         (205, 239, 251), anchor="mm")
    if headline:
        rr(d, [SX + 12, SY + 6, SX + 492, SY + 62], 12, fill=(253, 246, 227, 242),
           outline=NAVY, width=3)
        text(d, (SX + 26, SY + 14), "Shade hides you. The sun is moving it.", 20, NAVY)
        text(d, (SX + 26, SY + 42), "Slip in 2.6s or lose the $1,080 brooch",
             15, (179, 0, 27))
    d.rectangle([SX, SY, SX + SW, SY + SH], outline=NAVY, width=3)


ROSTER = [
    ("Rosa Flint", "crimson scarf · keys jingle · remembers", "76%", (230, 57, 70)),
    ("June Park", "teal cap · nods off in 0.8s", "41%", (46, 196, 182)),
    ("Aldo Reyes", "gold sash · looks away in 1.4s", "33%", (247, 181, 0)),
    ("Petra Lind", "violet scarf · turns in 1.4s", "28%", (155, 93, 229)),
]


def chrome(img, level=164, market="NARCISSUS ROW", sun="SUN HIGH NOON",
           wary=76, clock="0:31", par="0:47", value="$1,080",
           near="NEAR MISS · wary 76% → 18% in 6.0s in indigo shade · Rosa remembers, hunts the wrong aisle",
           coins=3, parasols=2):
    d = ImageDraw.Draw(img, "RGBA")
    d.rectangle([0, 0, 1024, 640], fill=CREAM)
    d.rectangle([0, 0, 1024, 64], fill=NAVY)
    text(d, (16, 6), "THE MARIGOLD NOON", 27, GOLD)
    text(d, (16, 40), f"LEVEL {level}/384 · {market} · {sun}", 13, (255, 255, 255))
    for x, label in ((392, "1 · LIFT BROOCH"), (552, "2 · OUT UNSEEN")):
        rr(d, [x, 14, x + 150, 50], 18, fill=(42, 74, 127), outline=GOLD, width=2)
        text(d, (x + 75, 32), label, 13, (255, 255, 255), anchor="mm")
    text(d, (716, 8), f"WARY {wary}%", 13, (255, 255, 255))
    rr(d, [716, 28, 150 + 716, 44], 8, fill=(58, 74, 107))
    if wary:
        rr(d, [716, 28, 716 + 150 * wary / 100, 44], 8,
           fill=CRIMSON if wary >= 70 else (244, 162, 97))
    text(d, (716, 47), "shade cools −9.7%/s", 11, (205, 239, 251), bold=False)
    text(d, (1008, 8), f"{clock} / par {par}", 18, (255, 255, 255), anchor="ra")
    text(d, (1008, 36), "sun forecast ↓", 12, (205, 239, 251), bold=False, anchor="ra")
    # Right rail.
    x, w = 728, 284
    rr(d, [x, 72, x + w, 524], 12, fill=(255, 250, 240), outline=NAVY, width=3)
    text(d, (x + 14, 82), "NEXT MOVE · forecast", 17, NAVY)
    cards = [
        ("1", "SLIP NOW · seen +0%", "through the shade · 2.6s window",
         f"keep {value}", (230, 244, 234)),
        ("2", "WAIT · seen +0%", "sun turns · Rosa resets to patrol top",
         "toll −$44", (253, 240, 213)),
        ("3", "SHAKE PARASOL · +84%", "make shade anywhere · noise 5",
         "every head turns", (253, 232, 232)),
    ]
    for i, (n, title, detail, price, bg) in enumerate(cards):
        y = 108 + i * 66
        rr(d, [x + 10, y, x + w - 10, y + 58], 10, fill=bg, outline=NAVY, width=2)
        d.ellipse([x + 18, y + 13, x + 50, y + 45], fill=(179, 0, 27), outline=INK, width=2)
        text(d, (x + 34, y + 29), n, 17, (255, 255, 255), anchor="mm")
        text(d, (x + 58, y + 6), title, 15, NAVY)
        text(d, (x + 58, y + 26), detail, 11.5, (58, 74, 107), bold=False)
        text(d, (x + 58, y + 42), price, 12, (179, 0, 27))
    text(d, (x + 14, 312), "MARKET WATCH", 16, NAVY)
    for i, (name, detail, pct, col) in enumerate(ROSTER):
        y = 334 + i * 38
        d.ellipse([x + 14, y + 2, x + 34, y + 22], fill=col, outline=INK, width=2)
        text(d, (x + 42, y), name, 14, NAVY)
        text(d, (x + 42, y + 18), detail, 11, (58, 74, 107), bold=False)
        text(d, (x + w - 14, y + 2), pct, 14, (179, 0, 27), anchor="ra")
    text(d, (x + 14, 488), f"TRICKS · coin ×{coins} · parasol ×{parasols}", 15, NAVY)
    text(d, (x + 14, 506), "coin clatters a warden round", 11.5, (58, 74, 107), bold=False)
    # Near-miss strip, controls, dark counts footer.
    rr(d, [12, 532, 1012, 572], 10, fill=(122, 16, 32) if wary >= 70 else (39, 65, 86))
    text(d, (512, 552), near, 15, GOLD, anchor="mm")
    text(d, (512, 586),
         "WASD/arrows move · Shift dash (loud) · Space WAIT −$44 · E lift · Q/click coin · F parasol · R retry · N next",
         13, NAVY, anchor="mm")
    d.rectangle([0, 602, 1024, 640], fill=DARK)
    text(d, (512, 621),
         "48 MARKETS × 8 SUNS = 384 LEVELS · 20 COVER KINDS · 1,152 MEDALS · BOT 384/384 UNSEEN",
         16, GOLD, anchor="mm")


def save(img, name):
    path = os.path.join(OUT, name)
    img.convert("RGB").save(path, quality=82)
    print(name, os.path.getsize(path))


def shot1():
    img = Image.new("RGBA", (1024, 640), CREAM)
    chrome(img)
    scene(img, wardens=[(252, 168, 0.55, 0), (566, 262, 2.75, 1),
                        (176, 384, -0.55, 2), (492, 396, 2.95, 3)],
          cat_pos=(302, 302))
    save(img, "1-the-marigold-noon.jpg")


def shot2():
    img = Image.new("RGBA", (1024, 640), CREAM)
    chrome(img, level=237, market="ANEMONE COURT", sun="SUN SOUTH-WEST",
           wary=18, clock="0:38", par="0:48", value="$1,126", parasols=1,
           near="SHADE RECOVERY · wary 76% → 18% in 6.0s · parasol shade held · Rosa hunts the wrong aisle")
    scene(img, shade=(392, 300, 142, 70),
          wardens=[(238, 176, 0.2, 0), (584, 238, 3.0, 1),
                   (168, 368, -0.2, 2), (500, 398, 3.5, 3)],
          cat_pos=(392, 306), brooch_label="$1,126", parasol=True)
    save(img, "2-shade-recovery.jpg")


def shot3():
    img = Image.new("RGBA", (1024, 640), CREAM)
    chrome(img, level=164, wary=12, clock="0:12",
           near="MARKET ALMANAC · 48 markets × 8 suns · every shade window forecast before you move")
    scene(img, shade=(300, 290, 138, 66),
          wardens=[(252, 168, 0.9, 0), (566, 262, 2.9, 1),
                   (176, 384, -0.9, 2), (478, 392, 3.1, 3)],
          cat_pos=(286, 300), cat_ring=False)
    d = ImageDraw.Draw(img, "RGBA")
    # Almanac panel over scene lower-left: cover kinds + sun table.
    rr(d, [SX + 16, SY + 272, SX + 348, SY + 442], 12,
       fill=(255, 250, 240, 246), outline=NAVY, width=3)
    text(d, (SX + 32, SY + 282), "ALMANAC · 20 COVER KINDS", 16, NAVY)
    kinds = ["indigo shade 100%", "parasol shade 96%", "fountain shadow 92%",
             "stall shadow 90%", "crate stack 88%", "flower cart 86%",
             "topiary 84% · trellis 82%", "awning 80% · barrel 78%",
             "+ 11 more, each priced in wary"]
    for i, k in enumerate(kinds):
        text(d, (SX + 32, SY + 306 + i * 15), "· " + k, 12.5, (58, 74, 107),
             bold=(i < 2))
    save(img, "3-market-almanac.jpg")


def shot4():
    img = Image.new("RGBA", (1024, 640), CREAM)
    chrome(img, level=164, wary=4, clock="0:44",
           near="OUT UNSEEN · grade S · ★ unseen  ★ under par  ★ no toll · brooch kept $1,080")
    scene(img, shade=(430, 320, 140, 68),
          wardens=[(252, 168, 1.2, 0), (566, 262, 2.6, 1),
                   (176, 384, -1.2, 2), (478, 392, 2.9, 3)],
          cat_pos=(612, 392), cat_hidden=False, cat_ring=False)
    d = ImageDraw.Draw(img, "RGBA")
    # Grade stamp, clear of the headline.
    d.ellipse([SX + 540, SY + 66, SX + 640, SY + 166], fill=(29, 122, 79),
              outline=GOLD, width=5)
    text(d, (SX + 590, SY + 104), "S", 52, (255, 255, 255), anchor="mm")
    text(d, (SX + 590, SY + 140), "UNSEEN", 13, GOLD, anchor="mm")
    save(img, "4-unseen-grade-s.jpg")


if __name__ == "__main__":
    shot1()
    shot2()
    shot3()
    shot4()
