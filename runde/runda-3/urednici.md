---
tip: urednicki-pregled
runda: 3
urednik: Stefan Oluic
---
# Urednički pregled, runda 3

Runda ima dve prezentacije: žig, tragove i lokalizaciju sadržaja (1), i metode detekcije slika (2). Pregled obuhvata [PR #8](https://github.com/mijatkrivokapic/ai-content-detection/pull/8) i [PR #9](https://github.com/mijatkrivokapic/ai-content-detection/pull/9). Ispravke su raspoređene na njihove grane; ovim pregledom PR-ovi nisu spojeni na `main`.

## Veze sa postojećom bazom

| Osnova iz ranijih rundi | Nadogradnja u rundi 3 |
|---|---|
| [[Vodeni žig]], [[Detekcija sa žigom]], [[Prag odluke]] | [[Agregacija dokaza]], [[Redundantnost žiga]], [[Desinhronizacija žiga]], [[Neprimetnost žiga]], [[Žig raširenog spektra]] (1) |
| [[Trag generatora]], [[Frekvencijski domen]], [[Napad uklanjanjem]] | [[Spektralni artefakt]], [[Vremenska nedoslednost]], [[Napad regeneracijom]], [[Lokalizacija generisanog sadržaja]] (1) |
| [[Naučeni detektor]], [[Neviđeni generator]] | [[Ekstraktor obeležja]], [[Vektor obeležja]], [[Prednaučeni model]], [[Fino podešavanje]], [[Linearna sonda]], [[Augmentacija podataka]], [[Vizuelno-jezički model]] (2) |
| [[Rekonstrukcija]], [[Difuzioni model]] | [[Detekcija zasnovana na rekonstrukciji]], [[Inverzija difuzionog modela]], [[Detektor bez treniranja]], [[Jednoklasni detektor]] (2) |

## Uredničke ispravke

- PR #8: kontraprimer agregacije koristi jedno bacanje; i zbir i maksimum prepoznati su kao agregacije. U `_meta/odluke.md` zabeleženi su izuzeci za jednostavne primere i ažurirano pitanje o delimično generisanom sadržaju.
- PR #9: postupak inverzije u rekonstrukciji vezan je za DIRE; AEROBLADE je razdvojen od njega. Uklonjeni su neprecizni „zero-shot“ aliasi beleške Detektor bez treniranja, uz zadržanu napomenu o različitoj upotrebi tog termina.
- Kontekst Vidik i primeri razlikuju detektor fotografija A (ResNet-50, trening na oba generatora) i B (CLIP sa linearnom sondom, trening bez modela slika iz teksta).
- Definicije lažno pozitivnog i lažno negativnog nalaza nezavisne su od smera ocene; napomene o pragu i primer sa perpleksnošću usklađeni su sa konkretnim pravilom odluke.

## Otvorena pitanja

Zasebna definicija delimično generisanog primerka ostaje otvorena; lokalizacija je sada obrađena. Ostala pitanja vode se u `_meta/odluke.md`. Integracija oba PR-a na `main` ostaje poseban korak.
