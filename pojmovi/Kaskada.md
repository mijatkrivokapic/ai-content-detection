---
tip: pojam
aliases: [cascade, model cascade, kaskada modela, routing, rutiranje, System 1 + System 2 kaskada]
izvor: P. Viola, M. Jones, „Rapid Object Detection using a Boosted Cascade of Simple Features“, CVPR 2001; L. Chen, M. Zaharia, J. Zou, „FrugalGPT: How to Use Large Language Models While Reducing Cost and Improving Performance“, arXiv:2305.05176, 2023; H. Roitman, „The Hitchhiker's Guide to System 1 Models“, arXiv:2610.33775, 2026, poglavlje 13
---
# Kaskada (cascade)

## Definicija
Kaskada je niz modela poređanih po ceni, u kome brzi model odlučuje o primercima za koje je dovoljno siguran, a ostale prosleđuje sporijem i skupljem modelu ili čoveku. Granice sigurnosti su dva [[Prag odluke|praga]] nad [[Kalibracija|kalibrisanom]] ocenom.

## Jednostavan primer
Pogleda se 10 bacanja. Ako nema nijedne ili ima jedna šestica, kocka je poštena. Ako ima šest ili više šestica, nameštena je. Između toga, kocka se baci još 100 puta.

## Primer
Agencija Vidik može da detektor fotografija poveže u kaskadu, umesto jednog praga 0,9 iz beleške [[Prag odluke]]: fotografije sa ocenom ispod 0,1 propuštaju se, a one sa ocenom iznad 0,95 označavaju kao generisane. Fotografije između, kao fotografija poplave sa ocenom 0,93, idu na DIRE, pa na urednika. Spori DIRE i urednik vide samo mali deo fotografija, pa prijemni portal ostaje brz.

## Kontraprimer
**Agencija Vidik.** Dva detektora koja uvek rade oba i glasaju nisu kaskada: svaki primerak prolazi kroz oba modela, a kaskada dalje šalje samo nesigurne primerke.

## Napomene
- Kaskada je proširenje praga odluke sa dva praga i ručnom proverom, koje je beleška [[Prag odluke]] najavila.
- Kaskada daje brzinu [[System 1 model|System 1 modela]] za većinu primeraka i tačnost System 2 modela tamo gde treba, ali samo ako je ocena kalibrisana.
- [[System 1 model]] nije zamena za System 2 model, nego brz filter ispred njega.
