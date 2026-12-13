#!/usr/bin/env python3
"""
Avian Singh brand assets: outlined logo SVGs, favicon, and raster templates (LinkedIn banner, OG template, social
templates). Run from the repo root: `npm run brand:assets` (needs Python 3 with fontTools, rsvg-convert, and the brand
TTFs in ~/.local/share/fonts, which this script installs from @fontsource if missing).

Outputs:
  public/brand/            logo SVGs used by the site and downloadable from /speaking#kit
  brand/                   the full kit (also copied to BRAND_OUT if set)
"""
import base64, os, shutil, subprocess, sys
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen

ROOT = Path(__file__).resolve().parent.parent
FS = ROOT / 'node_modules/@fontsource'
OUT = ROOT / 'brand'
PUB = ROOT / 'public/brand'
EXTRA = Path(os.environ['BRAND_OUT']) if os.environ.get('BRAND_OUT') else None

# Brand v2, Noir & Brass (docs/BRAND.md). SIGNAL is Brass, EMBER is Bronze; names kept from v1.
INK, PAPER, NIGHT, SIGNAL, EMBER, STONE, LINE, ASH = '#111110', '#F6F1E7', '#0A0A0A', '#C9A35C', '#7A5A24', '#5A554C', '#DED6C6', '#ABA597'
SERIF = 'Source Serif 4'


def font(weight):
    return TTFont(FS / f'archivo/files/archivo-latin-{weight}-normal.woff')


def outline(text, weight=900, size=100, tracking=0.0):
    """Text as one SVG path (baseline at y=0, y down), plus advance width and cap height, in px at `size`."""
    f = font(weight)
    gs = f.getGlyphSet()
    cmap = f.getBestCmap()
    upm = f['head'].unitsPerEm
    scale = size / upm
    x = 0.0
    parts = []
    for ch in text:
        gname = cmap.get(ord(ch))
        if gname is None:
            continue
        g = gs[gname]
        pen = SVGPathPen(gs)
        g.draw(pen)
        d = pen.getCommands()
        if d:
            parts.append(f'<path transform="translate({x:.2f} 0) scale({scale:.5f} {-scale:.5f})" d="{d}"/>')
        x += g.width * scale + tracking * size
    x -= tracking * size
    cap = f['OS/2'].sCapHeight * scale
    return ''.join(parts), x, cap


def svg(w, h, body, title):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" width="{w:.0f}" height="{h:.0f}" role="img" aria-label="{title}"><title>{title}</title>{body}</svg>\n'


def wordmark(fill, size=100):
    # v2: Archivo SemiBold, wide tracking (0.28em): quiet, tailored, confident.
    paths, w, cap = outline('AVIAN SINGH', 600, size, 0.28)
    pad = 0
    return w + pad * 2, cap, f'<g fill="{fill}" transform="translate({pad} {cap:.2f})">{paths}</g>'


def monogram(tile, letters, slash, s=512):
    """A/S monogram: A and S in Archivo Black with a signal slash between, on a square tile."""
    size = s * 0.5
    pa, wa, cap = outline('A', 900, size)
    ps, ws, _ = outline('S', 900, size)
    gap = s * 0.16
    total = wa + gap + ws
    x0 = (s - total) / 2
    y0 = (s + cap) / 2
    sx = x0 + wa + gap / 2
    sl = f'<path fill="{slash}" d="M{sx + s*0.055:.1f} {y0 - cap - s*0.03:.1f} L{sx + s*0.085:.1f} {y0 - cap - s*0.03:.1f} L{sx - s*0.055:.1f} {y0 + s*0.03:.1f} L{sx - s*0.085:.1f} {y0 + s*0.03:.1f} Z"/>'
    body = (f'<rect width="{s}" height="{s}" fill="{tile}"/>' if tile else '') + \
        f'<g fill="{letters}"><g transform="translate({x0:.1f} {y0:.1f})">{pa}</g><g transform="translate({x0 + wa + gap:.1f} {y0:.1f})">{ps}</g></g>{sl}'
    return body


def write(path: Path, content):
    path.parent.mkdir(parents=True, exist_ok=True)
    if isinstance(content, bytes):
        path.write_bytes(content)
    else:
        path.write_text(content)


def render(svg_path: Path, png_path: Path, w=None):
    args = ['rsvg-convert', str(svg_path), '-o', str(png_path)]
    if w:
        args[1:1] = ['-w', str(w)]
    subprocess.run(args, check=True)


def portrait_uri(kind='hero'):
    """Portrait for templates: the office portrait (hero). Never the family photo (docs/COMPLIANCE.md P-22)."""
    p = ROOT / f'public/people/avian-singh-{kind}.jpg'
    return 'data:image/jpeg;base64,' + base64.b64encode(p.read_bytes()).decode()


def main():
    logos = OUT / 'logo'
    # Wordmarks
    for name, fill in [('ink', INK), ('paper', PAPER), ('signal', SIGNAL)]:
        w, h, body = wordmark(fill)
        write(logos / f'wordmark-{name}.svg', svg(w, h, body, 'Avian Singh'))
    # Monograms
    variants = {'ink': (NIGHT, PAPER, SIGNAL), 'paper': (PAPER, INK, EMBER), 'signal': (SIGNAL, INK, PAPER), 'clear-ink': (None, INK, EMBER)}
    for name, (tile, letters, slash) in variants.items():
        write(logos / f'monogram-{name}.svg', svg(512, 512, monogram(tile, letters, slash), 'A/S, Avian Singh monogram'))
    # Horizontal lockup: monogram tile + wordmark
    for name, (tile, txt, slash) in {'ink-on-paper': (NIGHT, INK, SIGNAL), 'paper-on-night': (SIGNAL, PAPER, NIGHT)}.items():
        ww, wh, wbody = wordmark(txt, 100)
        tilesize = 150
        mono = monogram(tile, PAPER if name == 'ink-on-paper' else INK, slash, tilesize)
        gap = 40
        total_w = tilesize + gap + ww
        body = f'<g>{mono}</g><g transform="translate({tilesize + gap} {(tilesize - wh) / 2:.1f})">{wbody}</g>'
        write(logos / f'lockup-{name}.svg', svg(total_w, tilesize, body, 'Avian Singh'))
    # Favicon / app icon (ink tile)
    write(ROOT / 'src/app/icon.svg', svg(512, 512, monogram(NIGHT, PAPER, SIGNAL), 'Avian Singh'))
    for f in ['wordmark-ink.svg', 'wordmark-paper.svg', 'monogram-ink.svg', 'monogram-signal.svg', 'lockup-ink-on-paper.svg', 'lockup-paper-on-night.svg']:
        write(PUB / f, (logos / f).read_text())
    for f in ['monogram-ink.svg', 'monogram-signal.svg']:
        render(logos / f, logos / f.replace('.svg', '-512.png'))

    # LinkedIn banner 1584x396 (+ @2x 3168x792), v3 "business card" (Avian, 2026-12-12): name, one line, three
    # numbers, no newsletter. LinkedIn's profile photo covers roughly x 0-430 on desktop (lower left) and the
    # centre-left on mobile, and mobile crops the top and bottom edges, so every word sits in x 600-1530, y 70-330.
    # The left field carries only decoration (a hairline grid and a faint brass slash) that may be covered.
    ww, wh, wb = wordmark(PAPER, 22)
    grid = ''.join(f'<line x1="{x}" y1="0" x2="{x}" y2="396" stroke="#1A1A18" stroke-width="1"/>' for x in range(48, 560, 48))
    stats = [('100+', 'BUSINESSES CONSULTED ON'), ('$3B+', 'SALES VOLUME, TEAM BUILT'), ('$1.2B', 'PIPELINE BUILT')]
    cols = ''
    for i, (v, l) in enumerate(stats):
        x = 600 + i * 310
        cols += f'<text x="{x}" y="282" font-family="{SERIF}" font-weight="600" font-size="44" fill="{SIGNAL}" letter-spacing="-0.8">{v}</text>'
        cols += f'<text x="{x}" y="316" font-family="Archivo" font-weight="600" font-size="13" fill="{ASH}" letter-spacing="3.2">{l}</text>'
        if i:
            cols += f'<rect x="{x - 26}" y="246" width="1" height="76" fill="#2E2C27"/>'
    banner = f'''<svg xmlns="http://www.w3.org/2000/svg" width="1584" height="396" viewBox="0 0 1584 396">
<defs>
<radialGradient id="glow" cx="0.18" cy="0.5" r="0.55"><stop offset="0" stop-color="{SIGNAL}" stop-opacity="0.16"/><stop offset="1" stop-color="{SIGNAL}" stop-opacity="0"/></radialGradient>
<linearGradient id="fade" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="{NIGHT}" stop-opacity="0"/><stop offset="1" stop-color="{NIGHT}" stop-opacity="1"/></linearGradient>
</defs>
<rect width="1584" height="396" fill="{NIGHT}"/>
<rect width="1584" height="396" fill="url(#glow)"/>
<g>{grid}</g>
<rect x="300" y="0" width="260" height="396" fill="url(#fade)"/>
<path d="M 470 -20 L 250 416" stroke="{SIGNAL}" stroke-opacity="0.55" stroke-width="1.5"/>
<rect x="560" y="0" width="1" height="396" fill="#2A2824"/>
<g transform="translate(600 78)">{wb}</g>
<rect x="{600 + ww + 22}" y="{78 + wh / 2:.1f}" width="56" height="1" fill="{SIGNAL}"/>
<text x="{600 + ww + 96}" y="{78 + wh:.1f}" font-family="Archivo" font-weight="600" font-size="13" fill="{ASH}" letter-spacing="3.5">TORONTO</text>
<text x="598" y="190" font-family="{SERIF}" font-weight="600" font-size="56" fill="{PAPER}" letter-spacing="-1.4">Dealmaker. Operator. <tspan font-style="italic" font-weight="400" fill="{SIGNAL}">High performer.</tspan></text>
{cols}
</svg>'''
    write(OUT / 'linkedin/linkedin-banner-1584x396.svg', banner)
    render(OUT / 'linkedin/linkedin-banner-1584x396.svg', OUT / 'linkedin/linkedin-banner-1584x396.png')
    render(OUT / 'linkedin/linkedin-banner-1584x396.svg', OUT / 'linkedin/linkedin-banner-3168x792@2x.png', 3168)

    portrait = portrait_uri('hero')
    portrait_bw = portrait_uri('bw')  # studio headshot crop, black and white
    mono_small = monogram(SIGNAL, INK, PAPER, 96)

    # OG template 1200x630 (the site generates per-page cards with next/og in the same layout)
    og = f'''<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="{NIGHT}"/>
<image href="{portrait}" x="760" y="0" width="440" height="550" preserveAspectRatio="xMidYMin slice"/>
<rect x="760" y="550" width="440" height="2" fill="{SIGNAL}"/>
<text x="790" y="600" font-family="Archivo" font-weight="600" font-size="20" fill="{PAPER}" letter-spacing="5.6">AVIANSINGH.COM</text>
<rect x="64" y="56" width="60" height="60" fill="none" stroke="{SIGNAL}" stroke-width="1"/>
<text x="94" y="94" text-anchor="middle" font-family="Archivo" font-weight="900" font-size="22" fill="{PAPER}">A<tspan fill="{SIGNAL}">/</tspan>S</text>
<text x="144" y="94" font-family="Archivo" font-weight="600" font-size="22" fill="{PAPER}" letter-spacing="6">AVIAN SINGH</text>
<text x="64" y="232" font-family="Archivo" font-weight="600" font-size="18" fill="{SIGNAL}" letter-spacing="4.3">ESSAY · SYSTEMS &amp; HOW-TO</text>
<text font-family="{SERIF}" font-weight="600" font-size="62" fill="{PAPER}" letter-spacing="-1.5"><tspan x="64" y="310">Title of the</tspan><tspan x="64" y="380">piece goes here</tspan><tspan x="64" y="450">in three lines</tspan></text>
<text x="64" y="560" font-family="{SERIF}" font-style="italic" font-size="24" fill="{ASH}">Build the team. Close the deal. Show the work.</text>
</svg>'''
    write(OUT / 'og/og-template-1200x630.svg', og)
    render(OUT / 'og/og-template-1200x630.svg', OUT / 'og/og-template-1200x630.png')

    # Social templates
    social = OUT / 'social'
    quote = f'''<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">
<rect width="1080" height="1350" fill="{PAPER}"/>
<rect x="80" y="80" width="80" height="2" fill="{EMBER}"/>
<text x="80" y="300" font-family="{SERIF}" font-style="italic" font-size="240" fill="{EMBER}">“</text>
<text font-family="{SERIF}" font-weight="600" font-size="84" fill="{INK}" letter-spacing="-1.5"><tspan x="80" y="460">A pipeline is a</tspan><tspan x="80" y="560">list of maybes.</tspan><tspan x="80" y="660">Revenue is a</tspan><tspan x="80" y="760">signed yes.</tspan></text>
<line x1="80" y1="1130" x2="1000" y2="1130" stroke="{INK}" stroke-width="2"/>
<text x="80" y="1200" font-family="Archivo" font-weight="600" font-size="28" fill="{INK}" letter-spacing="8">AVIAN SINGH</text>
<text x="80" y="1248" font-family="Archivo" font-weight="500" font-size="28" fill="{STONE}">aviansingh.com</text>
</svg>'''
    write(social / 'quote-card-1080x1350.svg', quote)
    cover = f'''<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">
<rect width="1080" height="1350" fill="{NIGHT}"/>
<image href="{portrait_bw}" x="600" y="600" width="480" height="505" preserveAspectRatio="xMidYMid slice"/>
<text x="80" y="160" font-family="Archivo" font-weight="700" font-size="30" fill="{SIGNAL}" letter-spacing="4">PLAYBOOK</text>
<text font-family="{SERIF}" font-weight="600" font-size="104" fill="{PAPER}" letter-spacing="-2"><tspan x="80" y="300">Building a</tspan><tspan x="80" y="410">sales team</tspan><tspan x="80" y="520" font-style="italic" font-weight="400" fill="{SIGNAL}">from zero</tspan></text>
<text font-family="Archivo" font-weight="500" font-size="34" fill="{ASH}"><tspan x="80" y="640">The first ten seats,</tspan><tspan x="80" y="686">in order.</tspan></text>
<rect x="0" y="1105" width="1080" height="2" fill="{SIGNAL}"/>
<text x="80" y="1210" font-family="Archivo" font-weight="600" font-size="36" fill="{PAPER}" letter-spacing="10">AVIAN SINGH</text>
<text x="80" y="1270" font-family="{SERIF}" font-style="italic" font-size="32" fill="{SIGNAL}">Swipe for the system  →</text>
</svg>'''
    write(social / 'carousel-cover-1080x1350.svg', cover)
    slide = f'''<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">
<rect width="1080" height="1350" fill="{PAPER}"/>
<text x="80" y="300" font-family="{SERIF}" font-weight="600" font-size="260" fill="{EMBER}">02</text>
<text font-family="{SERIF}" font-weight="600" font-size="76" fill="{INK}" letter-spacing="-1"><tspan x="80" y="470">Hire the closer</tspan><tspan x="80" y="560">before the</tspan><tspan x="80" y="650">manager.</tspan></text>
<text font-family="Source Serif 4" font-size="38" fill="{STONE}"><tspan x="80" y="780">One line of explanation goes here,</tspan><tspan x="80" y="830">in the serif, at most three lines.</tspan></text>
<text x="80" y="1260" font-family="Archivo" font-weight="600" font-size="24" fill="{INK}" letter-spacing="6">AVIAN SINGH  <tspan fill="{EMBER}">/</tspan>  2 of 8</text>
</svg>'''
    write(social / 'carousel-slide-1080x1350.svg', slide)
    thumb = f'''<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
<rect width="1280" height="720" fill="{NIGHT}"/>
<image href="{portrait}" x="740" y="0" width="540" height="720" preserveAspectRatio="xMidYMin slice"/>
<rect x="740" y="0" width="2" height="720" fill="{SIGNAL}"/>
<text font-family="{SERIF}" font-weight="600" font-size="96" fill="{PAPER}" letter-spacing="-2"><tspan x="60" y="250">Five words</tspan><tspan x="60" y="350">maximum</tspan><tspan x="60" y="450" font-style="italic" font-weight="400" fill="{SIGNAL}">on a thumb</tspan></text>
<text x="60" y="620" font-family="Archivo" font-weight="600" font-size="24" fill="{PAPER}" letter-spacing="7">AVIAN SINGH</text>
</svg>'''
    write(social / 'youtube-thumbnail-1280x720.svg', thumb)
    story = f'''<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
<rect width="1080" height="1920" fill="{NIGHT}"/>
<image href="{portrait}" x="0" y="0" width="1080" height="1100" preserveAspectRatio="xMidYMin slice"/>
<rect x="0" y="1098" width="1080" height="2" fill="{SIGNAL}"/>
<rect x="0" y="1100" width="1080" height="820" fill="{NIGHT}"/>
<text x="80" y="1220" font-family="Archivo" font-weight="600" font-size="30" fill="{SIGNAL}" letter-spacing="7">NEW ESSAY</text>
<text font-family="{SERIF}" font-weight="600" font-size="96" fill="{PAPER}" letter-spacing="-1.5"><tspan x="80" y="1340">Pipeline is</tspan><tspan x="80" y="1440">not revenue.</tspan></text>
<rect x="80" y="1600" width="920" height="120" fill="none" stroke="{SIGNAL}" stroke-width="2"/>
<text x="540" y="1672" text-anchor="middle" font-family="Archivo" font-weight="600" font-size="30" fill="{PAPER}" letter-spacing="6">READ IT AT AVIANSINGH.COM</text>
</svg>'''
    write(social / 'story-1080x1920.svg', story)
    pod = f'''<svg xmlns="http://www.w3.org/2000/svg" width="3000" height="3000" viewBox="0 0 3000 3000">
<rect width="3000" height="3000" fill="{NIGHT}"/>
<image href="{portrait_bw}" x="1200" y="600" width="1800" height="2400" preserveAspectRatio="xMidYMid slice"/>
<text font-family="{SERIF}" font-weight="600" font-size="440" fill="{PAPER}" letter-spacing="-8"><tspan x="160" y="700">Avian</tspan><tspan x="160" y="1100" font-style="italic" font-weight="400" fill="{SIGNAL}">Singh</tspan></text>
<text x="160" y="1350" font-family="Archivo" font-weight="600" font-size="90" fill="{PAPER}" letter-spacing="22">ON THE RECORD</text>
</svg>'''
    write(social / 'podcast-cover-3000x3000.svg', pod)
    for f in ['quote-card-1080x1350', 'carousel-cover-1080x1350', 'carousel-slide-1080x1350', 'youtube-thumbnail-1280x720', 'story-1080x1920']:
        render(social / f'{f}.svg', social / f'{f}.png')
    render(social / 'podcast-cover-3000x3000.svg', social / 'podcast-cover-3000x3000.png', 1500)

    if EXTRA:
        if EXTRA.exists():
            for p in OUT.rglob('*'):
                if p.is_file():
                    dest = EXTRA / p.relative_to(OUT)
                    dest.parent.mkdir(parents=True, exist_ok=True)
                    shutil.copy2(p, dest)
    print('brand assets written to', OUT)


if __name__ == '__main__':
    sys.exit(main())
