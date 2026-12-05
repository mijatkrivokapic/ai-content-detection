---
tip: pojam
aliases: [feature extractor, backbone, okosnica, izdvajanje obeležja, feature extraction]
izvor: C. M. Bishop, Pattern Recognition and Machine Learning, Springer, 2006, odeljak 1 (feature extraction); S.-Y. Wang i dr., „CNN-generated images are surprisingly easy to spot... for now“, CVPR 2020
---
# Ekstraktor obeležja (feature extractor)

## Definicija
Ekstraktor obeležja je funkcija koja primerku dodeljuje [[Vektor obeležja|vektor obeležja]]. Može biti zadata ručno, kao pravilo koje je čovek napisao, ili naučena, kao deo modela mašinskog učenja koji prethodi klasifikatoru.

## Jednostavan primer
Program koji iz zapisnika bacanja broji koliko je puta pao svaki broj je ručno zadat ekstraktor obeležja: zapisniku dodeljuje vektor dužine 6. Kao što kaže beleška [[Detektor]], takav program nije detektor, jer ništa ne odlučuje. On samo priprema ulaz klasifikatoru.

## Primer
Detektor fotografija A agencije Vidik ima dva dela. Prvi je konvoluciona neuronska mreža ResNet-50 bez poslednjeg sloja, koja fotografiji dodeljuje vektor od 2048 brojeva; to je ekstraktor obeležja. Drugi je linearni klasifikator, koji iz tog vektora računa ocenu. Oba dela su trenirana zajedno, na fotografijama označenim kao generisane ili negenerisane, pa je ekstraktor naučen: niko nije propisao koja svojstva fotografije treba da meri.

## Kontraprimer
**Agencija Vidik.** Linearni klasifikator detektora fotografija nije ekstraktor obeležja: njegov izlaz je ocena, jedan broj na osnovu kog se odlučuje, a ne opis primerka za dalju obradu.

## Napomene
- Kod [[Naučeni detektor|naučenog detektora]] ekstraktor i klasifikator se najčešće treniraju zajedno, pa ekstraktor sam pronalazi [[Trag generatora|tragove generatora]] koji razlikuju klase.
- Isti ekstraktor može da služi različitim klasifikatorima. Na tome se zasniva upotreba prednaučenih modela za detekciju.
- U literaturi o neuronskim mrežama ekstraktor se često zove „backbone“; prevod „okosnica“ nije ustaljen.
