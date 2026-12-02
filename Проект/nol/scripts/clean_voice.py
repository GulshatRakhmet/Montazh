"""Озвучканы тазалау: демалу мен шуды өшіру, ұзын үзілістерді қысқарту, деңгейді теңестіру.
python3 scripts/clean_voice.py <кіріс.wav 48k mono> <шығыс.wav>"""
import sys, wave, numpy as np
src, dst = sys.argv[1], sys.argv[2]
w = wave.open(src); sr = w.getframerate()
x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
hop = int(sr * 0.01); win = hop * 4; n = len(x) // hop
f = np.fft.rfftfreq(win, 1 / sr); lo = (f >= 100) & (f <= 450)
han = np.hanning(win)
low = np.zeros(n); tot = np.zeros(n)
for i in range(n):
    seg = x[i * hop: i * hop + win]
    if len(seg) < win: seg = np.pad(seg, (0, win - len(seg)))
    S = np.abs(np.fft.rfft(seg * han)) ** 2
    low[i] = 10 * np.log10(S[lo].sum() + 1e-12); tot[i] = 10 * np.log10(S.sum() + 1e-12)
ref = np.percentile(low, 95)
voiced = low > ref - 32                         # голос (дауысты дыбыстар)
# кішкене тесіктерді толтыру және сөз шеттерін сақтау (дауыссыз дыбыстар)
def dilate(m, before, after):
    o = m.copy(); idx = np.where(m)[0]
    for i in idx: o[max(0, i - before): i + after + 1] = True
    return o
speech = dilate(voiced, 14, 10)
# 80 мс-тан қысқа "сөйлеу" бөліктерін (шерту, қағу) алып тастау
runs = []; s = None
for i, v in enumerate(np.append(speech, False)):
    if v and s is None: s = i
    if not v and s is not None: runs.append((s, i)); s = None
runs = [(a, b) for a, b in runs if np.sum(voiced[a:b]) >= 8]
# үзілістерді қысқарту
out = []; fade = int(sr * 0.012)
def piece(a, b):
    p = x[a * hop: b * hop].copy()
    k = min(fade, len(p) // 2)
    p[:k] *= np.linspace(0, 1, k); p[-k:] *= np.linspace(1, 0, k); return p
lead = np.zeros(int(sr * 0.25), np.float32); out.append(lead)
for j, (a, b) in enumerate(runs):
    out.append(piece(a, b))
    if j < len(runs) - 1:
        gap = (runs[j + 1][0] - b) / 100
        g = 0.12 if gap < 0.25 else (0.28 if gap < 0.5 else 0.42)
        g = min(gap, g)
        out.append(np.zeros(int(sr * g), np.float32))
out.append(np.zeros(int(sr * 0.4), np.float32))
y = np.concatenate(out)
print(f"in {len(x)/sr:.2f}s -> out {len(y)/sr:.2f}s, segments {len(runs)}")
wv = wave.open(dst, "wb"); wv.setnchannels(1); wv.setsampwidth(2); wv.setframerate(sr)
wv.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); wv.close()
