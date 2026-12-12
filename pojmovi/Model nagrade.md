---
tip: pojam
aliases: [reward model, RM, ORM, PRM]
izvor: R. A. Bradley, M. E. Terry, „Rank Analysis of Incomplete Block Designs: I. The Method of Paired Comparisons“, Biometrika 39, 1952; L. Ouyang i dr., „Training language models to follow instructions with human feedback“, NeurIPS 2022; H. Lightman i dr., „Let's Verify Step by Step“, arXiv:2305.20050, 2023; H. Roitman, „The Hitchhiker's Guide to System 1 Models“, arXiv:2610.33775, 2026, poglavlje 5
---
# Model nagrade (reward model)

## Definicija
Model nagrade je model koji paru (prompt, odgovor) dodeljuje jedan realan broj, ocenu kvaliteta odgovora. Treniran je na parovima odgovora u kojima je čovek označio bolji, po Bradley–Terry modelu: P(A bolji od B) = σ(rA − rB), gde je σ sigmoida.

## Jednostavan primer
Uz isti zadatak „baci kocku 60 puta“, od dva zapisnika model kaže koji više liči na pošteno bacanje. Ocena 3,1 sama za sebe nema značenje, već samo u poređenju sa ocenom drugog zapisnika.

## Primer
Jezički model naloga „očevidac“ doteran je uz model nagrade koji je od dva opisa događaja birao uverljiviji. Zato generisani opisi koje prima agencija Vidik zvuče uglađeno.

## Kontraprimer
**Agencija Vidik.** Ocena modela nagrade nije ocena [[Detektor|detektora]]: r = 2,3 ne kaže „generisan“ niti je verovatnoća, pa je besmisleno porediti je sa [[Prag odluke|pragom]] 0,9.

## Napomene
- Ocena služi za poređenje i nije kalibrisana verovatnoća (videti [[Kalibracija]]).
- Model ishoda (outcome reward model, ORM) ocenjuje ceo odgovor, a model procesa (process reward model, PRM) svaki korak rezonovanja.
- Granični slučaj [[System 1 model|System 1 modela]]: računa kao System 1 model, ali ocena služi za poređenje, a ne za odluku. Brz sudija za spore pisce.
- Roitman modele nagrade svrstava u porodicu II System 1 modela, iako njihova ocena nije ograničena na skalu.
