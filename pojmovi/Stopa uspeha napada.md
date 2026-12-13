---
tip: pojam
aliases: [attack success rate, ASR]
izvor: A. Kassis, U. Hengartner, UnMarker, IEEE S&P 2025, odeljak 6.1, i autorski repozitorijum, odeljak Google SynthID; https://github.com/andrekassis/ai-watermark
---
# Stopa uspeha napada (attack success rate)

## Definicija
Stopa uspeha napada je udeo napadnutih primeraka na kojima je postupak postigao unapred zadati cilj napada. Pri [[Napad uklanjanjem|uklanjanju žiga]] cilj može biti da prethodno otkriven žig posle obrade više ne bude otkriven, pri istom pravilu provere. Skup nad kojim se udeo računa mora biti naveden.

## Jednostavan primer
Sudija je 20 zapisnika označio kao nameštene. Posle postupka varalice 16 više ne prelazi granicu za nameštenu kocku. Uspeh u tom skupu je 16/20 = 80%. Zapisnike koje sudija ni pre izmene nije prepoznao ne pripisujemo uspehu izmene.

## Primer
Vidik uzima 20 fotografija sa pozitivnim nalazom žiga, obrađuje ih i ponavlja proveru. Ako 16 dobije negativan nalaz, izmereni uspeh je 80%. Posebno beleži kvalitet i neodređene nalaze. Brojevi su ilustracija, a ne podaci stvarnog SynthID eksperimenta.

## Kontraprimer
**Agencija Vidik.** „79% uklonjenih žigova“ bez verzije, uzorka, prethodne detekcije i značenja uspeha nije potpuna specifikacija. To nije dokaz da 79% svih generisanih slika može postati ljudsko.

## Napomene
- Ako su svi primerci pre napada pozitivni, a provera binarna, ASR = 1 − [[Stopa otkrivanja|stopa otkrivanja]] posle napada. Kod tri ishoda neodređene nalaze prikazujemo zasebno.
- Autori u repozitorijumu prijavljuju 79% uspeha za svoj SynthID eksperiment, uz pad detekcije sa približno 100% na približno 21%. To je dodatni rezultat, odvojen od sedam šema u radu. Google DeepMind osporio je stopu u izjavi prenetoj u IEEE Spectrum-u 15. avgusta 2025.
- Kvalitet, vreme i resursi su zasebni kriterijumi. Neupotrebljiva slika može prevariti proveru, a ipak biti neuspešan praktičan napad.
