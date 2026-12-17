import sys, subprocess, math
import numpy as np
from PIL import Image, ImageFilter, ImageChops

SRC = sys.argv[1]
W, H = int(sys.argv[2]), int(sys.argv[3])
OUT = sys.argv[4]
LOGO_W = float(sys.argv[5])  # logo width in output px
FPS, DUR = 30, 6.5
N = int(FPS * DUR)

logo = Image.open(SRC).convert("RGBA")
a = np.array(logo).astype(int)
al = a[..., 3] > 0
white = al & (a[..., 2] > 180) & (a[..., 1] > 180)
LW, LH = logo.size
PAD = 120
CW, CH = LW + 2 * PAD, LH + 2 * PAD


def piece(mask, box):
    x0, y0, x1, y1 = box
    m = np.zeros_like(al)
    m[y0:y1, x0:x1] = mask[y0:y1, x0:x1]
    arr = np.array(logo)
    arr[..., 3] = np.where(m, arr[..., 3], 0)
    im = Image.fromarray(arr).crop(box)
    return im, (x0 + PAD, y0 + PAD)


orange_any = al & ~white
dome = piece(orange_any, (0, 0, LW, 80))
urban_cols = [(5, 210), (226, 358), (358, 584), (584, 810), (826, LW)]
urban = [piece(white, (x0, 0, x1, 320)) for x0, x1 in urban_cols]
comp_cols = [(300, 397), (397, 501), (501, 645), (645, 752), (752, 860), (860, 949), (949, LW)]
company = [piece(orange_any, (x0, 330, x1, LH)) for x0, x1 in comp_cols]
BASE = 307 + PAD  # baseline of "urban" in canvas coords

# glow source
dome_glow = Image.new("RGBA", (CW, CH), (0, 0, 0, 0))
dome_glow.alpha_composite(dome[0], dome[1])
dome_glow = dome_glow.filter(ImageFilter.GaussianBlur(28))


def clamp(x):
    return max(0.0, min(1.0, x))


def ease_out_cubic(t):
    return 1 - (1 - t) ** 3


def ease_out_back(t, s=1.7):
    t -= 1
    return t * t * ((s + 1) * t + s) + 1


def ease_in_out(t):
    return 3 * t * t - 2 * t * t * t


def prog(t, start, dur):
    return clamp((t - start) / dur)


def render(t):
    c = Image.new("RGBA", (CW, CH), (0, 0, 0, 0))

    # 1) dome: pops in with overshoot + squash, drops slightly
    p = prog(t, 0.25, 0.7)
    if p > 0:
        s = max(0.001, ease_out_back(p, 2.2))
        im, (x, y) = dome
        sx, sy = s * (1 + 0.15 * (1 - p)), s * (1 - 0.25 * (1 - p))
        w, h = max(1, int(im.width * sx)), max(1, int(im.height * sy))
        im2 = im.resize((w, h), Image.LANCZOS)
        cx, by = x + im.width / 2, y + im.height
        drop = -120 * (1 - ease_out_cubic(p))
        c.alpha_composite(im2, (int(cx - w / 2), int(by - h + drop)))
        # glow pulse
        g = 0.55 * math.exp(-((t - 1.0) ** 2) / 0.08) + 0.18 * prog(t, 0.6, 0.6)
        if g > 0:
            ga = np.array(dome_glow).astype(float)
            ga[..., 3] *= min(1.0, g * 1.6)
            c = Image.alpha_composite(Image.fromarray(ga.astype(np.uint8)), c)

    # 2) "urban": letters rise from behind baseline mask, staggered
    layer = Image.new("RGBA", (CW, CH), (0, 0, 0, 0))
    for i, (im, (x, y)) in enumerate(urban):
        p = prog(t, 0.85 + i * 0.09, 0.6)
        if p <= 0:
            continue
        dy = (1 - ease_out_back(p, 1.4)) * 340
        layer.alpha_composite(im, (x, int(y + dy)))
    # mask everything below baseline
    la = np.array(layer)
    la[BASE + 2:, :, 3] = 0
    layer = Image.fromarray(la)

    c.alpha_composite(layer)

    # 4) "company": letters slide up + fade, staggered
    for i, (im, (x, y)) in enumerate(company):
        p = prog(t, 1.75 + i * 0.07, 0.55)
        if p <= 0:
            continue
        e = ease_out_cubic(p)
        im2 = im.copy()
        if p < 1:
            ar = np.array(im2).astype(float)
            ar[..., 3] *= e
            im2 = Image.fromarray(ar.astype(np.uint8))
        c.alpha_composite(im2, (x, int(y + (1 - e) * 60)))


    # shine sweep across whole logo (bright band on top + soft bloom behind)
    sp = prog(t, 2.9, 0.8)
    if 0 < sp < 1:
        ca = np.array(c).astype(float)
        xs = np.arange(CW)[None, :] + 0.45 * np.arange(CH)[:, None]
        center = -250 + sp * (CW + 600)
        band = np.clip(1 - np.abs(xs - center) / 55, 0, 1) ** 1.5
        sh = band * ca[..., 3] / 255.0
        for k in range(3):
            ca[..., k] = ca[..., k] + (255 - ca[..., k]) * sh * 0.85
        bloom = Image.fromarray((sh * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(14))
        g = np.zeros((CH, CW, 4)); g[..., 0] = 255; g[..., 1] = 170; g[..., 2] = 90
        g[..., 3] = np.array(bloom).astype(float) * 0.7
        c = Image.alpha_composite(Image.fromarray(g.astype(np.uint8)), Image.fromarray(ca.astype(np.uint8)))

    # 5) orange underline accent that draws then retracts
    lp = prog(t, 1.65, 0.9)
    if 0 < lp < 1:
        arr = np.array(c)
        x0 = PAD + 300
        x1 = PAD + LW
        head = x0 + (x1 - x0) * ease_in_out(clamp(lp * 1.6))
        tail = x0 + (x1 - x0) * ease_in_out(clamp((lp - 0.35) * 1.6))
        yy = PAD + LH + 30
        arr[yy:yy + 6, int(tail):int(head)] = [240, 117, 24, 255]
        c = Image.fromarray(arr)

    # global camera: slow push-in
    zoom = 1.12 - 0.12 * ease_out_cubic(prog(t, 0, 3.2)) + 0.025 * prog(t, 3.2, DUR - 3.2)
    scale = LOGO_W / LW * zoom
    cw, ch = int(CW * scale), int(CH * scale)
    cs = c.resize((cw, ch), Image.LANCZOS)
    frame = Image.new("RGBA", (W, H), (0, 0, 0, 255))
    frame.alpha_composite(cs, ((W - cw) // 2, (H - ch) // 2))
    # fade out at end
    fo = prog(t, DUR - 0.5, 0.5)
    if fo > 0:
        frame = Image.blend(frame, Image.new("RGBA", (W, H), (0, 0, 0, 255)), ease_in_out(fo))
    return frame.convert("RGB")


if __name__ == "__main__":
    if len(sys.argv) > 6:  # preview stills
        for t in map(float, sys.argv[6].split(",")):
            render(t).save(f"{OUT}_{t:.2f}.png")
        sys.exit()
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
                           "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264",
                           "-pix_fmt", "yuv420p", "-crf", "16", "-preset", "slow",
                           "-movflags", "+faststart", OUT], stdin=subprocess.PIPE)
    for f in range(N):
        ff.stdin.write(render(f / FPS).tobytes())
    ff.stdin.close()
    ff.wait()
