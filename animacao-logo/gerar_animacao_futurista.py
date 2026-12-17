"""Urban Company logo reveal — futuristic build style on black.

Usage: python3 anim2.py LOGO.png W H OUT.mp4 LOGO_WIDTH_PX [t1,t2,... for preview PNGs]
"""
import sys, subprocess, math
import numpy as np
from PIL import Image, ImageFilter, ImageDraw

SRC = sys.argv[1]
W, H = int(sys.argv[2]), int(sys.argv[3])
OUT = sys.argv[4]
LOGO_W = float(sys.argv[5])
FPS, DUR = 30, 7.0
N = int(FPS * DUR)
SS = 1  # logo-space supersampling is the source resolution itself

logo = Image.open(SRC).convert("RGBA")
src = np.array(logo)
al = src[..., 3] > 0
white = al & (src[..., 2] > 180) & (src[..., 1] > 180)
orange_m = al & ~white
LW, LH = logo.size
PAD = 160
CW, CH = LW + 2 * PAD, LH + 2 * PAD
ORANGE = (238, 116, 24)


def to_canvas(arr):
    c = np.zeros((CH, CW, 4), np.uint8)
    c[PAD:PAD + LH, PAD:PAD + LW] = arr
    return c


def masked(mask):
    arr = src.copy()
    arr[..., 3] = np.where(mask, arr[..., 3], 0)
    return to_canvas(arr)


def region(mask, x0, y0, x1, y1):
    m = np.zeros_like(mask)
    m[y0:y1, x0:x1] = mask[y0:y1, x0:x1]
    return m


# --- pieces -------------------------------------------------------------
DOME = masked(region(orange_m, 0, 0, LW, 80))
dys, dxs = np.where(region(orange_m, 0, 0, LW, 80))
DOME_BOX = (dxs.min() + PAD, dys.min() + PAD, dxs.max() + PAD, dys.max() + PAD)

urban_cols = [(5, 210), (226, 358), (358, 584), (584, 810), (826, LW)]
comp_cols = [(300, 397), (397, 501), (501, 645), (645, 752), (752, 860), (860, 949), (949, LW)]

rng = np.random.default_rng(7)
# each "urban" letter is cut into 3 fragments (horizontal bands of different
# heights) that fly in from alternating sides and snap together
URBAN_FRAGS = []  # (rgba canvas, start_time, dx, dy)
for i, (x0, x1) in enumerate(urban_cols):
    cuts = [0, 120 + int(rng.integers(-20, 20)), 215 + int(rng.integers(-20, 20)), 320]
    order = rng.permutation(3)
    for k in range(3):
        m = region(white, x0, cuts[k], x1, cuts[k + 1])
        if not m.any():
            continue
        side = 1 if (i + k) % 2 == 0 else -1
        start = 1.55 + i * 0.11 + order[k] * 0.07
        URBAN_FRAGS.append((masked(m), start, side * 70, 0))

COMPANY = masked(region(orange_m, 0, 330, LW, LH))
COMP_X0, COMP_X1 = PAD + 300, PAD + LW
COMP_Y0, COMP_Y1 = PAD + 355, PAD + LH


def clamp(x):
    return max(0.0, min(1.0, x))


def prog(t, s, d):
    return clamp((t - s) / d)


def eo3(t):
    return 1 - (1 - t) ** 3


def eob(t, s=1.7):
    t -= 1
    return t * t * ((s + 1) * t + s) + 1


def eio(t):
    return 3 * t * t - 2 * t * t * t


def shift(arr, dx, dy):
    out = np.zeros_like(arr)
    h, w = arr.shape[:2]
    dx, dy = int(round(dx)), int(round(dy))
    xs0, xs1 = max(0, -dx), min(w, w - dx)
    ys0, ys1 = max(0, -dy), min(h, h - dy)
    out[ys0 + dy:ys1 + dy, xs0 + dx:xs1 + dx] = arr[ys0:ys1, xs0:xs1]
    return out


def over(dst, srcarr, alpha=1.0):
    """alpha-composite srcarr (uint8 RGBA) over dst (float RGBA 0..1)."""
    s = srcarr.astype(np.float32) / 255.0
    a = s[..., 3:4] * alpha
    dst[..., :3] = s[..., :3] * a + dst[..., :3] * (1 - a)
    dst[..., 3:4] = a + dst[..., 3:4] * (1 - a)


# timings
T_DOT_IN, T_RISE, T_MORPH = 0.25, 0.55, 1.15


def camera(t):
    bx0, by0, bx1, by1 = DOME_BOX
    f0 = ((bx0 + bx1) / 2, by1 - 20)
    f1 = (CW / 2, CH / 2)
    k = eio(prog(t, 1.35, 1.3))
    fx, fy = f0[0] + (f1[0] - f0[0]) * k, f0[1] + (f1[1] - f0[1]) * k
    zoom = 1.6 - 0.6 * eio(prog(t, 1.35, 1.6)) + 0.04 * prog(t, 3.0, DUR - 3.0)
    return fx, fy, LOGO_W / LW * zoom


def render(t):
    c = np.zeros((CH, CW, 4), np.float32)
    FX, FY, SCALE = camera(t)
    shape = Image.new("L", (CW, CH), 0)
    d = ImageDraw.Draw(shape)
    bx0, by0, bx1, by1 = DOME_BOX
    cx = (bx0 + bx1) / 2
    base_y = by1  # flat bottom of dome
    r = 22

    # 1) dot pops, rises leaving a thin trail, then morphs into the dome
    if t >= T_DOT_IN and t < T_MORPH + 0.55:
        pin = eob(prog(t, T_DOT_IN, 0.3), 2.5)
        rise = eo3(prog(t, T_RISE, 0.6))
        start_y = FY + (H / 2) / SCALE + 40
        dot_y = start_y + (base_y - r - start_y) * rise if t >= T_RISE else start_y - 260
        if t < T_RISE:
            dot_y = FY + (H / 2) / SCALE * 0.55
        if t < T_MORPH:
            rr = r * pin
            d.ellipse([cx - rr, dot_y - rr, cx + rr, dot_y + rr], fill=255)
            # trail: thin line under the dot, retracting from below
            if t >= T_RISE:
                tail_y = dot_y + 40 + (start_y - dot_y) * (1 - eio(prog(t, T_RISE + 0.15, 0.65)))
                if tail_y > dot_y + 6:
                    d.rectangle([cx - 1.5, dot_y + rr, cx + 1.5, tail_y], fill=200)
        else:
            # morph circle -> half-ellipse dome (stretch with overshoot)
            m = eob(prog(t, T_MORPH, 0.45), 1.4)
            rx = r + ((bx1 - bx0) / 2 - r) * m
            ry = r + ((by1 - by0) - r) * m
            cy = (base_y - r) + (base_y - (base_y - r)) * min(1, m)  # center drops to flat base
            d.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=255)
            # flatten bottom progressively
            cut = cy + ry * (1 - min(1, m))
            d.rectangle([0, cut, CW, CH], fill=0)
    sh = np.array(shape).astype(np.float32) / 255.0
    if sh.any():
        layer = np.zeros((CH, CW, 4), np.uint8)
        layer[..., 0], layer[..., 1], layer[..., 2] = ORANGE
        layer[..., 3] = (sh * 255).astype(np.uint8)
        over(c, layer)
    if t >= T_MORPH + 0.45:
        over(c, DOME)
    # glow flash when dome settles
    gl = math.exp(-((t - (T_MORPH + 0.35)) ** 2) / 0.03)
    if gl > 0.02:
        g = Image.fromarray(DOME[..., 3] if t >= T_MORPH + 0.45 else (sh * 255).astype(np.uint8))
        g = np.array(g.filter(ImageFilter.GaussianBlur(30))).astype(np.float32) / 255.0 * gl
        gla = np.zeros((CH, CW, 4), np.uint8)
        gla[..., 0], gla[..., 1], gla[..., 2] = ORANGE
        gla[..., 3] = np.clip(g * 255 * 1.5, 0, 255).astype(np.uint8)
        under = c.copy()
        c[:] = 0
        over(c, gla)
        over(c, (under * 255).astype(np.uint8))

    # 2) "urban" fragments fly in and snap
    for frag, st, dx, dy in URBAN_FRAGS:
        p = prog(t, st, 0.38)
        if p <= 0:
            continue
        e = eo3(p)
        a = clamp(p * 3)
        over(c, shift(frag, dx * (1 - e), dy * (1 - e)), a)
        # snap flash: brief orange edge tint on contact
        if 0.75 < p < 1:
            pass

    # 3) "company": thin orange scanner line sweeps L->R revealing letters
    sp = prog(t, 2.55, 0.9)
    if sp > 0:
        xline = COMP_X0 - 20 + (COMP_X1 - COMP_X0 + 40) * eio(sp)
        comp = COMPANY.copy()
        comp[:, int(xline):, 3] = 0
        # soft leading edge
        over(c, comp)
        if sp < 1:
            line = np.zeros((CH, CW, 4), np.uint8)
            x = int(xline)
            line[COMP_Y0 - 25:COMP_Y1 + 15, x - 1:x + 2] = (*ORANGE, 255)
            glow = Image.fromarray(line[..., 3]).filter(ImageFilter.GaussianBlur(8))
            gl2 = np.zeros_like(line)
            gl2[..., 0], gl2[..., 1], gl2[..., 2] = ORANGE
            gl2[..., 3] = np.clip(np.array(glow).astype(np.float32) * 2, 0, 255).astype(np.uint8)
            over(c, gl2)
            over(c, line)

    # 4) quick digital glitch accent (3 frames) once logo complete
    gt = t - 3.75
    out = (c * 255).astype(np.uint8)
    if 0 <= gt < 0.12:
        k = min(2, int(gt * FPS))
        offs = [(14, 0), (-9, 0), (5, 0)][k]
        bands = [(PAD + 60, PAD + 140), (PAD + 220, PAD + 270), (PAD + 400, PAD + 450)]
        for j, (y0, y1) in enumerate(bands):
            o = offs[0] * (1 if j % 2 == 0 else -1)
            out[y0:y1] = np.roll(out[y0:y1], o, axis=1)
        # slight chroma split
        r_ch = np.roll(out[..., 0], 4, axis=1)
        out[..., 0] = np.maximum(out[..., 0], r_ch)

    img = Image.fromarray(out)

    # 5) outro: blur + fade
    fo = prog(t, DUR - 1.0, 1.0)
    if fo > 0:
        img = img.filter(ImageFilter.GaussianBlur(14 * eio(fo)))

    # camera: gentle push-in over the whole piece
    # crop the visible window from canvas, then scale to output
    vw, vh = W / SCALE, H / SCALE
    x0, y0 = FX - vw / 2, FY - vh / 2
    frame = img.transform((W, H), Image.EXTENT, (x0, y0, x0 + vw, y0 + vh), Image.BICUBIC,
                          fillcolor=(0, 0, 0, 0))
    bg = Image.new("RGBA", (W, H), (0, 0, 0, 255))
    bg.alpha_composite(frame)
    frame = bg
    if fo > 0:
        frame = Image.blend(frame, Image.new("RGBA", (W, H), (0, 0, 0, 255)), eio(fo))
    return frame.convert("RGB")


if __name__ == "__main__":
    if len(sys.argv) > 6:
        for tt in map(float, sys.argv[6].split(",")):
            render(tt).save(f"{OUT}_{tt:.2f}.png")
        sys.exit()
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
                           "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264",
                           "-pix_fmt", "yuv420p", "-crf", "16", "-preset", "slow",
                           "-movflags", "+faststart", OUT], stdin=subprocess.PIPE)
    for f in range(N):
        ff.stdin.write(render(f / FPS).tobytes())
    ff.stdin.close()
    ff.wait()
