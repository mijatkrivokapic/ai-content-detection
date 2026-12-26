---
tip: pojam
aliases: [linguistic features, textual features]
izvor: M. Sun, Y. Yin, Z. Xu, J. Z. Kolter i Z. Liu, „Idiosyncrasies in Large Language Models“, ICML 2025, PMLR 267, 57854–57885
---
# Jezička obeležja (linguistic features)

## Definicija
Jezička obeležja su merljive osobine teksta koje opisuju izbor reči, fraze, gramatičku i rečeničnu strukturu, formatiranje ili način semantičkog uokviravanja sadržaja. Mogu se koristiti za poređenje tekstova i proučavanje razlika između autora ili [[Veliki jezički model|jezičkih modela]].

## Jednostavan primer
Sudija piše opise bacanja kocke. U jednom skupu opisa često koristi kratke rečenice i izraz „pala je šestica“, dok drugi skup koristi duže rečenice, drugačije fraze i liste. Učestalost reči, fraza i struktura rečenica predstavljaju jezička obeležja.

## Primer
Vidik poredi izveštaje dopisnika sa tekstovima koje su generisali različiti četbotovi. Redakcija meri učestalost reči i lema, karakteristične bigrame, dužinu rečenica, formatiranje naslova i lista, kao i tipične načine uokviravanja odgovora. Obeležja se porede na tekstovima slične teme i uz odgovarajuću referentnu populaciju.

## Kontraprimer
**Agencija Vidik.** Sama činjenica da tekst sadrži reč „poplava“ nije korisno jezičko obeležje za pripisivanje modelu ako se ista reč očekuje zbog teme teksta.

## Napomene
- Uža stilometrijska obeležja odnose se na kvantitativne osobine stila. Izraz „jezička obeležja“ je širi i obuhvata i semantičko uokviravanje.
- Sun i saradnici razlikuju izlaze pet četbotova sa tačnošću 97,1% na izdvojenim validacionim podacima. Kada se reči izmešaju, tačnost je 88,9%, pa je velik deo razlike već u izboru reči; sam Markdown daje 73,1%.
- ChatGPT (GPT-4o) i Claude (3.5 Sonnet) razlikuju se sa tačnošću 99,3%. Izrazi koji ih najviše odaju su, na primer, „such as“, „certainly“ i „overall“ za ChatGPT, odnosno „here“, „according to“ i „based on“ za Claude; razlikuju se i po upotrebi podebljanja i naslova. Tačnost raste sa dužinom teksta do oko 256 tokena i važi za ispitane verzije modela.
- Isti rad pokazuje da obeležja delom potiču iz podataka za treniranje: posle finog podešavanja dva modela na istim podacima tačnost razlikovanja pada sa 96,5% na 59,8% (dva kandidata, slučajno pogađanje 50%).
- Obeležja zavise od jezika, teme, prompta, dužine teksta i formata.
- Jedno obeležje nije dokaz porekla; važan je obrazac u većem broju primeraka.
- Pojam se povezuje sa [[Profil tragova|profilom tragova]] i [[Leksička nadzastupljenost|leksičkom nadzastupljenošću]].
