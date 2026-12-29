---
tip: pojam
aliases: [positive predictive value, PPV, precision, pozitivna prediktivna vrednost, preciznost]
izvor: T. Fawcett, „An introduction to ROC analysis“, Pattern Recognition Letters 27(8), 2006, str. 861–874 (precision); S. Axelsson, „The Base-Rate Fallacy and the Difficulty of Intrusion Detection“, ACM Transactions on Information and System Security 3(3), 2000, str. 186–205
---
# Prediktivna vrednost nalaza (positive predictive value, PPV)

## Definicija
Prediktivna vrednost nalaza je udeo stvarno [[Generisani sadržaj|generisanih]] primeraka među primercima koje je [[Detektor|detektor]] označio kao generisane. Osim od [[Stopa otkrivanja|stope otkrivanja]] i [[Stopa lažno pozitivnih nalaza|stope lažno pozitivnih nalaza]], zavisi i od toga koliki je udeo generisanih primeraka u materijalu koji se proverava.

PPV = TP / (TP + FP) = p · TPR / (p · TPR + (1 − p) · FPR), gde je p udeo generisanih primeraka u materijalu.

## Jednostavan primer
U vreći je 100 kocki: 10 plavih, nameštenih, i 90 crvenih, poštenih. Pravilo provere otkriva plavu kocku u 83% provera, a crvenu pogrešno označi u 7%. U proseku zato označi 8,3 plave i 6,3 crvene kocke, pa je prediktivna vrednost 8,3 / 14,6, oko 57%. Da je u vreći po 50 plavih i crvenih, isto pravilo bi imalo prediktivnu vrednost 92%. Pravilo se nije promenilo, promenila se vreća.

## Primer
Agencija Vidik nedeljno primi 1000 fotografija, od kojih je 2% generisano. Detektor fotografija B, na pragu sa 1% lažno pozitivnih nalaza, otkriva 80% generisanih fotografija. Od 20 generisanih označi 16, a od 980 stvarnih oko 10, pa je prediktivna vrednost 16 / 26, oko 62%. Više od trećine optužbi je lažno, iako detektor greši na samo jednoj od sto stvarnih fotografija. Brojevi su ilustrativni.

## Kontraprimer
**Kocka.** Broj 83% nije prediktivna vrednost Pravila provere, nego njegova stopa otkrivanja: računa se među plavim kockama, a ne među označenim.

**Agencija Vidik.** Reklama „99% tačnosti“ nije prediktivna vrednost. Detektor koji otkriva 99% generisanih i pogrešno označi 1% stvarnih fotografija ima, u materijalu sa 1% generisanih, prediktivnu vrednost od samo 50%.

## Napomene
- Zanemarivanje udela p zove se greška bazne stope (base-rate fallacy). Axelsson je na njoj zasnovao zaključak da sistem za otkrivanje upada mora da ima veoma nisku stopu lažnih uzbuna da bi uzbuna nešto značila. Isto važi za detekciju generisanog sadržaja.
- Primer iz stvarnog merenja: u testu Univerziteta Purdue (arXiv:2510.16556) detektor sa najvišom tačnošću lažno je označio 5,5% stvarnih slika. Kada bi u materijalu bilo 2% generisanih i kada bi otkrio svaku, prediktivna vrednost bila bi najviše 27%.
- Udeo p nije poznat, ali se može proceniti iz ručno proverenog materijala. Kada se p promeni, menja se i prediktivna vrednost istog detektora.
- U belešci [[Stopa lažno pozitivnih nalaza]] kontraprimer 30 / 50 je udeo pogrešnih među označenim, dakle jedan minus prediktivna vrednost.
- Zato pozitivan nalaz detektora bez žiga u [[Slojevita provera|slojevitoj proveri]] nije zaključak, nego razlog za ručnu proveru.
