"""Фондық музыка мен SFX синтезі (детерминді). Іске қосу: python3 scripts/make_audio.py
Нәтиже: assets/audio/music.wav, assets/audio/sfx.wav (48 kHz, stereo)."""
import numpy as np, wave, os
SR = 48000; DUR = 40.45; N = int(SR * DUR)
rng = np.random.default_rng(42)
t_all = np.arange(N) / SR

def save(path, st):
    st = st / max(1e-9, np.abs(st).max()) * 0.89
    d = (st * 32767).astype(np.int16)
    with wave.open(path, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(d.tobytes())

def lowpass(x, fc):
    fc = np.broadcast_to(np.asarray(fc, float), x.shape)
    a = 1 - np.exp(-2 * np.pi * fc / SR); y = np.empty_like(x); s = 0.0
    for i in range(len(x)): s += a[i] * (x[i] - s); y[i] = s
    return y

def reverb(x, sec=3.0, seed=1, mix=0.35):
    r = np.random.default_rng(seed); L = int(SR * sec)
    ir = r.standard_normal(L) * np.exp(-np.arange(L) / SR * 6.9 / sec)
    ir[:int(0.02 * SR)] *= np.linspace(0, 1, int(0.02 * SR))
    n = len(x) + L; F = 1 << (n - 1).bit_length()
    y = np.fft.irfft(np.fft.rfft(x, F) * np.fft.rfft(ir, F), F)[: len(x)]
    y /= max(1e-9, np.abs(y).max()) / max(1e-9, np.abs(x).max())
    return x * (1 - mix) + y * mix

def env(n, a, r):
    e = np.ones(n); A = int(a * SR); R = int(r * SR)
    if A: e[:A] = np.linspace(0, 1, A) ** 2
    if R: e[-R:] *= np.linspace(1, 0, R) ** 2
    return e

WARP = [[0, 0], [6.15, 5.45], [7.0, 6.3], [14.0, 13.15], [15.0, 14.15], [20.1, 21.0], [21.55, 22.3], [22.3, 23.05], [24.8, 25.5], [26.95, 28.0], [27.6, 28.65], [28.8, 29.45], [29.6, 30.15], [30.6, 31.3], [33.15, 34.0], [34.0, 34.85], [39.6, 40.45]]
def warp(o):  # анимацияның "ескі" уақыты -> дауыс уақыты (index.html-дегі WARP)
    return float(np.interp(o, [w[0] for w in WARP], [w[1] for w in WARP]))
def add(buf, t0, sig):
    i = int(warp(t0) * SR); j = min(len(buf), i + len(sig))
    if j > i: buf[i:j] += sig[: j - i]

def hz(m): return 440 * 2 ** ((m - 69) / 12)

# ---------------- MUSIC ----------------
L = np.zeros(N); Rr = np.zeros(N)
def pad(t0, dur, notes, amp=0.12, bright=1.0):
    n = int(dur * SR); tt = np.arange(n) / SR; sig = np.zeros(n)
    for m in notes:
        f = hz(m)
        for det in (-0.12, 0.0, 0.12):
            ff = f * 2 ** (det / 12)
            for h, ha in ((1, 1), (2, 0.35 * bright), (3, 0.15 * bright), (4, 0.06 * bright)):
                sig += ha * np.sin(2 * np.pi * ff * h * tt + rng.random() * 6.28)
    sig *= env(n, min(2.0, dur * 0.4), min(2.5, dur * 0.5)) * amp / len(notes)
    add(L, t0, sig * 0.95); add(Rr, t0 + 0.012, sig)

# mysterious: D minor colours -> rising -> major resolution
chords = [
    (0.0, 7.5, [38, 50, 57, 64, 65]),       # Dm(add9)
    (6.4, 8.8, [34, 46, 53, 60, 62]),       # Bb(add9)
    (14.5, 7.8, [36, 48, 55, 62, 64]),      # C(add9)
    (21.9, 5.8, [41, 53, 57, 60, 67]),      # F(add9)
    (27.1, 6.9, [43, 55, 58, 62, 69]),      # Gm9
    (33.6, 6.0, [41, 53, 57, 60, 64, 69]),  # Fmaj7 — inspirational
]
for t0, d, ns in chords: pad(t0, d, ns, amp=0.16)
# sub drone
drone = np.sin(2 * np.pi * hz(26) * t_all) * 0.10 * (0.6 + 0.4 * np.sin(2 * np.pi * 0.07 * t_all))
L += drone; Rr += drone
# pulse/arp in scenes 4-5 (digital, tempo 120 → 16ths)
arp = [69, 72, 76, 74, 69, 72, 79, 76]
step = 0.125; k = 0; t = 22.0
while t < 33.4:
    m = arp[k % len(arp)] + (-2 if t >= 27.1 else 0)
    n = int(0.22 * SR); tt = np.arange(n) / SR
    s = (np.sin(2 * np.pi * hz(m) * tt) + 0.3 * np.sign(np.sin(2 * np.pi * hz(m) * tt))) * np.exp(-tt * 18)
    g = 0.05 * min(1, (t - 22.0) / 2.5)
    add(L if k % 2 else Rr, t, s * g); add(Rr if k % 2 else L, t + 0.003, s * g * 0.5)
    t += step; k += 1
# soft kick heartbeat in S4-S5
t = 22.0
while t < 33.4:
    n = int(0.35 * SR); tt = np.arange(n) / SR
    f = 55 + 70 * np.exp(-tt * 30)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9) * 0.22
    add(L, t, s); add(Rr, t, s); t += 0.5
# shimmer bells in finale
for i, m in enumerate([81, 84, 88, 86, 84, 81, 88, 93]):
    n = int(2.5 * SR); tt = np.arange(n) / SR
    s = (np.sin(2 * np.pi * hz(m) * tt) + 0.4 * np.sin(2 * np.pi * hz(m) * 2.01 * tt)) * np.exp(-tt * 2.2) * 0.035
    add(L if i % 2 else Rr, 34.0 + i * 0.55, s)
L = reverb(L, 3.5, 1, 0.45); Rr = reverb(Rr, 3.5, 2, 0.45)
master = np.minimum(1, t_all / 1.0) * np.clip((DUR - t_all) / 1.5, 0, 1)
save("assets/audio/music.wav", np.stack([L * master, Rr * master], 1))

# ---------------- SFX ----------------
S = np.zeros(N)
def whoosh(t0, dur=0.8, f0=300, f1=4000, amp=0.5, rev=False):
    n = int(dur * SR); x = rng.standard_normal(n)
    p = np.linspace(0, 1, n); fc = f0 * (f1 / f0) ** (p if not rev else 1 - p)
    e = np.sin(np.pi * p) ** 2 if not rev else p ** 3
    y = lowpass(x, fc) - lowpass(x, fc * 0.25)
    add(S, t0, y * e * amp * 3)
def impact(t0, amp=0.9, f0=140, f1=38):
    n = int(1.8 * SR); tt = np.arange(n) / SR
    f = f1 + (f0 - f1) * np.exp(-tt * 12)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 3.2)
    cl = lowpass(rng.standard_normal(n), 2500) * np.exp(-tt * 40) * 0.8
    add(S, t0, (s + cl) * amp)
def blip(t0, f=1400, amp=0.22, d=0.12):
    n = int(d * SR); tt = np.arange(n) / SR
    s = (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * f * 1.5 * tt)) * np.exp(-tt * 35)
    add(S, t0, s * amp)
def chirp(t0, f0=600, f1=2400, amp=0.18, d=0.18):
    n = int(d * SR); tt = np.arange(n) / SR; f = f0 + (f1 - f0) * tt / d
    s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.exp(-tt * 14)
    add(S, t0, lowpass(s, 5000) * amp)
def glitch(t0, d=0.45, amp=0.22):
    t = t0
    while t < t0 + d:
        chirp(t, 200 + rng.random() * 1800, 200 + rng.random() * 3000, amp, 0.04 + rng.random() * 0.05); t += 0.05
def shimmer(t0, d=1.6, amp=0.12):
    n = int(d * SR); tt = np.arange(n) / SR; s = np.zeros(n)
    for m in (88, 93, 96, 100): s += np.sin(2 * np.pi * hz(m) * tt + m)
    add(S, t0, s * np.sin(np.pi * tt / d) ** 2 * amp / 4)
def scratch(t0, d=0.25, amp=0.08):
    n = int(d * SR); x = rng.standard_normal(n); y = x - lowpass(x, 2500)
    add(S, t0, y * np.sin(np.pi * np.arange(n) / n) * amp)

# S1
for i in range(5): blip(0.25 + i * 0.32 + 0.1, 900 + i * 180)
shimmer(2.0, 1.2, 0.15); whoosh(2.65, 0.7, 400, 3000, 0.35); impact(2.95, 0.45, 110, 45)
whoosh(5.9, 0.75, 200, 6000, 0.55); impact(6.6, 0.8)
# S2
for i in range(6): scratch(7.0 + i * 0.35)
for i in range(5): scratch(9.0 + i * 0.25, 0.2, 0.1)
shimmer(11.4, 1.4, 0.12); blip(12.4, 880, 0.18, 0.4)
whoosh(14.0, 0.9, 300, 5000, 0.55); shimmer(14.5, 1.5, 0.1)
# S3
for i in range(10): scratch(15.3 + i * 0.2, 0.12, 0.05)
blip(17.6, 1320, 0.2, 0.6); whoosh(19.9, 0.5, 500, 4000, 0.3); impact(20.15, 0.75, 120, 40)
whoosh(21.3, 0.75, 200, 7000, 0.55); impact(22.0, 1.0, 160, 32)
# S4
for i in range(4): blip(22.75 + i * 0.45, 1100 + i * 150, 0.2)
whoosh(24.6, 0.5, 600, 3500, 0.3); impact(24.85, 0.55, 100, 45)
whoosh(26.7, 0.6, 300, 8000, 0.5, rev=True); glitch(27.1, 0.4)
# S5
chirp(27.25); chirp(27.45, 800, 3000); whoosh(27.95, 0.6, 600, 4000, 0.3)
for t in (28.6, 28.8, 29.6, 30.6, 30.9): chirp(t, 500, 1800, 0.12, 0.25)
for i in range(16): blip(29.1 + i * 0.27, 1800 + (i % 4) * 300, 0.06, 0.05)
whoosh(32.9, 0.75, 8000, 200, 0.55, rev=True); impact(33.6, 1.0, 150, 30); shimmer(33.7, 2.5, 0.16)
# S6
for i, t in enumerate((34.5, 35.05, 35.6)): impact(t, 0.25, 90, 50); whoosh(t - 0.2, 0.4, 800, 3000, 0.15)
S = reverb(S, 1.8, 3, 0.25)
save("assets/audio/sfx.wav", np.stack([S, S * 0.97], 1))
print("ok")
