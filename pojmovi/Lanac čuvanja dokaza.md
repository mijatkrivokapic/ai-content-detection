---
tip: pojam
aliases: [chain of custody, lanac nadzora nad dokazima]
izvor: NIST SP 800-101 Rev. 1, Guidelines on Mobile Device Forensics, 2014, rečnik (chain of custody); https://csrc.nist.gov/glossary/term/chain_of_custody
---
# Lanac čuvanja dokaza (chain of custody)

## Definicija
Lanac čuvanja dokaza je zapis koji prati primerak od prijema do arhiviranja i za svaki korak beleži ko je primerak preuzeo ili obradio, kada, kojim postupkom i zašto, uz kriptografski heš izvornog fajla kojim se dokazuje da je ispitivan baš taj, nepromenjen primerak.

## Jednostavan primer
Zapisnik sa takmičenja predaje se u zapečaćenoj koverti. Na koverti piše ko ju je zapečatio, a svako ko je otvori dopisuje ime, vreme i razlog. Kada igrač ospori ishod, sudija može da pokaže da je prebrojavao baš predati zapisnik i kroz čije je ruke on prošao.

## Primer
Fotografija naloga „svedok“ po prijemu dobija heš SHA-256 i čuva se kao izvorni fajl koji niko ne menja, a sve provere rade nad kopijom. U zapis se upisuju ime urednika, vreme, naziv i verzija alata, prag i nalaz. Kada „svedok“ posle tri nedelje tvrdi da je agencija sama ubacila žig u njegovu fotografiju, redakcija pokazuje heš fajla iz trenutka prijema i ponavlja proveru istom verzijom alata.

## Kontraprimer
**Kocka.** Potpisano zaglavlje zapisnika nije lanac čuvanja dokaza: govori kako je zapisnik nastao, a ne ko ga je posle toga držao u rukama.

**Agencija Vidik.** Snimak ekrana sa ocenom 0,91 poslat kolegi porukom nije lanac čuvanja dokaza. Iz njega se ne vidi koji je fajl ispitan, kojom verzijom alata i sa kojim pragom.

## Napomene
- [[Metapodatak o poreklu]] putuje sa primerkom i opisuje njegov nastanak. Lanac čuvanja dokaza vodi onaj ko proverava i opisuje šta je sa primerkom rađeno posle prijema.
- Lanac poverenja (certification path) nije isto: to je niz sertifikata od potpisnika do izdavaoca kome se veruje. On govori da li se potpisu veruje, a lanac čuvanja dokaza ko je i kako radio sa primerkom.
- Verzija alata i prag beleže se zato što isti alat posle ažuriranja može dati drugačiji nalaz (videti [[Zastarevanje detektora]]).
- Za sadržaj sa interneta zapis počinje preuzimanjem, jer objava može da nestane. Tome služi, na primer, otvoreni alat Auto Archiver organizacije Bellingcat.
- Zapis čuva i podatke o pošiljaocu, pa mu pristup imaju samo oni koji rade proveru.
