"""Proba 5: sta FFmpeg vidi u snimku, a sta ne vidi.

Pravi se snimak od 6 sekundi (25 kadrova u sekundi, 640 x 360):
  0-2 s  auto se krece ulicom
  2 s    auto bez razloga promeni boju iz crvene u plavu (vremenska nedoslednost)
  4 s    rez: pocinje druga scena
FFmpeg za svaki kadar racuna ocenu promene scene (0 do 1). Prag 0,3 je uobicajen.
"""
import json, re, subprocess, tempfile, time
from pathlib import Path
import cv2, numpy as np

FPS, W, H = 25, 640, 360


def ulica():
    im = np.zeros((H, W, 3), np.uint8); im[:200] = (225, 190, 150); im[200:] = (120, 120, 120)
    for x in range(20, W, 110): cv2.rectangle(im, (x, 90), (x + 70, 200), (150, 165, 180), -1)
    for x in range(0, W, 80): cv2.rectangle(im, (x, 275), (x + 40, 281), (230, 230, 230), -1)
    return im


def suma():
    im = np.zeros((H, W, 3), np.uint8); im[:150] = (200, 170, 120); im[150:] = (50, 95, 55)
    for x in range(15, W, 60): cv2.circle(im, (x, 140), 42, (40, 120, 60), -1)
    return im


def auto(im, x, boja):
    cv2.rectangle(im, (x, 225), (x + 90, 255), boja, -1); cv2.rectangle(im, (x + 20, 207), (x + 68, 227), boja, -1)
    for d in (20, 70): cv2.circle(im, (x + d, 256), 10, (30, 30, 30), -1)
    return im


def main():
    d = Path(tempfile.mkdtemp())
    sum_ = np.random.default_rng(1)
    for i in range(6 * FPS):
        t = i / FPS
        im = ulica() if t < 4 else suma()
        if t < 4: im = auto(im, 40 + int(t * 90), (40, 40, 210) if t < 2 else (210, 90, 30))
        im = np.clip(im + sum_.normal(0, 3, im.shape), 0, 255).astype(np.uint8)
        cv2.imwrite(str(d / f"k{i:04d}.png"), im)
    v = d / "snimak.mp4"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-framerate", str(FPS), "-i", str(d / "k%04d.png"),
                    "-c:v", "libx264", "-crf", "23", "-pix_fmt", "yuv420p", str(v)], check=True)
    t0 = time.perf_counter()
    o = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(v), "-vf", "select='gte(scene,0)',metadata=print:file=-", "-an", "-f", "null", "-"],
                       capture_output=True, text=True).stdout
    trajanje = time.perf_counter() - t0
    ocene = [float(x) for x in re.findall(r"scene_score=([0-9.]+)", o)]
    vreme = [float(x) for x in re.findall(r"pts_time:([0-9.]+)", o)]
    oc = dict(zip([round(x, 2) for x in vreme], ocene))
    ostalo = [s for t, s in oc.items() if t not in (0.0, 2.0, 4.0)]
    return {"kadrova": len(ocene), "ocena_promena_boje_auta_2s": oc[2.0], "ocena_rez_4s": oc[4.0],
            "najveca_ocena_ostalih_kadrova": max(ostalo), "prag": 0.3,
            "rezova_iznad_praga": sum(s > 0.3 for s in ocene), "sekundi_obrade": round(trajanje, 2)}


if __name__ == "__main__":
    print(json.dumps(main(), ensure_ascii=False, indent=1))
