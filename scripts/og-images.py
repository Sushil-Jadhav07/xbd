"""Generates the 1200x630 social-share images in public/og/ (the og:image of each page).

Run:  python3 scripts/og-images.py --fonts <dir>
<dir> must hold PlayfairDisplay[wght].ttf, SourceSans3[wght].ttf and IBMPlexMono-Medium.ttf
(free from github.com/google/fonts). Add a page to PAGES and re-run when a new page needs one.
"""
import argparse
import os
from PIL import Image, ImageDraw, ImageFont

NAVY, NAVY_LINE, PAPER, MUTE, GOLD = "#18202E", "#343E50", "#F7F4EE", "#B9C0CC", "#C9A45C"
W, H, PAD = 1200, 630, 80

# file name -> (eyebrow, title, subtitle)
PAGES = {
    "home": ("Exponential by Design · XBD", "Exponential growth is a design problem.", "A book, a learning programme and a transformation practice built on one framework."),
    "book": ("The book · Anuj Pandey", "Exponential by Design", "Why some organisations compound in an AI-first world while others only grow."),
    "about": ("About", "Anuj Pandey", "Founder of XBD Consulting and author of Exponential by Design."),
    "contact": ("Contact", "Start a conversation.", "Every enquiry is read by the XBD team and answered within one business day."),
    "insights": ("Insights", "Long-form thinking on exponential growth.", "Essays by Anuj Pandey on AI, design and the exponential enterprise."),
    "org": ("REWIRE X for Organisations", "Redesign the business for exponential growth.", "From a 3-day Vision Workshop to an organisation of AI practitioners."),
    "glossary": ("The X-Framework", "Definitions of every term.", "Convergence, Divergence and the X-Factor, explained in one sentence each."),
    "privacy": ("Legal", "Privacy notice", "How XBD collects, uses and protects your personal data."),
    "terms": ("Legal", "Terms of use", "The terms that apply when you use the XBD website."),
    "a-ci": ("Insights · Essay", "Compounding Intelligence and the next Fortune 100", "Why the next giants will be designed to compound, not just to grow."),
    "a-dt": ("Insights · Essay", "The end of traditional digital transformation", "Why adding AI to a linear business only makes it slightly faster."),
    "a-xos": ("Insights · Essay", "The Exponential Operating System (X-OS)", "The algorithmic operations behind the exponential enterprise."),
    "learning-hub": ("REWIRE X · Learning Hub", "Six modules that turn the book into capability.", "Self-paced learning for leaders and management students."),
    "the-exponential-shift": ("REWIRE X · Module 1", "The Exponential Shift", "42 lessons and 16 company cases on why growth is now a design problem."),
    "hyper-convergence": ("REWIRE X · Module 2", "Hyper-convergence", "How autonomous platforms and converging networks create compounding growth."),
    "course-the-exponential-shift": ("Enrol · REWIRE X Module 1", "The Exponential Shift", "Founding cohort open. Watch three free lessons first."),
}
# Insights pages also reference long-named copies in their JSON-LD.
ALIASES = {
    "compounding-intelligence": "a-ci",
    "end-of-traditional-digital-transformation": "a-dt",
    "exponential-operating-system": "a-xos",
}


def font(path, size, weight=None):
    f = ImageFont.truetype(path, size)
    if weight:
        try:
            f.set_variation_by_name(weight)
        except Exception:
            pass
    return f


def wrap(draw, text, fnt, width):
    lines, line = [], ""
    for word in text.split():
        trial = f"{line} {word}".strip()
        if draw.textlength(trial, font=fnt) <= width:
            line = trial
        else:
            lines.append(line)
            line = word
    lines.append(line)
    return lines


def render(eyebrow, title, subtitle, fonts, logo):
    img = Image.new("RGB", (W, H), NAVY)
    d = ImageDraw.Draw(img)
    # framework motif: concentric arcs on the right
    for i, r in enumerate(range(120, 520, 70)):
        d.ellipse((W - 160 - r, H // 2 - r, W - 160 + r, H // 2 + r), outline=NAVY_LINE, width=2)
    d.ellipse((W - 172, H // 2 - 12, W - 148, H // 2 + 12), fill=GOLD)
    d.rectangle((0, 0, W, 6), fill=GOLD)

    mono = font(fonts["mono"], 22)
    d.text((PAD, PAD), eyebrow.upper(), font=mono, fill=GOLD)

    width = W - PAD * 2 - 220
    size = 72
    while True:
        tf = font(fonts["serif"], size, "Bold")
        lines = wrap(d, title, tf, width)
        if len(lines) <= 3 or size <= 48:
            break
        size -= 6
    y = PAD + 60
    for ln in lines:
        d.text((PAD, y), ln, font=tf, fill=PAPER)
        y += int(size * 1.18)

    sf = font(fonts["sans"], 28, "Regular")
    y += 18
    for ln in wrap(d, subtitle, sf, width)[:2]:
        d.text((PAD, y), ln, font=sf, fill=MUTE)
        y += 40

    # footer: logo + domain
    lh = 64
    lg = logo.resize((int(logo.width * lh / logo.height), lh))
    img.paste(lg, (PAD - 8, H - PAD - lh + 10), lg)
    d.text((W - PAD, H - PAD - 10), "xbd.co.in", font=font(fonts["mono"], 22), fill=MUTE, anchor="rs")
    return img


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--fonts", required=True)
    ap.add_argument("--out", default="public/og")
    a = ap.parse_args()
    fonts = {
        "serif": os.path.join(a.fonts, "PlayfairDisplay[wght].ttf"),
        "sans": os.path.join(a.fonts, "SourceSans3[wght].ttf"),
        "mono": os.path.join(a.fonts, "IBMPlexMono-Medium.ttf"),
    }
    logo = Image.open("src/asset/logomain.png").convert("RGBA")
    os.makedirs(a.out, exist_ok=True)
    for name, (eyebrow, title, subtitle) in PAGES.items():
        render(eyebrow, title, subtitle, fonts, logo).save(os.path.join(a.out, f"{name}.png"), optimize=True)
    for alias, src in ALIASES.items():
        Image.open(os.path.join(a.out, f"{src}.png")).save(os.path.join(a.out, f"{alias}.png"), optimize=True)
    print(f"wrote {len(PAGES) + len(ALIASES)} images to {a.out}")


if __name__ == "__main__":
    main()
