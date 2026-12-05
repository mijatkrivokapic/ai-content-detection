---
tip: pojam
aliases: [feature vector, vektor osobina, obeležja, features]
izvor: C. M. Bishop, Pattern Recognition and Machine Learning, Springer, 2006, odeljak 1 (feature extraction); S.-Y. Wang i dr., „CNN-generated images are surprisingly easy to spot... for now“, CVPR 2020
---
# Vektor obeležja (feature vector)

## Definicija
Vektor obeležja primerka je niz brojeva fiksne dužine, izračunat iz primerka, koji opisuje svojstva primerka i služi kao ulaz klasifikatoru. Dužina vektora ne zavisi od veličine primerka i obično je mnogo manja od broja vrednosti u samom primerku.

## Jednostavan primer
Iz zapisnika od 60 bacanja dobija se vektor (broj jedinica, broj dvojki, …, broj šestica), dužine 6. Zapisnik „6,1,6,…“ i zapisnik sa istim brojevima u drugom redosledu daju isti vektor. Klasifikator iz beleške [[Naučeni detektor]] radi upravo na ovom vektoru.

## Primer
Detektor fotografija A agencije Vidik fotografiju od 1024×1024 piksela, odnosno oko 3 miliona brojeva, prvo pretvara u vektor od 2048 brojeva. Tek iz tog vektora klasifikator računa ocenu od 0 do 1. Fotografija poplave naloga „očevidac“ i fotografija iz arhive imaju vektore iste dužine, iako se razlikuju po sadržaju.

## Kontraprimer
**Kocka.** Sam zapisnik nije vektor obeležja u smislu ove beleške: zapisnik od 60 i zapisnik od 600 bacanja imaju različit broj vrednosti, pa ih isti klasifikator ne može primiti.

## Napomene
- Pojedinačni broj u vektoru je obeležje (feature). Obeležje može imati jasno značenje, kao broj šestica, ili ga nemati, kao kod naučenog vektora od 2048 brojeva.
- Vektor obeležja nije [[Ugrađivanje|ugrađivanje]]: ugrađivanje se dodeljuje diskretnom elementu iz rečnika, a vektor obeležja celom primerku.
- Vektor obeležja ne mora čuvati sve informacije o primerku. Ono što se pri računanju vektora izgubi, klasifikator ne može da iskoristi.
