---
tip: pojam
aliases: [vision-language model, VLM, CLIP, kontrastivni model slike i teksta]
izvor: A. Radford i dr., „Learning Transferable Visual Models From Natural Language Supervision“, ICML 2021
---
# Vizuelno-jezički model (vision-language model)

## Definicija
Vizuelno-jezički model je model koji slike i tekstove preslikava u vektore istog prostora. Treniran je na parovima slika i njihovih opisa, tako da slika i tekst koji je opisuje dobiju bliske vektore, a slika i opis neke druge slike udaljene.

## Jednostavan primer
Fotografija kocke koja je pala na šesticu i tekst „kocka je pala na šesticu“ dobiju bliske vektore. Ista fotografija i tekst „kocka je pala na dvojku“ dobiju udaljene vektore, iako se oba teksta odnose na kocku.

## Primer
Model CLIP treniran je na 400 miliona parova slika i opisa prikupljenih sa interneta, sa zadatkom da prepozna koji opis ide uz koju sliku. Fotografiji poplave naloga „očevidac“ dodeljuje vektor od 768 brojeva, blizak vektoru teksta „poplava u centru grada“. Detektor agencije Vidik koristi samo deo modela koji obrađuje slike, kao [[Ekstraktor obeležja|ekstraktor obeležja]].

## Kontraprimer
**Agencija Vidik.** Model slika iz teksta nije vizuelno-jezički model u smislu ove beleške. On tekst pretvara u sliku, a ne sliku i tekst u vektore istog prostora, iako u sebi može da koristi deo vizuelno-jezičkog modela koji obrađuje tekst.

## Napomene
- Vizuelno-jezički model je [[Prednaučeni model|prednaučeni model]] kada se koristi za detekciju: treniran je da povezuje slike i opise, a ne da razlikuje generisane od negenerisanih slika.
- Zbog veoma velikog i raznovrsnog trening skupa njegova obeležja opisuju slike uopšte, a ne tragove nekog određenog generatora. Na tome se zasniva njegova upotreba protiv [[Neviđeni generator|neviđenih generatora]].
- Naziv „vizuelno-jezički model“ se koristi i šire, za modele koji o slici odgovaraju tekstom. Ovde je uži: model koji slike i tekstove preslikava u isti prostor, kao CLIP.
