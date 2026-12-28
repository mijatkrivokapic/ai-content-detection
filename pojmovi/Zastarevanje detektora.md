---
tip: pojam
aliases: [detector drift, detector aging, zastarelost detektora]
izvor: J. Gama, I. Žliobaitė, A. Bifet, M. Pechenizkiy, A. Bouchachia, „A Survey on Concept Drift Adaptation“, ACM Computing Surveys 46(4), 2014; N. A. Chandra i dr., „Deepfake-Eval-2024: A Multi-Modal In-the-Wild Benchmark of Deepfakes Circulated in 2024“, arXiv:2503.02857, 2025
---
# Zastarevanje detektora (detector drift)

## Definicija
Zastarevanje detektora je pad [[Stopa otkrivanja pri fiksnoj stopi lažno pozitivnih nalaza|stope otkrivanja pri fiksnoj stopi lažno pozitivnih nalaza]] tokom vremena kod [[Detektor|detektora]] koji se ne menja, izazvan promenom materijala koji pregleda, na primer pojavom [[Neviđeni generator|neviđenih generatora]] ili novih načina obrade.

## Jednostavan primer
Pravilo provere otkriva plavu kocku u 83% provera. Varalice zatim počnu da koriste i zelenu kocku, nameštenu na jedinicu, koju isto pravilo označi u oko 1% provera. Kada polovina varalica pređe na zelenu, pravilo otkriva samo oko 42% nameštenih kocki, iako se u njemu ništa nije promenilo.

## Primer
Agencija Vidik svakog prvog u mesecu ispituje detektor fotografija B na [[Kontrolni skup|kontrolnom skupu]] dopunjenom fotografijama novih generatora, uvek na pragu sa 1% lažno pozitivnih nalaza. U januaru otkriva 80% generisanih fotografija, u martu 71%, a u maju 52%. Po pravilu agencije detektor koji padne ispod 60% ne učestvuje u odlučivanju dok se ne dotrenira ili zameni. Brojevi su ilustrativni.

## Kontraprimer
**Kocka.** Ako sudija podigne prag sa 4 na 5 šestica i zato otkriva manje nameštenih kocki, to nije zastarevanje: promenilo se pravilo, a ne kocke.

**Agencija Vidik.** Slabije otkrivanje iste fotografije posle kompresije nije zastarevanje, nego slaba [[Robusnost detekcije|robusnost]]: promenjen je primerak, a ne sastav materijala tokom vremena.

## Napomene
- Zastarevanje se vidi samo merenjem. Bez kontrolnog skupa detektor i dalje daje uredne ocene i niko ne primećuje da više ne vrede.
- Chandra i dr. mere otvorene detektore na lažnom sadržaju koji je kružio 2024. godine. Površina ispod ROC krive (AUC) manja je nego na ranijim skupovima za 50% kod videa, 48% kod zvuka i 45% kod slika.
- Ren i dr. (arXiv:2602.07814, 2026) navode da najbolji otvoreni detektor slika ima prosečnu tačnost 75%, a na najnovijim komercijalnim generatorima 35–42%.
- Detektor glasa AASIST imao je 2022. na skupu ASVspoof 2019 jednaku stopu grešaka (EER) 0,83%. Isti model na tabeli Podonos iz oktobra 2026. ima tačnost 48%, koliko i slučajno pogađanje.
- U mašinskom učenju se za promenu odnosa ulaza i oznake kroz vreme koristi širi pojam concept drift.
