---
tip: pojam
aliases: [reconstruction-based detection, detekcija greškom rekonstrukcije, reconstruction error detection]
izvor: J. Ricker, D. Lukovnikov, A. Fischer, „AEROBLADE: Training-Free Detection of Latent Diffusion Images Using Autoencoder Reconstruction Error“, CVPR 2024; Z. Wang i dr., „DIRE for Diffusion-Generated Image Detection“, ICCV 2023
---
# Detekcija zasnovana na rekonstrukciji (reconstruction-based detection)

## Definicija
Detekcija zasnovana na rekonstrukciji je detekcija u kojoj se ocena primerka računa iz razlike između primerka i njegove [[Rekonstrukcija|rekonstrukcije]] [[Generativni model|generativnim modelom]]. Primerak koji generativni model rekonstruiše sa malom greškom smatra se verovatnije [[Generisani sadržaj|generisanim]].

## Jednostavan primer
Zapisnik od 60 bacanja sažme se u najčešći broj, a zatim se „rekonstruiše“ kao zapisnik u kome je 60 puta pao taj broj. Greška rekonstrukcije je broj bacanja koja se ne poklapaju. Zapisnik dobijen iz modela kocke sa θ = 1/2 ima oko 30 šestica, pa mu je greška oko 30. U zapisniku poštene kocke svaki broj padne oko 10 puta, a najčešći oko 14 puta, pa mu je greška oko 46. Detektor proglašava zapisnik generisanim ako je greška manja od 40.

## Primer
Fotografija poplave naloga „očevidac“ i jedna fotografija iz arhive primljenih fotografija propuštaju se kroz enkoder i dekoder modela slika iz teksta. Arhivska fotografija gubi sitne detalje, na primer tekst na saobraćajnom znaku, kao u primeru iz beleške [[Rekonstrukcija]], pa joj je greška rekonstrukcije velika. Fotografija poplave vraća se gotovo neizmenjena, jer ju je upravo taj dekoder i napravio, pa joj je greška mala. Na tom principu radi detektor AEROBLADE.

## Kontraprimer
**Agencija Vidik.** Detektor za tekst agencije meri [[Perpleksnost|perpleksnost]] opisa iz ugla jezičkog modela. Princip je srodan, jer i ovde model „prepoznaje“ ono što je sam mogao da napravi, ali se ništa ne rekonstruiše: računa se samo verovatnoća tokena.

## Napomene
- Ocena može biti sama greška rekonstrukcije, kao kod AEROBLADE, ili izlaz klasifikatora treniranog nad mapom greške po pikselima, kao kod DIRE.
- Najbolje radi kada se za rekonstrukciju koristi baš model koji je primerak napravio. AEROBLADE zato računa grešku sa nekoliko autoenkodera različitih modela i uzima najmanju.
- Jednostavne slike, na primer vedro nebo ili logo, rekonstruišu se dobro bez obzira na poreklo, što daje [[Lažno pozitivan nalaz|lažno pozitivne nalaze]].
- Kod detektora DIRE rekonstrukcija se dobija [[Inverzija difuzionog modela|inverzijom difuzionog modela]] i ponovnim generisanjem. AEROBLADE koristi enkoder i dekoder autoenkodera, bez tog postupka inverzije.
