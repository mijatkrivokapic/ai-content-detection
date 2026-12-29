---
tip: pojam
aliases: [perceptual hash, perceptual hashing, perceptivni otisak]
izvor: Meta, PDQ reference implementation (opis algoritma i preporučeni prag), https://github.com/facebook/ThreatExchange/tree/main/pdq
---
# Perceptivni heš (perceptual hash)

## Definicija
Perceptivni heš je niz bitova fiksne dužine izračunat iz primerka tako da primerci koje čovek opaža kao iste dobijaju nizove koji se razlikuju u malom broju bitova, a primerci različitog sadržaja nizove koji se razlikuju u približno polovini bitova. Dva primerka porede se brojem bitova u kojima se njihovi heševi razlikuju.

## Jednostavan primer
Sudija kolegi porukom pošalje fotografiju crvene kocke, a aplikacija je usput kompresuje. Kriptografski heš pristigle kopije potpuno je drugačiji od heša originala, jer se promenio bar jedan bajt. Perceptivni heš od 256 bitova razlikuje se u svega nekoliko bitova, pa program zaključuje da je to ista fotografija. Heš fotografije plave kocke na tamnom stolu razlikuje se u oko 128 bitova.

## Primer
Agencija Vidik za svaku fotografiju iz arhive čuva perceptivni heš od 32 bajta, za svih 40 000 fotografija oko 1,3 MB. Kada stigne fotografija navodne današnje poplave, njen heš se uporedi sa celom arhivom. Razlika od 12 bitova otkriva da je to fotografija koju je agencija objavila pre deset godina, sada smanjena i kompresovana. Detekcija generisanog sadržaja takvu obmanu ne otkriva, jer je fotografija stvarna (videti kontraprimer u belešci [[Generisani sadržaj]]).

## Kontraprimer
**Kocka.** Heš koji sudija potpisuje u zaglavlju zapisnika nije perceptivni, nego kriptografski: namerno se ceo menja kada se promeni i jedan broj, da bi se izmena otkrila.

**Agencija Vidik.** [[Perceptivno rastojanje]] nije perceptivni heš. Računa se iz dve slike koje su obe pri ruci, dok se heš izračuna jednom i čuva umesto slike.

## Napomene
- Perceptivni heš nije [[Detektor|detektor]]: ne govori da li je primerak generisan, nego da li je već viđen.
- Autori algoritma PDQ preporučuju da se fotografije smatraju istim ako se od 256 bitova razlikuje najviše 31. U probi na 14 fotografija tako je prepoznato 13 od 14 kopija smanjenih na pola i kompresovanih, ali nijedna kopija isečena za 5% i nijedan snimak ekrana sa trakama.
- Zato se uz heš koristi i povratna pretraga slike na internetu, a kod videa se porede heševi izdvojenih kadrova.
- U standardu C2PA otisak sadržaja može da posluži kao meka veza, po kojoj se pronalazi [[Metapodatak o poreklu|metapodatak o poreklu]] izbrisan iz fajla.
