---
tip: pojam
aliases: [one-class detector, one-class classification, jednoklasna detekcija, detektor odstupanja]
izvor: D. Cozzolino, G. Poggi, M. Nießner, L. Verdoliva, „Zero-Shot Detection of AI-Generated Images“, ECCV 2024
---
# Jednoklasni detektor (one-class detector)

## Definicija
Jednoklasni detektor je [[Detektor|detektor]] čiju ocenu daje model treniran samo na negenerisanim primercima. Primerak proglašava [[Generisani sadržaj|generisanim]] kada previše odstupa od onoga što je model naučio o negenerisanim primercima.

## Jednostavan primer
Iz zapisnika stvarnih bacanja poštene kocke model je naučio da u 60 bacanja svaki broj pada oko 10 puta. Ocena zapisnika je koliko se broj pojavljivanja brojeva u njemu razlikuje od toga. Detektor otkriva i plavu kocku, kod koje šestica pada previše puta, i zelenu, kod koje jedinica pada previše puta. Pravilo „bar 4 šestice“ iz beleške [[Neviđeni generator]] zelenu kocku ne otkriva, jer je izvedeno samo iz plave.

## Primer
Po uzoru na detektor ZED, model je naučio da predviđa svaki piksel fotografije iz okolnih piksela, na fotografijama iz arhive primljenih fotografija. Ocena fotografije je razlika između stvarne cene njenog kodiranja tim modelom i cene koju model za takvu fotografiju očekuje. Fotografija poplave naloga „očevidac“ za model je „iznenađujuća“, iako pri treniranju tog modela nije korišćena nijedna fotografija iz modela slika iz teksta.

## Kontraprimer
**Agencija Vidik.** Detektor fotografija A agencije nije jednoklasni, jer je treniran i na 40 000 generisanih fotografija ([[Naučeni detektor]]).

## Napomene
- Pošto ne uči tragove nijednog generatora, jednoklasni detektor nema [[Neviđeni generator|neviđene generatore]] u smislu te beleške.
- Odstupa i svaki neobičan stvaran primerak. Arhiva agencije su pretežno noćni i mutni snimci telefonom, pa jasna dnevna fotografija profesionalnog fotografa može dobiti [[Lažno pozitivan nalaz|lažno pozitivan nalaz]]. Trening skup zato treba da pokriva sve vrste stvarnih fotografija koje agencija prima.
- Ideja je srodna [[Perpleksnost|perpleksnosti]], ali je smer obrnut: perpleksnost meri tekst modelom koji ga je možda napravio, a jednoklasni detektor meri primerak modelom stvarnih primeraka.
- Cozzolino i dr. ZED zovu „zero-shot“ detektorom. U ovoj bazi on nije [[Detektor bez treniranja|detektor bez treniranja]], jer se model trenira na stvarnim slikama.
