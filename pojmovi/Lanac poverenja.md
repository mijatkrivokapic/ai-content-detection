---
tip: pojam
aliases: [certification path, certificate chain, lanac sertifikata]
izvor: RFC 5280, Internet X.509 Public Key Infrastructure Certificate and CRL Profile, 2008, odeljak 3.2
---
# Lanac poverenja (certification path)

## Definicija
Lanac poverenja je niz digitalnih sertifikata koji počinje sertifikatom potpisnika i vodi do [[Sidro poverenja|sidra poverenja]], u kome je svaki sertifikat, osim poslednjeg, potpisan ključem narednog.

## Jednostavan primer
Savez sudija overava pečat sudije S, a sudija S svojim pečatom potpisuje zapisnik. Igrač proverava redom: da li zapisnik nosi pečat sudije S i da li je taj pečat overio Savez.

## Primer
Fotografiju dopisnika potpisuje njegov službeni telefon. Sertifikat telefona potpisao je proizvođač, a sertifikat proizvođača izdavalac sa liste poverenja C2PA. Redakcija prihvata potpis jer niz vodi do sidra.

## Kontraprimer
**Kocka.** Zapisnik sa pečatom koji je varalica sam izrezao ima pečat, ali nema lanac poverenja: Savez taj pečat nije overio.

**Agencija Vidik.** Nalog „očevidac“ sam sebi napravi sertifikat i njime potpiše fotografiju. Potpis je matematički ispravan, ali niz ne vodi do sidra poverenja.

## Napomene
- Izraz „chain of trust“ u NIST-ovom rečniku ima više značenja, na primer kod pokretanja uređaja; ovde se misli samo na lanac sertifikata.
- Ispravan lanac ne znači da je karika radila ono što treba. Nikon Z6 III je u septembru 2025. ispravnim sertifikatom potpisivao slike koje nije snimio, jer je funkcija višestruke ekspozicije prihvatala tuđ fajl. U avgustu 2026. pokazano je i da telefon Pixel, kada napadač preuzme potpunu kontrolu nad njim, ispravno potpisuje generisanu sliku.
