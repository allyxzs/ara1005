#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real watchtower UI: dark green background, lime accent,
parcel grid cards with health numbers and fire-risk meters, alert pills.
Deterministic: fixed fictional demo values, no randomness.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (7, 15, 9)
PANEL = (20, 38, 24)
LINE = (42, 74, 48)
LIME = (163, 230, 53)
LIME2 = (101, 163, 13)
TEXT = (236, 252, 203)
MUTED = (157, 184, 162)
ORANGE = (251, 146, 60)
RED = (248, 113, 113)
YELLOW = (250, 204, 21)

# (id, name, health, fire, band color) — same values as the demo.
PARCELS = [
    ("A1", "North Ridge", 94.5, 0, LIME),
    ("A2", "River Bend", 91.6, 2, LIME),
    ("B1", "Dry Plateau", 52.4, 66, YELLOW),
    ("B2", "Ember Slope", 42.6, 100, YELLOW),
    ("C1", "New Clearing", 60.0, 20, (74, 222, 128)),
    ("C2", "Young Regrowth", 69.0, 6, (74, 222, 128)),
    ("D1", "Old Growth Core", 97.3, 0, LIME),
    ("D2", "Edge Fragment", 46.9, 51, YELLOW),
]
ALERTS = [
    ("CRITICAL", "B2 · Fire", RED),
    ("CRITICAL", "C1 · Deforestation", RED),
    ("HIGH", "B1 · Fire", ORANGE),
    ("MEDIUM", "D2 · Heat", YELLOW),
]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def rounded(d, box, r, **kw):
    d.rounded_rectangle(box, radius=r, **kw)


def draw_frame(w=1280, h=800, scan=0.0, pulse=0):
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img, "RGBA")
    # ambient glows
    d.ellipse([w - 520, -260, w + 160, 300], fill=(29, 58, 30, 90))
    d.ellipse([-260, 300, 320, 760], fill=(18, 41, 26, 80))
    # tower mark
    rounded(d, [48, 40, 112, 78], 10, fill=(163, 230, 53, 46), outline=LIME, width=3)
    d.ellipse([74, 52, 86, 64], fill=LIME)
    for x0, x1 in [(58, 46), (80, 80), (102, 114)]:
        d.line([x0, 78, x1, 128], fill=LIME2, width=5)
    d.line([50, 104, 110, 104], fill=(63, 98, 18), width=4)
    d.text((132, 42), "ARA 1005 · Forest Monitor", font=font(40, True), fill=TEXT)
    d.text((134, 92), "Watchtower for forest parcels: health, humidity, fire / drought / clearing alerts",
           font=font(19), fill=MUTED)
    # language pills
    x = w - 250
    rounded(d, [x, 44, x + 202, 88], 22, fill=PANEL, outline=LINE, width=2)
    for i, lab in enumerate(["EN", "PT", "ES"]):
        bx = x + 8 + i * 64
        if i == 0:
            rounded(d, [bx, 50, bx + 58, 82], 16, fill=LIME)
            d.text((bx + 16, 57), lab, font=font(17, True), fill=(22, 36, 10))
        else:
            d.text((bx + 16, 57), lab, font=font(17, True), fill=MUTED)
    # summary stats
    stats = [("74.21/100", "Area-weighted health"), ("2970 ha", "Total area"),
             ("8", "Parcels watched"), ("10", "Active alerts")]
    sw = (w - 96 - 3 * 16) // 4
    for i, (v, k) in enumerate(stats):
        x = 48 + i * (sw + 16)
        rounded(d, [x, 146, x + sw, 238], 20, fill=PANEL, outline=LINE, width=2)
        d.text((x + 20, 162), v, font=font(36, True), fill=LIME)
        d.text((x + 20, 208), k, font=font(16), fill=MUTED)
    # parcel grid 4x2
    cw = (w - 96 - 3 * 16) // 4
    for i, (pid, name, health, fire, color) in enumerate(PARCELS):
        x = 48 + (i % 4) * (cw + 16)
        y = 262 + (i // 4) * 196
        rounded(d, [x, y, x + cw, y + 180], 20, fill=(24, 44, 28), outline=LINE, width=2)
        d.text((x + 18, y + 14), pid, font=font(15, True), fill=LIME)
        d.text((x + 18, y + 36), name, font=font(20, True), fill=TEXT)
        d.text((x + 18, y + 66), f"{health:g}", font=font(42, True), fill=TEXT)
        d.text((x + 18 + int(d.textlength(f"{health:g}", font=font(42, True))) + 8, y + 92),
               "Health", font=font(15), fill=MUTED)
        # health meter
        rounded(d, [x + 18, y + 120, x + cw - 18, y + 130], 5, fill=(16, 34, 15))
        rounded(d, [x + 18, y + 120, x + 18 + (cw - 36) * health / 100, y + 130], 5, fill=color)
        d.text((x + 18, y + 138), "Fire risk", font=font(14), fill=MUTED)
        d.text((x + cw - 70, y + 138), f"{fire}/100", font=font(14, True), fill=TEXT)
        rounded(d, [x + 18, y + 160, x + cw - 18, y + 168], 4, fill=(16, 34, 15))
        if fire > 0:
            rounded(d, [x + 18, y + 160, x + 18 + (cw - 36) * fire / 100, y + 168], 4,
                    fill=RED if fire >= 80 else ORANGE)
        if pid == "B2" and pulse:
            r = 8 + pulse * 4
            d.ellipse([x + cw - 34 - r, y + 14 - r, x + cw - 34 + r, y + 14 + r],
                      outline=RED, width=3)
    # scanning beam from the tower across the grid (demo.gif motion)
    if scan > 0:
        sx = 48 + scan * (w - 96)
        d.line([80, 60, sx, 262], fill=(163, 230, 53, 70), width=3)
        d.line([sx, 262, sx, 646], fill=(163, 230, 53, 110), width=3)
    # alerts row
    y = 662
    x = 48
    for sev, label, color in ALERTS:
        label_full = f"{sev}  {label}"
        tw = int(d.textlength(label_full, font=font(16, True))) + 36
        rounded(d, [x, y, x + tw, y + 44], 14, fill=PANEL, outline=LINE, width=2)
        d.rectangle([x, y + 6, x + 6, y + 38], fill=color)
        d.text((x + 18, y + 12), label_full, font=font(16, True), fill=TEXT)
        x += tw + 14
    d.text((48, 730), "Local only · 127.0.0.1:10050 · fictional demo parcels · does not replace official satellite monitoring",
           font=font(16), fill=MUTED)
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    draw_frame().save(ASSETS / "print.png")
    frames = []
    for i in range(24):  # ~2.4 s loop: beam sweeps, fire alert pulses
        frames.append(draw_frame(scan=i / 23, pulse=i % 3).resize((768, 480)).convert("P", palette=Image.ADAPTIVE, colors=128))
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=100, loop=0)
    print("wrote", ASSETS / "print.png", "and", ASSETS / "demo.gif")


if __name__ == "__main__":
    main()
