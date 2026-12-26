---
tip: pojam
aliases: [open-set attribution]
izvor: A. Bendale i T. E. Boult, „Towards Open Set Deep Networks“, CVPR 2016, 1563–1572
---
# Pripisivanje u otvorenom skupu (open-set attribution)

## Definicija
Pripisivanje u otvorenom skupu je [[Pripisivanje modelu|pripisivanje modelu]] u kome sistem poredi primerak sa poznatim kandidatima, ali može da odbije sve kandidate i vrati ishod „nepoznat model“ ako nijedan nije dovoljno podržan. Time se izbegava obavezno biranje najbližeg poznatog kandidata kada pravi izvor nije među njima.

## Jednostavan primer
Pravilo za prepoznavanje nameštene kocke napravljeno je na osnovu plave kocke. Kada se pojavi zelena kocka sa drugačijim pravilom bacanja, sistem koji radi u zatvorenom skupu morao bi da je proglasi plavom ili crvenom. Sistem u otvorenom skupu može da kaže „nepoznata kocka“.

## Primer
Vidik poredi tekst sa izlazima pet poznatih četbotova. Ako tekst ne odgovara pouzdano nijednom od njih, sistem ne sme automatski da izabere kandidata sa najvećom ocenom. Treba da vrati „nepoznat model“ i zabeleži da kandidat možda nije bio u skupu za poređenje.

## Kontraprimer
**Agencija Vidik.** Sistem koji uvek bira jedan od pet ponuđenih četbotova, čak i kada je tekst napisao šesti, radi u zatvorenom skupu, a ne u otvorenom.

## Napomene
- Od pripisivanja u zatvorenom skupu razlikuje se po mogućnosti odbijanja svih kandidata.
- „Nepoznat model“ nije isto što i [[Neodređen nalaz]]. Nepoznat model znači da nijedan kandidat nije prihvaćen u otvorenom skupu. Neodređen nalaz je treći ishod provere detektora sa dva praga, kada je ocena između njih.
- Prag odbacivanja je srodan [[Prag odluke|pragu odluke]], ali se odnosi na ocenu kandidata, a ne na odluku „generisan ili negenerisan“.
- Samo pragovanje maksimalne [[Softmax]] ocene nije uvek dovoljno za pouzdano prepoznavanje nepoznatih klasa; potreban je postupak evaluacije otvorenog skupa.
- U izveštaju treba navesti skup kandidata, prag odbacivanja i rezultate na [[Neviđeni generator|neviđenim generatorima]].
