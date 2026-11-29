---
tip: pojam
aliases: [pretrained model, pre-trained model, pretrenirani model, prethodno treniran model]
izvor: I. Goodfellow, Y. Bengio, A. Courville, Deep Learning, MIT Press, 2016, odeljak 15.2 (Transfer Learning and Domain Adaptation); U. Ojha, Y. Li, Y. J. Lee, „Towards Universal Fake Image Detectors that Generalize Across Generative Models“, CVPR 2023
---
# Prednaučeni model (pretrained model)

## Definicija
Prednaučeni model je model mašinskog učenja treniran na jednom zadatku, čiji se deo, najčešće [[Ekstraktor obeležja|ekstraktor obeležja]], zatim koristi za drugi zadatak.

## Jednostavan primer
Model je treniran da iz zapisnika proceni θ, verovatnoću šestice, za mnogo različitih kocki. Njegova procena θ kasnije služi kao obeležje detektoru koji razlikuje stvarne od generisanih zapisnika, iako model nikad nije treniran na tom zadatku.

## Primer
Konvoluciona mreža ResNet-50 trenirana je na skupu ImageNet da prepoznaje 1000 vrsta predmeta, na primer psa, automobil ili šolju, i nije videla nijednu generisanu fotografiju. Agencija Vidik je ipak koristi kao početak svog detektora fotografija: obeležja koja razlikuju psa od automobila pokazala su se kao dobra polazna tačka i za razlikovanje generisanih od negenerisanih fotografija.

## Kontraprimer
**Agencija Vidik.** Gotov detektor fotografija nije prednaučen model za zadatak detekcije, jer je treniran baš za taj zadatak. Postaje prednaučen tek ako se iskoristi za neki treći zadatak, na primer za detekciju generisanih video snimaka.

## Napomene
- Prednaučeni model se za novi zadatak koristi na dva načina: [[Linearna sonda|linearnom sondom]], kod koje se ekstraktor ne menja, i [[Fino podešavanje|finim podešavanjem]], kod kojeg se menja.
- Prvi zadatak obično ima mnogo veći trening skup od drugog. Zato prednaučeni model nosi opšta svojstva slika koja se iz malog trening skupa detektora ne bi mogla naučiti.
- Prednaučeni model nije [[Generativni model|generativni model]] po definiciji: ResNet-50 samo prepoznaje predmete i ništa ne generiše.
