"""Proba 4: sta program za 3D modele stvarno moze da izmeri.

Alat: trimesh (MIT). Ista vaza zapisana je na dva nacina:
  rucna mreza       pravilni prstenovi i vertikale, kao kod rucnog modelovanja
  marching cubes    mreza izvucena iz popunjenosti prostora; tako rade i mnogi
                    generatori 3D modela i programi za spajanje skenova
Mere su one koje je navela runda 3: broj suseda temena, velicine i uglovi trouglova.
"""
import json
import numpy as np, trimesh
from skimage import measure


def r(h):                       # poluprecnik vaze na visini h iz [0, 1]
    return 0.28 + 0.12 * np.sin(2 * np.pi * (0.15 + 0.85 * h)) + 0.05 * h


def rucna(prstenova=40, po_prstenu=48):
    h = np.linspace(0, 1, prstenova); u = np.linspace(0, 2 * np.pi, po_prstenu, endpoint=False)
    t = np.array([[r(a) * np.cos(b), r(a) * np.sin(b), a] for a in h for b in u])
    f = []
    for i in range(prstenova - 1):
        for j in range(po_prstenu):
            a, b = i * po_prstenu + j, i * po_prstenu + (j + 1) % po_prstenu
            f += [[a, b, a + po_prstenu], [b, b + po_prstenu, a + po_prstenu]]
    return trimesh.Trimesh(t, np.array(f), process=False)


def marching(n=40):
    o = np.linspace(-0.6, 0.6, n); v = np.linspace(-0.15, 1.15, n)
    X, Y, Z = np.meshgrid(o, o, v, indexing="ij")
    R = np.sqrt(X ** 2 + Y ** 2); H = np.clip(Z, 0, 1)
    polje = np.maximum(R - r(H), np.maximum(-Z, Z - 1))
    t, f, _, _ = measure.marching_cubes(polje, 0.0, spacing=(o[1] - o[0], o[1] - o[0], v[1] - v[0]))
    return trimesh.Trimesh(t, f, process=True)


def mere(m):
    suseda = np.array([len(x) for x in m.vertex_neighbors])
    ivica = m.is_watertight
    unutra = np.ones(len(m.vertices), bool)
    if not ivica:                                   # temena na otvorenoj ivici ne racunaju se
        e, c = np.unique(np.sort(m.edges, axis=1), axis=0, return_counts=True)
        unutra[np.unique(e[c == 1])] = False
    s = suseda[unutra]; p = m.area_faces; u = np.degrees(m.face_angles).min(axis=1)
    return {"temena": len(m.vertices), "trouglova": len(m.faces),
            "temena_sa_6_suseda": round(float((s == 6).mean()), 3),
            "suseda_raspon": [int(s.min()), int(s.max())],
            "histogram_suseda": {int(k): round(float((s == k).mean()), 3) for k in np.unique(s)},
            "povrsina_rasipanje": round(float(p.std() / p.mean()), 2),
            "trouglova_sa_uglom_ispod_20": round(float((u < 20).mean()), 3)}


def main():
    return {"rucna mreza": mere(rucna()), "marching cubes": mere(marching())}


if __name__ == "__main__":
    print(json.dumps(main(), ensure_ascii=False, indent=1))
