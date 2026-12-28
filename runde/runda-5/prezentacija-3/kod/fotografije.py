"""Probne fotografije: slobodno dostupne slike iz biblioteke scikit-image."""
import numpy as np
from skimage import data

NAZIVI = ["astronaut", "coffee", "chelsea", "rocket", "stereo_motorcycle",
          "hubble_deep_field", "retina", "immunohistochemistry", "camera",
          "coins", "moon", "clock", "brick", "grass", "gravel"]


def ucitaj():
    """Vraca recnik naziv -> RGB slika (uint8)."""
    slike = {}
    for naziv in NAZIVI:
        slika = getattr(data, naziv)()
        if isinstance(slika, tuple):        # stereo par: uzima se samo leva slika
            slika = slika[0]
        slika = np.asarray(slika)
        if slika.ndim == 2:
            slika = np.stack([slika] * 3, axis=-1)
        slike[naziv] = slika[..., :3].astype(np.uint8)
    return slike
