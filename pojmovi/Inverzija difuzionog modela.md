---
tip: pojam
aliases: [diffusion inversion, DDIM inversion, inverzija DDIM]
izvor: Z. Wang i dr., „DIRE for Diffusion-Generated Image Detection“, ICCV 2023; J. Song, C. Meng, S. Ermon, „Denoising Diffusion Implicit Models“, ICLR 2021
---
# Inverzija difuzionog modela (diffusion inversion)

## Definicija
Inverzija difuzionog modela je postupak kojim se za dati primerak pronalazi početni [[Gausov šum]] iz kog bi [[Difuzioni model|difuzioni model]] sa determinističkim generisanjem dobio taj primerak ili primerak blizak njemu.

## Jednostavan primer
Virtuelna kocka sa semenom pravi zapisnik od 60 bacanja deterministički, iz semena koje je broj od 1 do 1000. Inverzija znači pronaći seme iz kog nastaje dati zapisnik, na primer probanjem svih 1000 semena. Za zapisnik koji je napravila virtuelna kocka postoji seme koje ga tačno ponavlja. Za zapisnik stvarne kocke takvo seme po pravilu ne postoji, pa i najbolje seme daje zapisnik koji se sa njim poklapa samo u delu bacanja.

## Primer
Detektor DIRE fotografiju poplave naloga „očevidac“ deterministički, korak po korak, vraća u šum, a zatim iz tog šuma generiše sliku nazad. Razlika između fotografije i dobijene slike je mala, jer fotografija i potiče od difuzionog modela. Za fotografiju iz arhive primljenih fotografija razlika je velika. Mapa razlike po pikselima ulazi u klasifikator ResNet-50, treniran na takvim mapama ([[Detekcija zasnovana na rekonstrukciji]]).

## Kontraprimer
**Opšti slučaj.** Vraćanje primerka u šum kod [[Model toka|modela toka]] nije inverzija u smislu ove beleške. Preslikavanje modela toka je po konstrukciji obrnutljivo, pa se šum dobija tačno, jednim prolazom unazad, a ne približnim postupkom. [[Generativna suparnička mreža]] nema ni jedno ni drugo: iz fotografije se ne može direktno dobiti vektor iz kog je nastala.

## Napomene
- U detekciji inverzija ima ulogu [[Enkoder|enkodera]], a pronađeni početni šum ulogu tačke u latentnom prostoru, pa su inverzija i ponovno generisanje zajedno [[Rekonstrukcija|rekonstrukcija]].
- Generisanje mora biti determinističko, kao kod DDIM. Kod stohastičkog uzorkovanja isti početni šum ne daje uvek istu sliku.
- Inverzija je skupa: desetine prolaza kroz mrežu u svakom smeru, za svaku fotografiju.
- Rekonstrukcija je približna i za generisane fotografije, pa greška nije nula ni kod njih.
