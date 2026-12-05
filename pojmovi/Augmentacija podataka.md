---
tip: pojam
aliases: [data augmentation, dataset augmentation, proširivanje podataka, augmentacija]
izvor: I. Goodfellow, Y. Bengio, A. Courville, Deep Learning, MIT Press, 2016, odeljak 7.4 (Dataset Augmentation); S.-Y. Wang i dr., „CNN-generated images are surprisingly easy to spot... for now“, CVPR 2020
---
# Augmentacija podataka (data augmentation)

## Definicija
Augmentacija podataka je proširivanje trening skupa izmenjenim kopijama trenirajućih primeraka, napravljenim izmenama za koje se zna da ne menjaju oznaku primerka.

## Jednostavan primer
Za treniranje klasifikatora iz beleške [[Naučeni detektor]] svaki zapisnik dobija i kopiju u kojoj je 5% brojeva slučajno pogrešno prepisano. Kopija zapisnika poštene kocke i dalje je označena kao poštena, a kopija zapisnika nameštene kao nameštena. Klasifikator tako uči da odluka ne sme da zavisi od nekoliko pogrešno prepisanih brojeva.

## Primer
Fotografije sa društvenih mreža stižu u agenciju Vidik smanjene i kompresovane. Zato se pri treniranju detektora fotografija A svaka trenirajuća fotografija sa verovatnoćom 1/2 zamućuje i sa verovatnoćom 1/2 kompresuje JPEG-om slučajno izabranog kvaliteta. Generisana fotografija posle kompresije ostaje generisana, pa joj oznaka ostaje ista. Detektor tako i na kompresovanim fotografijama zadržava veći deo [[Stopa otkrivanja|stope otkrivanja]].

## Kontraprimer
**Agencija Vidik.** Dodavanje 5 000 novih fotografija napravljenih modelom slika iz teksta u trening skup nije augmentacija: to su novi primerci, a ne izmenjene kopije postojećih.

## Napomene
- Augmentacija povećava [[Robusnost detekcije|robusnost detekcije]] na izmene koje oponaša, a Wang i dr. (2020) pokazuju da poboljšava i rad na [[Neviđeni generator|neviđenim generatorima]].
- Augmentacija ima cenu: zamućenje briše [[Trag generatora|tragove]] u visokim frekvencijama, pa detektor prestaje da ih koristi. Wang i dr. navode da kod modela koji povećavaju rezoluciju slike, čiji se tragovi vide samo u visokim frekvencijama, augmentacija smanjuje stopu otkrivanja.
- Uslov da izmena ne menja oznaku kod detekcije nije uvek ispunjen. Kompresija ne pretvara generisanu fotografiju u negenerisanu, ali izmena koja fotografiju ponovo pravi generativnim modelom bi negenerisanu fotografiju pretvorila u generisanu.
