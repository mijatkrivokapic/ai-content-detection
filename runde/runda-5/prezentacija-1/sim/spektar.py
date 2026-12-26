"""Simulacija za slajd 12: kako nacin povecavanja rezolucije ostavlja trag u spektru.

Sinteticke teksture sa spektrom 1/f (kao kod prirodnih fotografija) uvecavaju se 2x na dva nacina:
  1) transponovana konvolucija, kernel 3, korak 2, jednake tezine (bez treniranja);
  2) promena velicine (najblizi sused), pa obicna konvolucija 3x3 (Odena i dr., 2016).
Za oba nacina racuna se prosecan spektar snage za 64 slike i crta presek po horizontalnoj frekvenciji.

Pokretanje:  python spektar.py      (potrebni numpy i matplotlib)
Izlaz:       spektar.png i ispis visine vrha na periodu od 2 piksela.
"""
import logging

import numpy as np
import matplotlib
matplotlib.use("Agg")
logging.getLogger("matplotlib.font_manager").setLevel(logging.ERROR)  # bez upozorenja o fontovima
import matplotlib.pyplot as plt

N = 128      # velicina polazne teksture
M = 64       # broj slika u proseku


def prirodna(rng):
    fy = np.fft.fftfreq(N)[:, None]
    fx = np.fft.fftfreq(N)[None, :]
    f = np.sqrt(fx ** 2 + fy ** 2)
    f[0, 0] = 1
    X = (rng.normal(size=(N, N)) + 1j * rng.normal(size=(N, N))) / f
    X[0, 0] = 0
    x = np.real(np.fft.ifft2(X))
    x = (x - x.mean()) / x.std()
    return 0.5 + 0.15 * x


def transponovana_konvolucija(x, k=3, s=2):
    H, W = x.shape
    out = np.zeros((H * s + k - s, W * s + k - s))
    for i in range(k):
        for j in range(k):
            out[i:i + H * s:s, j:j + W * s:s] += x
    return out[1:1 + H * s, 1:1 + W * s] / (k * k / (s * s))


def promena_velicine_konvolucija(x):
    u = np.repeat(np.repeat(x, 2, 0), 2, 1)
    p = np.pad(u, 1, mode="edge")
    out = np.zeros_like(u)
    for i in range(3):
        for j in range(3):
            out += p[i:i + u.shape[0], j:j + u.shape[1]]
    return out / 9


def prosecan_spektar(f, seed):
    rng = np.random.default_rng(seed)
    acc = 0
    for _ in range(M):
        y = f(prirodna(rng))
        y = y - y.mean()
        w = np.hanning(y.shape[0])[:, None] * np.hanning(y.shape[1])[None, :]
        acc = acc + np.abs(np.fft.fftshift(np.fft.fft2(y * w))) ** 2
    return 10 * np.log10(acc / M + 1e-12)


A = prosecan_spektar(transponovana_konvolucija, 7)
B = prosecan_spektar(promena_velicine_konvolucija, 7)
x0 = prirodna(np.random.default_rng(11))
ia, ib = transponovana_konvolucija(x0), promena_velicine_konvolucija(x0)

c = A.shape[0] // 2
f = np.arange(0, c + 1) / A.shape[0]            # ciklusa po pikselu, 0 .. 0,5


def presek(S):
    return np.r_[S[c, c:], S[c, 0]]               # fy = 0, fx >= 0, pa Nyquist


pa, pb = presek(A), presek(B)
pa -= pa[1]
pb -= pb[1]
print("vrh na 1/2 ciklusa po pikselu u odnosu na frekvenciju dva koraka nize [dB]:")
print("  transponovana konvolucija:", round(pa[-1] - pa[-3], 1))
print("  promena velicine + konvolucija:", round(pb[-1] - pb[-3], 1))

ink, mut, vio, tea = "#0B1426", "#334155", "#5B3FE0", "#0B8A80"
plt.rcParams.update({"font.family": ["Calibri", "Carlito", "DejaVu Sans"], "font.size": 12, "text.color": ink, "axes.labelcolor": mut,
                     "xtick.color": mut, "ytick.color": mut})
fig = plt.figure(figsize=(7.1, 4.3), dpi=220)
gs = fig.add_gridspec(2, 2, height_ratios=[1, 1.25], hspace=0.42, wspace=0.25,
                      left=0.10, right=0.98, top=0.92, bottom=0.13)
isecak = slice(100, 124)
for k, (img, naslov, boja) in enumerate([(ia, "Transponovana konvolucija (kernel 3, korak 2)", vio),
                                          (ib, "Promjena veličine + konvolucija", tea)]):
    a = fig.add_subplot(gs[0, k])
    a.imshow(img[isecak, isecak], cmap="gray", vmin=0.25, vmax=0.75, interpolation="nearest")
    a.set_xticks([]); a.set_yticks([])
    a.set_title(naslov, fontsize=11, color=boja, fontweight="bold", pad=4)
    for s in a.spines.values():
        s.set_edgecolor(boja); s.set_linewidth(2)
b = fig.add_subplot(gs[1, :])
b.plot(f[1:], pa[1:], color=vio, lw=2.2, label="transponovana konvolucija")
b.plot(f[1:], pb[1:], color=tea, lw=2.2, label="promjena veličine + konvolucija")
b.annotate("vrh na najvišoj frekvenciji\n(period od 2 piksela)", xy=(0.5, pa[-1]), xytext=(0.27, pa[-1] + 4),
           color=vio, fontsize=11.5, fontweight="bold", arrowprops=dict(arrowstyle="->", color=vio, lw=1.4))
b.set_xlim(0, 0.515)
b.set_xlabel("prostorna frekvencija (ciklusa po pikselu)")
b.set_ylabel("snaga [dB]")
b.set_xticks([0, 0.125, 0.25, 0.375, 0.5]); b.set_xticklabels(["0", "1/8", "1/4", "3/8", "1/2"])
for s in ["top", "right"]:
    b.spines[s].set_visible(False)
b.legend(frameon=False, fontsize=11, loc="lower left")
b.grid(axis="y", color="#E2E8F0", lw=0.8)
plt.savefig("spektar.png", facecolor="white")
