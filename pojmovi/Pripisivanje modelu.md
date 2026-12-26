---
tip: pojam
aliases: [model attribution, model attribution task]
izvor: "M. Sun i dr., „Idiosyncrasies in Large Language Models“, ICML 2025, PMLR 267; C. Wang i dr., „AEDR: Training-Free AI-Generated Image Attribution via Autoencoder Double-Reconstruction“, AAAI 2026, 40(12)"
---
# Pripisivanje modelu (model attribution)

## Definicija
Pripisivanje modelu je postupak procene da li se dati primerak može povezati sa određenim [[Generativni model|generativnim modelom]] ili porodicom modela, na osnovu poređenja njegovih merljivih obeležja sa obeležjima poznatih kandidata. Zaključak može biti na nivou zajedničke komponente, porodice modela ili konkretnog modela; ti nivoi se ne smeju poistovećivati.

## Jednostavan primer
Sudija ima zapisnike bacanja crvene i plave kocke i želi da utvrdi koja je kocka proizvela novi zapisnik. Poredi pravilnosti u većem broju bacanja sa referentnim zapisnicima obe kocke. To je pripisivanje izvora, a ne samo odluka da li zapisnik odstupa od poštene kocke.

## Primer
Agencija Vidik dobija fotografiju poplave. Pored binarne provere da li fotografija deluje generisano, redakcija je poredi sa poznatim kandidatima: modelima slika iz teksta, njihovim porodicama i poznatim završnim komponentama. Ako trag odgovara VAE dekoderu koji koristi više generatora, nalaz podržava pripisivanje komponenti, ali ne nužno jednom konkretnom modelu.

## Kontraprimer
**Agencija Vidik.** Detektor koji samo označi fotografiju kao generisanu ne pripisuje je modelu. On rešava binarni zadatak, a ne zadatak određivanja izvora.

## Napomene
- Pripisivanje modelu razlikuje se od [[Detektor|detekcije]] generisanog sadržaja.
- Pripisivanje zavisi od skupa kandidata i dostupnih referentnih podataka.
- Ako sistem mora da izabere jednog kandidata iz unapred zadate liste, reč je o zatvorenom skupu. Ako može da odbije sve kandidate, reč je o [[Pripisivanje u otvorenom skupu|pripisivanju u otvorenom skupu]].
- Nalaz o zajedničkoj komponenti nije dovoljan za imenovanje jednog modela.
- Za slike latentnih difuzionih modela, kada je autoenkoder kandidata dostupan, koristi se [[Dvostruka rekonstrukcija|dvostruka rekonstrukcija]].
- Izvor koji nije među kandidatima po ulozi je sličan [[Neviđeni generator|neviđenom generatoru]], ali se računa u odnosu na skup kandidata, a ne na trening skup detektora.
- [[Kalibracija]] je važna kada se rezultat izražava verovatnoćom ili ocenom pouzdanosti.
