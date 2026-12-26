---
tip: pojam
aliases: [learned watermark, encoder-decoder watermark, deep learning watermark]
izvor: S. Gowal i dr., „SynthID-Image: Image watermarking at internet scale“, arXiv:2510.09263, 2025, odeljci 2.2 i 2.3
---
# Naučeni žig (learned watermark)

## Definicija
Naučeni žig je [[Vodeni žig|vodeni žig]] koji u primerak ugrađuje mreža za ugradnju, a proverava mreža za proveru, dve neuronske mreže trenirane zajedno: primerak sa žigom treba da se što manje razlikuje od polaznog, a mreža za proveru da prepozna žig i u primerku izmenjenom transformacijama koje su tokom treniranja primenjivane između dve mreže.

## Jednostavan primer
Naučeni par programa radi nad gotovim zapisnikom od 100 bacanja. Program za ugradnju izmeni nekoliko brojeva, a program za proveru za dati zapisnik kaže da li nosi žig. Pravilo po kome se brojevi menjaju niko nije napisao: dobijeno je treniranjem, tokom kojeg je zapisnik između dva programa oštećivan brisanjem deset nasumičnih bacanja ili zamenom pet brojeva. Zato provera prepoznaje žig i u zapisniku iz kog je deo bacanja izbrisan.

## Primer
Model za slike javnog četbota napravio je za nalog „meštanin“ fotografiju drveća palog na automobile. Mreža za ugradnju zatim je u gotovu fotografiju ugradila žig, a četbot je dodao i [[Metapodatak o poreklu|metapodatak o poreklu]]. „Meštanin“ je fotografiju snimio ekranom i smanjio, pa je metapodatak izgubljen. Portal za proveru porekla ipak daje nalaz „žig otkriven“, jer su smanjivanje i kompresija bili među transformacijama primenjivanim pri treniranju.

## Kontraprimer
**Kocka.** Program sa žigom, koji posle trojke češće bira peticu, ugrađuje žig po pravilu koje je napisao autor, a ne po pravilu dobijenom treniranjem.

**Agencija Vidik.** Model slika iz teksta naloga „očevidac“ ugrađuje žig u početni šum po unapred zadatom pravilu, a proverava ga [[Inverzija difuzionog modela|inverzijom]], pa to nije naučeni žig. Isto važi za [[Žig raširenog spektra|žig raširenog spektra]], čiji obrazac takođe nije dobijen treniranjem.

## Napomene
- Izvor mreže zove encoder i decoder, ali to nisu [[Enkoder|enkoder]] i [[Dekoder|dekoder]] iz baze: mreža za ugradnju ne prevodi primerak u [[Latentni prostor|latentni prostor]], nego daje primerak iste vrste sa žigom.
- SynthID-Image ugrađuje žig u gotov izlaz (videti [[Mesto ugradnje žiga]]) i ne zavisi od generatora. Ista mreža zato označava slike i kadrove videa svih modela proizvođača, ali i stvarnu fotografiju koju je model samo izmenio.
- Svojstva žiga određuje kompromis između [[Robusnost detekcije|robusnosti]], [[Neprimetnost žiga|neprimetnosti]] i dužine [[Poruka žiga|poruke]]. Robusnost važi za transformacije slične onima iz treniranja; [[Napad regeneracijom]] pravi sliku iznova, pa žig ne mora da se prenese.
