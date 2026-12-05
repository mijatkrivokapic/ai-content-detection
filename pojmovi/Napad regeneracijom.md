---
tip: pojam
aliases: [regeneration attack, regenerativni napad]
izvor: X. Zhao i dr., „Invisible Image Watermarks Are Provably Removable Using Generative AI“, NeurIPS 2024
---
# Napad regeneracijom (regeneration attack)

## Definicija
Napad regeneracijom je vrsta [[Napad uklanjanjem|napada uklanjanjem]] kod kojeg se sadržaj ponovo konstruiše pomoću [[Generativni model|generativnog modela]], sa ciljem očuvanja njegovih semantičkih i perceptivnih osobina, uz uklanjanje ili narušavanje prethodno ugrađenog [[Vodeni žig|vodenog žiga]] ili postojećeg [[Trag generatora|traga generatora]]. Napadač primerak ne menja direktno, nego ga predaje generativnom modelu kao polaznu tačku, na primer tako što mu doda šum ili ga prevede u [[Latentni prostor|latentni prostor]], i od modela dobija novi primerak istog sadržaja. Žig i tragovi koji su bili u sitnim detaljima prvobitnog primerka pri tome se ne prenose, jer ih model ne rekonstruiše.

## Jednostavan primer
Štampači u boji na svaku stranicu dodaju gotovo nevidljive žute tačkice po kojima se može utvrditi koji je uređaj odštampao dokument. Neko dobije takav dokument, prekuca ga u novi fajl i odštampa na drugom štampaču. Tekst je isti, ali tačkice prvog štampača ne postoje na novoj stranici, jer stranica nije kopija, nego je ponovo napravljena.

## Primer
Nalog „očevidac“ pre slanja agenciji Vidik provodi fotografiju poplave još jednom kroz model slika iz teksta. [[Enkoder]] prevodi fotografiju u latentni prostor, latentnoj vrednosti dodaje se [[Gausov šum|šum]], model taj šum uklanja, a [[Dekoder|dekoder]] vraća sliku u piksele. Nova fotografija prikazuje istu ulicu i istu vodu, ali ne nastaje iz početnog šuma u koji je bio ugrađen žig, pa provera ključem žig više ne nalazi.

## Kontraprimer
**Opšti slučaj.** Fotokopija dokumenta sa žutim tačkicama nije regeneracija: fotokopir aparat prenosi i tačkice, jer kopira stranicu, a ne pravi je ponovo.

**Agencija Vidik.** Smanjenje i ponovna kompresija fotografije poplave mogu da oslabe žig i tragove generatora, ali nisu napad regeneracijom, jer se slika ne konstruiše ponovo generativnim modelom.

## Napomene
- Zhao i dr. dodaju šum slici sa žigom i zatim je rekonstruišu difuzionim modelom ili drugim modelom za uklanjanje šuma, i pokazuju da tako uklanjaju žigove ugrađene u piksele, uz očuvan kvalitet slike.
- Parafraziranje teksta drugim jezičkim modelom, opisano u belešci [[Napad uklanjanjem]], ima istu ulogu kod teksta: smisao ostaje, a tokeni se biraju iznova.
- Napad čuva ono što generativni model ume da rekonstruiše, a to su krupne, semantičke osobine sadržaja. Zato je otporniji žig koji je ugrađen u te osobine, a ne u sitne detalje.
- Regenerisani primerak nosi tragove generatora kojim je regenerisan, pa ga [[Detekcija bez žiga|detekcija bez žiga]] i dalje može otkriti.
- Najosetljiviji na ovaj napad su žigovi čije su promene male i raspoređene po sitnim detaljima, kao [[Žig raširenog spektra|žig raširenog spektra]]. Regenerisani primerak umesto njih nosi [[Spektralni artefakt|spektralne artefakte]] modela kojim je regenerisan.
