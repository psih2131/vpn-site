from PIL import Image, ImageDraw, ImageChops
from pathlib import Path
import math

OUT = Path(r'd:\work\nuxt_project\vpn-site\public')
ASSETS = Path(r'd:\work\nuxt_project\vpn-site\app\assets\images')
GEN = Path(r'C:\Users\psih2\.cursor\projects\d-work-nuxt-project-vpn-site\assets')

SIZE = 2048
SCALE = 4
S = SIZE * SCALE
cx = cy = S // 2

outer_r = int(S * 0.32)
stroke = int(S * 0.072)
gap = int(S * 0.028)
slash_w = int(S * 0.095)
slash_len = int(S * 0.78)
angle_deg = -48  # bottom-left → top-right (screen y grows down)


def draw_capsule(draw, cx, cy, length, width, angle_deg, fill):
    ang = math.radians(angle_deg)
    dx = math.cos(ang)
    dy = math.sin(ang)
    px, py = -dy, dx
    half_l = length / 2
    half_w = width / 2
    x1 = cx - dx * half_l
    y1 = cy - dy * half_l
    x2 = cx + dx * half_l
    y2 = cy + dy * half_l
    corners = [
        (x1 + px * half_w, y1 + py * half_w),
        (x1 - px * half_w, y1 - py * half_w),
        (x2 - px * half_w, y2 - py * half_w),
        (x2 + px * half_w, y2 + py * half_w),
    ]
    draw.polygon(corners, fill=fill)
    r = half_w
    draw.ellipse([x1 - r, y1 - r, x1 + r, y1 + r], fill=fill)
    draw.ellipse([x2 - r, y2 - r, x2 + r, y2 + r], fill=fill)


def draw_logo_fast(bg_mode='black'):
    if bg_mode == 'black':
        base = Image.new('RGBA', (S, S), (0, 0, 0, 255))
    else:
        base = Image.new('RGBA', (S, S), (0, 0, 0, 0))

    mask = Image.new('L', (S, S), 0)
    d = ImageDraw.Draw(mask)

    bbox_o = [cx - outer_r, cy - outer_r, cx + outer_r, cy + outer_r]
    d.ellipse(bbox_o, fill=255)
    inner_r = outer_r - stroke
    bbox_i = [cx - inner_r, cy - inner_r, cx + inner_r, cy + inner_r]
    d.ellipse(bbox_i, fill=0)

    erase = Image.new('L', (S, S), 0)
    ed = ImageDraw.Draw(erase)
    draw_capsule(ed, cx, cy, slash_len + int(gap * 1.5), slash_w + 2 * gap, angle_deg, 255)
    mask = ImageChops.subtract(mask, erase)

    slash = Image.new('L', (S, S), 0)
    sd = ImageDraw.Draw(slash)
    draw_capsule(sd, cx, cy, slash_len, slash_w, angle_deg, 255)
    mask = ImageChops.lighter(mask, slash)

    white = Image.new('RGBA', (S, S), (255, 255, 255, 255))
    logo = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    logo.paste(white, (0, 0), mask)

    out = Image.alpha_composite(base, logo)
    out = out.resize((SIZE, SIZE), Image.Resampling.LANCZOS)
    return out


def cleanup_ai_to_transparent(src_path, out_path, size=2048):
    """Fallback: take AI HQ image, threshold white mark, transparent bg."""
    im = Image.open(src_path).convert('RGBA')
    im = im.resize((size, size), Image.Resampling.LANCZOS)
    px = im.load()
    w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            lum = (r + g + b) / 3
            if lum > 40:
                # soft edge
                alpha = min(255, int((lum - 40) / 180 * 255)) if lum < 220 else 255
                px[x, y] = (255, 255, 255, alpha)
            else:
                px[x, y] = (0, 0, 0, 0)
    im.save(out_path, 'PNG', optimize=True)
    return im


def cleanup_ai_to_black(src_path, out_path, size=2048):
    im = Image.open(src_path).convert('RGBA')
    im = im.resize((size, size), Image.Resampling.LANCZOS)
    px = im.load()
    w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            lum = (r + g + b) / 3
            if lum > 40:
                t = min(1.0, max(0.0, (lum - 40) / 180))
                v = int(255 * t)
                px[x, y] = (v, v, v, 255)
            else:
                px[x, y] = (0, 0, 0, 255)
    im.save(out_path, 'PNG', optimize=True)
    return im


black = draw_logo_fast('black')
transparent = draw_logo_fast('transparent')

black_path = OUT / 'darknova-logo.png'
trans_path = OUT / 'darknova-logo-transparent.png'
black.save(black_path, 'PNG', optimize=True)
transparent.save(trans_path, 'PNG', optimize=True)
print('saved', black_path)
print('saved', trans_path)

# Also save into assets for preview/use
transparent.save(ASSETS / 'logo-mark.png', 'PNG', optimize=True)
black.save(ASSETS / 'logo-mark-black.png', 'PNG', optimize=True)
print('saved assets copies')

# Clean AI version as alternate HQ if useful
ai = GEN / 'darknova-logo-black-hq.jpg'
if ai.exists():
    cleanup_ai_to_black(ai, OUT / 'darknova-logo-ai.png')
    cleanup_ai_to_transparent(ai, OUT / 'darknova-logo-ai-transparent.png')
    print('saved AI cleanup variants')

print('done')
