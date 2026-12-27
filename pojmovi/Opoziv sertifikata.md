---
tip: pojam
aliases: [certificate revocation, povlačenje sertifikata]
izvor: RFC 5280, 2008, odeljak 3.3
---
# Opoziv sertifikata (certificate revocation)

## Definicija
Opoziv sertifikata je odluka izdavaoca da digitalni sertifikat prestane da važi pre isteka roka, na primer zato što je privatni ključ otkriven ili više ne pripada istom vlasniku, objavljena tako da onaj ko proverava [[Lanac poverenja|lanac poverenja]] može da je sazna.

## Jednostavan primer
Savez sudija objavi da od 20. decembra pečat sudije S više ne važi, jer mu je ukraden. Igrač koji pogleda spisak odbija zapisnik od 21. decembra. Igrač koji ga ne pogleda prihvata ga, jer pečat izgleda isto kao ranije.

## Primer
Dopisniku agencije Vidik ukraden je službeni telefon. Izdavalac opoziva sertifikat telefona, a program redakcije pri svakoj proveri pita izdavaoca da li sertifikat još važi. Fotografija snimljena ukradenim telefonom posle opoziva zato dobija nalaz „ne prihvatati“, iako njen lanac vodi do [[Sidro poverenja|sidra poverenja]].

## Kontraprimer
**Kocka.** Pečat koji važi do kraja godine i zatim prestane da važi nije opozvan: istekao mu je rok.

**Agencija Vidik.** Odluka redakcije da više ne sarađuje sa dopisnikom nije opoziv sertifikata, jer je ne donosi izdavalac, pa drugi koji proveravaju potpis za nju ne znaju.

## Napomene
- Opoziv vredi samo ako ga onaj ko proverava potraži. Posle Nikonovog slučaja uobičajeni alati za proveru C2PA nisu sami proveravali opoziv, pa su sporne slike i dalje prihvatane. Standard C2PA ne zahteva proveru opoziva (Golaszewski i dr., 2026), ali preporučuje da se podatak o statusu sertifikata ugradi uz potpis.
- Opoziv može da se objavi kao spisak opozvanih sertifikata (CRL) ili kao odgovor na upit o jednom sertifikatu (OCSP). Standard C2PA dozvoljava samo upit.
- Važno je i vreme potpisivanja: sadržaj potpisan pre opoziva može ostati prihvatljiv, ako se pouzdano zna kada je potpisan.
- Opoziv je mera oporavka kada je ključ već ukraden, a ne zaštita od krađe.
