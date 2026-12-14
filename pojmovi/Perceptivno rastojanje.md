---
tip: pojam
aliases: [perceptual distance, perceptual loss]
izvor: R. Zhang i dr., „The Unreasonable Effectiveness of Deep Features as a Perceptual Metric“, CVPR 2018; https://richzhang.github.io/PerceptualSimilarity/
---
# Perceptivno rastojanje (perceptual distance)

## Definicija
Perceptivno rastojanje je brojčana mera razlike između dva primerka slike koja nastoji da prati razliku koju primećuje čovek. Naučene mere, kao LPIPS, porede [[Vektor obeležja|vektore obeležja]] više delova i nivoa slike dobijene pomoću [[Ekstraktor obeležja|ekstraktora obeležja]], umesto samo razlike odgovarajućih piksela.

## Jednostavan primer
Sudija poredi fotografiju kocke sa blago posvetljenom i jako zamućenom kopijom. Posvetljena može promeniti mnogo piksela, a sačuvati jasno vidljive tačke. Zamućena može otežati njihovo brojanje. Perceptivna mera treba da odrazi takvu razliku u izgledu.

## Primer
Vidik poredi referentnu fotografiju sa kandidatom iz napada. Postupak sme snažnije menjati nevažnu teksturu, ali dobija veću kaznu ako pokvari obrise stabala i automobila. [[Budžet izmene]] ograničava dozvoljenu razliku slika i razlikuje se od [[Prag odluke|praga odluke]] kojim portal proverava žig.

## Kontraprimer
**Agencija Vidik.** Ocena „verovatno generisana: 0,9“ nije perceptivno rastojanje: opisuje poreklo jednog primerka, a ne razliku između dve slike.

## Napomene
- Manje rastojanje znači veću sličnost prema konkretnoj meri. Različite mere i verzije nemaju uporedive granice.
- UnMarker pri optimizaciji koristi LPIPS-Alex ili DeepVGGLoss prema fazi i rezoluciji, a rezultate dodatno procenjuje LPIPS-VGG merom.
- Mali rezultat nije garancija da nijedan gledalac neće primetiti oštećenje.
- [[Neprimetnost žiga]] je svojstvo ugradnje žiga, a ovo mera između dva primerka, upotrebljiva i pri oceni napada.
