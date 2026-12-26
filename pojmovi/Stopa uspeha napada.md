---
tip: pojam
aliases: [attack success rate, ASR]
izvor: A. Kassis, U. Hengartner, UnMarker, IEEE S&P 2025, odeljak 6.1, i autorski repozitorijum, odeljak Google SynthID; https://github.com/andrekassis/ai-watermark
---
# Stopa uspeha napada (attack success rate)

## Definicija
Stopa uspeha napada je udeo napadnutih primeraka na kojima je postupak postigao unapred zadati cilj napada. Pri [[Napad uklanjanjem|uklanjanju žiga]] cilj može biti da prethodno otkriven žig posle obrade više ne bude otkriven, pri istom pravilu provere. Skup nad kojim se udeo računa mora biti naveden.

## Jednostavan primer
Sudija je 20 zapisnika označio kao nameštene. Posle postupka varalice 16 više ne prelazi granicu za nameštenu kocku. Uspeh u tom skupu je 16/20 = 80%. Zapisnici koje sudija ni pre izmene nije prepoznao ne pripisuju se uspehu izmene.

## Primer
Vidik uzima 20 fotografija sa pozitivnim nalazom žiga, obrađuje ih i ponavlja proveru. Ako 16 dobije negativan nalaz, izmereni uspeh je 80%. Posebno beleži kvalitet i neodređene nalaze. Brojevi su ilustracija, a ne podaci stvarnog SynthID eksperimenta.

## Kontraprimer
**Agencija Vidik.** „79% uklonjenih žigova“ bez verzije, uzorka, prethodne detekcije i značenja uspeha nije potpuna specifikacija. To nije dokaz da 79% svih generisanih slika može proći kao negenerisano.

## Napomene
- Ako su svi primerci pre napada pozitivni, a provera binarna, ASR = 1 − [[Stopa otkrivanja|stopa otkrivanja]] posle napada. Kod tri ishoda [[Neodređen nalaz|neodređeni nalazi]] prikazuju se zasebno.
- Autori u repozitorijumu prijavljuju 79% uspeha za svoj SynthID eksperiment, uz pad detekcije sa približno 100% na približno 21%. To je dodatni rezultat, odvojen od sedam šema u radu. Google DeepMind osporio je stopu u izjavi prenetoj u IEEE Spectrum-u 15. avgusta 2025.
- U radu MarkNull (USENIX Security 2026), odeljak 7.3 i tabela 4, red UnMarker ima 100% uspeha na 20 Imagen-3 slika, proverenih kroz Gemini fast mode. To je odvojen eksperiment: https://arxiv.org/html/2608.10166v1#S7.SS3
- ETH pri tekstualnom napadu koristi meru koja zahteva i dobru parafrazu i negativan nalaz pri ciljnoj stopi lažno pozitivnih nalaza 0,1%. Protokoli sa različitim uslovima uspeha ne porede se direktno: https://www.sri.inf.ethz.ch/blog/probingsynthid
- Kvalitet, vreme i resursi su zasebni kriterijumi. Neupotrebljiva slika može prevariti proveru, a ipak biti neuspešan praktičan napad.
