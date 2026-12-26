---
tip: pojam
aliases: [watermark scoring function, scoring function, srednja ocena, mean score, bajesovska ocena, Bayesian score]
izvor: S. Dathathri i dr., „Scalable watermarking for identifying large language model outputs“, Nature 634, 818–823, 2024, odeljak „Watermark detection“ i Supplementary Information, odeljak A
---
# Funkcija ocene žiga (watermark scoring function)

## Definicija
Funkcija ocene žiga je pravilo [[Agregacija dokaza|agregacije]] [[G-vrednost|g-vrednosti]] svih tokena primerka, izračunatih [[Ključ žiga|ključem žiga]], u jednu ocenu, na osnovu koje [[Detekcija sa žigom|detekcija sa žigom]] odlučuje da li primerak nosi žig. Najjednostavnija je srednja ocena, prosek svih g-vrednosti: za tekst bez žiga sa tim ključem blizu je 1/2, a za tekst sa žigom veća.

## Jednostavan primer
Onaj ko zna tablicu ključa Turnirskog programa računa g-vrednost za svako od 100 bacanja posle prvog. U zapisniku Turnirskog programa 74 bacanja imaju g-vrednost 1, pa je srednja ocena 0,74. Bez žiga broj jedinica ima binomnu raspodelu sa 100 pokušaja i verovatnoćom 1/2, pa je [[Z-skor|z-skor]] (74 − 50) / 5 = 4,8, a [[P-vrednost|p-vrednost]] 8,3 · 10⁻⁷. U zapisniku poštene kocke 52 bacanja imaju g-vrednost 1: srednja ocena je 0,52, z-skor 0,4, a p-vrednost 0,38.

## Primer
Agencija Vidik šalje izveštaj naloga „meštanin“ o nevremenu u Čačku, od 200 tokena, portalu za proveru porekla. Portal izostavlja prva četiri tokena i tokene posle ponovljenog konteksta i ocenjuje 190 tokena, svaki sa 30 g-vrednosti, ukupno 5700. Jedinica ima 3021, pa je srednja ocena 0,530, z-skor 4,53, a p-vrednost 3,1 · 10⁻⁶: izveštaj nosi žig javnog četbota. Izveštaj dopisnika iste dužine ima 2838 jedinica, srednju ocenu 0,498 i p-vrednost 0,63.

## Kontraprimer
**Kocka.** Broj šestica u zapisniku nije funkcija ocene žiga, jer ne koristi g-vrednosti ni ključ.

**Agencija Vidik.** [[Perpleksnost]] koju detektor za tekst agencije računa za izveštaj nije funkcija ocene žiga: računa se iz verovatnoća jezičkog modela, bez ključa.

## Napomene
- Izvor predlaže srednju, težinsku i bajesovsku ocenu, i frekventističke verzije koje daju p-vrednost. Bajesovska ocena se trenira za dati ključ na tekstovima sa žigom i bez njega, pa je bliska [[Naučeni detektor|naučenom detektoru]]; u radu je podrazumevana.
- Binomna p-vrednost važi samo ako su g-vrednosti nezavisne. Isti kontekst i isti token daju iste g-vrednosti, pa se tokeni posle ponovljenog konteksta izostavljaju, kao u primeru (videti [[Preskakanje ponovljenog konteksta]]).
- Omidi i dr. (2026) dokazuju da srednja ocena slabi kada se poveća broj slojeva turnira, a da je bajesovska ocena u tom pogledu otpornija.
- Kratak tekst i tekst niske [[Entropija sadržaja|entropije]] daju malo g-vrednosti koje nose žig, pa ni dobra funkcija ocene ne može da ga pouzdano otkrije.
