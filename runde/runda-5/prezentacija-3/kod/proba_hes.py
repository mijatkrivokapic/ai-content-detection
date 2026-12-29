"""Proba 1: perceptivni hes (PDQ) prema kriptografskom hesu (SHA-256).

Pitanje: da li se fotografija koju je drustvena mreza smanjila i kompresovala
jos uvek prepoznaje kao ista fotografija iz arhive?
Alat: pdqhash (Meta PDQ, 256 bita). Preporuceni prag autora: razlika <= 31 bit.
"""
import hashlib, io, itertools, json, statistics as st, time
import numpy as np, pdqhash
from PIL import Image
from fotografije import ucitaj

PRAG = 31


def jpeg(im, q):
    b = io.BytesIO(); im.save(b, "JPEG", quality=q); b.seek(0)
    return Image.open(b).convert("RGB")


def smanji(im, f):
    return im.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS)


def iseci(im, udeo):
    """Isece po `udeo` sirine i visine ukupno, simetricno sa svih strana."""
    dx, dy = round(im.width * udeo / 2), round(im.height * udeo / 2)
    return im.crop((dx, dy, im.width - dx, im.height - dy))


def snimak_ekrana(im):
    """Umanjena slika sa tamnom trakom iznad i ispod, pa JPEG."""
    m = smanji(im, 0.8); t = round(m.height * 0.06)
    p = Image.new("RGB", (m.width, m.height + 2 * t), (18, 18, 18)); p.paste(m, (0, t))
    return jpeg(p, 80)


IZMENE = [
    ("JPEG kvalitet 50", lambda im: jpeg(im, 50)),
    ("smanjeno na 50%", lambda im: smanji(im, 0.5)),
    ("smanjeno na 50% + JPEG 50", lambda im: jpeg(smanji(im, 0.5), 50)),
    ("svetlije za 20%", lambda im: Image.fromarray(np.clip(np.asarray(im) * 1.2, 0, 255).astype(np.uint8))),
    ("snimak ekrana sa trakama", snimak_ekrana),
    ("iseceno 5%", lambda im: iseci(im, 0.05)),
    ("iseceno 20%", lambda im: iseci(im, 0.20)),
    ("ogledalo", lambda im: im.transpose(Image.FLIP_LEFT_RIGHT)),
]


def pdq(im):
    bitovi, kvalitet = pdqhash.compute(np.asarray(im))
    return bitovi.astype(int), kvalitet


def razlika(a, b):
    return int(np.abs(a - b).sum())


def main():
    slike = {n: Image.fromarray(s) for n, s in ucitaj().items()}
    hes = {n: pdq(im) for n, im in slike.items()}
    slike = {n: im for n, im in slike.items() if hes[n][1] > 49}   # preporuka autora za kvalitet
    rez = {"broj_fotografija": len(slike), "prag": PRAG, "izmene": []}
    sha_isti = 0
    for naziv, f in IZMENE:
        d = []
        for n, im in slike.items():
            nova = f(im)
            d.append(razlika(hes[n][0], pdq(nova)[0]))
            sha_isti += hashlib.sha256(np.asarray(nova).tobytes()).hexdigest() == hashlib.sha256(np.asarray(im).tobytes()).hexdigest()
        rez["izmene"].append({"izmena": naziv, "medijana": st.median(d), "najveca": max(d),
                              "prepoznato": sum(x <= PRAG for x in d)})
    razl = [razlika(hes[a][0], hes[b][0]) for a, b in itertools.combinations(slike, 2)]
    rez["razlicite_fotografije"] = {"parova": len(razl), "najmanja": min(razl), "medijana": st.median(razl)}
    rez["sha256_ostao_isti"] = sha_isti
    t = time.perf_counter()
    for im in slike.values(): pdq(im)
    rez["ms_po_fotografiji"] = round(1000 * (time.perf_counter() - t) / len(slike), 1)
    return rez


if __name__ == "__main__":
    print(json.dumps(main(), ensure_ascii=False, indent=1))
