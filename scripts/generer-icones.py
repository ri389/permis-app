# Génère les icônes de l'appli (panneau de danger avec un cœur).
# Usage : python scripts/generer-icones.py assets/images  (puis supprimer apercu.png)
import math, sys, os
from PIL import Image, ImageDraw

OUT = sys.argv[1]
BLEU = (31, 90, 166, 255)
ROUGE = (213, 43, 30, 255)
BLANC = (255, 255, 255, 255)
SS = 4  # suréchantillonnage pour l'anticrénelage

def coeur(d, cx, cy, taille, couleur):
    """Cœur classique : deux disques et une pointe tangente."""
    r = taille * 0.27
    ox = taille * 0.235
    oy = cy - taille * 0.12
    for sx in (-1, 1):
        x = cx + sx * ox
        d.ellipse([x - r, oy - r, x + r, oy + r], fill=couleur)
    pointe = (cx, cy + taille * 0.52)
    # tangentes depuis la pointe vers chaque disque
    pts = []
    for sx in (-1, 1):
        x = cx + sx * ox
        dx, dy = x - pointe[0], oy - pointe[1]
        dist = math.hypot(dx, dy)
        ang = math.atan2(dy, dx) + sx * math.asin(r / dist)
        lt = math.sqrt(dist ** 2 - r ** 2)
        pts.append((pointe[0] + lt * math.cos(ang), pointe[1] + lt * math.sin(ang)))
    d.polygon([pointe, pts[0], (cx - ox, oy), (cx, oy), (cx + ox, oy), pts[1]], fill=couleur)

def triangle(d, cx, cy, cote, rayon, couleur):
    """Triangle équilatéral pointe en haut, coins arrondis, tenant dans un côté `cote`."""
    h = cote * math.sqrt(3) / 2
    V = [(cx, cy - h / 2), (cx + cote / 2, cy + h / 2), (cx - cote / 2, cy + h / 2)]
    G = (cx, cy - h / 2 + 2 * h / 3)
    # sommets rentrés de 2r vers le centre : le triangle arrondi garde la même enveloppe
    I = []
    for x, y in V:
        dx, dy = G[0] - x, G[1] - y
        n = math.hypot(dx, dy)
        I.append((x + dx / n * 2 * rayon, y + dy / n * 2 * rayon))
    d.polygon(I, fill=couleur)
    for i in range(3):
        (x1, y1), (x2, y2) = I[i], I[(i + 1) % 3]
        ex, ey = x2 - x1, y2 - y1
        n = math.hypot(ex, ey)
        nx, ny = ey / n * rayon, -ex / n * rayon  # normale sortante (sens horaire à l'écran)
        d.polygon([(x1, y1), (x2, y2), (x2 + nx, y2 + ny), (x1 + nx, y1 + ny)], fill=couleur)
        d.polygon([(x1, y1), (x2, y2), (x2 - nx, y2 - ny), (x1 - nx, y1 - ny)], fill=couleur)
        d.ellipse([x1 - rayon, y1 - rayon, x1 + rayon, y1 + rayon], fill=couleur)

def panneau(taille, mono=False):
    """Le panneau seul sur fond transparent, occupant toute la largeur."""
    T = taille * SS
    im = Image.new('RGBA', (T, T), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    cote = T * 0.98
    cx, cy = T / 2, T / 2
    triangle(d, cx, cy, cote, T * 0.06, BLANC if mono else ROUGE)
    # le triangle intérieur partage le barycentre du triangle extérieur
    h = cote * math.sqrt(3) / 2
    gy = cy - h / 2 + 2 * h / 3
    k = 0.70
    cy2 = gy - (2 * h * k / 3) + h * k / 2
    if mono:
        # silhouette : on découpe le cœur dans le triangle plein
        coeur(d, cx, gy + T * 0.005, T * 0.32, (0, 0, 0, 0))
    else:
        triangle(d, cx, cy2, cote * k, T * 0.03, BLANC)
        coeur(d, cx, gy + T * 0.005, T * 0.29, ROUGE)
    return im.resize((taille, taille), Image.LANCZOS)

def compose(taille, part, fond=None, mono=False):
    im = Image.new('RGBA', (taille, taille), fond or (0, 0, 0, 0))
    p = panneau(int(taille * part), mono)
    im.alpha_composite(p, ((taille - p.width) // 2, (taille - p.height) // 2))
    return im

os.makedirs(OUT, exist_ok=True)
compose(1024, 0.72, BLEU).save(f'{OUT}/icon.png')
# Android adaptatif : zone sûre = 66 % centraux
compose(512, 0.50).save(f'{OUT}/android-icon-foreground.png')
Image.new('RGBA', (512, 512), BLEU).save(f'{OUT}/android-icon-background.png')
compose(432, 0.50, mono=True).save(f'{OUT}/android-icon-monochrome.png')
compose(512, 1.0).save(f'{OUT}/splash-icon.png')
compose(48, 0.9).save(f'{OUT}/favicon.png')
# planche d'aperçu
apercu = Image.new('RGBA', (1500, 560), (246, 244, 239, 255))
apercu.alpha_composite(compose(1024, 0.72, BLEU).resize((400, 400)), (40, 80))
masque = Image.new('L', (400, 400), 0); ImageDraw.Draw(masque).ellipse([0, 0, 399, 399], fill=255)
rond = Image.new('RGBA', (512, 512), BLEU); rond.alpha_composite(compose(512, 0.50))
# zone visible réelle d'une icône adaptative : 72 dp sur 108, au centre
rond = rond.crop((85, 85, 427, 427)).resize((400, 400))
apercu.paste(rond, (520, 80), masque)
apercu.alpha_composite(compose(512, 1.0).resize((300, 300)), (1060, 130))
apercu.save(f'{OUT}/apercu.png')
