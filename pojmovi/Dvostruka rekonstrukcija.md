---
tip: pojam
aliases: [autoencoder double-reconstruction, double reconstruction]
izvor: "C. Wang, Z. Yang, Y. Wang, W. Zhang i K. Chen, „AEDR: Training-Free AI-Generated Image Attribution via Autoencoder Double-Reconstruction“, AAAI 2026, 40(12), 9675–9683"
---
# Dvostruka rekonstrukcija (autoencoder double-reconstruction)

## Definicija
Dvostruka rekonstrukcija je postupak u kome se [[Rekonstrukcija|rekonstrukcija]] ulaznog primerka prvo dobija pomoću autoenkodera kandidata (njegovog [[Enkoder|enkodera]] i [[Dekoder|dekodera]]), a zatim se ta rekonstrukcija ponovo provuče kroz isti autoenkoder. Porede se greške prvog i drugog prolaza; njihov odnos služi kao signal za [[Pripisivanje modelu|pripisivanje]] primerka kandidatu.

## Jednostavan primer
Sudija ima fotografiju crvene kocke i autoenkoder za fotografije kocke. Prvo rekonstruiše fotografiju, a zatim ponovo rekonstruiše dobijeni rezultat. Ako je fotografiju napravio upravo taj autoenkoder, greške dva prolaza su skoro iste. Ako nije, prvi prolaz je približi onome što autoenkoder pravi, pa je druga greška primetno manja od prve.

## Primer
Vidik dobija fotografiju za koju razmatra nekoliko latentnih difuzionih modela. Ako ima pristup autoenkoderu svakog kandidata, može da primeni AEDR: ulaznu fotografiju rekonstruiše dva puta kroz autoenkoder kandidata i poredi odnos grešaka. Odnos blizu 1 podržava kandidata, a odnos znatno veći od 1 govori protiv njega. Metoda ne radi bez pristupa odgovarajućem autoenkoderu.

## Kontraprimer
**Agencija Vidik.** Čuvanje fotografije u drugom formatu ili pravljenje obične kopije nije dvostruka rekonstrukcija. Potrebna su dva uzastopna prolaza kroz isti autoenkoder kandidata.

## Napomene
- Dvostruka rekonstrukcija je specifičan postupak zasnovan na opštijem pojmu [[Rekonstrukcija|rekonstrukcije]].
- Kao i [[Detektor bez treniranja|detektori bez treniranja]], ne zahteva treniranje za zadatak, a kao [[Detekcija zasnovana na rekonstrukciji|detekcija zasnovana na rekonstrukciji]] koristi grešku rekonstrukcije. Razlika je u zadatku: dvostruka rekonstrukcija pripisuje primerak kandidatu, a ne razlikuje samo generisano od negenerisanog.
- AEDR je skraćenica od *AutoEncoder Double-Reconstruction*. AEDR je konkretna realizacija postupka, pa nije alias.
- Autori odnos grešaka dodatno koriguju merom homogenosti slike, jer homogene slike daju male razlike između dva prolaza.
- Metoda je ispitana na osam latentnih difuzionih modela. Autori navode 25,5% bolju tačnost pripisivanja od postojećih metoda zasnovanih na rekonstrukciji, uz oko 1% njihovog vremena računanja. To nije tačnost od 25,5%, već poboljšanje u odnosu na druge metode.
- Autori metodu opisuju kao namenjenu generativnim modelima sa kontinuiranim autoenkoderima.
- Ograničenje je potreba za pristupom autoenkoderu kandidata; zato metoda nije primenljiva na zatvorene modele bez takvog pristupa.
