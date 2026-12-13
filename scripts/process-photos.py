"""Derive web assets from Avian's supplied photos (2026-12-12). Originals are read, never modified.

Usage: python3 -I scripts/process-photos.py /mnt/user-data/uploads

Outputs JPEG masters (next/image serves AVIF/WebP from them at request size). Photos that are not cleared for
publication (unconfirmed role, identifiable minors without consent) go to media/pending/, which is gitignored
because the repository is public: see docs/COMPLIANCE.md P-18 to P-21.
"""
import os
import sys
from PIL import Image, ImageOps

src = sys.argv[1]
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
pub = os.path.join(root, 'public')
pending = os.path.join(root, 'media', 'pending')
for d in ('people', 'photos'):
    os.makedirs(os.path.join(pub, d), exist_ok=True)
os.makedirs(pending, exist_ok=True)


def load(name):
    return ImageOps.exif_transpose(Image.open(os.path.join(src, name))).convert('RGB')


def save(im, path, size=None, q=86):
    if size:
        im = im.resize(size, Image.LANCZOS)
    im.save(path, 'JPEG', quality=q, optimize=True, progressive=True)
    print(path, im.size, os.path.getsize(path))


# 1. Studio headshot (landscape, grey backdrop): About, bio and press kit download.
save(load('b173ac26-image.jpg'), os.path.join(pub, 'people/avian-singh-studio.jpg'), q=88)

# 2. Office portrait (navy suit, burgundy tie): primary hero, OG image, one-sheet.
office = load('e2327167-image.jpg')  # 832 x 1248
save(office, os.path.join(pub, 'people/avian-singh-office.jpg'), q=88)  # full 2:3, press kit download
save(office.crop((0, 24, 832, 1064)), os.path.join(pub, 'people/avian-singh-hero.jpg'), q=88)  # 4:5 hero, 832 x 1040

# 3. 2026 FIFA World Cup, Houston (phone screenshots; black bars are rows 0-250 and 2544-2795).
wc1 = load('0627a432-image.png').crop((440, 700, 1290, 1833))  # 850 x 1133 (3:4), the tournament screen mostly out of frame
save(wc1, os.path.join(pub, 'photos/world-cup-houston-stands.jpg'), (840, 1120))
wc2 = load('c60a6556-image.png').crop((0, 850, 1290, 2462))  # 4:5, from behind, looking over the bowl
save(wc2, os.path.join(pub, 'photos/world-cup-houston-bowl.jpg'), (960, 1200))

# 4. Family photo: top frame only, cropped to the three of them. About page only (COMPLIANCE P-22).
save(load('187347fb-image.jpg').crop((330, 38, 1010, 888)), os.path.join(pub, 'photos/family-first.jpg'), (640, 800), q=84)

# 5. Hot Foot Coffee booth: Avian is a co-founder (confirmed 2026-12-12). The co-founder has not consented to appear,
#    so the crop keeps Avian and the brand's banner only; no part of the co-founder is in frame. Only this crop is
#    committed (the repository is public); the original stays out of git.
save(load('23dc4535-image.jpg').crop((66, 372, 666, 1172)), os.path.join(pub, 'photos/hot-foot-coffee-booth.jpg'), (600, 800), q=84)

# 6. Field photo with two athletes (minors, no parental consent): never processed or published (Avian, 2026-12-12).

# 7. Coaching clip: scripts/privacy-video.sh renders the only published version (athletes obscured in every frame).
