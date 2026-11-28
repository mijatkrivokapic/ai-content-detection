---
tip: pojam
aliases: [watermark imperceptibility, imperceptibility, fidelity, neprimetnost vodenog žiga, vernost]
izvor: I. J. Cox, M. L. Miller, J. A. Bloom, J. Fridrich, T. Kalker, Digital Watermarking and Steganography, 2. izdanje, Morgan Kaufmann, 2008; I. J. Cox, J. Kilian, F. T. Leighton, T. Shamoon, „Secure Spread Spectrum Watermarking for Multimedia“, IEEE Transactions on Image Processing, 6(12), 1997
---
# Neprimetnost žiga (watermark imperceptibility)

## Definicija
Neprimetnost žiga je svojstvo [[Vodeni žig|vodenog žiga]] da promene nastale njegovim ugrađivanjem budu teško primetne ljudskim čulima, bez značajnog narušavanja kvaliteta sadržaja. Čovek primerak sa žigom i isti primerak bez žiga ne može pouzdano da razlikuje čitanjem, gledanjem ili slušanjem, a razlika se otkriva tek proverom [[Ključ žiga|ključem]]. Neprimetnost se meri prema čoveku, a ne prema algoritmu: žig je neprimetan i kada ga provera ključem lako pronalazi.

## Jednostavan primer
Svaki piksel fotografije ima tri boje, a svaka boja vrednost od 0 do 255. Ako se po tajnom pravilu svaka vrednost poveća ili smanji za 1, promena je 1 od 256 nivoa. Oko ne razlikuje dve nijanse koje se razlikuju za jedan nivo, pa fotografija sa takvim žigom izgleda isto kao original.

## Primer
Opis događaja koji nalog „očevidac“ šalje agenciji Vidik napisao je jezički model koji pri uzorkovanju ugrađuje žig. Urednik koji čita opis ne vidi ništa neobično: rečenice su gramatične, a izbor reči prirodan, jer žig samo blago pomera verovatnoće tokena. Fotografija poplave nosi žig koji je model slika iz teksta ugradio u početni šum, a na njoj se golim okom ne vidi nikakav obrazac.

## Kontraprimer
**Opšti slučaj.** Providan natpis foto-banke preko cele fotografije štiti sliku od neovlašćene upotrebe, ali nije neprimetan i nije vodeni žig u smislu ove baze, jer je vidljiv znak preko slike.

**Agencija Vidik.** Jezički model koji bi žig ugrađivao tako što bi posle svake tačke ubacio istu retku reč dao bi tekst sa žigom koji urednik primeti posle nekoliko rečenica. Takav žig nije neprimetan.

## Napomene
- Neprimetnost i [[Robusnost detekcije|robusnost]] su suprotstavljeni zahtevi: jači žig lakše preživljava izmene, ali ga je lakše primetiti. Zato se ugradnja podešava tako da promene budu najveće tamo gde ih čulo najmanje primećuje, na primer u teksturisanim delovima slike.
- Kod teksta neprimetnost zavisi od [[Entropija sadržaja|entropije sadržaja]]: gde model ima mnogo jednako dobrih izbora, žig ih pomera bez štete po tekst, a gde ima jedan dobar izbor, svako pomeranje kvari tekst.
- [[Žig raširenog spektra]] postiže neprimetnost tako što informaciju deli na veliki broj malih promena.
- Neprimetan žig je po pravilu u sitnim detaljima sadržaja, koje čovek ne primećuje. Te detalje [[Napad regeneracijom|napad regeneracijom]] ne rekonstruiše, pa neprimetnost olakšava taj napad.
