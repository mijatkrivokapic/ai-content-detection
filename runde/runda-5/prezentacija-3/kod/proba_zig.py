"""Proba 2: isti napadi iz runde 3 nad dva otvorena ziga za slike.

Alat: biblioteka invisible-watermark 0.2.0 (MIT).
  dwtDct   zig po pravilu, u frekvencijskom domenu; podrazumevan u biblioteci
  rivaGan  nauceni zig (dve mreze trenirane zajedno), modeli su u samom paketu
Poruka ima 32 bita. Zig je prepoznat kada je z-skor broja pogodjenih bitova
veci od 4, kao u bazi: z = (pogodjeno - 16) / sqrt(8) > 4, tj. bar 28 od 32.
"""
import json, math, sys, types
from pathlib import Path
import cv2, numpy as np, onnxruntime as ort
sys.modules.setdefault("torch", types.ModuleType("torch"))   # paket uvozi torch, a ovde nije potreban
import imwatermark
from imwatermark.maxDct import EmbedMaxDct
from fotografije import ucitaj

BITOVA, PRAG_Z = 32, 4.0
PAKET = Path(imwatermark.__file__).parent
OPC = ort.SessionOptions(); OPC.log_severity_level = 3
ENK = ort.InferenceSession(str(PAKET / "rivagan_encoder.onnx"), OPC, providers=["CPUExecutionProvider"])
DEK = ort.InferenceSession(str(PAKET / "rivagan_decoder.onnx"), OPC, providers=["CPUExecutionProvider"])


def dwt_ugradi(bgr, poruka): return EmbedMaxDct(list(poruka), wmLen=BITOVA).encode(bgr.copy())
def dwt_procitaj(bgr): return np.asarray(EmbedMaxDct([], wmLen=BITOVA).decode(bgr)).astype(int)


def _u_mrezu(bgr):
    return (bgr.astype(np.float32) / 127.5 - 1.0).transpose(2, 0, 1)[None, :, None]


def riva_ugradi(bgr, poruka):
    izlaz = ENK.run(None, {"frame": _u_mrezu(bgr), "data": np.array([poruka], np.float32)})[0]
    return ((np.clip(izlaz, -1, 1)[0, :, 0].transpose(1, 2, 0) + 1) * 127.5).astype(np.uint8)


def riva_procitaj(bgr):
    return (DEK.run(None, {"frame": _u_mrezu(bgr)})[0][0] > 0.52).astype(int)


def jpeg(im, q, boja="420"):
    """boja: 420 je uobicajeno (boja se cuva u upola manjoj rezoluciji), 444 cuva punu boju."""
    m = cv2.IMWRITE_JPEG_SAMPLING_FACTOR_420 if boja == "420" else cv2.IMWRITE_JPEG_SAMPLING_FACTOR_444
    p = [cv2.IMWRITE_JPEG_QUALITY, q, cv2.IMWRITE_JPEG_SAMPLING_FACTOR, m]
    return cv2.imdecode(cv2.imencode(".jpg", im, p)[1], 1)


def skala(im, f): return cv2.resize(im, None, fx=f, fy=f, interpolation=cv2.INTER_AREA)


def rotacija(im, ugao):
    h, w = im.shape[:2]
    return cv2.warpAffine(im, cv2.getRotationMatrix2D((w / 2, h / 2), ugao, 1), (w, h), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)


def iseci(im, udeo):
    h, w = im.shape[:2]; dy, dx = round(h * udeo / 2), round(w * udeo / 2)
    return im[dy:h - dy, dx:w - dx]


def sum_(im, s):
    r = np.random.default_rng(7).normal(0, s, im.shape)
    return np.clip(im + r, 0, 255).astype(np.uint8)


NAPADI = [
    ("bez napada", lambda im: im),
    ("JPEG 75, boja 4:4:4", lambda im: jpeg(im, 75, "444")),
    ("JPEG 90, boja 4:2:0", lambda im: jpeg(im, 90)),
    ("JPEG 75, boja 4:2:0", lambda im: jpeg(im, 75)),
    ("zamucenje (sigma 1)", lambda im: cv2.GaussianBlur(im, (0, 0), 1)),
    ("sum (sigma 5)", lambda im: sum_(im, 5)),
    ("smanjeno na 50%", lambda im: skala(im, 0.5)),
    ("isecen jedan red i jedna kolona", lambda im: im[1:, 1:]),
    ("iseceno 10%", lambda im: iseci(im, 0.10)),
    ("okrenuto za 2 stepena", lambda im: rotacija(im, 2)),
    ("smanjeno na 50% + JPEG 75", lambda im: jpeg(skala(im, 0.5), 75)),
]
ZIGOVI = {"dwtDct": (dwt_ugradi, dwt_procitaj), "rivaGan": (riva_ugradi, riva_procitaj)}


def z(pogodjeno): return (pogodjeno - BITOVA / 2) / math.sqrt(BITOVA / 4)


def main():
    rng = np.random.default_rng(2026)
    slike = {n: cv2.cvtColor(s, cv2.COLOR_RGB2BGR) for n, s in ucitaj().items()}
    for n, s in slike.items():                       # radi brzine: duza stranica najvise 640
        if max(s.shape[:2]) > 640:
            slike[n] = skala(s, 640 / max(s.shape[:2]))
    rez = {"broj_fotografija": len(slike), "bitova": BITOVA, "prag_z": PRAG_Z,
           "potrebno_bitova": min(k for k in range(BITOVA + 1) if z(k) > PRAG_Z)}
    k0 = rez["potrebno_bitova"]
    rez["p_lazno"] = sum(math.comb(BITOVA, k) for k in range(k0, BITOVA + 1)) / 2 ** BITOVA
    for ime, (ugradi, procitaj) in ZIGOVI.items():
        psnr, tab, bez = [], {n: [] for n, _ in NAPADI}, []
        for s in slike.values():
            poruka = rng.integers(0, 2, BITOVA)
            sz = ugradi(s, poruka)
            psnr.append(cv2.PSNR(s, sz))
            bez.append(int((procitaj(s) == poruka).sum()))
            for n, f in NAPADI:
                tab[n].append(int((procitaj(f(sz)) == poruka).sum()))
        rez[ime] = {"psnr_medijana": round(float(np.median(psnr)), 1),
                    "lazno_na_slikama_bez_ziga": sum(z(x) > PRAG_Z for x in bez),
                    "napadi": [{"napad": n, "tacnost_bita": round(float(np.mean(v)) / BITOVA, 3),
                                "prepoznato": sum(z(x) > PRAG_Z for x in v)} for n, v in tab.items()]}
    return rez


if __name__ == "__main__":
    r = main(); print(json.dumps(r, ensure_ascii=False, indent=1))
