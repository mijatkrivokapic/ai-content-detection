---
tip: pojam
aliases: [adversarial perturbation, protivnička perturbacija]
izvor: A. Vassilev i dr., NIST AI 100-2e2025, „Adversarial Machine Learning: A Taxonomy and Terminology of Attacks and Mitigations“, odeljak 2.2; https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2025.pdf
---
# Adverzarijalna perturbacija (adversarial perturbation)

## Definicija
Adverzarijalna perturbacija je namerno odabrana promena primerka kojom napadač pokušava da izazove pogrešnu odluku modela, uz unapred zadato ograničenje izmene. U napadu na [[Detektor|detektor]] cilj može biti da se [[Generisani sadržaj|generisani sadržaj]] označi kao negenerisan.

## Jednostavan primer
Zapisnik plave kocke ima četiri šestice u deset bacanja, pa ga Pravilo provere označava kao namešten. Varalica jednu šesticu prepravi u dvojku upravo zato da broj šestica padne na tri i zapisnik prođe. Promena je namerno izabrana prema cilju provere.

## Primer
U lokalnom ispitivanju Vidika početna fotografija je x, a skup promena piksela δ. Kandidat je x + δ. Postupak traži δ koji narušava proveru žiga, uz malu [[Perceptivno rastojanje|perceptivnu razliku]] u odnosu na x. UnMarker tokom pretrage ne dobija ocenu ciljnog detektora, nego koristi ciljeve vezane za samu sliku.

## Kontraprimer
**Agencija Vidik.** Šum slučajno nastao pri snimanju telefonom nije adverzarijalna perturbacija. Promena mora biti namerno izabrana radi napada na model.

## Napomene
- Perturbacija ne mora biti nevidljiva. Dozvoljeni obim određuju model pretnje i zahtev za kvalitetom.
- Neuspešna provera žiga ne dokazuje da su nestali svi [[Trag generatora|tragovi generatora]].
- Ova beleška imenuje samu promenu. [[Napad uklanjanjem]] imenuje širi postupak i njegov cilj.
