"""Pokrece svih pet proba i rezultate upisuje u rezultati.json.

  python pokreni_sve.py              sve probe (proba ziga traje vise minuta)
  python pokreni_sve.py --bez-ziga   preskace probu ziga i zadrzava njen prethodni rezultat
"""
import importlib, json, platform, sys, time
from datetime import date
from importlib.metadata import version
from pathlib import Path

IZLAZ = Path(__file__).with_name("rezultati.json")
PAKETI = ["numpy", "scipy", "pillow", "scikit-image", "opencv-python-headless", "pdqhash",
          "c2pa-python", "cryptography", "trimesh", "onnxruntime", "invisible-watermark"]
PROBE = [("1 perceptivni hes", "proba_hes"), ("2 zig u slici", "proba_zig"), ("3 poreklo i lista poverenja", "proba_poreklo"),
         ("4 mreza poligona", "proba_3d"), ("5 rezovi u videu", "proba_video")]


def main(bez_ziga):
    staro = json.loads(IZLAZ.read_text(encoding="utf-8")) if IZLAZ.exists() else {}
    rez = {"datum": str(date.today()), "python": platform.python_version(), "paketi": {p: version(p) for p in PAKETI}}
    for naziv, modul in PROBE:
        if bez_ziga and modul == "proba_zig":
            print(naziv, "- preskoceno")
            rez[naziv] = staro.get(naziv)
            continue
        t = time.perf_counter()
        rez[naziv] = importlib.import_module(modul).main()
        print(f"{naziv} - gotovo za {time.perf_counter() - t:.0f} s", flush=True)
    IZLAZ.write_text(json.dumps(rez, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print("upisano:", IZLAZ.name)


if __name__ == "__main__":
    main("--bez-ziga" in sys.argv[1:])
