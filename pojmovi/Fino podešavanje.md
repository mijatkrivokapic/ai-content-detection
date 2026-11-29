---
tip: pojam
aliases: [fine-tuning, finetuning, dotreniravanje]
izvor: I. Goodfellow, Y. Bengio, A. Courville, Deep Learning, MIT Press, 2016, odeljak 15.2 (Transfer Learning and Domain Adaptation); S.-Y. Wang i dr., „CNN-generated images are surprisingly easy to spot... for now“, CVPR 2020
---
# Fino podešavanje (fine-tuning)

## Definicija
Fino podešavanje je nastavak treniranja [[Prednaučeni model|prednaučenog modela]] na trening skupu novog zadatka, pri čemu se menjaju i parametri njegovog [[Ekstraktor obeležja|ekstraktora obeležja]].

## Jednostavan primer
Procenjivač θ iz beleške [[Prednaučeni model]] dotrenira se na zapisnicima označenim kao stvarni ili generisani. Posle toga više ne procenjuje samo verovatnoću šestice, nego i ono što razlikuje generisane zapisnike u trening skupu, na primer neobičan redosled ishoda.

## Primer
Prva verzija detektora fotografija agencije Vidik je fino podešen ResNet-50. Mreža je prvo trenirana na skupu ImageNet, a zatim je cela, zajedno sa linearnim klasifikatorom, dotrenirana na arhivi primljenih fotografija i na 40 000 generisanih fotografija. Posle toga njen ekstraktor više ne opisuje predmete na fotografiji, nego tragove po kojima se te generisane fotografije razlikuju od arhive.

## Kontraprimer
**Agencija Vidik.** Detektor sa zamrznutim ekstraktorom modela CLIP nije fino podešen, jer se trenira samo linearni klasifikator ([[Linearna sonda]]).

## Napomene
- Fino podešavanje obično daje najbolje rezultate na generatorima iz trening skupa, jer se ceo model prilagođava njihovim [[Trag generatora|tragovima]].
- Ta prilagođenost je i slabost. Ojha i dr. (2023) pokazuju da detektor čiji je ceo ekstraktor treniran na slikama GAN-a uči samo da traži tragove GAN-a, pa sve što ih nema, uključujući slike [[Difuzioni model|difuzionih modela]], svrstava u negenerisane. Za takav detektor difuzioni model je [[Neviđeni generator|neviđeni generator]].
- Fino podešavanje i [[Linearna sonda|linearna sonda]] su dve krajnosti. Između njih je treniranje samo nekoliko poslednjih slojeva ekstraktora.
