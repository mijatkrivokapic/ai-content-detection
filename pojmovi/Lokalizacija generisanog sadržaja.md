---
tip: pojam
aliases: [AI-generated content localization, localization, lokalizacija, lokalizacija generisanog dela]
izvor: F. Guillaro i dr., „TruFor: Leveraging All-Round Clues for Trustworthy Image Forgery Detection and Localization“, CVPR 2023; L. Verdoliva, „Media Forensics and DeepFakes: An Overview“, IEEE Journal of Selected Topics in Signal Processing, 14(5), 2020
---
# Lokalizacija generisanog sadržaja (AI-generated content localization)

## Definicija
Lokalizacija generisanog sadržaja je postupak određivanja prostornih, vremenskih ili drugih lokalnih delova primerka sadržaja za koje se procenjuje da su dobijeni iz [[Generativni model|generativnog modela]], umesto donošenja jedinstvene odluke o poreklu celog primerka. Rezultat lokalizacije je ocena ili odluka za svaki deo primerka, na primer za svaki piksel ili [[Isečak slike|isečak slike]], za svaki vremenski odsečak zvučnog zapisa ili video snimka, ili za svaku rečenicu teksta. Primenjuje se pre svega na primerke koji su samo delom dobijeni iz generativnog modela, kod kojih odluka o celom primerku ne kaže šta je u njemu izmenjeno.

## Jednostavan primer
Profesor pregleda seminarski rad za koji sumnja da je delom prepisan. Umesto da na naslovnu stranu napiše samo „prepisan“ ili „nije prepisan“, podvlači tri pasusa za koje misli da su preuzeti iz tuđeg teksta, a ostatak rada ostavlja nepodvučen. Podvlačenje je lokalizacija: kaže gde je problem, a ne samo da postoji.

## Primer
Stvarna fotografija ulice snimljena je telefonom, a zatim je alatom za generativno popunjavanje nebo zamenjeno dramatičnim olujnim nebom. Fotografija se deli na isečke od 16×16 piksela i svaki isečak dobija ocenu od 0 do 1. Isečci neba dobijaju ocene blizu 1, a isečci zgrada, ulice i automobila ocene blizu 0. Rezultat je mapa koja pokazuje da je izmenjen samo gornji deo slike, a ne jedna ocena za celu fotografiju.

## Kontraprimer
**Opšti slučaj.** Ocena „rad je 30% prepisan“ nije lokalizacija: kaže koliko je prepisano, ali ne i gde.

**Agencija Vidik.** Detektor fotografija agencije, koji celoj fotografiji dodeljuje jednu ocenu od 0 do 1, ne radi lokalizaciju, čak i kada je ocena visoka zbog jednog dela slike.

## Napomene
- Lokalizacija je proširenje [[Detektor|detektora]]: detektor u ovoj bazi donosi binarnu odluku o celom primerku, a lokalizacija daje rezultat za svaki deo.
- Primerak koji je samo delom dobijen iz modela nije [[Generisani sadržaj|generisani sadržaj]] u užem smislu ove baze. Lokalizacija je postupak kojim se takav primerak opisuje.
- TruFor daje istovremeno mapu lokalizacije po pikselima i jednu ocenu za celu sliku. Ocena celog primerka iz ocena delova dobija se [[Agregacija dokaza|agregacijom dokaza]].
- Lokalizacija se oslanja na odstupanje dela primerka od ostatka: kod slike na razliku u šumu, oštrini ili osvetljenju između delova, a kod videa i zvuka na [[Vremenska nedoslednost|vremensku nedoslednost]].
