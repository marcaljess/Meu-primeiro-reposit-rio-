"""Synthesized sound design for the Urban Company futuristic logo reveal (7 s).
All sounds are generated here (no samples), so there are no rights issues.
Usage: python3 som.py OUT.wav
"""
import sys, wave
import numpy as np

SR, DUR = 48000, 7.0
n = int(SR * DUR)
L = np.zeros(n)
R = np.zeros(n)
rng = np.random.default_rng(1)


def t_(d):
    return np.arange(int(SR * d)) / SR


def add(sig, at, pan=0.0, gain=1.0):
    i = int(at * SR)
    sig = sig[: max(0, n - i)]
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    L[i:i + len(sig)] += sig * gain * l * 1.414
    R[i:i + len(sig)] += sig * gain * r * 1.414


def lowpass(x, cutoff):
    """one-pole lowpass; cutoff may be an array (time-varying)."""
    cutoff = np.broadcast_to(cutoff, x.shape)
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.zeros_like(x)
    acc = 0.0
    for k in range(len(x)):
        acc = (1 - a[k]) * x[k] + a[k] * acc
        y[k] = acc
    return y


def env(length, attack, release_pow=1.0):
    tt = np.linspace(0, 1, length)
    a = np.clip(tt / max(attack, 1e-6), 0, 1)
    return a * (1 - tt) ** release_pow


# 0) ambient pad: low detuned saw-ish drone, fades in, swells, fades out
tt = t_(DUR)
pad = sum(np.sin(2 * np.pi * f * tt + p) for f, p in [(55, 0), (55.4, 1), (110.2, 2), (164.8, .5)])
pad = lowpass(pad, 250) * 0.035
fade = np.clip(tt / 1.5, 0, 1) * np.clip((DUR - tt) / 1.2, 0, 1)
add(pad * fade, 0)

# 1) dot pop at 0.25s: bright blip with pitch drop
d = t_(0.18)
blip = np.sin(2 * np.pi * (900 - 300 * d / 0.18) * d) * np.exp(-d * 30)
add(blip, 0.25, gain=0.12)

# 2) riser 0.55 -> 1.15: noise whoosh with rising filter + rising tone
d = t_(0.95)
noise = rng.standard_normal(len(d))
cut = 200 + 2200 * (d / d[-1]) ** 2
riser = lowpass(noise, cut) * np.clip(d / 0.6, 0, 1) ** 2 * np.clip((0.95 - d) / 0.1, 0, 1)
tone = np.sin(2 * np.pi * np.cumsum(200 + 900 * (d / d[-1]) ** 2) / SR) * 0.15 * (d / d[-1]) ** 2
add(riser * 0.5 + tone * 0.5, 0.4, gain=0.45)

# 3) impact when the dome settles (~1.45s): sub boom + click + noise tail
d = t_(1.6)
sub = np.sin(2 * np.pi * (90 * np.exp(-d * 6) + 42) * d) * np.exp(-d * 2.8)
click = rng.standard_normal(len(d)) * np.exp(-d * 120)
tail = lowpass(rng.standard_normal(len(d)), 1500) * np.exp(-d * 4) * 0.4
add(sub * 0.9 + lowpass(tail, 700), 1.42, gain=0.35)

# 4) fragment snaps for "urban" (same timings as the video)
r2 = np.random.default_rng(7)
for i in range(5):
    r2.integers(-20, 20); r2.integers(-20, 20)
    order = r2.permutation(3)
    for k in range(3):
        side = 1 if (i + k) % 2 == 0 else -1
        st = 1.55 + i * 0.11 + order[k] * 0.07 + 0.3  # lands ~0.3s into its 0.38s move
        d = t_(0.07)
        f = 1400 + 150 * ((i * 3 + k) % 4)
        snap = (np.sin(2 * np.pi * f * d) * 0.8 + rng.standard_normal(len(d)) * 0.08) * np.exp(-d * 120)
        add(snap, st, pan=-side * 0.4, gain=0.1)

# 5) scanner sweep for "company" 2.55 -> 3.45: thin airy noise panning L -> R
d = t_(0.95)
sw = lowpass(rng.standard_normal(len(d)), 6000) - lowpass(rng.standard_normal(len(d)), 1500)
sw *= np.sin(np.pi * d / d[-1]) ** 1.5
hum = np.sin(2 * np.pi * 620 * d) * 0.25 * np.sin(np.pi * d / d[-1])
sig = (sw * 0.6 + hum)
pans = np.linspace(-0.8, 0.8, len(d))
i0 = int(2.55 * SR)
seg = sig[: n - i0] * 0.22
L[i0:i0 + len(seg)] += seg * np.cos((pans[:len(seg)] + 1) * np.pi / 4) * 1.414
R[i0:i0 + len(seg)] += seg * np.sin((pans[:len(seg)] + 1) * np.pi / 4) * 1.414

# 6) glitch burst at 3.75s: bitcrushed, stuttered noise + square chirps
d = t_(0.16)
g = np.sign(np.sin(2 * np.pi * np.repeat(rng.uniform(150, 1800, 8), len(d) // 8 + 1)[:len(d)] * d))
g = np.round(g * 0.5 + rng.standard_normal(len(d)) * 0.4, 1)
g *= (np.floor(d * 60) % 2 == 0) * 0.8 + 0.2
add(g * np.exp(-d * 8), 3.75, gain=0.06)

# 7) soft shimmer under the hold (4.0 -> 6.0)
d = t_(2.6)
sh = sum(np.sin(2 * np.pi * f * d) for f in (1318.5, 1760, 2093)) * np.exp(-d * 1.3)
add(sh * 0.025 * np.clip(d / 0.05, 0, 1), 3.85)

# 8) outro: reverse-swell into the blur and fade (6.0 -> 7.0)
d = t_(0.9)
rv = lowpass(rng.standard_normal(len(d)), 2500) * (d / d[-1]) ** 3 * np.clip((0.9 - d) / 0.05, 0, 1)
add(rv, 5.95, gain=0.18)

# simple stereo reverb: convolve with decaying noise IR
ir_t = t_(1.2)
for ch in (L, R):
    ir = rng.standard_normal(len(ir_t)) * np.exp(-ir_t * 4.5)
    ir[0] = 0
    wet = np.convolve(ch, ir)[:n] * 0.05
    ch += wet

mix = np.stack([L, R], 1)
mix /= np.max(np.abs(mix)) / 0.45  # peak about -7 dBFS: discreet
fo = np.clip((DUR - np.arange(n) / SR) / 0.25, 0, 1)
mix *= fo[:, None]
pcm = (mix * 32767).astype(np.int16)
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes(pcm.tobytes())
