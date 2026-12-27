---
tip: pojam
aliases: [trust anchor]
izvor: NIST SP 800-63-4, Digital Identity Guidelines, 2025, pojam trust anchor (NIST CSRC Glossary)
---
# Sidro poverenja (trust anchor)

## Definicija
Sidro poverenja je javni ključ ili digitalni sertifikat kome onaj ko proverava potpis veruje unapred, jer je ugrađen u uređaj ili program ili je dobijen sigurnim putem, a ne zato što za njega jemči neki drugi sertifikat.

## Jednostavan primer
Igrači unapred imaju zvanični otisak pečata Saveza sudija. Kada proveravaju zapisnik, ne pitaju ko jemči za Savez: od njega počinju.

## Primer
Program kojim redakcija agencije Vidik proverava [[Metapodatak o poreklu|metapodatke o poreklu]] ima ugrađenu listu poverenja C2PA. Sertifikati izdavalaca na toj listi su sidra poverenja: redakcija ih nije sama proverila, nego ih je dobila uz program.

## Kontraprimer
**Kocka.** Pečat sudije S nije sidro poverenja. Igrači mu veruju samo zato što ga je overio Savez.

**Agencija Vidik.** Sertifikat službenog telefona dopisnika nije sidro poverenja, jer za njega jemči proizvođač telefona.

## Napomene
- Potpis ne ukida potrebu za poverenjem, nego je premešta sa pošiljaoca na onoga ko je sastavio listu sidara.
- Obični korisnici sidra uglavnom ne biraju: dolaze uz operativni sistem, pregledač ili program za proveru.
- C2PA svoju listu objavljuje kao spisak sidara poverenja. Na njoj mogu biti i najviši (koreni) izdavaoci sertifikata i oni kojima je sertifikat dao neki viši izdavalac (podređeni).
