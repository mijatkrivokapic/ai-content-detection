---
tip: pojam
aliases: [watermark redundancy, redundant embedding, redundantno ugrađivanje]
izvor: I. J. Cox, M. L. Miller, J. A. Bloom, J. Fridrich, T. Kalker, Digital Watermarking and Steganography, 2. izdanje, Morgan Kaufmann, 2008; I. J. Cox, J. Kilian, F. T. Leighton, T. Shamoon, „Secure Spread Spectrum Watermarking for Multimedia“, IEEE Transactions on Image Processing, 6(12), 1997
---
# Redundantnost žiga (watermark redundancy)

## Definicija
Redundantnost žiga je svojstvo načina ugrađivanja [[Vodeni žig|vodenog žiga]] pri kojem se ista informacija ponavlja ili redundantno kodira u više delova primerka sadržaja, čime se omogućava njeno očitavanje i u slučaju gubitka ili izmene pojedinih delova. Svaki deo primerka nosi deo dokaza o prisustvu žiga, pa za proveru nije potreban ceo primerak, nego bilo koji njegov dovoljno velik deo. Što je informacija više puta ponovljena, to veći deo primerka sme da bude izgubljen ili izmenjen pre nego što žig postane neproverljiv.

## Jednostavan primer
QR kod na plakatu sadrži adresu sajta, ali je kodira sa viškom: isti podaci zapisani su tako da se mogu rekonstruisati i iz dela kvadratića. Kada je ugao plakata iscepan ili preko koda prelepljena traka, telefon i dalje očita adresu. Kod koji bi adresu zapisao samo jednom, bez viška, prestao bi da radi pri svakom oštećenju.

## Primer
Jezički model naloga „očevidac“ ugrađuje žig u svaki token opisa događaja. Opis od 300 tokena ima 123 zelena tokena i [[Z-skor|z-skor]] 6,4. Ako redakcija agencije Vidik citira samo drugu polovinu opisa, 150 tokena sa 62 zelena, bez žiga se očekuje 150 · 1/4 = 37,5 zelenih tokena, sa standardnom devijacijom √(150 · 1/4 · 3/4) ≈ 5,30. Z-skor je (62 − 37,5) / 5,30 ≈ 4,62, pa usluga provere i dalje prepoznaje žig sa pragom z > 4.

## Kontraprimer
**Opšti slučaj.** Potpis autora samo u donjem desnom uglu slike nije redundantan: kada se ugao odseče, potpis nestaje u celini.

**Agencija Vidik.** Metapodatak „napravljeno modelom slika iz teksta“ zapisan na jednom mestu u fajlu fotografije nije redundantan: jedno brisanje ga uklanja. Metapodatak uz to nije vodeni žig, jer nije u samom sadržaju.

## Napomene
- Redundantnost je jedan od načina da se postigne [[Robusnost detekcije|robusnost]] na isecanje i delimične izmene. Od [[Desinhronizacija žiga|desinhronizacije]] štiti tek kada provera ume da pronađe pomereni deo.
- Ponavljanje zauzima prostor: za istu [[Neprimetnost žiga|neprimetnost]] redundantan žig nosi manje različite informacije.
- Kod žiga u tekstu redundantnost raste sa dužinom teksta: duži tekst ima više tokena koji nose žig, pa je i z-skor istog udela zelenih tokena veći.
- Ponovljena informacija proverava se [[Agregacija dokaza|agregacijom dokaza]] iz svih delova koji su sačuvani.
