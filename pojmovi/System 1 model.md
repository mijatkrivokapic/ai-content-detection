---
tip: pojam
aliases: [System 1 model, model Sistema 1, brzi model odluke]
izvor: H. Roitman, „The Hitchhiker's Guide to System 1 Models: Fast Decision-Making Beyond LLMs“, arXiv:2610.33775, 2026, odeljak 2.4
---
# System 1 model (System 1 model)

## Definicija
System 1 model je model mašinskog učenja koji ulaz preslikava u ograničen, strukturisan izlaz (izbor jedne od K mogućnosti, jednu ocenu ili verovatnoću) kroz jedan ili nekoliko prolaza kroz mrežu.

## Jednostavan primer
Klasifikator iz beleške [[Naučeni detektor]] zapisnik od 60 bacanja preslikava u jedan broj od 0 do 1, „koliko liči na nameštenu kocku“.

## Primer
Filter neželjene pošte i detektor fotografija agencije Vidik su System 1 modeli. Filter nije [[Detektor|detektor]] u smislu baze, jer ne odlučuje o poreklu sadržaja, ali jeste System 1 model.

## Kontraprimer
**Agencija Vidik.** Jezički model koji na pitanje „Da li je poruka neželjena?“ napiše samo „Da“ ili kratak JSON i dalje nije System 1 model, jer bira između svih tokena rečnika, a ne između K odluka, i ništa ga ne sprečava da nastavi da piše; dužina izlaza nije ograničena konstrukcijom.

## Napomene
- System 1 model se ne prepoznaje po veličini, nego po tome šta vraća i koliko prolaza mu za to treba.
- Naziv dolazi iz [[Teorija dualnog procesa|teorije dualnog procesa]]. Suprotnost je System 2 model, npr. [[Veliki jezički model|veliki jezički model]] koji odluku daje pisanjem teksta.
- Brzina dolazi od [[Jednoprolazno zaključivanje|jednoprolaznog zaključivanja]], a oblik izlaza od [[Glava za odluku|glave za odluku]].
- Roitman razlikuje pet porodica: enkoderske klasifikatore ([[Enkoderski model]]), [[Model nagrade|modele nagrade]], neautoregresivne modele odluke, [[Kontrastivni model|kontrastivne modele]] i modele za ekstrakciju.
- Svaki detektor iz baze koji ocenu daje jednim prolazom kroz mrežu je System 1 model.
