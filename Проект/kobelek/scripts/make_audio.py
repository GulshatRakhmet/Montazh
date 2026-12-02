"""Фондық музыка, табиғат дыбыстары және SFX (детерминді синтез).
Іске қосу (жоба папкасында): python3 scripts/make_audio.py
Нәтиже: assets/audio/music.wav, assets/audio/sfx.wav (48 kHz, stereo)."""
import numpy as np, wave

SR = 48000; DUR = 44.6; N = int(SR * DUR)
rng = np.random.default_rng(7)
T = np.arange(N) / SR


def save(path, st, peak=0.89):
    st = st / max(1e-9, np.abs(st).max()) * peak
    d = (st * 32767).astype(np.int16)
    with wave.open(path, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(d.tobytes())


def lowpass(x, fc):
    fc = np.broadcast_to(np.asarray(fc, float), x.shape)
    a = 1 - np.exp(-2 * np.pi * fc / SR); y = np.empty_like(x); s = 0.0
    for i in range(len(x)):
        s += a[i] * (x[i] - s); y[i] = s
    return y


def lp_fast(x, fc):  # тұрақты жиілікті жылдам сүзгі
    from scipy.signal import butter, lfilter
    b, a = butter(2, fc / (SR / 2)); return lfilter(b, a, x)


def hp_fast(x, fc):
    from scipy.signal import butter, lfilter
    b, a = butter(2, fc / (SR / 2), "high"); return lfilter(b, a, x)


def reverb(x, sec=2.5, seed=1, mix=0.3):
    r = np.random.default_rng(seed); L = int(SR * sec)
    ir = r.standard_normal(L) * np.exp(-np.arange(L) / SR * 6.9 / sec)
    n = len(x) + L; F = 1 << (n - 1).bit_length()
    y = np.fft.irfft(np.fft.rfft(x, F) * np.fft.rfft(ir, F), F)[: len(x)]
    y /= max(1e-9, np.abs(y).max()) / max(1e-9, np.abs(x).max())
    return x * (1 - mix) + y * mix


def env(n, a, r):
    e = np.ones(n); A = int(a * SR); R = int(r * SR)
    if A: e[:A] = np.linspace(0, 1, A) ** 2
    if R: e[-R:] *= np.linspace(1, 0, R) ** 2
    return e


def add(buf, t0, sig):
    i = int(t0 * SR); j = min(len(buf), i + len(sig))
    if j > i >= 0: buf[i:j] += sig[: j - i]


def hz(m): return 440 * 2 ** ((m - 69) / 12)


# ======================= MUSIC =======================
L = np.zeros(N); R = np.zeros(N)


def pad(t0, dur, notes, amp=0.1):
    n = int(dur * SR); tt = np.arange(n) / SR; sig = np.zeros(n)
    for m in notes:
        for det in (-0.08, 0.0, 0.08):
            f = hz(m) * 2 ** (det / 12)
            for h, ha in ((1, 1), (2, 0.25), (3, 0.08)):
                sig += ha * np.sin(2 * np.pi * f * h * tt + rng.random() * 6.28)
    sig *= env(n, min(1.2, dur * 0.3), min(1.8, dur * 0.4)) * amp / len(notes)
    add(L, t0, sig * 0.95); add(R, t0 + 0.01, sig)


def pluck(t0, m, amp=0.08, pan=0.5, dec=5.0):
    n = int(1.4 * SR); tt = np.arange(n) / SR; f = hz(m)
    s = (np.sin(2 * np.pi * f * tt) + 0.35 * np.sin(2 * np.pi * 2 * f * tt) * np.exp(-tt * 8) + 0.15 * np.sin(2 * np.pi * 3 * f * tt) * np.exp(-tt * 14))
    s *= np.exp(-tt * dec) * amp * np.minimum(1, tt / 0.004)
    add(L, t0, s * (1 - pan) * 2); add(R, t0, s * pan * 2)


# аккордтар (C-dur, жылы, "табиғат" көңіл-күйі)
BAR = 2.0
prog = [("C", [48, 55, 60, 64, 67]), ("Am", [45, 52, 57, 60, 64]), ("F", [41, 48, 53, 57, 60]), ("G", [43, 50, 55, 59, 62])]
arp = {"C": [72, 76, 79, 84, 79, 76], "Am": [69, 72, 76, 81, 76, 72], "F": [65, 69, 72, 77, 72, 69], "G": [67, 71, 74, 79, 74, 71]}
t = 0.0; k = 0
while t < DUR - 1.0:
    name, notes = prog[k % 4]
    # түнгі/қуыршақ бөлігінде (19.5–27) жұмсақ, сиқырлы
    dark = 19.6 <= t < 27.0
    pad(t, BAR + 0.8, [n - 0 for n in notes] if not dark else [n - 2 for n in notes], amp=0.12 if not dark else 0.1)
    step = BAR / 6
    if not (dark and t < 24.0):
        for j, m in enumerate(arp[name]):
            tt = t + j * step
            if tt < DUR - 1.2:
                a = 0.05 if t < 4 else 0.07
                if 27.0 <= t < 35: a = 0.09
                pluck(tt, m + (12 if (27.0 <= t < 31.5 and j % 2) else 0), a, 0.3 + 0.4 * (j % 2))
    t += BAR; k += 1
# бас
for i in range(int(DUR / BAR)):
    name, notes = prog[i % 4]
    n = int(BAR * SR); tt = np.arange(n) / SR
    s = np.sin(2 * np.pi * hz(notes[0] - 12) * tt) * env(n, 0.05, 0.6) * 0.09
    add(L, i * BAR, s); add(R, i * BAR, s)
# 27–31 сиқырлы қоңыраулар
for i, m in enumerate([84, 88, 91, 96, 91, 88, 93, 96, 100, 96]):
    pluck(27.3 + i * 0.4, m, 0.05, 0.2 + 0.6 * (i % 2), dec=2.5)
L = reverb(L, 2.8, 1, 0.35); R = reverb(R, 2.8, 2, 0.35)
master = np.minimum(1, T / 1.5) * np.clip((DUR - T) / 2.0, 0, 1)
# дауыс кезінде музыка сәл төмен (ducking) — дауыс шамамен 0.2–42.0 с
save("assets/audio/music.wav", np.stack([L * master, R * master], 1))

# ======================= SFX + ТАБИҒАТ =======================
S = np.zeros(N); SL = np.zeros(N); SR_ = np.zeros(N)


def put(t0, sig, pan=0.5):
    add(SL, t0, sig * (1 - pan) * 2); add(SR_, t0, sig * pan * 2)


def bird(t0, pan=0.5, amp=0.08, seed=0):
    r = np.random.default_rng(seed)
    t = t0
    for _ in range(r.integers(2, 5)):
        d = 0.06 + r.random() * 0.08; n = int(d * SR); tt = np.arange(n) / SR
        f0 = 2800 + r.random() * 1800; f1 = f0 * (0.6 + r.random() * 0.9)
        f = f0 + (f1 - f0) * tt / d + 300 * np.sin(2 * np.pi * 30 * tt)
        s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / d) ** 2 * amp
        put(t, s, pan); t += d + 0.03 + r.random() * 0.08


def wind(t0, d, amp=0.03):
    n = int(d * SR); x = rng.standard_normal(n)
    y = lp_fast(x, 600) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.2 * np.arange(n) / SR)) * env(n, 1.0, 1.0) * amp * 6
    put(t0, y, 0.5)


def crickets(t0, d, amp=0.03):
    n = int(d * SR); tt = np.arange(n) / SR
    gate = (np.sin(2 * np.pi * 18 * tt) > 0.3) * (np.sin(2 * np.pi * 0.9 * tt) > -0.2)
    s = np.sin(2 * np.pi * 4300 * tt) * gate * env(n, 0.6, 0.6) * amp
    put(t0, s, 0.35); put(t0 + 0.13, s * 0.7, 0.7)


def whoosh(t0, d=0.8, f0=300, f1=4000, amp=0.4):
    n = int(d * SR); x = rng.standard_normal(n); p = np.linspace(0, 1, n)
    fc = f0 * (f1 / f0) ** p
    y = lowpass(x, fc) - lowpass(x, fc * 0.25)
    put(t0, y * np.sin(np.pi * p) ** 2 * amp * 3, 0.5)


def pop(t0, f=700, amp=0.35, d=0.12, pan=0.5):
    n = int(d * SR); tt = np.arange(n) / SR
    ff = f * (1 + 1.2 * np.exp(-tt * 40))
    s = np.sin(2 * np.pi * np.cumsum(ff) / SR) * np.exp(-tt * 30) * amp
    put(t0, s, pan)


def crack(t0, amp=0.5):
    n = int(0.09 * SR); tt = np.arange(n) / SR
    x = hp_fast(rng.standard_normal(n), 1500) * np.exp(-tt * 70) * amp
    put(t0, x, 0.5)


def munch(t0, amp=0.25):
    n = int(0.11 * SR); tt = np.arange(n) / SR
    x = lp_fast(hp_fast(rng.standard_normal(n), 700), 4000) * np.exp(-tt * 35) * amp
    put(t0, x, 0.55)


def shimmer(t0, d=1.4, amp=0.1, base=88):
    n = int(d * SR); tt = np.arange(n) / SR; s = np.zeros(n)
    for j, m in enumerate((base, base + 5, base + 8, base + 12)):
        s += np.sin(2 * np.pi * hz(m) * tt + j) * (0.5 + 0.5 * np.sin(2 * np.pi * (3 + j) * tt))
    put(t0, s * np.sin(np.pi * tt / d) ** 2 * amp / 4, 0.5)


def chime(t0, m=88, amp=0.12, pan=0.5):
    n = int(1.6 * SR); tt = np.arange(n) / SR
    s = (np.sin(2 * np.pi * hz(m) * tt) + 0.4 * np.sin(2 * np.pi * hz(m) * 2.76 * tt) * np.exp(-tt * 6)) * np.exp(-tt * 3) * amp
    put(t0, s, pan)


def flutter(t0, d, rate=11, amp=0.06):
    n = int(d * SR); tt = np.arange(n) / SR
    x = lp_fast(rng.standard_normal(n), 900) * (0.5 + 0.5 * np.sin(2 * np.pi * rate * tt)) ** 3 * env(n, 0.15, 0.3) * amp * 5
    put(t0, x, 0.5)


def boing(t0, f0=300, f1=600, amp=0.25, d=0.35):
    n = int(d * SR); tt = np.arange(n) / SR
    f = f0 + (f1 - f0) * (1 - np.exp(-tt * 12)) + 25 * np.sin(2 * np.pi * 14 * tt)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 7) * amp
    put(t0, s, 0.5)


def hum(t0, d, amp=0.08):
    n = int(d * SR); tt = np.arange(n) / SR
    s = (np.sin(2 * np.pi * 110 * tt) + 0.5 * np.sin(2 * np.pi * 165 * tt)) * (0.6 + 0.4 * np.sin(2 * np.pi * 1.2 * tt)) * env(n, 0.6, 0.6) * amp
    put(t0, s, 0.5)


def tick(t0, amp=0.12):
    n = int(0.03 * SR); tt = np.arange(n) / SR
    put(t0, np.sin(2 * np.pi * 3200 * tt) * np.exp(-tt * 200) * amp, 0.5)


# табиғат
wind(0, 14.5, 0.02); wind(14.0, 6.0, 0.02); wind(27.0, 17.6, 0.02)
for i, t0 in enumerate([0.6, 2.9, 5.6, 8.2, 10.6, 13.0, 14.6, 16.2, 19.0, 27.6, 29.9, 35.6, 37.4, 39.8, 42.2]):
    bird(t0, 0.2 + 0.6 * (i % 2), 0.05, seed=i)
crickets(17.0, 1.6, 0.02); crickets(19.6, 6.5, 0.025)
# S1
whoosh(6.35, 1.3, 200, 5000, 0.35); shimmer(7.4, 1.0, 0.08)
# S2
flutter(7.6, 3.6, 11, 0.05); pop(9.95, 900, 0.35); chime(10.0, 84, 0.08)
for i in range(8): tick(11.2 + i * 0.16, 0.08)
crack(12.3, 0.4); crack(12.48, 0.45); crack(12.62, 0.4); crack(12.88, 0.6)
pop(12.9, 500, 0.3); boing(13.05, 420, 760, 0.22)
# S3
for i in range(17): munch(14.6 + i * 0.32 + 0.05, 0.2)
boing(15.95, 260, 520, 0.18, 0.4); boing(17.32, 300, 520, 0.2); boing(18.77, 340, 640, 0.22)
shimmer(17.05, 1.4, 0.06, 84)
# S4
whoosh(19.3, 0.7, 300, 3000, 0.25); shimmer(20.9, 1.2, 0.12); chime(21.7, 91, 0.08)
hum(24.3, 2.6, 0.07); shimmer(25.0, 1.6, 0.06, 93)
whoosh(26.8, 0.8, 400, 6000, 0.3)
# S5
for i in range(6): crack(27.4 + i * 0.22, 0.2)
crack(28.4, 0.4); shimmer(29.0, 1.4, 0.12, 91); chime(29.3, 96, 0.08, 0.3); chime(29.8, 100, 0.07, 0.7)
flutter(30.15, 1.5, 12, 0.07)
# S6
for i, t0 in enumerate([31.25, 31.85, 32.45, 33.05]): pop(t0, 600 + i * 120, 0.3, pan=0.3 + 0.4 * (i % 2))
shimmer(33.6, 0.9, 0.08)
whoosh(34.0, 1.2, 250, 7000, 0.45); flutter(34.0, 1.1, 14, 0.08)
chime(35.0, 88, 0.1); pop(35.65, 700, 0.25)
for i in range(3): flutter(35.4 + i * 0.3, 1.0, 12, 0.03)
# S7
pop(38.4, 900, 0.35); chime(38.5, 91, 0.12); chime(38.62, 96, 0.09)
for i in range(4): pop(39.8 + i * 0.22, 1100 + i * 150, 0.2, pan=0.2 + 0.6 * (i % 2));
shimmer(39.9, 1.2, 0.08, 96)

mst = np.clip((DUR - T) / 1.5, 0, 1)
save("assets/audio/sfx.wav", np.stack([SL * mst, SR_ * mst], 1), 0.8)
print("ok")
