---
tip: pojam
aliases: [training-free detector, zero-shot detector, detektor bez obučavanja, zero-shot detekcija]
izvor: J. Ricker, D. Lukovnikov, A. Fischer, „AEROBLADE: Training-Free Detection of Latent Diffusion Images Using Autoencoder Reconstruction Error“, CVPR 2024
---
# Detektor bez treniranja (training-free detector)

## Definicija
Detektor bez treniranja je [[Detektor|detektor]] kome za računanje ocene nije potrebno nikakvo treniranje za zadatak detekcije. Ocenu računa unapred zadato pravilo ili gotov model treniran za drugi zadatak, najčešće sam [[Generativni model|generativni model]].

## Jednostavan primer
Pravilo provere „kocka je nameštena ako u 10 bacanja padnu bar 4 šestice“ zadato je napamet, bez ijednog označenog zapisnika. Ocena je broj šestica, a za njeno računanje ništa nije trenirano.

## Primer
Detektor za tekst agencije Vidik računa [[Perpleksnost|perpleksnost]] opisa iz ugla jezičkog modela, a AEROBLADE grešku rekonstrukcije autoenkodera modela slika iz teksta ([[Detekcija zasnovana na rekonstrukciji]]). Oba su detektori bez treniranja: koriste generativni model kakav jeste, a nijedan od njih nije treniran na primercima označenim kao generisani ili negenerisani.

## Kontraprimer
**Agencija Vidik.** Druga verzija detektora fotografija nije detektor bez treniranja. Njen ekstraktor, deo modela CLIP, nije treniran za detekciju, ali [[Linearna sonda|linearna sonda]] nad njim jeste.

## Napomene
- Prag odluke se i kod ovakvog detektora obično bira na nekoliko označenih primeraka. To ga ne čini [[Naučeni detektor|naučenim detektorom]], jer mu ocena nije izlaz treniranog klasifikatora.
- Prednost je što ne zahteva prikupljanje generisanih primeraka. Nedostatak je što se oslanja na pristup modelu koji je primerak napravio ili na model sličan njemu.
- Engleski „zero-shot“ u literaturi se koristi neujednačeno. Detektor ZED (Cozzolino i dr., ECCV 2024) zove se zero-shot, iako trenira model na stvarnim slikama. Po ovoj definiciji on nije detektor bez treniranja, nego [[Jednoklasni detektor|jednoklasni detektor]].
