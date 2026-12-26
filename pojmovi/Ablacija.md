---
tip: pojam
aliases: [ablation, ablation study, ablaciona studija]
izvor: R. Meyes, M. Lu, C. W. de Puiseau i T. Meisen, „Ablation Studies in Artificial Neural Networks“, arXiv:1901.08644, 2019
---
# Ablacija (ablation)

## Definicija
Ablacija je eksperimentalni postupak u kome se deo modela, komponenta ili ulazno obeležje uklanja ili isključuje, a zatim se meri promena rezultata. Cilj je da se proceni doprinos uklonjenog dela, uz što bolje zadržavanje ostalih uslova nepromenjenim.

## Jednostavan primer
Program sa žigom posle svake trojke češće bira peticu, pa u njegovim zapisnicima posle trojke ima previše petica. Sudija isključi samo deo programa koji posle trojke menja verovatnoću petice i ponovo pusti program da baci virtuelnu kocku veliki broj puta. Ako višak petica posle trojke nestane, isključeni deo je doprinosio tom obrascu.

## Primer
Vidik ima pristup otvorenom generatoru slike i sumnja da završni dekoder ostavlja periodični trag. U kontrolisanom eksperimentu isključuje tu komponentu, uz odgovarajuću zamensku proceduru za izlaz, i meri da li se trag menja. Ako se trag promeni, to podržava hipotezu da komponenta doprinosi tragu.

## Kontraprimer
**Agencija Vidik.** Ako se trag samo posmatra u slikama različitih generatora i korelacija se pripiše dekoderu bez ikakve intervencije, to nije ablacija.

## Napomene
- Ablacija je jedan oblik kontrolisane intervencije, ali nije svaka intervencija ablacija. Zamena komponente drugom komponentom jeste intervencija; uklanjanje ili isključivanje dela sistema je uži smisao ablacije.
- Primeri intervencija iz prezentacije 1 runde 5: zamena transponovane konvolucije promenom veličine i konvolucijom (simulacija), vraćanje originalnih piksela van maske (INP-X) i fino podešavanje dva modela na istim podacima (Sun i dr.). Nijedna od njih nije ablacija u užem smislu.
- Ablacija pokazuje doprinos u datoj eksperimentalnoj postavci, ali sama po sebi ne dokazuje da je uklonjeni deo jedini uzrok.
- Rezultate treba ponoviti na više primeraka i uz odgovarajuće kontrole.
- Pojam se povezuje sa [[Trag generatora|tragom generatora]] i [[Spektralni artefakt|spektralnim artefaktom]].
